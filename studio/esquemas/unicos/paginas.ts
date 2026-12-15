import {defineArrayMember, defineField, defineType} from 'sanity'

import {soloEnEspanol} from '../idioma'
import {campoFoto} from '../objetos/foto'

/** Lista de pares título + texto. */
const lista = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [defineArrayMember({type: 'tituloTexto'})],
  })

/** Lista de párrafos. */
const parrafos = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'text', rows: 3})],
  })

export const paginaInicio = defineType({
  name: 'paginaInicio',
  title: 'Página de inicio',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTexto',
      title: 'Texto de la portada',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'ctaPrincipal',
      title: 'Texto del botón principal',
      type: 'string',
      validation: (r) => r.required(),
    }),
    lista('pilares', 'Pilares'),
    lista('objetivos', 'Objetivos'),
    campoFoto('fotoAccion', 'Foto de la portada: en acción', 'La foto grande junto al titular: entrenando, nadando, en movimiento…'),
    campoFoto('fotoCocina', 'Foto de la portada: cocina o plato', 'La foto pequeña de la portada.'),
    campoFoto(
      'retrato',
      'Retrato de la sección «Sobre mí» del inicio',
      'Si lo dejas vacío, se usa el retrato de la página «Sobre mí».',
    ),
  ],
  preview: {prepare: () => ({title: 'Página de inicio'})},
})

export const paginaSobreMi = defineType({
  name: 'paginaSobreMi',
  title: 'Sobre mí',
  type: 'document',
  fields: [
    campoFoto('retrato', 'Retrato', 'Sale arriba en la página «Sobre mí». Mejor en vertical.'),
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    parrafos('texto', 'Presentación'),
    parrafos('historia', 'Mi historia'),
    lista('filosofia', 'Filosofía de trabajo'),
    defineField({
      name: 'credenciales',
      title: 'Formación y credenciales',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'pendiente',
      title: 'Aviso de texto provisional',
      description: 'Se muestra en la página mientras haya texto pendiente. Déjalo vacío cuando esté todo listo.',
      type: 'string',
    }),
    campoFoto('fotoPiscina', 'Foto: en la piscina'),
    campoFoto('fotoEquipo', 'Foto: con el equipo'),
  ],
  preview: {prepare: () => ({title: 'Sobre mí'})},
})

export const paginaAsesoramiento = defineType({
  name: 'paginaAsesoramiento',
  title: 'Asesoramiento',
  type: 'document',
  fields: [
    defineField({
      name: 'momentos',
      title: 'Cómo trabajo (fases y pasos)',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'momento',
          title: 'Fase',
          type: 'object',
          fields: [
            defineField({
              name: 'titulo',
              title: 'Título',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'pasos',
              title: 'Pasos',
              type: 'array',
              of: [defineArrayMember({type: 'tituloTexto'})],
            }),
          ],
          preview: {
            select: {title: 'titulo', pasos: 'pasos'},
            prepare: ({title, pasos}) => ({title, subtitle: `${pasos?.length ?? 0} pasos`}),
          },
        }),
      ],
    }),
    lista('adaptacion', 'Cómo se adapta el plan'),
    lista('herramientas', 'Herramientas (Stenfit, WhatsApp…)'),
    campoFoto('capturaStenfit', 'Captura de Stenfit', 'Una captura del menú semanal en la app.'),
  ],
  preview: {prepare: () => ({title: 'Asesoramiento'})},
})

export const paginaMoveSpace = defineType({
  name: 'paginaMoveSpace',
  title: 'Página de Move Space',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'lema', title: 'Lema', type: 'string'}),
    defineField({name: 'texto', title: 'Presentación', type: 'text', rows: 3}),
    lista('puntos', 'Puntos clave'),
    defineField({
      name: 'mensaje',
      title: 'Mensaje predefinido de WhatsApp',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'galeria',
      title: 'Galería de fotos',
      description: 'Fotos de las ediciones. Se ven de tres en tres; solo con la autorización de quien aparece.',
      type: 'array',
      of: [defineArrayMember({type: 'foto'})],
      options: {layout: 'grid'},
      hidden: soloEnEspanol,
      validation: (r) => r.max(9),
    }),
  ],
  preview: {prepare: () => ({title: 'Página de Move Space'})},
})
