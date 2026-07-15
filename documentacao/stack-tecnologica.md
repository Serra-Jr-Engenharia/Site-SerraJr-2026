# Stack Tecnológica

## Dependências de Produção

| Tecnologia | Versão | Função | Onde é Usada |
|-----------|--------|--------|-------------|
| **react** | ^18.3.1 | Biblioteca principal para construção de UI | Todos os componentes e páginas |
| **react-dom** | ^18.3.1 | Renderização React no DOM | `src/main.tsx` |
| **react-router-dom** | ^6.27.0 | Roteamento SPA (client-side) | `src/App.tsx` (Routes), Header (NavLink/Link), Footer (Link) |
| **tailwindcss** | ^4.3.0 | Framework CSS utilitário via classes | Todos os arquivos TSX (classes Tailwind) |
| **@tailwindcss/vite** | ^4.3.0 | Plugin Vite para processar Tailwind v4 | `vite.config.ts` |
| **react-fast-marquee** | ^1.6.5 | Marquee para slider de logos | `src/Components/Slider/index.tsx`, StackMarquee das páginas |
| **swiper** | ^11.2.10 | Carrossel touch/slider | Swiper slides (legado, presente em dependências) |
| **@emailjs/browser** | ^4.4.1 | Envio de e-mail via cliente (sem backend) | `src/Pages/Contato/Components/Form/index.tsx` |
| **react-icons** | ^5.3.0 | Biblioteca de ícones SVG | Componentes diversos (ícones) |
| **react-tooltip** | ^5.30.1 | Tooltips | Componentes com dicas contextuais |
| **typewriter-effect** | ^2.21.0 | Efeito de máquina de escrever | `src/Pages/Home/Components/Banner/TypeWriterEffect/` 🔴 Dead code (não importado) |

## Dependências de Desenvolvimento

| Tecnologia | Versão | Função | Onde é Usada |
|-----------|--------|--------|-------------|
| **typescript** | ~5.6.2 | Tipagem estática e compilação TS | Todo o projeto |
| **vite** | ^5.4.10 | Bundler e dev server | `vite.config.ts`, scripts npm |
| **@vitejs/plugin-react** | ^4.3.3 | Plugin Vite para React (HMR, JSX) | `vite.config.ts` |
| **eslint** | ^9.13.0 | Linter de código | `eslint.config.js`, script lint |
| **typescript-eslint** | ^8.11.0 | Regras ESLint específicas para TypeScript | Configuração ESLint |
| **eslint-plugin-react-hooks** | ^5.0.0 | Regras para React Hooks | Configuração ESLint |
| **eslint-plugin-react-refresh** | ^0.4.14 | Regras para HMR do React | Configuração ESLint |
| **globals** | ^15.11.0 | Definições de globals para ESLint | Configuração ESLint |
| **lite-server** | ^2.6.1 | Servidor leve para testes | Script `start` |

## Infraestrutura

| Serviço | Função |
|---------|--------|
| **Vercel** | Hospedagem e deploy automático (static SPA) |
| **Google Fonts** | Fontes Space Grotesk, Poppins, Material Symbols |
| **EmailJS** | Serviço de envio de e-mail do formulário de contato |

## Fontes e Ícones

- **Space Grotesk**: Fonte principal do body (carregada via Google Fonts)
- **Poppins**: Fonte legada (mantida temporariamente para compatibilidade)
- **Material Symbols Outlined**: Ícones (carregados via Google Fonts com eixos FILL, wght, GRAD, opsz)

## Configuração de Build

- **Bundler**: Vite 5
- **TypeScript**: Modo `strict` habilitado
- **CSS**: Tailwind v4 via PostCSS (processado pelo plugin `@tailwindcss/vite`)
- **Deploy**: Vercel static build com rewrite de rotas SPA (`vercel.json`)
