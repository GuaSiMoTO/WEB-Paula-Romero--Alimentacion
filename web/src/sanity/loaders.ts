/**
 * Loaders de las colecciones de Astro que leen de Sanity. Generan las mismas
 * entradas que los archivos de src/data/ (mismos ids y mismos datos), así que
 * el resto de la web no cambia:
 * - recetas y legal: id = dirección en español; la versión inglesa, «en/<id>», con
 *   su dirección propia en `url` (solo si la traducción tiene título y dirección).
 * - recursos, ediciones y testimonios: un elemento con su bloque «en».
 */
import type { Loader } from 'astro/loaders';
import { consultar, limpiar } from './cliente';
import { prepararImagenes } from './imagen';
import { portableTextAHtml, textoAHtml } from './html';

type Entrada = { id: string; data: Record<string, unknown>; html?: string };
type Doc = Record<string, any>;

function loaderSanity(nombre: string, construir: () => Promise<Entrada[]>): Loader {
  return {
    name: `sanity-${nombre}`,
    load: async ({ store, parseData, generateDigest, logger }) => {
      const entradas = await construir();
      store.clear();
      for (const { id, data: bruto, html } of entradas) {
        const data = await parseData({ id, data: bruto });
        store.set({
          id,
          data,
          digest: generateDigest({ data: bruto, html: html ?? '' }),
          ...(html !== undefined && { rendered: { html } }),
        });
      }
      logger.info(`${entradas.length} entradas de «${nombre}» desde Sanity`);
    },
  };
}

/** Sufijo del id de Sanity como id de la entrada (receta-x → x). */
const idDe = (doc: Doc, prefijo: string) => String(doc._id).replace(new RegExp(`^${prefijo}-`), '');

const traducida = (en?: Doc) => Boolean(en?.titulo && en?.slug);

export const recetasSanity = () =>
  loaderSanity('recetas', async () => {
    const docs = await consultar<Doc[]>(`*[_type == "receta" && defined(slug.current)]{
      titulo, "slug": slug.current, descripcion, tipo, minutos, raciones, ingredientes, pasos,
      consejo, fecha, destacada, publicada, ejemplo, foto,
      en{titulo, "slug": slug.current, descripcion, ingredientes, pasos, consejo}
    }`);
    return docs.flatMap((d) => {
      const { slug, consejo, en, ...resto } = limpiar<Doc>(prepararImagenes(d));
      const es: Entrada = { id: slug, data: resto, html: textoAHtml(consejo) };
      if (!traducida(en)) return [es];
      return [
        es,
        {
          id: `en/${slug}`,
          data: {
            ...resto,
            titulo: en.titulo,
            descripcion: en.descripcion ?? resto.descripcion,
            ingredientes: en.ingredientes?.length ? en.ingredientes : resto.ingredientes,
            pasos: en.pasos?.length ? en.pasos : resto.pasos,
            url: en.slug,
          },
          html: textoAHtml(en.consejo),
        },
      ];
    });
  });

export const legalSanity = () =>
  loaderSanity('legal', async () => {
    const docs = await consultar<Doc[]>(`*[_type == "textoLegal" && defined(slug.current)]{
      titulo, "slug": slug.current, descripcion, orden, revisado, contenido,
      en{titulo, "slug": slug.current, descripcion, revisado, contenido}
    }`);
    return docs.flatMap((d) => {
      const es: Entrada = {
        id: d.slug,
        data: limpiar({ titulo: d.titulo, descripcion: d.descripcion, orden: d.orden, revisado: d.revisado }),
        html: portableTextAHtml(d.contenido),
      };
      if (!traducida(d.en)) return [es];
      return [
        es,
        {
          id: `en/${d.slug}`,
          data: limpiar({
            titulo: d.en.titulo,
            descripcion: d.en.descripcion ?? d.descripcion,
            orden: d.orden,
            revisado: d.en.revisado ?? false,
            url: d.en.slug,
          }),
          html: portableTextAHtml(d.en.contenido),
        },
      ];
    });
  });

export const recursosSanity = () =>
  loaderSanity('recursos', async () => {
    const docs = await consultar<Doc[]>(`*[_type == "recurso"]{
      _id, titulo, descripcion, formato, acceso, "archivo": archivo.asset->url, precio,
      precioEjemplo, orden, publicado, en
    }`);
    return docs.map((d) => {
      const { archivo, ...resto } = limpiar<Doc>(d);
      // «?dl=» hace que el PDF se descargue en vez de abrirse (el atributo download
      // no funciona con archivos de otro dominio).
      return { id: idDe(d, 'recurso'), data: { ...resto, ...(archivo && { archivo: `${archivo}?dl=` }) } };
    });
  });

export const edicionesSanity = () =>
  loaderSanity('ediciones', async () => {
    const docs = await consultar<Doc[]>(`*[_type == "edicionMoveSpace"]{
      _id, titulo, fecha, fechaTexto, lugar, descripcion, plazas, estado, inscripcion, colaboradores, en
    }`);
    return docs.map((d) => ({ id: idDe(d, 'edicion'), data: limpiar(d) }));
  });

export const testimoniosSanity = () =>
  loaderSanity('testimonios', async () => {
    const docs = await consultar<Doc[]>(`*[_type == "testimonio"]{
      _id, texto, autor, objetivo, meses, autorizado, orden, en
    }`);
    return docs.map((d) => ({ id: idDe(d, 'testimonio'), data: limpiar(d) }));
  });
