import { NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import { isValidSantaTheme, type SantaThemeId } from "@/lib/santa";

// Evita que Next.js cachee la respuesta durante el build
export const dynamic = "force-dynamic";

export interface CartaRecienteFirestore {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  personalidad: SantaThemeId;
  createdAt: string | null;
}

export async function GET() {
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaRecienteFirestore[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      const personalidad: SantaThemeId = isValidSantaTheme(data.personalidad)
        ? data.personalidad
        : "clasico";

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "Anónimo",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        personalidad,
        createdAt: data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : null,
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error leyendo cartas recientes desde Firestore:", error);
    return NextResponse.json(
      { error: "No pudimos abrir el buzón de cartas recientes." },
      { status: 500 }
    );
  }
}
