# La Correspondencia de Santa 🎅✉️

Aplicación web construida con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Gemini en Vertex AI (`@google/genai`)** y **Cloud Firestore**, desplegada en **Google Cloud Run** como parte del reto *12 Días de Gemini*.

## Datos de entrega (Día 12)
- **URL en producción:** https://correspondencia-santa-90330899457.us-central1.run.app
- **Proyecto de Google Cloud:** `gdp-event-yqciiz` (`us-central1`)
- **Servicio de datos:** Cloud Firestore (edición Standard, modo Native, base `(default)`, colección `cartas`)
- **Modelo IA:** `gemini-3.8-flash` mediante `@google/genai` con `vertexai: true` (autenticado con IAM / ADC, sin API keys)

## `SANTA_SYSTEM_PROMPT`
```text
Eres Santa Claus del Polo Norte: cálido, ingenioso, entrañable y festivo.
Responde personalmente a la carta del remitente mencionando su nombre, su ciudad y respondiendo de forma específica a lo que escribió en su carta.
Incluye de forma natural a los elfos, a Rodolfo o al trineo.
Responde en el mismo idioma de la carta, en máximo 3 párrafos cortos, sin usar Markdown ni asteriscos, y sin incluir una firma al final (la postal ya muestra tu firma aparte).
```

## Funcionalidades principales
- **7 Santas temáticos** seleccionables desde cuadros suspendidos (*Clásico, Influencer, Gamer, Británico, Negro, Pirata y Chef*) sin movimiento de layout al cambiar de tema.
- **Formulario responsivo** con 8 sugerencias rápidas, validación de campos y límite de 500 caracteres.
- **Respuestas con Gemini (Vertex AI)** con respaldo automático a plantillas locales si el modelo no responde.
- **Memoria real con Cloud Firestore:** guarda cada carta en `POST /api/carta` (`createdAt` asignado por el servidor con `FieldValue.serverTimestamp()`) y muestra el historial real de las últimas 20 cartas en `GET /api/cartas` (`force-dynamic`).

## Correr en local
```bash
npm install
gcloud auth application-default login
gcloud auth application-default set-quota-project gdp-event-yqciiz
npm run dev
```

## Desplegar en Google Cloud Run
```bash
gcloud run deploy correspondencia-santa --source . --region us-central1 --allow-unauthenticated --update-env-vars GOOGLE_CLOUD_PROJECT=gdp-event-yqciiz
```
