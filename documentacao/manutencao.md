# Manutenção do Sistema

## Criar Nova Página

1. Criar diretório em `src/Pages/NomePagina/`
2. Criar `src/Pages/NomePagina/index.tsx`:

```tsx
import React from 'react'

const NomePagina: React.FC = () => {
  return (
    <div>
      {/* conteúdo */}
    </div>
  )
}

export default NomePagina
```

3. Adicionar rota em `src/App.tsx`:

```tsx
import NomePagina from './Pages/NomePagina/index'
// ...
<Route path="/nome-pagina" element={<NomePagina />} />
```

4. Adicionar link no Header (`DesktopNavBar` e/ou `MobileNavBar`)
5. Adicionar link no Footer (se necessário)

## Criar Nova Sub-página de Serviço

Seguir o padrão existente de 5 seções:

```
src/Pages/NovoServico/
├── index.tsx
└── Sections/
    ├── Hero.tsx
    ├── Servicos.tsx
    ├── Projetos.tsx
    ├── StackMarquee.tsx
    └── CTA.tsx
```

Usar `useHashFocus("#projetos")` no `index.tsx` para scroll automático.

## Criar Novo Componente

1. Criar diretório em `src/Components/NomeComponente/`
2. Criar `src/Components/NomeComponente/index.tsx`
3. Exportar como default
4. Importar onde necessário

## Criar Novo Hook

1. Criar arquivo em `src/hooks/useNomeHook.ts`
2. Exportar função nomeada:

```typescript
import { useState, useEffect } from "react";

export function useNomeHook(): TipoRetorno {
  // implementação
  return valor;
}
```

## Adicionar Novo Projeto ou Evento (Via Sanity CMS — Sem Código)

Consulte o guia completo em `documentacao/cms-sanity.md`. Pelo painel do Sanity Studio é possível cadastrar **Eventos (Sobre Nós)**, **Projetos de Impacto** (escolhendo por checkbox em quais das 9 páginas de serviço aparecem) e **Membros** sem editar código.

## Adicionar Novo Projeto (Via Código Estático / Fallback)

1. Adicionar imagem em `src/Assets/Projects/` ou pasta apropriada
2. Importar imagem em `src/data/projects.ts`
3. Adicionar objeto via `make(...)` informando as páginas no campo `services` (ex: `["computacao", "websites"]`)

```typescript
{
  title: "Nome do Projeto",
  img: nomeImagem,
  description: "Descrição curta",
  link: "https://...",
  info: "Descrição detalhada...",
  members: getMembers(["Nome Membro 1", "Nome Membro 2"]),
  siteImage: previewImagem,
}
```

4. Se o membro não existir, adicionar em `src/data/members.ts`

## Adicionar Novo Membro

Em `src/data/members.ts`:

```typescript
"Novo Membro": "https://www.linkedin.com/in/novo-membro/"
```

## Alterar Layout Global

- **Header:** modificar `src/Components/Header/Main/index.tsx`
- **Footer:** modificar `src/Components/Footer/index.tsx`
- **Tema/cores:** modificar `@theme` em `src/index.css`
- **Classes utilitárias:** modificar `src/index.css`

## Alterar Conteúdo

- **Texto da página Home:** arquivos em `src/Pages/Home/Components/`
- **Dados de serviços:** `src/Services/servicosData.ts`
- **Dados da página Sobre:** componentes em `src/Pages/Sobre/Components/`

## Comandos

```bash
npm run dev      # Desenvolvimento (localhost:5173)
npm run build    # Build de produção (tsc -b && vite build)
npm run preview  # Preview do build
npm run lint     # ESLint
```

## Deploy

Deploy automático via Vercel ao fazer push na branch `main`. O build é executado no servidor Vercel com o comando `npm run build` e a saída em `dist/`.

**Importante:** Variáveis de ambiente do EmailJS devem ser configuradas no dashboard do Vercel (Settings → Environment Variables).

## Estrutura para Nova Funcionalidade

```
src/
├── Components/ → componentes reutilizáveis
├── Pages/      → páginas (cada uma em seu diretório)
├── hooks/      → hooks customizados
├── data/       → dados estáticos (membros, projetos)
└── Assets/     → imagens e ícones
```
