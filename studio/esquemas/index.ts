import {SUFIJO_EN} from './idioma'
import {edicionMoveSpace} from './documentos/edicionMoveSpace'
import {receta} from './documentos/receta'
import {recurso} from './documentos/recurso'
import {testimonio} from './documentos/testimonio'
import {textoLegal} from './documentos/textoLegal'
import {foto} from './objetos/foto'
import {tabla} from './objetos/tabla'
import {textoEnriquecido} from './objetos/textoEnriquecido'
import {tituloTexto} from './objetos/tituloTexto'
import {ajustes} from './unicos/ajustes'
import {paginaAsesoramiento, paginaInicio, paginaMoveSpace, paginaSobreMi} from './unicos/paginas'
import {planes} from './unicos/planes'
import {preguntasFrecuentes} from './unicos/preguntasFrecuentes'

/**
 * Documentos únicos: tienen un id fijo igual a su tipo (español) y otro con «-en»
 * (inglés); se editan en el sitio.
 */
export const UNICOS = [
  'ajustes',
  'paginaInicio',
  'paginaSobreMi',
  'paginaAsesoramiento',
  'paginaMoveSpace',
  'planes',
  'preguntasFrecuentes',
] as const

export const SINGLETONS = UNICOS.flatMap((tipo) => [
  tipo,
  {id: `${tipo}${SUFIJO_EN}`, documentId: `${tipo}${SUFIJO_EN}`, schemaType: tipo},
])

export const tiposDeEsquema = [
  // Objetos
  foto,
  tituloTexto,
  tabla,
  textoEnriquecido,
  // Colecciones
  receta,
  recurso,
  edicionMoveSpace,
  testimonio,
  textoLegal,
  // Únicos
  ajustes,
  paginaInicio,
  paginaSobreMi,
  paginaAsesoramiento,
  paginaMoveSpace,
  planes,
  preguntasFrecuentes,
]
