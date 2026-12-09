import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'substitua_pelo_project_id'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'serrajr-cms',
  title: 'Serra Jr. Engenharia — CMS',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Conteúdo do Site')
          .items([
            S.documentTypeListItem('projeto').title('Projetos de Impacto'),
            S.documentTypeListItem('evento').title('Eventos (Sobre Nós)'),
            S.divider(),
            S.documentTypeListItem('membro').title('Membros (Diretório)'),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
