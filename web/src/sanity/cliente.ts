/**
 * Lectura del contenido publicado en Sanity durante la compilación.
 * El dataset es público para lectura, así que no hace falta token: solo se leen
 * documentos publicados (los borradores de Paula no salen en la web).
 *
 * Sin SANITY_PROJECT_ID la web usa los archivos de src/data/ (útil sin conexión
 * y en los tests).
 */
const leer = (nombre: string): string | undefined =>
  (import.meta.env as Record<string, string | undefined>)?.[nombre] ?? process.env[nombre] ?? undefined;

const projectId = leer('SANITY_PROJECT_ID');
const dataset = leer('SANITY_DATASET') || 'production';
const VERSION_API = '2025-02-19';

export const sanityActivo = Boolean(projectId);

/** Proyecto y dataset activos (para las direcciones de las imágenes). */
export const origenSanity = { projectId, dataset };

/** Ejecuta una consulta GROQ y devuelve su resultado. */
export async function consultar<T>(consulta: string, params: Record<string, unknown> = {}): Promise<T> {
  if (!projectId) throw new Error('Falta SANITY_PROJECT_ID.');
  const url = new URL(`https://${projectId}.api.sanity.io/v${VERSION_API}/data/query/${dataset}`);
  url.searchParams.set('query', consulta);
  url.searchParams.set('perspective', 'published');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`Sanity respondió ${respuesta.status}: ${(await respuesta.text()).slice(0, 300)}`);
  }
  return ((await respuesta.json()) as { result: T }).result;
}

/** Quita lo propio de Sanity (`_key`, `_type`…) y los valores vacíos (null). */
export function limpiar<T = unknown>(valor: unknown): T {
  if (Array.isArray(valor)) return valor.map((v) => limpiar(v)) as T;
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(
      Object.entries(valor)
        .filter(([k, v]) => !k.startsWith('_') && v !== null && v !== undefined)
        .map(([k, v]) => [k, limpiar(v)]),
    ) as T;
  }
  return valor as T;
}
