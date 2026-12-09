import { defineField, defineType } from 'sanity'

export const membroType = defineType({
  name: 'membro',
  title: 'Membros',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Membro',
      description: 'Ex: "Carolina Dornelas"',
      type: 'string',
      validation: (rule) => rule.required().min(2).error('Informe o nome do membro.'),
    }),
    defineField({
      name: 'linkedin',
      title: 'URL do LinkedIn (Opcional)',
      description: 'Ex: "https://www.linkedin.com/in/usuario/" (deixe em branco se não houver).',
      type: 'url',
      validation: (rule) =>
        rule.uri({
          scheme: ['http', 'https'],
        }),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'linkedin',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Membro sem nome',
        subtitle: subtitle || 'Sem LinkedIn cadastrado',
      }
    },
  },
})
