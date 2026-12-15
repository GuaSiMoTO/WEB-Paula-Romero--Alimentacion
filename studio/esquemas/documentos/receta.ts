import {defineArrayMember, defineField, defineType} from 'sanity'

import {traduccion} from '../idioma'
import {campoFoto} from '../objetos/foto'

export const receta = defineType({
  name: 'receta',
  title: 'Receta',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      title: 'Dirección web',
      description: 'Parte final de la URL (/recetas/…). Pulsa «Generar» para crearla a partir del título.',
      type: 'slug',
      options: {source: 'titulo', maxLength: 80},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      description: 'Una o dos frases. También es la descripción que muestra Google.',
      type: 'text',
      rows: 2,
      validation: (r) => [
        r.required(),
        r.max(160).warning('Google suele cortar las descripciones de más de 160 caracteres.'),
      ],
    }),
    campoFoto('foto', 'Foto del plato', 'Sale en la tarjeta de la receta y arriba en su página.'),
    defineField({
      name: 'tipo',
      title: 'Tipo',
      type: 'string',
      options: {
        list: ['Desayuno', 'Comida', 'Cena', 'Snack'],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'minutos',
      title: 'Tiempo total (minutos)',
      type: 'number',
      validation: (r) => r.required().integer().positive(),
    }),
    defineField({
      name: 'raciones',
      title: 'Raciones',
      type: 'number',
      validation: (r) => r.required().integer().positive(),
    }),
    defineField({
      name: 'ingredientes',
      title: 'Ingredientes',
      description: 'Uno por línea, con su cantidad.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'pasos',
      title: 'Pasos',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 2})],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'consejo',
      title: 'Consejo (opcional)',
      description: 'Se muestra al final de la receta.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha de publicación',
      description: 'Ordena el listado: las más recientes, primero.',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    defineField({name: 'destacada', title: 'Destacada', type: 'boolean', initialValue: false}),
    defineField({
      name: 'publicada',
      title: 'Visible en la web',
      description: 'Desactívalo para ocultarla sin borrarla.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'ejemplo',
      title: 'Es una receta de ejemplo',
      description: 'Muestra el aviso de «receta de ejemplo».',
      type: 'boolean',
      initialValue: false,
    }),
    traduccion(
      [
        defineField({name: 'titulo', title: 'Title', type: 'string'}),
        defineField({
          name: 'slug',
          title: 'Dirección web en inglés',
          description: 'Parte final de la URL (/en/recipes/…).',
          type: 'slug',
          options: {source: 'en.titulo', maxLength: 80},
        }),
        defineField({name: 'descripcion', title: 'Description', type: 'text', rows: 2}),
        defineField({
          name: 'ingredientes',
          title: 'Ingredients',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
        defineField({
          name: 'pasos',
          title: 'Steps',
          type: 'array',
          of: [defineArrayMember({type: 'text', rows: 2})],
        }),
        defineField({name: 'consejo', title: 'Tip (optional)', type: 'text', rows: 3}),
      ],
      {
        descripcion:
          'Rellénala para que la receta aparezca en la web en inglés. Tipo, tiempo, raciones y fecha se toman de la versión en español.',
        obligatorios: ['titulo', 'slug', 'descripcion', 'ingredientes', 'pasos'],
      },
    ),
  ],
  orderings: [
    {title: 'Más recientes', name: 'fechaDesc', by: [{field: 'fecha', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'titulo', tipo: 'tipo', minutos: 'minutos', publicada: 'publicada'},
    prepare: ({title, tipo, minutos, publicada}) => ({
      title,
      subtitle: [tipo, minutos && `${minutos} min`, publicada === false && 'oculta']
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
