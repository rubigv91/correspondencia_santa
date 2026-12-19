"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Snowfall } from "@/components/Snowfall";
import {
  MAX_CARTA_LENGTH,
  type CartaRegistro,
  type SantaThemeId,
} from "@/lib/santa";
import { SANTA_THEMES, SANTA_THEME_MAP } from "@/lib/santaThemes";

type PestanaBuzon = "postal" | "recientes";

const SUGERENCIAS_RAPIDAS: { etiqueta: string; texto: string }[] = [
  {
    etiqueta: "🐶 Quiero un perro",
    texto:
      "¡Hola Santa! Este año mi mayor deseo es adoptar o recibir un perrito súper tierno para cuidarlo y salir a pasear juntos.",
  },
  {
    etiqueta: "💻 Quiero aprender a programar",
    texto:
      "Querido Santa, este año quiero aprender a programar, crear mis propias apps y desplegar proyectos increíbles en la nube.",
  },
  {
    etiqueta: "🎥 Setup creativo",
    texto:
      "¡Hola Santa! Me encantaría mejorar mi setup con un aro de luz y un buen micrófono para grabar videos y cumplir mis metas.",
  },
  {
    etiqueta: "✈️ Un viaje especial",
    texto:
      "Querido Santa, para el próximo año deseo un viaje inolvidable con mi familia o amigos lleno de paisajes increíbles.",
  },
  {
    etiqueta: "✨ Paz y salud",
    texto:
      "Santa, este año te pido mucha salud, paz mental, gente bonita a mi alrededor y éxitos en todos mis proyectos.",
  },
  {
    etiqueta: "🎁 Regalo sorpresa",
    texto:
      "¡Hola Santa! Me esforcé muchísimo todo el año y me haría mucha ilusión encontrar una sorpresa especial bajo el árbol.",
  },
  {
    etiqueta: "🙏 Gracias por el año",
    texto:
      "Querido Santa, te escribo para agradecer todo lo bueno de este año y mandarles un abrazo enorme a ti y a los elfos.",
  },
  {
    etiqueta: "🦌 Saludo a Rodolfo",
    texto:
      "¡Santa! Por favor dale un saludo gigante a Rodolfo y a los renos de mi parte. ¡Dejaré galletas recién horneadas junto al árbol!",
  },
];

interface CartaApiReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  personalidad?: SantaThemeId;
  createdAt?: string | null;
}

function formatearFecha(iso?: string | null): string {
  if (!iso) return "Recién llegada";
  try {
    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [temaActivo, setTemaActivo] = useState<SantaThemeId>("clasico");
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pestana, setPestana] = useState<PestanaBuzon>("postal");
  const [postalActiva, setPostalActiva] = useState<CartaRegistro | null>(null);

  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  const tema = SANTA_THEME_MAP[temaActivo];
  const c = tema.classes;

  const cargarCartasRecientes = useCallback(async () => {
    try {
      setCargandoRecientes(true);
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaApiReciente[] };
      if (Array.isArray(data.cartas)) {
        const normalizadas: CartaRegistro[] = data.cartas.map((item) => {
          const temaItem: SantaThemeId =
            item.personalidad && SANTA_THEME_MAP[item.personalidad]
              ? item.personalidad
              : "clasico";
          return {
            id: item.id,
            nombre: item.nombre || "Anónimo",
            ciudad: item.ciudad || "",
            carta: "",
            tema: temaItem,
            respuesta: item.respuesta || "",
            sello: `Santa ${SANTA_THEME_MAP[temaItem].nombreCorto}`,
            firma: `Santa Claus, Polo Norte`,
            creadaEn: item.createdAt ?? "",
          };
        });
        setCartasRecientes(normalizadas);
      }
    } catch {
      // Silencioso en carga inicial; se puede reintentar en la pestaña.
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  const aplicarSugerencia = (textoSugerido: string) => {
    setError(null);
    setCarta(textoSugerido.slice(0, MAX_CARTA_LENGTH));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Completa tu nombre, tu ciudad y tu carta para Santa antes de enviarla."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(`Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`);
      return;
    }

    setEnviando(true);
    setPestana("postal");

    const inicio = Date.now();
    try {
      const response = await fetch("/api/carta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
          tema: temaActivo,
        }),
      });

      const data = (await response.json()) as {
        respuesta?: string;
        carta?: CartaRegistro;
        error?: string;
      };

      const transcurrido = Date.now() - inicio;
      if (transcurrido < 650) {
        await new Promise((resolve) => setTimeout(resolve, 650 - transcurrido));
      }

      if (!response.ok || (!data.respuesta && !data.carta)) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Inténtalo de nuevo."
        );
        return;
      }

      const postalRecibida: CartaRegistro = data.carta
        ? {
            ...data.carta,
            respuesta: data.respuesta ?? data.carta.respuesta,
          }
        : {
            id: crypto.randomUUID(),
            nombre: nombreLimpio,
            ciudad: ciudadLimpia,
            carta: cartaLimpia,
            tema: temaActivo,
            respuesta: data.respuesta ?? "",
            sello: "Correo del Polo Norte",
            firma: "Santa Claus, Polo Norte",
            creadaEn: new Date().toISOString(),
          };

      setPostalActiva(postalRecibida);
      setCartasRecientes((prev) => [postalRecibida, ...prev]);
      setCarta("");
    } catch {
      setError(
        "Hubo un problema de conexión con el Polo Norte. Inténtalo de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  };

  const abrirPostalDeLista = (registro: CartaRegistro) => {
    setPostalActiva(registro);
    if (registro.tema && SANTA_THEME_MAP[registro.tema]) {
      setTemaActivo(registro.tema);
    }
    setPestana("postal");
  };

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;
  const totalCartas = cartasRecientes.length;
  const temaPostal =
    postalActiva?.tema && SANTA_THEME_MAP[postalActiva.tema]
      ? SANTA_THEME_MAP[postalActiva.tema]
      : tema;

  return (
    <div
      data-santa-theme={temaActivo}
      className="santa-shell relative min-h-screen flex flex-col"
    >
      <Snowfall />

      {/* Encabezado fijo en altura y estructura: solo cambian colores, formas y textos */}
      <header
        className={`relative z-10 border-b-4 shadow-xl transition-colors duration-300 ${c.headerBg}`}
      >
        <div className={`h-1.5 w-full ${c.topBar}`} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-7 sm:pb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <div
                className={`p-[3px] rounded-full shrink-0 shadow-lg transition-colors duration-300 ${c.avatarRing}`}
              >
                <div
                  className={`h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-full border-2 flex items-center justify-center text-3xl sm:text-4xl transition-colors duration-300 ${c.avatarBg}`}
                >
                  <span aria-hidden="true">{tema.icono}</span>
                </div>
              </div>

              <div className="min-w-0">
                <div
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold uppercase tracking-wider mb-2 max-w-full truncate transition-colors duration-300 ${c.badge}`}
                >
                  <span className="truncate">{tema.badgeHeader}</span>
                </div>
                <h1
                  className={`text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight ${c.headerTitle}`}
                >
                  La Correspondencia de Santa
                </h1>
                <p
                  className={`mt-1 text-sm sm:text-base max-w-2xl line-clamp-1 ${c.headerSub}`}
                >
                  {tema.subtituloHeader}
                </p>
              </div>
            </div>

            {/* Contador visible de cartas recibidas */}
            <div className="flex items-center self-start md:self-auto shrink-0">
              <div
                aria-live="polite"
                className={`santa-card border-2 px-4 py-3 shadow-lg flex items-center gap-3.5 ${c.counterBox}`}
              >
                <div
                  className={`santa-input h-11 w-11 border flex items-center justify-center text-xl shrink-0 ${c.counterIcon}`}
                  aria-hidden="true"
                >
                  💌
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`text-2xl sm:text-3xl font-extrabold tabular-nums leading-none ${c.counterNumber}`}
                    >
                      {totalCartas}
                    </span>
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <p className={`text-xs font-semibold mt-1 whitespace-nowrap ${c.counterLabel}`}>
                    {totalCartas === 1
                      ? "Carta recibida por Santa"
                      : "Cartas recibidas por Santa"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Cuadros suspendidos entre el encabezado y el contenido principal */}
      <nav
        aria-label="Selector de Santas temáticos"
        className="relative z-20 -mt-9 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
          {SANTA_THEMES.map((item) => {
            const activo = item.id === temaActivo;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={activo}
                onClick={() => setTemaActivo(item.id)}
                className={`santa-dock-item h-[74px] border-2 px-2.5 py-2 flex flex-col items-center justify-center text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  activo ? c.dockCardActive : c.dockCardIdle
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {item.icono}
                </span>
                <span className="mt-1 text-xs font-extrabold leading-tight truncate w-full">
                  Santa {item.nombreCorto}
                </span>
                <span
                  className={`mt-0.5 text-[10px] font-bold uppercase tracking-wider leading-none truncate w-full ${
                    activo ? c.dockLabelActive : c.dockLabelIdle
                  }`}
                >
                  {item.etiqueta}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Contenido principal en dos paneles con geometría fija */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Panel Izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className={`santa-card lg:col-span-5 backdrop-blur-md shadow-2xl border-2 p-5 sm:p-7 ${c.panelBg}`}
          >
            <div
              className={`flex items-center justify-between gap-2 pb-4 border-b ${c.panelDivider}`}
            >
              <div className="min-w-0">
                <h2
                  id="titulo-formulario"
                  className={`text-xl sm:text-2xl font-extrabold leading-tight truncate ${c.panelTitle}`}
                >
                  {tema.tituloFormulario}
                </h2>
                <p className={`text-sm mt-0.5 truncate ${c.panelSub}`}>
                  {tema.subtituloFormulario}
                </p>
              </div>
              <span
                className={`santa-input inline-flex h-10 w-10 items-center justify-center border-2 text-lg shrink-0 shadow-xs ${c.panelIconBox}`}
                aria-hidden="true"
              >
                {tema.iconoFormulario}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="nombre"
                  className={`block text-sm font-semibold mb-1.5 ${c.label}`}
                >
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="given-name"
                  required
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. Ilse"
                  disabled={enviando}
                  className={`santa-input w-full border-2 px-3.5 py-2.5 text-base focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${c.input}`}
                />
              </div>

              <div>
                <label
                  htmlFor="ciudad"
                  className={`block text-sm font-semibold mb-1.5 ${c.label}`}
                >
                  Tu ciudad
                </label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={ciudad}
                  onChange={(e) => {
                    setCiudad(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. Ciudad de México"
                  disabled={enviando}
                  className={`santa-input w-full border-2 px-3.5 py-2.5 text-base focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${c.input}`}
                />
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wider mb-2 ${c.chipTitle}`}
                >
                  Sugerencias rápidas para tu carta
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia.etiqueta}
                      type="button"
                      disabled={enviando}
                      onClick={() => aplicarSugerencia(sugerencia.texto)}
                      className={`santa-chip border px-3 py-1.5 text-xs font-semibold focus:outline-none disabled:opacity-50 cursor-pointer ${c.chip}`}
                    >
                      {sugerencia.etiqueta}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <label
                    htmlFor="carta"
                    className={`block text-sm font-semibold ${c.label}`}
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      caracteresRestantes <= 40 ? c.charCountWarn : c.charCount
                    }`}
                    aria-live="polite"
                  >
                    {carta.length} / {MAX_CARTA_LENGTH}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  rows={5}
                  required
                  maxLength={MAX_CARTA_LENGTH}
                  value={carta}
                  onChange={(e) => {
                    setCarta(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={tema.placeholderCarta}
                  disabled={enviando}
                  className={`santa-input w-full border-2 px-3.5 py-2.5 text-base leading-relaxed focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed resize-y ${c.input}`}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className={`santa-input border-2 px-3.5 py-2.5 text-sm font-medium ${c.errorBox}`}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className={`santa-btn w-full border-2 font-bold text-base px-5 py-3.5 shadow-lg hover:brightness-110 focus:outline-none disabled:opacity-65 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer ${c.submitBtn}`}
              >
                {enviando ? (
                  <>
                    <span
                      className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
                      aria-hidden="true"
                    />
                    <span>Enviando al Polo Norte...</span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">🛷</span>
                    <span>{tema.textoBoton}</span>
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Panel Derecho: Buzón postal navideño */}
          <section
            aria-label="Buzón postal navideño"
            className={`santa-card lg:col-span-7 backdrop-blur-md shadow-2xl border-2 overflow-hidden ${c.panelBg}`}
          >
            {/* Cabecera del buzón con pestañas */}
            <div className={`px-4 sm:px-6 pt-4 pb-0 border-b-2 ${c.mailboxHeader}`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-lg shrink-0" aria-hidden="true">
                    📮
                  </span>
                  <h2
                    className={`text-lg sm:text-xl font-extrabold tracking-tight truncate ${c.mailboxTitle}`}
                  >
                    {tema.tituloBuzon}
                  </h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold shrink-0 ${c.mailboxPill}`}
                >
                  <span>{totalCartas} en el buzón</span>
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Vistas del buzón postal"
                className="flex gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pestana === "postal"}
                  onClick={() => setPestana("postal")}
                  className={`px-4 py-2.5 text-sm font-bold rounded-t-xl border-t-2 border-x-2 transition cursor-pointer ${
                    pestana === "postal" ? c.tabActive : c.tabIdle
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pestana === "recientes"}
                  onClick={() => setPestana("recientes")}
                  className={`px-4 py-2.5 text-sm font-bold rounded-t-xl border-t-2 border-x-2 transition inline-flex items-center gap-2 cursor-pointer ${
                    pestana === "recientes" ? c.tabActive : c.tabIdle
                  }`}
                >
                  <span>Cartas recientes</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-extrabold tabular-nums ${
                      pestana === "recientes"
                        ? c.tabBadgeActive
                        : c.tabBadgeIdle
                    }`}
                  >
                    {totalCartas}
                  </span>
                </button>
              </div>
            </div>

            {/* Contenido de pestañas */}
            <div className="p-5 sm:p-7">
              {pestana === "postal" ? (
                <div role="tabpanel" aria-label="Postal de Santa">
                  {enviando ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`santa-card border-2 border-dashed px-6 py-14 text-center ${c.emptyBox}`}
                    >
                      <div
                        className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 text-3xl shadow-md animate-float-slow ${c.emptyIcon}`}
                        aria-hidden="true"
                      >
                        🧝
                      </div>
                      <p
                        className={`text-xl sm:text-2xl font-extrabold ${c.emptyTitle}`}
                      >
                        Los elfos están entregando tu carta...
                      </p>
                      <p
                        className={`mt-2 text-sm max-w-md mx-auto ${c.emptyText}`}
                      >
                        {tema.textoCargaDetalle}
                      </p>
                      <div
                        className="mt-5 flex justify-center gap-1.5"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-bounce [animation-delay:-0.2s]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.1s]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-bounce" />
                      </div>
                    </div>
                  ) : postalActiva ? (
                    <article className="stamp-postcard shadow-2xl">
                      <div className="postcard-paper rounded-sm p-5 sm:p-7 border border-amber-500/40 text-[#18181b]">
                        {/* Encabezado de la postal con sello y matasellos */}
                        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b-2 border-dashed border-slate-300">
                          <div>
                            <p
                              className={`text-xs font-extrabold uppercase tracking-wider ${temaPostal.classes.postcardAccent}`}
                            >
                              {temaPostal.etiquetaPostcard}
                            </p>
                            <h3 className="font-serif-holiday text-2xl font-bold text-[#18181b] mt-1">
                              Para: {postalActiva.nombre}
                            </h3>
                            <p className="text-sm font-semibold text-slate-600">
                              Destino: {postalActiva.ciudad}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="hidden sm:flex h-16 w-16 rounded-full border-2 border-dashed border-slate-500/70 flex-col items-center justify-center text-center p-1 -rotate-12 bg-amber-50/70">
                              <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-700">
                                Polo Norte
                              </span>
                              <span className="text-[9px] font-semibold text-slate-800 leading-tight mt-0.5">
                                {formatearFecha(postalActiva.creadaEn)}
                              </span>
                            </div>

                            <div className="rounded-md border-2 border-dashed border-slate-700 bg-white px-3 py-2 text-center shadow-xs">
                              <span
                                className="block text-2xl leading-none"
                                aria-hidden="true"
                              >
                                {temaPostal.icono}
                              </span>
                              <span
                                className={`block mt-1 text-[10px] font-extrabold uppercase tracking-wider ${temaPostal.classes.postcardAccent}`}
                              >
                                {postalActiva.sello}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Mensaje manuscrito de Santa */}
                        <div className="mt-5 font-handwriting text-[23px] sm:text-[26px] leading-[32px] font-semibold text-[#18181b] whitespace-pre-line">
                          {postalActiva.respuesta}
                        </div>

                        {/* Firma manuscrita */}
                        <div className="mt-6 pt-4 border-t border-slate-300/80 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-wider font-bold text-slate-500">
                              {temaPostal.despedidaFirma}
                            </p>
                            <p
                              className={`font-handwriting text-3xl sm:text-4xl font-bold mt-0.5 ${temaPostal.classes.postcardAccent}`}
                            >
                              {postalActiva.firma || "Santa Claus, Polo Norte"}
                            </p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold self-start sm:self-auto ${temaPostal.classes.postcardBadge}`}
                          >
                            {temaPostal.selloFinal}
                          </span>
                        </div>

                        {/* Copia de la carta enviada (visible cuando está en la sesión actual) */}
                        {postalActiva.carta && (
                          <div className="mt-5 rounded-xl bg-amber-50/80 border border-amber-900/15 p-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Tu carta enviada • Santa {temaPostal.nombreCorto}
                            </p>
                            <p className="text-sm text-slate-800 whitespace-pre-line break-words">
                              “{postalActiva.carta}”
                            </p>
                          </div>
                        )}
                      </div>
                    </article>
                  ) : (
                    <div
                      className={`santa-card border-2 border-dashed px-6 py-12 text-center ${c.emptyBox}`}
                    >
                      <div
                        className={`santa-input mx-auto mb-4 flex h-16 w-16 items-center justify-center border-2 text-3xl ${c.emptyIcon}`}
                        aria-hidden="true"
                      >
                        {tema.icono}
                      </div>
                      <h3
                        className={`text-xl sm:text-2xl font-extrabold ${c.emptyTitle}`}
                      >
                        Tu postal de Santa {tema.nombreCorto} aparecerá aquí
                      </h3>
                      <p
                        className={`mt-2 text-sm sm:text-base max-w-md mx-auto ${c.emptyText}`}
                      >
                        Elige arriba cualquiera de los 7 Santas temáticos, escribe tu
                        carta en el panel izquierdo y recibe una postal con su estilo.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div role="tabpanel" aria-label="Cartas recientes">
                  <div className="flex items-center justify-between mb-4">
                    <p className={`text-sm ${c.panelSub}`}>
                      Guardadas en Firestore:{" "}
                      <strong>{totalCartas}</strong>{" "}
                      {totalCartas === 1 ? "carta reciente" : "cartas recientes"}.
                    </p>
                    <button
                      type="button"
                      onClick={() => void cargarCartasRecientes()}
                      disabled={cargandoRecientes}
                      className={`santa-input border-2 px-3 py-1.5 text-xs font-bold disabled:opacity-50 cursor-pointer ${c.refreshBtn}`}
                    >
                      {cargandoRecientes ? "Actualizando..." : "Actualizar"}
                    </button>
                  </div>

                  {cargandoRecientes && cartasRecientes.length === 0 ? (
                    <p className={`py-10 text-center text-sm ${c.panelSub}`}>
                      Abriendo el buzón del Polo Norte...
                    </p>
                  ) : cartasRecientes.length === 0 ? (
                    <div
                      className={`santa-card border-2 border-dashed px-6 py-10 text-center ${c.emptyBox}`}
                    >
                      <p className={`text-xl font-extrabold ${c.emptyTitle}`}>
                        Aún no hay cartas en el buzón
                      </p>
                      <p className={`mt-1.5 text-sm ${c.emptyText}`}>
                        ¡Sé la primera persona en escribirle a Santa {tema.nombreCorto}!
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {cartasRecientes.map((item) => {
                        const esActiva = postalActiva?.id === item.id;
                        const itemTheme =
                          item.tema && SANTA_THEME_MAP[item.tema]
                            ? SANTA_THEME_MAP[item.tema]
                            : SANTA_THEME_MAP.clasico;
                        return (
                          <li
                            key={item.id}
                            className={`santa-input border-2 p-4 ${
                              esActiva ? c.listItemActive : c.listItemIdle
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <p className={`font-bold ${c.listName}`}>
                                  {item.nombre}{" "}
                                  <span className={`font-normal ${c.listMeta}`}>
                                    • {item.ciudad}
                                  </span>
                                </p>
                                <p className={`text-xs mt-0.5 ${c.listMeta}`}>
                                  {itemTheme.icono} Santa {itemTheme.nombreCorto} •{" "}
                                  {formatearFecha(item.creadaEn)} • {item.sello}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => abrirPostalDeLista(item)}
                                className={`santa-input px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${c.listBtn}`}
                              >
                                Ver postal
                              </button>
                            </div>
                            <p
                              className={`mt-2.5 text-sm line-clamp-2 break-words ${c.listExcerpt}`}
                            >
                              “{item.carta || item.respuesta}”
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Pie de página */}
      <footer
        className={`relative z-10 border-t-2 py-4 text-center text-xs font-medium ${c.footer}`}
      >
        La Correspondencia de Santa • Santa {tema.nombreCorto} • Next.js +
        TypeScript + Tailwind CSS en Google Cloud Run
      </footer>
    </div>
  );
}
