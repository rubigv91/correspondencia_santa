# SPEC.md — La Correspondencia de Santa

## 1. Objetivo
Construir y publicar en **Google Cloud Run** la aplicación web **"La Correspondencia de Santa"**, donde cualquier persona puede escribir su carta navideña, elegir entre distintos estilos temáticos de Santa y recibir una postal personalizada al instante, además de consultar las cartas recientes recibidas en el servidor.

---

## 2. Stack técnico
- **Framework:** Next.js 15 (App Router) con `output: "standalone"`
- **Lenguaje:** TypeScript (modo estricto)
- **Estilos:** Tailwind CSS v4 + CSS personalizado (borde tipo sello postal, tipografía manuscrita `Caveat`, animación de nieve por GPU)
- **Runtime / Contenedor:** Node.js 22 (`node:22-alpine`), Dockerfile multi-etapa escuchando en `0.0.0.0:8080`
- **IA Generativa:** `@google/genai` configurado con `vertexai: true` (proyecto `gdp-event-yqciiz`, ubicación `global`, modelo `gemini-3.8-flash`, autenticado con ADC / cuenta de servicio sin API keys)
- **Base de datos:** Cloud Firestore (edición Standard, modo Native, base `(default)`, colección `cartas`, SDK `@google-cloud/firestore`)
- **Despliegue:** Google Cloud Run (`us-central1`, proyecto `gdp-event-yqciiz`)

---

## 3. Funcionalidades

### 3.1 Selector de 7 Santas temáticos (cuadros suspendidos)
- Barra de **7 tarjetas flotantes** suspendidas entre el encabezado y los dos paneles:
  1. **Santa Clásico** *(Tradicional)* — rojo oscuro, verde pino, dorado y papel antiguo.
  2. **Santa Influencer** *(Viral • Live)* — estética nocturna `@santaclaus.oficial` con magenta, cian y dorado.
  3. **Santa Gamer** *(Esports • RGB)* — carbón, morado neón, verde gamer y formas angulares.
  4. **Santa Británico** *(Royal Post)* — azul Royal Navy, rojo buzón real, marfil y dorado.
  5. **Santa Negro** *(Noir • Gala)* — obsidiana, grafito y oro champaña minimalista.
  6. **Santa Pirata** *(Recomendado)* — pergamino náutico, madera oscura, turquesa y oro.
  7. **Santa Chef** *(Recomendado)* — crema mantequilla, burdeos horno, verde romero y miel.
- Al cambiar de Santa, **los elementos no cambian de posición ni tamaño**: únicamente cambian colores, formas (`border-radius`/bordes), textos, color de nieve y el estilo de respuesta del backend.

### 3.2 Formulario de cartas
- Diseño responsivo en dos paneles (dos columnas en escritorio, apilado limpio en celular).
- 3 campos validados: **"Tu nombre"**, **"Tu ciudad"** y **"Tu carta para Santa"** (límite de **500 caracteres** con contador en vivo).
- **8 chips de sugerencias rápidas**, incluyendo *"🐶 Quiero un perro"*, *"💻 Quiero aprender a programar"*, *"🎥 Setup creativo"*, *"✈️ Un viaje especial"*, *"✨ Paz y salud"*, *"🎁 Regalo sorpresa"*, *"🙏 Gracias por el año"* y *"🦌 Saludo a Rodolfo"*.
- Botón **"Enviar carta al Polo Norte"** con estado de carga animado: **"Los elfos están entregando tu carta..."**.

### 3.3 Buzón postal navideño y contador
- **Contador visible de cartas recibidas** en el encabezado y en el buzón, actualizado en vivo al cargar y al enviar.
- Pestaña **"Postal de Santa"**: muestra la respuesta en formato de postal real con borde tipo sello postal dentado, matasellos del Polo Norte, estampilla temática, tipografía manuscrita (`Caveat`) y firma del Santa elegido.
- Pestaña **"Cartas recientes"**: consulta `GET /api/carta`, muestra el listado de cartas guardadas en memoria del servidor y permite abrir la postal de cualquiera con su temática original.
- **Animación de nieve en el fondo**: implementada 100% en CSS (`translate3d` en `z-0`, `pointer-events-none`), optimizada para celular (menor densidad en pantallas pequeñas y soporte para `prefers-reduced-motion`).

---

## 4. Estructura de archivos
```text
.
├── Dockerfile                  # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── .dockerignore               # Excluye node_modules, .next, .git, .env*
├── .gcloudignore               # Excluye archivos innecesarios en gcloud run deploy
├── .gitignore                  # Estándar Next.js + .env*
├── SPEC.md                     # Especificación y fuente de verdad del proyecto
├── next.config.ts              # Configuración Next.js (output: "standalone")
├── package.json                # Dependencias y scripts (dev, build, start)
├── postcss.config.mjs          # Plugin @tailwindcss/postcss
├── tsconfig.json               # Configuración TypeScript
├── public/
│   └── favicon.svg             # Ícono postal navideño
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts    # Endpoints GET y POST /api/carta con validación
    │   ├── globals.css         # 7 temas (colores/formas), sello postal y nieve CSS
    │   ├── layout.tsx          # Metadatos y carga de fuentes (Caveat, Playfair, Jakarta)
    │   └── page.tsx            # Interfaz principal en dos paneles + selector suspendido
    ├── components/
    │   └── Snowfall.tsx        # Capa de nieve ligera en el fondo
    └── lib/
        ├── santa.ts            # generarRespuesta() por temática + store en memoria
        └── santaThemes.ts      # Definición de colores, textos y estilos de los 7 Santas
```

---

## 5. Cómo correr en local
```bash
npm install
npm run dev
```
Abre `http://localhost:3000` en tu navegador.

Para probar la compilación de producción:
```bash
npm run build
```

---

## 6. Cómo desplegar en Google Cloud Run
```bash
gcloud config set project gdp-event-yqciiz
gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated --update-env-vars GOOGLE_CLOUD_PROJECT=gdp-event-yqciiz
```
URL pública actual:
- https://correspondencia-santa-90330899457.us-central1.run.app

---

## 7. Decisiones tomadas
- **Respuestas con Gemini vía Vertex AI (sin API keys):** `POST /api/carta` instancia `new GoogleGenAI({ vertexai: true, project, location })` dentro de `POST` usando `GEMINI_MODEL = "gemini-3.8-flash"` (configurable vía `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION` y `GEMINI_MODEL`) y devuelve `{ respuesta, carta, origen }`. Si la llamada a Vertex AI falla, usa las plantillas de `src/lib/santa.ts` como respaldo.
- **Memoria permanente con Cloud Firestore:** `POST /api/carta` guarda cada carta (`nombre`, `ciudad`, `carta`, `respuesta`, `personalidad`, `createdAt` con `FieldValue.serverTimestamp()`) en la colección `cartas`; si falla el guardado, el error se registra en logs pero el usuario igual recibe la respuesta. `GET /api/cartas` (`export const dynamic = "force-dynamic"`) lee las últimas 20 cartas ordenadas por `createdAt desc`.
- **Modo `standalone` en Next.js:** reduce el tamaño final de la imagen Docker y acelera el arranque en frío (*cold start*) en Cloud Run.
- **Sin cambios de geometría entre temas:** todas las temáticas comparten alturas, paddings y grosores de borde idénticos para evitar saltos visuales (*layout shift*).

---

## 8. Pendientes (próximas clases)
- **Clase 3 (Día 10) — Persistencia permanente:** migrar el almacenamiento en memoria hacia **Cloud Firestore** para conservar todas las cartas de forma permanente entre despliegues e instancias.
