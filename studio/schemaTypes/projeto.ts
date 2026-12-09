import { defineField, defineType } from 'sanity'

export const SERVICE_OPTIONS = [
  { title: 'Computação (Página Geral /computacao)', value: 'computacao' },
  { title: 'Computação → Websites (/websites)', value: 'websites' },
  { title: 'Computação → Sistemas Web (/sistemas-web)', value: 'sistemas-web' },
  { title: 'Computação → App Mobile (/app-mobile)', value: 'app-mobile' },
  { title: 'Mecânica (Página Geral /mecanica)', value: 'mecanica' },
  { title: 'Mecânica → Projetos de Automação (/automacao)', value: 'automacao' },
  { title: 'Mecânica → Prototipagem (/prototipagem)', value: 'prototipagem' },
  { title: 'Mecânica → Desenho Técnico e Industrial (/desenho-tecnico)', value: 'desenho-tecnico' },
  { title: 'Mecânica → Manutenção de Equipamentos (/manutencao-equipamentos)', value: 'manutencao-equipamentos' },
]

export const projetoType = defineType({
  name: 'projeto',
  title: 'Projetos de Impacto',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título do Projeto',
      description: 'Ex: "Cervejelas", "Projeto Fazenda Soledade"',
      type: 'string',
      validation: (rule) => rule.required().min(2).error('Informe o título do projeto.'),
    }),
    defineField({
      name: 'services',
      title: 'Páginas de Serviço Onde Aparece',
      description: 'Marque todas as páginas em que este projeto deve aparecer na seção "Projetos de Impacto". Dica: marque também a área geral (Computação ou Mecânica) além do serviço específico.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: SERVICE_OPTIONS,
      },
      validation: (rule) =>
        rule.required().min(1).error('Selecione pelo menos uma página de serviço.'),
    }),
    defineField({
      name: 'logo',
      title: 'Logo / Imagem do Card',
      description: 'Logo do cliente ou ícone do projeto exibido no card e no cabeçalho do modal.',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required().error('Envie a logo/imagem do projeto.'),
    }),
    defineField({
      name: 'description',
      title: 'Resumo Curto (Opcional)',
      description: 'Subtítulo curto exibido dentro do card aberto (opcional).',
      type: 'string',
    }),
    defineField({
      name: 'info',
      title: 'Descrição Completa (Saiba Mais)',
      description: 'Texto detalhado sobre o desafio, a solução desenvolvida e o impacto do projeto (exibido no popup).',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required().min(10).error('Informe a descrição completa do projeto.'),
    }),
    defineField({
      name: 'link',
      title: 'Link Externo do Projeto (Opcional)',
      description: 'URL do site ou projeto publicado (ex: "https://..."). Se preenchido, exibe o ícone de abrir link no card.',
      type: 'url',
      validation: (rule) =>
        rule.uri({
          scheme: ['http', 'https'],
        }),
    }),
    defineField({
      name: 'siteImage',
      title: 'Imagem de Preview em Tela Cheia (Opcional)',
      description: 'Captura de tela ou foto do projeto entregue. Se enviada, habilita o botão "Visualizar projeto" dentro do popup.',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'members',
      title: 'Membros Envolvidos (Opcional)',
      description: 'Selecione membros já cadastrados ou clique em "+ Create" para cadastrar um novo membro com LinkedIn na hora.',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'membro' }],
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Ordem de Exibição (Opcional)',
      description: 'Números menores aparecem primeiro (ex: 1, 2, 3). Se vazio, os mais novos aparecem primeiro.',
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
      title: 'title',
      services: 'services',
      media: 'logo',
    },
    prepare({ title, services, media }) {
      const count = Array.isArray(services) ? services.join(', ') : 'Sem página vinculada'
      return {
        title: title || 'Projeto sem título',
        subtitle: count,
        media,
      }
    },
  },
})
