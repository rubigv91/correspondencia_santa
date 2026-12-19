export const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 50;

export type SantaThemeId =
  | "clasico"
  | "influencer"
  | "gamer"
  | "britanico"
  | "negro"
  | "pirata"
  | "chef";

export const SANTA_THEME_IDS: readonly SantaThemeId[] = [
  "clasico",
  "influencer",
  "gamer",
  "britanico",
  "negro",
  "pirata",
  "chef",
] as const;

export function isValidSantaTheme(value: unknown): value is SantaThemeId {
  return (
    typeof value === "string" &&
    (SANTA_THEME_IDS as readonly string[]).includes(value)
  );
}

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
  tema?: SantaThemeId;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  tema: SantaThemeId;
  respuesta: string;
  sello: string;
  firma: string;
  creadaEn: string;
}

type PlantillaSanta = (input: {
  nombre: string;
  ciudad: string;
  carta: string;
}) => string;

const FIRMAS_POR_TEMA: Record<SantaThemeId, string> = {
  clasico: "Santa Claus, Polo Norte",
  influencer: "Santa Claus, Polo Norte • @santaclaus.oficial",
  gamer: "Santa_GG, Servidor Polo Norte",
  britanico: "Sir Santa Claus, Royal North Pole",
  negro: "Santa Noir, Polo Norte",
  pirata: "Capitán Santa Barba Blanca, Polo Norte",
  chef: "Chef Santa Claus, Cocina del Polo Norte",
};

const SELLOS_POR_TEMA: Record<SantaThemeId, string[]> = {
  clasico: ["Expreso del Trineo", "Taller de los Elfos", "Estrella Polar"],
  influencer: ["TikTok Live • Polo Norte", "Reels Viral VIP", "DM Verificado ✓"],
  gamer: ["Loot Legendario", "Server Polo Norte", "GG • Navidad XP"],
  britanico: ["Royal North Post", "First Class • Tea Time", "Crown Express"],
  negro: ["Edición Noir", "Sello Obsidiana", "Gala de Medianoche"],
  pirata: ["Correo Bucanero", "Mapa del Trineo", "Botín Polar"],
  chef: ["Horno del Polo Norte", "Estrella Michelin", "Receta Secreta"],
};

const PLANTILLAS_POR_TEMA: Record<SantaThemeId, PlantillaSanta[]> = {
  clasico: [
    ({ nombre, ciudad }) =>
      `¡Ho, ho, ho! Querido/a ${nombre},

Acabo de recibir tu carta aquí en el Polo Norte y me llenó el corazón de alegría saber de ti desde ${ciudad}. Apenas llegó al buzón nevado, los elfos del taller se reunieron alrededor de la chimenea para celebrarla y anotar cada detalle con mucho cariño.

Muchas gracias por tomarte el tiempo de escribirme. Rodolfo ya está lustrando su nariz roja y ensayando la ruta aérea hacia ${ciudad} para que el trineo pase justo a tiempo esta Navidad. ¡Sigue compartiendo tu bondad y tu ilusión!`,
    ({ nombre, ciudad }) =>
      `¡Saludos mágicos hasta ${ciudad}, ${nombre}!

Gracias de todo corazón por tu maravillosa carta. Los elfos carteros llegaron sacudiéndose la nieve de los gorros solo para entregármela en mano, y mientras la leía junto a una taza de chocolate caliente, el trineo ya se escuchaba listo en los establos.

He guardado tus palabras en mi libro dorado de deseos. Rodolfo y los demás renos están muy entusiasmados de sobrevolar ${ciudad} muy pronto. Recuerda mantener viva la magia y regalar sonrisas a quienes te rodean.`,
  ],

  influencer: [
    ({ nombre, ciudad }) =>
      `¡Qué onda, ${nombre}! ¡Ho, ho, ho desde el Live del Polo Norte!

Acabo de leer tu carta en plena transmisión y todo el chat explotó de emoción por los saludos desde ${ciudad}. Gracias mil por mandarme este DM tan cool; mi team de elfos editores ya la fijó en el tablero VIP del taller porque tiene unas vibras 10/10.

Rodolfo ya prendió su nariz en modo aro de luz LED y estamos haciendo el GRWM del trineo para despegar rumbo a ${ciudad}. ¡Sigue brillando así de fuerte, que ya estás en mi lista de Mejores Amigos esta Navidad!`,
    ({ nombre, ciudad }) =>
      `POV: Santa Claus responde tu carta hasta ${ciudad}, ${nombre} ✨

¡Mil gracias por escribirme! Justo estaba grabando un unboxing de galletas con los elfos de producción cuando llegó tu notificación y tuvimos que pausar el Reel para leerla completa. Neta, tu mensaje se merece irse súper viral.

Ya agregué ${ciudad} como parada estelar en el tour aéreo del trineo. Rodolfo está chequeando el ángulo perfecto para iluminar tu cielo esa noche. ¡Prepárate para un cierre de año mega aesthetic y lleno de magia!`,
  ],

  gamer: [
    ({ nombre, ciudad }) =>
      `¡GG, ${nombre}! Acabas de desbloquear respuesta legendaria hasta ${ciudad} 🎮

Gracias por mandar tu quest al servidor del Polo Norte. Mi squad de elfos desarrolladores revisó tu carta con cero lag y te sumamos +9999 XP en espíritu navideño por escribir con tanta buena onda.

El trineo ya está overclockeado a 240 FPS y Rodolfo tiene su nariz en modo RGB máximo para hacer fast-travel directo a ${ciudad}. ¡Sigue subiendo de nivel, que tu loot navideño ya está en camino!`,
    ({ nombre, ciudad }) =>
      `¡Hola, Player ${nombre} de ${ciudad}! Nueva misión aceptada ⚡

Recibí tu carta en el lobby del taller y todo el clan de elfos celebró el mensaje. Muchas gracias por compartir tus deseos conmigo; ya guardamos tu partida en el checkpoint dorado de esta Navidad.

Rodolfo está calibrando el minimapa aéreo y el trineo trae turbo listo para aterrizar en ${ciudad}. ¡Nos vemos en el evento de Nochebuena, crack!`,
  ],

  britanico: [
    ({ nombre, ciudad }) =>
      `¡Cheerio, estimado/a ${nombre}, hasta la distinguida ciudad de ${ciudad}!

Ha sido absolutamente espléndido recibir su misiva en el Servicio Postal Real del Polo Norte. Justo durante el té de las cinco, los elfos del Royal Workshop me entregaron su carta sobre bandeja de plata y quedamos encantados con su cortesía.

Le agradezco profundamente por escribir. Rodolfo ya pule su nariz cual faro en la niebla londinense y el trineo real partirá con puntualidad británica rumbo a ${ciudad}. ¡Le deseo unas fiestas verdaderamente memorables!`,
    ({ nombre, ciudad }) =>
      `Distinguido/a ${nombre} de ${ciudad}: ¡Un saludo muy cordial!

Qué detalle tan encantador recibir su carta esta temporada. Los elfos mayordomos la archivaron con lacre real mientras preparábamos galletas de mantequilla y té caliente junto a la chimenea del Polo Norte.

Muchísimas gracias por sus palabras. El trineo ya tiene ruta aprobada hacia ${ciudad} y Rodolfo liderará el vuelo con impecable elegancia. ¡Splendid Christmas para usted y los suyos!`,
  ],

  negro: [
    ({ nombre, ciudad }) =>
      `Estimado/a ${nombre}, un saludo exclusivo hasta ${ciudad}.

Tu carta llegó esta medianoche a la oficina privada del Polo Norte y fue recibida con total distinción. Agradezco sinceramente tu mensaje; el equipo de elfos artesanos ya trabaja en silencio y con precisión impecable para cuidar cada detalle.

El trineo negro mate está listo para surcar el cielo invernal y Rodolfo iluminará la ruta hacia ${ciudad} con un destello inconfundible. Que esta Navidad brille con elegancia, calma y grandes logros para ti.`,
    ({ nombre, ciudad }) =>
      `Para ${nombre}, en ${ciudad}: correspondencia de gala confirmada.

Gracias por escribir con tanta autenticidad. Entre luces doradas y nieve nocturna, los elfos del taller seleccionaron tu carta para la colección privada de deseos de este año.

Muy pronto el trineo despegará bajo las estrellas rumbo a ${ciudad}, guiado por Rodolfo en una travesía impecable. Te envío mis mejores deseos para una Navidad sobria, luminosa e inolvidable.`,
  ],

  pirata: [
    ({ nombre, ciudad }) =>
      `¡Ahoy, grumete ${nombre} allá en el puerto de ${ciudad}! 🏴‍☠️

¡Por las barbas nevadas del Polo Norte, qué gran carta llegó en botella hasta mi camarote! Mil gracias por escribirme; toda mi tripulación de elfos bucaneros alzó sus tazas de chocolate caliente al leer tus deseos.

Ya tracé la "X" dorada sobre ${ciudad} en mi mapa del tesoro. Rodolfo va en el puesto de vigía iluminando la tormenta de nieve y el barco-trineo zarpará a toda vela hacia tu tejado. ¡Viento en popa y Feliz Navidad!`,
    ({ nombre, ciudad }) =>
      `¡A toda vela hacia ${ciudad}, valiente ${nombre}!

Tu carta valió más que un cofre de doblones de oro. Te agradezco de corazón por enviarla; los elfos piratas del taller ya están empacando el botín festivo mientras cantan villancicos en cubierta.

El trineo volador tiene las velas listas y Rodolfo guía la brújula directo hacia ${ciudad}. ¡Prepárate para recibir un tesoro de alegría esta Navidad!`,
  ],

  chef: [
    ({ nombre, ciudad }) =>
      `¡Bon appétit navideño, ${nombre}, hasta ${ciudad}! 👨‍🍳

Tu carta llegó con un aroma delicioso a ilusión recién horneada. Muchas gracias por escribirme; mis elfos sous-chefs dejaron por un instante las charolas de galletas de jengibre para celebrar tu mensaje en la cocina del Polo Norte.

Ya estamos preparando la receta secreta de esta Navidad con una pizca de magia y mucho cariño. El trineo llevará el pedido calentito hasta ${ciudad} con Rodolfo al frente del reparto exprés. ¡Que tengas unas fiestas para chuparse los dedos!`,
    ({ nombre, ciudad }) =>
      `¡Saludos desde el horno mágico del Polo Norte hasta ${ciudad}, ${nombre}!

Qué ingrediente tan especial fue leer tu carta hoy. Te agradezco muchísimo por tomarte el tiempo de escribir; los elfos pasteleros anotaron tus deseos en nuestro recetario dorado entre canela, cacao y chispas de nieve.

El trineo ya está listo para servir alegría a domicilio en ${ciudad}, guiado por el brillo inconfundible de Rodolfo. ¡Felices y deliciosas fiestas!`,
  ],
};

/**
 * Genera la respuesta postal de Santa según la temática elegida.
 *
 * Nota de arquitectura: esta función es asíncrona para que en el futuro
 * pueda reemplazarse fácilmente por una llamada a un modelo de IA
 * (por ejemplo, Vertex AI / Gemini) sin cambiar el contrato de la API.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
  tema = "clasico",
}: CartaInput): Promise<string> {
  const temaSeguro: SantaThemeId = isValidSantaTheme(tema) ? tema : "clasico";
  const plantillas = PLANTILLAS_POR_TEMA[temaSeguro];
  const semilla =
    (nombre.length + ciudad.length + carta.length + Date.now()) %
    plantillas.length;
  return plantillas[semilla]({ nombre, ciudad, carta });
}

export function elegirSelloPostal(tema: SantaThemeId = "clasico"): string {
  const sellos = SELLOS_POR_TEMA[tema] ?? SELLOS_POR_TEMA.clasico;
  const indice = Math.floor(Math.random() * sellos.length);
  return sellos[indice];
}

export function obtenerFirmaSanta(tema: SantaThemeId = "clasico"): string {
  return FIRMAS_POR_TEMA[tema] ?? FIRMAS_POR_TEMA.clasico;
}

// Almacenamiento en memoria compartido en el proceso del servidor
// (anclado a globalThis para conservarse entre recargas HMR en desarrollo).
const globalForSanta = globalThis as unknown as {
  __santaCartasStore?: CartaRegistro[];
};

function getStore(): CartaRegistro[] {
  if (!globalForSanta.__santaCartasStore) {
    globalForSanta.__santaCartasStore = [];
  }
  return globalForSanta.__santaCartasStore;
}

export function guardarCarta(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
  tema?: SantaThemeId;
  respuesta: string;
  sello?: string;
}): CartaRegistro {
  const temaSeguro: SantaThemeId = isValidSantaTheme(datos.tema)
    ? datos.tema
    : "clasico";

  const registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    tema: temaSeguro,
    respuesta: datos.respuesta,
    sello: datos.sello ?? elegirSelloPostal(temaSeguro),
    firma: obtenerFirmaSanta(temaSeguro),
    creadaEn: new Date().toISOString(),
  };

  const store = getStore();
  store.unshift(registro);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }

  return registro;
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...getStore()];
}
