# Se você acabou de entrar nesse projeto

Bem-vindo! Este guia vai te ajudar a entender o projeto rapidamente.

## Primeiros Passos

```bash
git clone <url-do-repositorio>
cd Site-SerraJr-2024
npm install
npm run dev
```

O servidor de desenvolvimento vai iniciar em `http://localhost:5173`.

## Ordem Ideal para Estudar o Sistema

### 1. README.md (visão geral)
Leia o README para entender o propósito do projeto, stack e setup.

### 2. stack-tecnologica.md (tecnologias)
Conheça as tecnologias usadas. Se você não conhece Tailwind v4 ou React Router v6, esse é o momento.

### 3. estrutura-pastas.md (organização)
Entenda como o código está organizado. Isso vai te ajudar a encontrar arquivos rapidamente.

### 4. arquitetura.md (como funciona)
Entenda o fluxo da aplicação SPA, roteamento e relação entre componentes.

### 5. rotas.md (navegação)
Veja todas as rotas e como a navegação funciona.

### 6. componentes.md (componentes)
Conheça os componentes compartilhados e suas props.

### 7. fluxo-dados.md (dados)
Entenda como os dados trafegam na aplicação.

### 8. estilos-design-system.md (design)
Conheça os tokens de design, classes utilitárias e como estilizar.

## Arquivos para Entender Primeiro

| Ordem | Arquivo | Por que ler |
|-------|---------|-------------|
| 1 | `src/App.tsx` | Roteamento global — todas as rotas do sistema |
| 2 | `src/index.css` | Tema Tailwind v4 — cores, sombras, classes utilitárias |
| 3 | `src/data/members.ts` | Diretório de membros — como adicionar/editar |
| 4 | `src/data/projects.ts` | Dados de projetos — portfólio da EJ |
| 5 | `src/Services/servicosData.ts` | Dados de serviços — áreas de atuação |
| 6 | `src/Components/Header/Main/index.tsx` | Header — navegação principal |
| 7 | `src/Pages/Home/index.tsx` | Home page — página mais complexa |

## O que Não Alterar sem Cuidado

| Arquivo | Por que |
|---------|---------|
| `src/App.tsx` | Gerencia TODAS as rotas. Um erro aqui quebra toda a navegação |
| `src/index.css` (@theme) | As cores e tokens afetam o site inteiro |
| `src/data/members.ts` | Contém links de LinkedIn — remover um membro afeta projetos que o referenciam |
| `src/Components/CardPBrutalist/index.tsx` | Usado em TODAS as páginas de serviço |
| `src/Components/Header/Components/DesktopNavBar/index.tsx` | Contém SERVICE_GROUPS com todas as rotas do dropdown |

## Partes Críticas do Sistema

### Formulário de Contato
Depende de variáveis de ambiente do EmailJS (ver `variaveis-ambiente.md`). Sem elas, o formulário não funciona e exibe um alerta. As variáveis precisam estar configuradas tanto no `.env` local quanto no Vercel.

### Carrosséis de Projetos
Usam `useState` para controle de slide e `translateX` para animação. O `useEffect` recalcula o número de páginas com base no `window.innerWidth`. Cuidado ao modificar — a lógica de responsividade é manual.

### Header Sticky
O efeito de blur ao scroll depende de um `useEffect` com listener de scroll. A transição entre fundo sólido e translúcido é feita via classes condicionais.

## Convenções do Projeto

- **TypeScript sem `any`** — usar `unknown` quando o tipo não for conhecido
- **Tailwind v4** — preferir classes nativas (`w-8` em vez de `w-[32px]`)
- **Mobile-first** — usar `max-[1100px]:` para responsivo
- **Commits em português** — ex: `feat: adicionar...`, `fix: corrigir...`
- **Commits atômicos** — um commit por feature/seção

## Fluxo de Contribuição

1. Crie uma branch a partir de `novo-design-serra`
2. Faça commits atômicos
3. Abra PR para `novo-design-serra` ou `main`
4. O deploy é automático via Vercel ao fazer push na `main`

## Dúvidas Frequentes

**Onde estão as imagens?**
Em `src/Assets/`, organizadas por contexto (Global, Membros, Sliders, etc.)

**Como adicionar um membro?**
Edite `src/data/members.ts` adicionando ao `membersDirectory`.

**Como adicionar um projeto?**
Edite `src/data/projects.ts` e adicione ao array apropriado.

**O site tem backend?**
Não. É 100% front-end. O único serviço externo é o EmailJS.

**Como fazer deploy?**
Push na branch `main`. O Vercel faz o resto.
