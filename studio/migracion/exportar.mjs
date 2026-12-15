/**
 * Convierte el contenido actual de la web (web/src/data) en un archivo NDJSON
 * listo para importarlo en Sanity:
 *
 *   npm run migracion
 *   npx sanity datasets import migracion/contenido.ndjson production --replace
 *
 * Idiomas: las recetas y los textos legales en inglés (subcarpeta en/) pasan al campo
 * «en» de su documento en español; site, planes y faq en inglés (data/en/) pasan a los
 * documentos únicos con «-en» al final del id.
 *
 * No modifica nada en web/. Se puede ejecutar tantas veces como haga falta:
 * los ids son fijos, así que reimportar con --replace sobrescribe en vez de duplicar.
 */
import {createHash} from 'node:crypto'
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {basename, dirname, extname, join, resolve} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {parse as parseYaml} from 'yaml'

const aqui = dirname(fileURLToPath(import.meta.url))
const WEB = resolve(aqui, '../../web')
const DATOS = join(WEB, 'src/data')
const SALIDA = join(aqui, 'contenido.ndjson')

// ─── Utilidades ──────────────────────────────────────────────────────────────

/** Clave estable para los elementos de un array (Sanity exige `_key`). */
const clave = (...partes) => createHash('sha1').update(partes.join('|')).digest('hex').slice(0, 12)

/** Añade `_key` a cada objeto de una lista, de forma determinista. */
const conClaves = (lista, prefijo) =>
  (lista ?? []).map((item, i) => ({_key: clave(prefijo, i, JSON.stringify(item)), ...item}))

const leerJson = (ruta) => JSON.parse(readFileSync(ruta, 'utf8'))

const archivos = (carpeta, ext) =>
  readdirSync(join(DATOS, carpeta))
    .filter((f) => extname(f) === ext && !f.startsWith('_'))
    .sort()
    .map((f) => ({id: basename(f, ext), ruta: join(DATOS, carpeta, f)}))

/** Separa el encabezado YAML y el cuerpo de un archivo Markdown. */
function leerMarkdown(ruta) {
  const texto = readFileSync(ruta, 'utf8').replace(/\r\n/g, '\n')
  const m = texto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`Sin encabezado YAML: ${ruta}`)
  return {datos: parseYaml(m[1]), cuerpo: m[2].trim()}
}

/** Versión inglesa de una receta o texto legal (mismo nombre de archivo en en/), si existe. */
function enIngles(carpeta, id) {
  const ruta = join(DATOS, carpeta, 'en', `${id}.md`)
  return existsSync(ruta) ? leerMarkdown(ruta) : undefined
}

const fecha = (valor) => (valor instanceof Date ? valor.toISOString().slice(0, 10) : valor)

const sinVacios = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null))

// ─── Markdown → Portable Text (solo lo que usan los textos legales) ──────────

/** Convierte el formato en línea (**negrita**, *cursiva*, [enlace](url)) en spans. */
function enLinea(textoOriginal, prefijo) {
  // Como en Markdown (GFM), las direcciones sueltas (www.… o https://…) son enlaces.
  const texto = textoOriginal.replace(
    /(^|\s|(?<!\])\()((?:https?:\/\/|www\.)[^\s)]+[^\s).,;:])/g,
    (_, antes, url) => `${antes}[${url}](${url.startsWith('www.') ? `http://${url}` : url})`,
  )
  const hijos = []
  const markDefs = []
  const patron = /\*\*(.+?)\*\*|\*(.+?)\*|_(.+?)_|\[([^\]]+)\]\(([^)]+)\)/g
  let ultimo = 0
  let m
  const span = (text, marks = []) =>
    hijos.push({_type: 'span', _key: clave(prefijo, 's', hijos.length), text, marks})
  while ((m = patron.exec(texto))) {
    if (m.index > ultimo) span(texto.slice(ultimo, m.index))
    if (m[1] !== undefined) span(m[1], ['strong'])
    else if (m[2] !== undefined || m[3] !== undefined) span(m[2] ?? m[3], ['em'])
    else {
      const k = clave(prefijo, 'l', markDefs.length)
      markDefs.push({_type: 'link', _key: k, href: m[5]})
      span(m[4], [k])
    }
    ultimo = patron.lastIndex
  }
  if (ultimo < texto.length || hijos.length === 0) span(texto.slice(ultimo))
  return {children: hijos, markDefs}
}

function markdownAPortableText(md, prefijo) {
  const bloques = []
  const lineas = md.split('\n')
  let parrafo = []

  const bloque = (texto, extra = {}) => {
    const k = clave(prefijo, bloques.length)
    bloques.push({_type: 'block', _key: k, style: 'normal', ...enLinea(texto, k), ...extra})
  }
  const cerrarParrafo = () => {
    if (parrafo.length) bloque(parrafo.join(' '))
    parrafo = []
  }

  for (let i = 0; i < lineas.length; i++) {
    const linea = lineas[i].trim()
    let m
    if (!linea) {
      cerrarParrafo()
    } else if ((m = linea.match(/^(#{2,3})\s+(.*)$/))) {
      cerrarParrafo()
      bloque(m[2], {style: m[1].length === 2 ? 'h2' : 'h3'})
    } else if ((m = linea.match(/^[-*]\s+(.*)$/))) {
      cerrarParrafo()
      bloque(m[1], {listItem: 'bullet', level: 1})
    } else if ((m = linea.match(/^\d+\.\s+(.*)$/))) {
      cerrarParrafo()
      bloque(m[1], {listItem: 'number', level: 1})
    } else if (linea.startsWith('|')) {
      cerrarParrafo()
      const filas = []
      while (i < lineas.length && lineas[i].trim().startsWith('|')) {
        const celdas = lineas[i]
          .trim()
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((c) => c.trim())
        if (!celdas.every((c) => /^:?-{3,}:?$/.test(c))) filas.push(celdas)
        i++
      }
      i--
      const k = clave(prefijo, bloques.length)
      bloques.push({
        _type: 'tabla',
        _key: k,
        encabezado: true,
        filas: filas.map((celdas, n) => ({_type: 'fila', _key: clave(k, n), celdas})),
      })
    } else if (/^#\s/.test(linea)) {
      throw new Error(`Título de nivel 1 no admitido en ${prefijo}: «${linea}»`)
    } else {
      parrafo.push(linea)
    }
  }
  cerrarParrafo()
  return bloques
}

// ─── Colecciones ─────────────────────────────────────────────────────────────

const docs = []

for (const {id, ruta} of archivos('recetas', '.md')) {
  const {datos: d, cuerpo} = leerMarkdown(ruta)
  const ing = enIngles('recetas', id)
  docs.push(
    sinVacios({
      _id: `receta-${id}`,
      _type: 'receta',
      titulo: d.titulo,
      slug: {_type: 'slug', current: id},
      descripcion: d.descripcion,
      tipo: d.tipo,
      minutos: d.minutos,
      raciones: d.raciones,
      ingredientes: d.ingredientes,
      pasos: d.pasos,
      consejo: cuerpo || undefined,
      fecha: fecha(d.fecha),
      destacada: d.destacada ?? false,
      publicada: d.publicada ?? true,
      ejemplo: d.ejemplo ?? false,
      en: ing && {
        titulo: ing.datos.titulo,
        slug: {_type: 'slug', current: ing.datos.url ?? id},
        descripcion: ing.datos.descripcion,
        ingredientes: ing.datos.ingredientes,
        pasos: ing.datos.pasos,
        ...(ing.cuerpo && {consejo: ing.cuerpo}),
      },
    }),
  )
}

for (const {id, ruta} of archivos('recursos', '.json')) {
  const d = leerJson(ruta)
  let archivo
  if (d.archivo) {
    const pdf = join(WEB, 'public', d.archivo)
    if (!existsSync(pdf)) throw new Error(`No existe el PDF del recurso ${id}: ${pdf}`)
    archivo = {_type: 'file', _sanityAsset: `file@${pathToFileURL(pdf).href}`}
  }
  docs.push(
    sinVacios({
      _id: `recurso-${id}`,
      _type: 'recurso',
      titulo: d.titulo,
      descripcion: d.descripcion,
      formato: d.formato,
      acceso: d.acceso,
      archivo,
      precio: d.precio,
      precioEjemplo: d.precioEjemplo ?? false,
      orden: d.orden ?? 100,
      publicado: d.publicado ?? true,
      en: d.en,
    }),
  )
}

for (const {id, ruta} of archivos('move-space', '.json')) {
  const d = leerJson(ruta)
  docs.push(
    sinVacios({
      _id: `edicion-${id}`,
      _type: 'edicionMoveSpace',
      titulo: d.titulo,
      fecha: d.fecha ? fecha(new Date(d.fecha)) : undefined,
      fechaTexto: d.fechaTexto,
      lugar: d.lugar,
      descripcion: d.descripcion,
      plazas: d.plazas,
      estado: d.estado,
      inscripcion: d.inscripcion,
      colaboradores: d.colaboradores ?? [],
      en: d.en,
    }),
  )
}

for (const {id, ruta} of archivos('testimonios', '.json')) {
  const d = leerJson(ruta)
  docs.push(
    sinVacios({
      _id: `testimonio-${id}`,
      _type: 'testimonio',
      texto: d.texto,
      autor: d.autor,
      objetivo: d.objetivo,
      meses: d.meses,
      autorizado: d.autorizado,
      orden: d.orden ?? 100,
      en: d.en,
    }),
  )
}

for (const {id, ruta} of archivos('legal', '.md')) {
  const {datos: d, cuerpo} = leerMarkdown(ruta)
  const ing = enIngles('legal', id)
  docs.push(sinVacios({
    _id: `legal-${id}`,
    _type: 'textoLegal',
    titulo: d.titulo,
    slug: {_type: 'slug', current: id},
    descripcion: d.descripcion,
    orden: d.orden,
    revisado: d.revisado ?? false,
    contenido: markdownAPortableText(cuerpo, `legal-${id}`),
    en: ing && {
      titulo: ing.datos.titulo,
      slug: {_type: 'slug', current: ing.datos.url ?? id},
      descripcion: ing.datos.descripcion,
      revisado: ing.datos.revisado ?? false,
      contenido: markdownAPortableText(ing.cuerpo, `legal-${id}-en`),
    },
  }))
}

// ─── Documentos únicos ───────────────────────────────────────────────────────

const tt = (lista, prefijo) => conClaves(lista, prefijo).map((x) => ({_type: 'tituloTexto', ...x}))

/** Documentos únicos de un idioma: '' = español, '-en' = inglés. */
function unicos(carpeta, sufijo) {
  const site = leerJson(join(carpeta, 'site.json'))
  const planesJson = leerJson(join(carpeta, 'planes.json'))
  const faq = leerJson(join(carpeta, 'faq.json'))

  docs.push(
    {
      _id: `ajustes${sufijo}`,
      _type: 'ajustes',
      marca: site.marca,
      submarca: site.submarca,
      nombreCompleto: site.nombreCompleto,
      eslogan: site.eslogan,
      descripcionSeo: site.descripcionSeo,
      pieFrase: site.pieFrase,
      whatsapp: site.whatsapp,
      instagram: site.instagram,
      email: site.email,
    },
    {
      _id: `paginaInicio${sufijo}`,
      _type: 'paginaInicio',
      heroTexto: site.heroTexto,
      ctaPrincipal: site.ctaPrincipal,
      pilares: tt(site.pilares, 'pilares'),
      objetivos: tt(site.objetivos, 'objetivos'),
    },
    sinVacios({
      _id: `paginaSobreMi${sufijo}`,
      _type: 'paginaSobreMi',
      titulo: site.sobreMi.titulo,
      texto: site.sobreMi.texto,
      historia: site.sobreMi.historia,
      filosofia: tt(site.sobreMi.filosofia, 'filosofia'),
      credenciales: site.sobreMi.credenciales,
      pendiente: site.sobreMi.pendiente,
    }),
    {
      _id: `paginaAsesoramiento${sufijo}`,
      _type: 'paginaAsesoramiento',
      momentos: conClaves(site.momentos, 'momentos').map((m) => ({
        _type: 'momento',
        ...m,
        pasos: tt(m.pasos, `pasos-${m.titulo}`),
      })),
      adaptacion: tt(site.adaptacion, 'adaptacion'),
      herramientas: tt(site.herramientas, 'herramientas'),
    },
    {
      _id: `paginaMoveSpace${sufijo}`,
      _type: 'paginaMoveSpace',
      titulo: site.moveSpace.titulo,
      lema: site.moveSpace.lema,
      texto: site.moveSpace.texto,
      puntos: tt(site.moveSpace.puntos, 'puntos'),
      mensaje: site.moveSpace.mensaje,
    },
  )

  const plan = (id) => {
    const p = planesJson.planes.find((x) => x.id === id)
    if (!p) throw new Error(`Falta el plan «${id}» en planes.json`)
    return {
      nombre: p.nombre,
      precio: p.precio,
      lema: p.lema,
      ...(p.nota && {nota: p.nota}),
      ...(p.semanas && {semanas: p.semanas}),
      destacado: p.destacado ?? false,
    }
  }
  docs.push({
    _id: `planes${sufijo}`,
    _type: 'planes',
    rutina: plan('rutina'),
    esencial: plan('esencial'),
    completo: plan('completo'),
    prestaciones: conClaves(planesJson.prestaciones, 'prestaciones').map((x) => ({
      _type: 'prestacion',
      ...x,
    })),
    condiciones: planesJson.condiciones,
  })

  docs.push({
    _id: `preguntasFrecuentes${sufijo}`,
    _type: 'preguntasFrecuentes',
    preguntas: faq.map(({q, a}, i) => ({
      _type: 'pregunta',
      _key: clave('faq', i, q),
      pregunta: q,
      respuesta: a,
    })),
  })
}

unicos(DATOS, '')
unicos(join(DATOS, 'en'), '-en')

writeFileSync(SALIDA, docs.map((d) => JSON.stringify(d)).join('\n') + '\n')

const porTipo = Object.entries(
  docs.reduce((acc, d) => ({...acc, [d._type]: (acc[d._type] ?? 0) + 1}), {}),
)
console.log(`✔ ${docs.length} documentos → ${SALIDA}`)
for (const [tipo, n] of porTipo) console.log(`  ${tipo}: ${n}`)
