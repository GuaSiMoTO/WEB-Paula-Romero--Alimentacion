import {defineField, defineType} from 'sanity'

import {soloEnEspanol} from '../idioma'

/**
 * Foto de la web. Con «hotspot» Paula marca la parte importante (por ejemplo, la
 * cara) y la web la mantiene a la vista al recortar la foto en cada hueco.
 * El texto alternativo va en los dos idiomas porque la foto es la misma.
 */
export const foto = defineType({
  name: 'foto',
  title: 'Foto',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Descripción de la foto',
      description: 'Qué se ve, en una frase. La leen los lectores de pantalla y Google.',
      type: 'string',
    }),
    defineField({
      name: 'altEn',
      title: 'Descripción en inglés',
      type: 'string',
    }),
  ],
})

/** Campo de foto que solo se edita en el documento en español (la foto es la misma). */
export const campoFoto = (name: string, title: string, description?: string) =>
  defineField({name, title, description, type: 'foto', hidden: soloEnEspanol})
