/**
 * Colecciones de contenido editable.
 * Con SANITY_PROJECT_ID se leen de Sanity (src/sanity/loaders.ts); sin él, de los
 * archivos de src/data/*. Las dos fuentes dan los mismos ids y datos.
 *
 * Idiomas (ver src/i18n/):
 * - Recetas y textos legales: el original en español en la raíz de su carpeta y la
 *   traducción, con el mismo nombre de archivo, en la subcarpeta en/. `url` fija la
 *   dirección de la versión inglesa (si falta, se usa el nombre del archivo).
 * - Recursos, ediciones y testimonios: un archivo por elemento con un bloque «en»
 *   opcional que traduce sus textos.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sanityActivo } from './sanity/cliente';
import {
  edicionesSanity,
  legalSanity,
  recetasSanity,
  recursosSanity,
  testimoniosSanity,
} from './sanity/loaders';

/** Dirección web de la versión en inglés: minúsculas, números y guiones. */
const url = z.string().regex(/^[a-z0-9-]+$/).optional();

const recetas = defineCollection({
  loader: sanityActivo ? recetasSanity() : glob({ pattern: '**/[^_]*.md', base: './src/data/recetas' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    tipo: z.enum(['Desayuno', 'Comida', 'Cena', 'Snack']),
    minutos: z.number().int().positive(),
    raciones: z.number().int().positive(),
    ingredientes: z.array(z.string()).min(1),
    pasos: z.array(z.string()).min(1),
    fecha: z.coerce.date(),
    destacada: z.boolean().default(false),
    publicada: z.boolean().default(true),
    ejemplo: z.boolean().default(false),
    url,
    /** Foto del plato, solo desde Sanity (src/sanity/imagen.ts). */
    foto: z
      .object({
        src: z.string(),
        srcset: z.string(),
        ancho: z.number(),
        alto: z.number(),
        posicion: z.string(),
        alt: z.string().optional(),
        altEn: z.string().optional(),
      })
      .optional(),
  }),
});

const recursos = defineCollection({
  loader: sanityActivo ? recursosSanity() : glob({ pattern: '**/[^_]*.json', base: './src/data/recursos' }),
  schema: z
    .object({
      titulo: z.string(),
      descripcion: z.string(),
      formato: z.string(),
      acceso: z.enum(['gratis', 'pago']),
      archivo: z.string().optional(),
      precio: z.number().positive().optional(),
      precioEjemplo: z.boolean().default(false),
      orden: z.number().default(100),
      publicado: z.boolean().default(true),
      en: z.object({ titulo: z.string(), descripcion: z.string(), formato: z.string() }).partial().optional(),
    })
    .refine((r) => (r.acceso === 'gratis' ? !!r.archivo : r.precio !== undefined), {
      message: 'Un recurso gratis necesita «archivo»; uno de pago necesita «precio».',
    }),
});

const ediciones = defineCollection({
  loader: sanityActivo ? edicionesSanity() : glob({ pattern: '**/[^_]*.json', base: './src/data/move-space' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date().optional(),
    fechaTexto: z.string().optional(),
    lugar: z.string(),
    descripcion: z.string(),
    plazas: z.number().int().positive().optional(),
    estado: z.enum(['proxima', 'abierta', 'completa', 'celebrada']),
    inscripcion: z.enum(['formulario', 'whatsapp']),
    colaboradores: z.array(z.string()).default([]),
    en: z
      .object({ titulo: z.string(), fechaTexto: z.string(), lugar: z.string(), descripcion: z.string() })
      .partial()
      .optional(),
  }),
});

const testimonios = defineCollection({
  loader: sanityActivo ? testimoniosSanity() : glob({ pattern: '**/[^_]*.json', base: './src/data/testimonios' }),
  schema: z.object({
    texto: z.string(),
    autor: z.string(),
    objetivo: z.string().optional(),
    meses: z.number().int().positive().optional(),
    autorizado: z.boolean(),
    orden: z.number().default(100),
    en: z.object({ texto: z.string(), autor: z.string(), objetivo: z.string() }).partial().optional(),
  }),
});

const legal = defineCollection({
  loader: sanityActivo ? legalSanity() : glob({ pattern: '**/[^_]*.md', base: './src/data/legal' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    orden: z.number(),
    revisado: z.boolean().default(false),
    url,
  }),
});

export const collections = { recetas, recursos, ediciones, testimonios, legal };
