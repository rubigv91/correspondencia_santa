import { Firestore } from "@google-cloud/firestore";

let dbInstance: Firestore | null = null;

/**
 * Inicializa Cloud Firestore de forma perezosa (solo en tiempo de ejecución
 * en el servidor) usando Application Default Credentials (ADC / IAM),
 * sin API keys ni archivos JSON de credenciales.
 */
export function getFirestore(): Firestore {
  if (!dbInstance) {
    dbInstance = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || undefined,
    });
  }
  return dbInstance;
}
