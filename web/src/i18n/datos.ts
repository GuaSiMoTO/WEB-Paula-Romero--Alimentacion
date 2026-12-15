/**
 * Contenido editable por idioma.
 * - site, planes y faq: con SANITY_PROJECT_ID, de los documentos únicos de Sanity
 *   (src/sanity/unicos.ts); sin él, un archivo por idioma (src/data/*.json y
 *   src/data/en/*.json). El menú (`nav`) siempre sale de los archivos.
 * - Recursos, ediciones de Move Space y testimonios: un solo archivo por elemento,
 *   con un bloque opcional «en» que sustituye los textos en inglés.
 */
import siteEs from '../data/site.json';
import siteEn from '../data/en/site.json';
import planesEs from '../data/planes.json';
import planesEn from '../data/en/planes.json';
import faqEs from '../data/faq.json';
import faqEn from '../data/en/faq.json';
import type { Idioma } from './rutas';
import type { Planes } from '../lib/planes';
import type { FotosWeb } from '../lib/imagen';

export type { Plan, PlanId, Planes, Prestacion } from '../lib/planes';
import { sanityActivo } from '../sanity/cliente';
import { cargarUnicos } from '../sanity/unicos';

export type Site = typeof siteEs & { fotos?: FotosWeb };
export type Faq = typeof faqEs;

const sanity = sanityActivo ? await cargarUnicos() : null;

const SITE: Record<Idioma, Site> = sanity
  ? { es: sanity.site('es', siteEs.nav) as Site, en: sanity.site('en', siteEn.nav) as Site }
  : { es: siteEs, en: siteEn };
const PLANES: Record<Idioma, Planes> = sanity
  ? { es: sanity.planes('es') as Planes, en: sanity.planes('en') as Planes }
  : { es: planesEs as Planes, en: planesEn as Planes };
const FAQ: Record<Idioma, Faq> = sanity
  ? { es: sanity.faq('es') as Faq, en: sanity.faq('en') as Faq }
  : { es: faqEs, en: faqEn };

export const datosSite = (idioma: Idioma): Site => SITE[idioma];
export const datosPlanes = (idioma: Idioma): Planes => PLANES[idioma];
export const datosFaq = (idioma: Idioma): Faq => FAQ[idioma];

/** Aplica la traducción «en» de un elemento de colección (si existe) sobre sus datos. */
export function traducido<T extends { en?: Partial<T> }>(datos: T, idioma: Idioma): Omit<T, 'en'> {
  const { en, ...base } = datos;
  return idioma === 'en' && en ? { ...base, ...en } : base;
}
