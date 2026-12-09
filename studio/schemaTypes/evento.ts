import { defineField, defineType } from 'sanity'

export const eventoType = defineType({
  name: 'evento',
  title: 'Eventos (Sobre Nós)',
  type: 'document',
  fields: [
    defineField({
      name: 'caption',
      title: 'Nome / Legenda do Evento',
      description: 'Texto exibido na etiqueta do card (ex: "ENEJ 2026", "CentralRio 2025").',
      type: 'string',
      validation: (rule) => rule.required().min(2).error('Informe o nome/legenda do evento.'),
    }),
    defineField({
      name: 'image',
      title: 'Foto do Evento',
      description: 'Recomendado proporção horizontal (4:3) em boa resolução.',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required().error('Envie a foto do evento.'),
    }),
    defineField({
      name: 'order',
      title: 'Ordem de Exibição (Opcional)',
      description: 'Números menores aparecem primeiro (ex: 1, 2, 3). Se deixar vazio, os eventos mais novos aparecem primeiro.',
      type: 'number',
    }),
  ],
  orderings: [
    {
      title: 'Ordem Manual',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' },
      ],
    },
    {
      title: 'Mais Recentes',
      name: 'createdDesc',
      by: [{ field: '_createdAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'caption',
      media: 'image',
      order: 'order',
    },
    prepare({ title, media, order }) {
      return {
        title: title || 'Evento sem nome',
        subtitle: order !== undefined ? `Ordem: ${order}` : 'Ordem automática (mais recente)',
        media,
      }
    },
  },
})
