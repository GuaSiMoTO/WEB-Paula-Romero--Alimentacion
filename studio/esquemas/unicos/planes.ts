import {defineArrayMember, defineField, defineType} from 'sanity'

import {obligatorioEnEspanol, soloEnEspanol} from '../idioma'

/**
 * Los tres planes son fijos (el asistente «Encuentra tu plan» y la comparativa
 * dependen de ellos), así que se editan como tres campos y no como una lista.
 */
const PLANES = [
  {name: 'rutina', title: 'Rutina'},
  {name: 'esencial', title: 'Esencial'},
  {name: 'completo', title: 'Completo'},
] as const

const plan = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    options: {collapsible: true, collapsed: false},
    fields: [
      defineField({name: 'nombre', title: 'Nombre', type: 'string', validation: (r) => r.required()}),
      defineField({
        name: 'precio',
        title: 'Precio (€)',
        description: 'Por mes, o por periodo si se rellena «Se paga cada… (semanas)».',
        type: 'number',
        hidden: soloEnEspanol,
        validation: (r) => [obligatorioEnEspanol(r), r.positive()],
      }),
      defineField({name: 'lema', title: 'Lema', type: 'string'}),
      defineField({
        name: 'nota',
        title: 'Nota',
        description: 'Aviso corto bajo el lema, por ejemplo que el plan no es personalizado. Opcional.',
        type: 'text',
        rows: 2,
      }),
      defineField({
        name: 'semanas',
        title: 'Se paga cada… (semanas)',
        description: 'Déjalo vacío si se paga cada mes. En el plan Rutina, 6.',
        type: 'number',
        hidden: soloEnEspanol,
        validation: (r) => r.integer().positive(),
      }),
      defineField({
        name: 'destacado',
        title: 'Destacar en la comparativa',
        type: 'boolean',
        hidden: soloEnEspanol,
        initialValue: false,
      }),
    ],
  })

export const planes = defineType({
  name: 'planes',
  title: 'Planes y precios',
  type: 'document',
  fields: [
    ...PLANES.map((p) => plan(p.name, `Plan ${p.title}`)),
    defineField({
      name: 'prestaciones',
      title: 'Tabla comparativa',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'prestacion',
          title: 'Prestación',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Prestación',
              type: 'string',
              validation: (r) => r.required(),
            }),
            ...PLANES.map((p) =>
              defineField({
                name: p.name,
                title: p.title,
                description: '«Sí», «No», un número o un texto corto (p. ej., «personalizado, cada mes»).',
                type: 'string',
                validation: (r) => r.required(),
              }),
            ),
          ],
          preview: {
            select: {title: 'label', rutina: 'rutina', esencial: 'esencial', completo: 'completo'},
            prepare: ({title, rutina, esencial, completo}) => ({
              title,
              subtitle: `Rutina: ${rutina} · Esencial: ${esencial} · Completo: ${completo}`,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'condiciones',
      title: 'Condiciones de contratación',
      type: 'object',
      fields: [
        defineField({
          name: 'compromisoMeses',
          title: 'Compromiso inicial (meses)',
          type: 'number',
          hidden: soloEnEspanol,
          validation: (r) => [obligatorioEnEspanol(r), r.integer().positive()],
        }),
        defineField({
          name: 'deposito',
          title: 'Depósito de reserva (€)',
          type: 'number',
          hidden: soloEnEspanol,
          validation: (r) => [obligatorioEnEspanol(r), r.min(0)],
        }),
        defineField({
          name: 'texto',
          title: 'Condiciones (una por línea)',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
        defineField({
          name: 'pendiente',
          title: 'Aviso de condiciones pendientes',
          description: 'Déjalo vacío cuando las condiciones sean definitivas.',
          type: 'text',
          rows: 2,
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Planes y precios'})},
})
