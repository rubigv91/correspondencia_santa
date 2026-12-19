import { FieldValue } from "@google-cloud/firestore";
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import {
  MAX_CARTA_LENGTH,
  type SantaThemeId,
  generarRespuesta,
  guardarCarta,
  isValidSantaTheme,
  obtenerCartasRecientes,
} from "@/lib/santa";

export const dynamic = "force-dynamic";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const GOOGLE_CLOUD_PROJECT =
  process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-yqciiz";
const GOOGLE_CLOUD_LOCATION =
  process.env.GOOGLE_CLOUD_LOCATION || "global";

const SANTA_SYSTEM_PROMPT = `Eres Santa Claus del Polo Norte: cálido, ingenioso, entrañable y festivo.
Responde personalmente a la carta del remitente mencionando su nombre, su ciudad y respondiendo de forma específica a lo que escribió en su carta.
Incluye de forma natural a los elfos, a Rodolfo o al trineo.
Responde en el mismo idioma de la carta, en máximo 3 párrafos cortos, sin usar Markdown ni asteriscos, y sin incluir una firma al final (la postal ya muestra tu firma aparte).`;

const ESTILOS_PERSONALIDAD: Record<SantaThemeId, string> = {
  clasico:
    "Estilo de personalidad: Santa Claus clásico tradicional del Polo Norte.",
  influencer:
    "Estilo de personalidad: Santa Influencer (@santaclaus.oficial), creador en TikTok/Instagram Live desde el Polo Norte (guiños naturales como POV, Live, team de elfos, buenas vibras).",
  gamer:
    "Estilo de personalidad: Santa Gamer desde el servidor del Polo Norte (guiños como GG, XP, loot navideño, 0 ms ping, Rodolfo con RGB).",
  britanico:
    "Estilo de personalidad: Sir Santa Claus Británico del Royal North Pole Mail (guiños como Cheerio, té de las cinco, puntualidad británica).",
  negro:
    "Estilo de personalidad: Santa Noir de la Edición de Gala del Polo Norte, elegante, sereno y distinguido.",
  pirata:
    "Estilo de personalidad: Capitán Santa Barba Blanca (Santa Pirata), alegre y aventurero (¡Ahoy!, mensaje en botella, mapa del tesoro, barco-trineo).",
  chef:
    "Estilo de personalidad: Chef Santa Claus desde la cocina mágica del Polo Norte (galletas recién horneadas, elfos sous-chefs, receta mágica).",
};

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json(
    { cartas },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Debes enviar tu nombre, tu ciudad y tu carta para Santa." },
      { status: 400 }
    );
  }

  const payload = body as Record<string, unknown>;
  const nombre = typeof payload.nombre === "string" ? payload.nombre.trim() : "";
  const ciudad = typeof payload.ciudad === "string" ? payload.ciudad.trim() : "";
  const carta = typeof payload.carta === "string" ? payload.carta.trim() : "";
  const tema: SantaThemeId = isValidSantaTheme(payload.tema)
    ? payload.tema
    : "clasico";

  const errores: string[] = [];

  if (!nombre) {
    errores.push("Por favor escribe tu nombre.");
  }
  if (!ciudad) {
    errores.push("Por favor escribe tu ciudad.");
  }
  if (!carta) {
    errores.push("Por favor escribe tu carta para Santa.");
  } else if (carta.length > MAX_CARTA_LENGTH) {
    errores.push(
      `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actualmente tiene ${carta.length}).`
    );
  }

  if (errores.length > 0) {
    return NextResponse.json(
      { error: errores.join(" "), detalles: errores },
      { status: 400 }
    );
  }

  const ai = new GoogleGenAI({
    vertexai: true,
    project: GOOGLE_CLOUD_PROJECT,
    location: GOOGLE_CLOUD_LOCATION,
  });

  const systemInstruction = `${SANTA_SYSTEM_PROMPT}\n${ESTILOS_PERSONALIDAD[tema]}`;

  let respuesta = "";
  let origen: "gemini" | "plantilla" = "gemini";

  try {
    const aiResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Remitente: ${nombre}\nCiudad: ${ciudad}\nCarta: ${carta}`,
      config: {
        systemInstruction,
        temperature: 0.9,
        maxOutputTokens: 2048,
      },
    });

    respuesta = aiResponse.text?.trim() ?? "";
  } catch (err) {
    console.error("Error al generar respuesta con Gemini (Vertex AI):", err);
  }

  if (!respuesta) {
    origen = "plantilla";
    respuesta = await generarRespuesta({ nombre, ciudad, carta, tema });
  }

  const registro = guardarCarta({ nombre, ciudad, carta, tema, respuesta });

  // Guardar en Cloud Firestore (si falla, se registra en logs pero el usuario igual recibe la respuesta)
  let firestoreId: string | null = null;
  try {
    const db = getFirestore();
    const docRef = await db.collection("cartas").add({
      nombre: nombre.slice(0, 80),
      ciudad: ciudad.slice(0, 80),
      carta: carta.slice(0, MAX_CARTA_LENGTH),
      respuesta,
      personalidad: tema,
      createdAt: FieldValue.serverTimestamp(),
    });
    firestoreId = docRef.id;
  } catch (dbError) {
    console.error("No se pudo guardar la carta en Firestore:", dbError);
  }

  return NextResponse.json(
    {
      respuesta: registro.respuesta,
      carta: {
        ...registro,
        id: firestoreId ?? registro.id,
      },
      origen,
      guardadoEnFirestore: Boolean(firestoreId),
    },
    { status: 201 }
  );
}
