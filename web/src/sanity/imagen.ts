/**
 * Fotos de Sanity → direcciones del CDN (https://www.sanity.io/docs/apis-and-sdks/image-urls).
 * - El recorte que haga Paula en el panel se aplica con `rect`.
 * - El punto importante («hotspot») se respeta con `object-position` al recortar en CSS.
 * - Se sirven en WebP/AVIF cuando el navegador los admite (`auto=format`).
 */
import type { Imagen } from '../lib/imagen';
import { origenSanity } from './cliente';

type Crudo = Record<string, any>;

const ANCHOS = [480, 800, 1200, 1600];
const PATRON = /^image-([a-zA-Z0-9]+)-(\d+)x(\d+)-(\w+)$/;

const esImagen = (v: unknown): v is Crudo =>
  Boolean(v && typeof v === 'object' && typeof (v as Crudo).asset?._ref === 'string' && (v as Crudo).asset._ref.startsWith('image-'));

/** Convierte una foto de Sanity en direcciones del CDN. */
export function aImagen(foto: Crudo): Imagen | undefined {
  const m = PATRON.exec(foto.asset?._ref ?? '');
  if (!m) return undefined;
  const [, id, w, h, ext] = m;
  const ancho = Number(w);
  const alto = Number(h);
  const base = `https://cdn.sanity.io/images/${origenSanity.projectId}/${origenSanity.dataset}/${id}-${ancho}x${alto}.${ext}`;

  const c = { top: 0, bottom: 0, left: 0, right: 0, ...foto.crop };
  const recorte = {
    x: Math.round(c.left * ancho),
    y: Math.round(c.top * alto),
    w: Math.round((1 - c.left - c.right) * ancho),
    h: Math.round((1 - c.top - c.bottom) * alto),
  };
  const recortada = recorte.w < ancho || recorte.h < alto;
  const url = (w: number) => {
    const q = new URLSearchParams();
    if (recortada) q.set('rect', `${recorte.x},${recorte.y},${recorte.w},${recorte.h}`);
    q.set('w', String(w));
    q.set('auto', 'format');
    q.set('q', '80');
    return `${base}?${q}`;
  };
  const anchos = [...ANCHOS.filter((a) => a < recorte.w), Math.min(recorte.w, ANCHOS.at(-1)!)];

  // Punto importante relativo a la parte recortada, en porcentaje.
  const hs = foto.hotspot;
  const pct = (v: number, ini: number, tam: number) => Math.min(100, Math.max(0, ((v - ini) / tam) * 100)).toFixed(1);
  const posicion = hs
    ? `${pct(hs.x, c.left, 1 - c.left - c.right)}% ${pct(hs.y, c.top, 1 - c.top - c.bottom)}%`
    : '50% 50%';

  return {
    src: url(1200 > recorte.w ? recorte.w : 1200),
    srcset: [...new Set(anchos)].map((a) => `${url(a)} ${a}w`).join(', '),
    ancho: recorte.w,
    alto: recorte.h,
    posicion,
    ...(foto.alt && { alt: foto.alt }),
    ...(foto.altEn && { altEn: foto.altEn }),
  };
}

/**
 * Recorre un documento y cambia cada foto por su `Imagen`. Hay que hacerlo antes de
 * `limpiar`, que quita las claves con «_» (entre ellas la referencia al archivo).
 */
export function prepararImagenes<T>(valor: T): T {
  if (Array.isArray(valor)) return valor.map((v) => prepararImagenes(v)) as T;
  if (esImagen(valor)) return aImagen(valor) as T;
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, prepararImagenes(v)])) as T;
  }
  return valor;
}
