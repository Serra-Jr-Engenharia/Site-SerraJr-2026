# Arquitetura Geral

## Tipo de Aplicação

**Single-Page Application (SPA)** 100% front-end, sem servidor backend. Todo o conteúdo é estático, renderizado no cliente via React. O roteamento é feito em tempo real pelo React Router sem recarregar a página.

## Fluxo Principal

```
Usuário
  │
  ▼
Navegador → https://serrajr.vercel.app/
  │
  ▼
Vercel → index.html (qualquer rota via rewrite)
  │
  ▼
main.tsx → createRoot → StrictMode → <App />
  │
  ▼
App.tsx
  ├── Router (BrowserRouter)
  │   ├── ScrollToTop
  │   ├── <Header />           → Sticky nav (DesktopNavBar + MobileNavBar)
  │   ├── <main id="main-content">
  │   │   └── <Routes>
  │   │       ├── "/" → Home
  │   │       ├── "/SobreNos" → Sobre
  │   │       ├── "/contatos" → Contato
  │   │       ├── "/servicos" → Servicos
  │   │       ├── "/computacao" → Computacao
  │   │       ├── "/mecanica" → Mecanica
  │   │       ├── "/serraLab" → SerraLab
  │   │       ├── "/websites" → Websites
  │   │       ├── "/sistemas-web" → SistemasWeb
  │   │       ├── "/app-mobile" → AppMobile
  │   │       ├── "/manutencao-equipamentos" → ManutencaoEquipamentos
  │   │       ├── "/desenho-tecnico" → DesenhoTecnico
  │   │       ├── "/prototipagem" → Prototipagem
  │   │       ├── "/automacao" → Automacao
  │   │       └── "*" → ErrorPage (404)
  │   ├── <Footer />
  │   └── <WhatsAppButton />
```

## Padrão de Página

Todas as páginas de serviço (Computação, Mecânica, Serra Lab, e sub-páginas) seguem o mesmo padrão de 5 seções:

```
Page
  ├── Hero          → Título, badge, imagem decorativa, descrição
  ├── Servicos      → Cards de serviço com ícones (estilo terminal/CAD/3D printer)
  ├── Projetos      → Carrossel de projetos (CardPBrutalist + Popup)
  ├── StackMarquee  → Tecnologias/ferramentas em marquee
  └── CTA           → Call-to-action: "Entre em Contato"
```

Cada seção é um arquivo separado em `Sections/`.

## Estado e Dados

- **Não há estado global** (Context API / Redux / Zustand)
- Cada componente gerencia seu próprio estado com `useState` e `useEffect`
- Dados estáticos centralizados em `src/data/` e `src/Services/`
- O hook `useReducedMotion()` é o único efeito colateral global (aplica classe no `<html>`)

## Deploy

- Hospedado no **Vercel** como static SPA
- `vercel.json` configura rewrite: toda requisição → `index.html`
- Build: `tsc -b && vite build` → saída em `dist/`
- Deploy automático via git push na branch `main`

## Relação Front-end / Back-end

**Não há backend.** O único serviço externo consumido é o **EmailJS** (API de e-mail cliente-side), usado no formulário de contato. As variáveis de ambiente (`VITE_EMAILJS_*`) são expostas no front-end (padrão Vite).
