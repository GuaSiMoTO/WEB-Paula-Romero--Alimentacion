/**
 * Documentos únicos de Sanity (ajustes, páginas, planes y FAQ) convertidos a la
 * misma forma que site.json, planes.json y faq.json, para cada idioma.
 * - La versión inglesa es el documento «<id>-en»; si no existe, se usa el español.
 * - Contacto, precios y condiciones numéricas solo se editan en español.
 * - El menú (`nav`) se queda en el código: viene de los archivos locales.
 */
import { consultar, limpiar } from './cliente';
import { PLAN_IDS, type PlanId } from '../lib/planes';
import { prepararImagenes } from './imagen';

type Doc = Record<string, any>;
type Idioma = 'es' | 'en';

const IDS = [
  'ajustes',
  'paginaInicio',
  'paginaSobreMi',
  'paginaAsesoramiento',
  'paginaMoveSpace',
  'planes',
  'preguntasFrecuentes',
];

export async function cargarUnicos() {
  const docs = await consultar<Doc[]>(`*[_id in $ids]`, { ids: IDS.flatMap((id) => [id, `${id}-en`]) });
  const porId = new Map(docs.map((d) => [d._id as string, limpiar<Doc>(prepararImagenes(d))]));
  for (const id of IDS) if (!porId.has(id)) throw new Error(`Falta en Sanity el documento «${id}».`);

  const doc = (id: string, idioma: Idioma): Doc =>
    (idioma === 'en' && porId.get(`${id}-en`)) || porId.get(id)!;

  const site = (idioma: Idioma, nav: unknown) => {
    const ajustesEs = doc('ajustes', 'es');
    const ajustes = doc('ajustes', idioma);
    const inicio = doc('paginaInicio', idioma);
    const sobreMi = doc('paginaSobreMi', idioma);
    const asesoramiento = doc('paginaAsesoramiento', idioma);
    return {
      marca: ajustesEs.marca,
      submarca: ajustesEs.submarca,
      nombreCompleto: ajustesEs.nombreCompleto,
      eslogan: ajustes.eslogan,
      heroTexto: inicio.heroTexto,
      descripcionSeo: ajustes.descripcionSeo,
      ctaPrincipal: inicio.ctaPrincipal,
      whatsapp: {
        numero: ajustesEs.whatsapp?.numero,
        mensajeGeneral: ajustes.whatsapp?.mensajeGeneral ?? ajustesEs.whatsapp?.mensajeGeneral,
      },
      instagram: ajustesEs.instagram,
      email: ajustesEs.email,
      pieFrase: ajustes.pieFrase,
      nav,
      // Las fotos se suben una vez, en los documentos en español.
      fotos: {
        inicioAccion: doc('paginaInicio', 'es').fotoAccion,
        inicioCocina: doc('paginaInicio', 'es').fotoCocina,
        retratoInicio: doc('paginaInicio', 'es').retrato,
        retrato: doc('paginaSobreMi', 'es').retrato,
        sobreMiPiscina: doc('paginaSobreMi', 'es').fotoPiscina,
        sobreMiEquipo: doc('paginaSobreMi', 'es').fotoEquipo,
        stenfit: doc('paginaAsesoramiento', 'es').capturaStenfit,
        moveSpace: doc('paginaMoveSpace', 'es').galeria ?? [],
      },
      pilares: inicio.pilares ?? [],
      objetivos: inicio.objetivos ?? [],
      sobreMi: {
        titulo: sobreMi.titulo,
        texto: sobreMi.texto ?? [],
        historia: sobreMi.historia ?? [],
        filosofia: sobreMi.filosofia ?? [],
        credenciales: sobreMi.credenciales ?? [],
        ...(sobreMi.pendiente && { pendiente: sobreMi.pendiente }),
      },
      momentos: asesoramiento.momentos ?? [],
      adaptacion: asesoramiento.adaptacion ?? [],
      herramientas: asesoramiento.herramientas ?? [],
      moveSpace: doc('paginaMoveSpace', idioma),
    };
  };

  const planes = (idioma: Idioma) => {
    const es = doc('planes', 'es');
    const p = doc('planes', idioma);
    const plan = (id: PlanId) => ({
      id,
      nombre: p[id]?.nombre ?? es[id].nombre,
      precio: es[id].precio,
      lema: p[id]?.lema ?? es[id].lema,
      ...((p[id]?.nota ?? es[id].nota) && { nota: p[id]?.nota ?? es[id].nota }),
      ...(es[id].semanas && { semanas: es[id].semanas }),
      ...(es[id].destacado && { destacado: true }),
    });
    return {
      planes: PLAN_IDS.map(plan),
      prestaciones: p.prestaciones ?? [],
      condiciones: {
        ...p.condiciones,
        compromisoMeses: es.condiciones?.compromisoMeses,
        deposito: es.condiciones?.deposito,
      },
    };
  };

  const faq = (idioma: Idioma) =>
    (doc('preguntasFrecuentes', idioma).preguntas ?? []).map((p: Doc) => ({ q: p.pregunta, a: p.respuesta }));

  return { site, planes, faq };
}
