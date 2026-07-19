# Estrutura de Pastas

```
src/
├── App.tsx                      → Roteamento global (15 rotas + 404)
├── main.tsx                     → Entry point React (StrictMode + App)
├── index.css                    → Tema global Tailwind v4 @theme + classes utilitárias
├── vite-env.d.ts                → Tipos Vite (import.meta.env)
│
├── Assets/                      → Imagens organizadas em subdiretórios
│   ├── Global/                  → Logo, favicon, ícones sociais (whatsapp, instagram, linkedin, etc.)
│   ├── Membros/                 → Fotos individuais dos membros (24 PNGs)
│   ├── SobreNos/                → Imagens da página Sobre (equipe, eventos, selos)
│   ├── Sliders/                 → Logos de empresas parceiras (InovaFri, IPRJ, etc.)
│   ├── SerraLab/                → Imagens do laboratório e ícones SVG
│   ├── Mecanica/                → Imagens da página Mecânica (logos, projetos)
│   ├── Computacao/              → Imagens da página Computação (logos, projetos)
│   ├── Projects/                → Previews de projetos (PPG-CTM, ODS, ETArserra, serra)
│   ├── Contact/                 → Imagem da página de contato
│   └── CompPage/                → Logos de projetos de computação (friburguense, pagil, etc.)
│
├── Components/                  → Componentes compartilhados (11)
│   ├── CardPBrutalist/index.tsx → Card de projeto expansível (neo-brutalista)
│   ├── Footer/index.tsx         → Rodapé global
│   ├── Header/
│   │   ├── Main/index.tsx       → Header: container sticky + scroll effect
│   │   └── Components/
│   │       ├── DesktopNavBar/   → Nav desktop (logo, links, dropdown SERVIÇOS)
│   │       ├── MobileNavBar/    → Nav mobile (menu absoluto dropdown)
│   │       └── MenuButton/      → Botão hamburger (menu/close)
│   ├── ImageModal/index.tsx     → Modal de imagem fullscreen
│   ├── PopUp/index.tsx          → Modal de detalhes de projeto
│   ├── ScrollToTop/index.tsx    → Scroll to top ao navegar entre rotas
│   ├── Slider/index.tsx         → Marquee de empresas parceiras
│   └── WhatsAppButton/index.tsx → Botão flutuante do WhatsApp
│
├── Pages/                       → 15 páginas
│   ├── Home/                    → Página inicial (/)
│   │   └── Components/
│   │       ├── Banner/          → Carrossel 3 slides + slidesData.ts
│   │       ├── ExitIntentModal/ → Modal de saída + hook useExitIntent
│   │       └── SobreNos/        → Seção Sobre Nós da home
│   │
│   ├── Computacao/              → /computacao — Hero, Servicos, Projetos, StackMarquee, CTA
│   │   ├── Sections/            → Hero, Servicos, Projetos, StackMarquee, CTA
│   │   └── projectsData.ts      → Dados dos projetos de computação
│   │
│   ├── Mecanica/                → /mecanica — mesma estrutura
│   │   └── Sections/            → Hero, Servicos, Projetos, StackMarquee, CTA
│   │
│   ├── SerraLab/                → /serraLab — Hero, Servicos, Galeria, StackMarquee, CTA
│   │   └── Sections/            → Hero, Servicos, Galeria, StackMarquee, CTA
│   │
│   ├── Sobre/                   → /SobreNos — 7 seções
│   │   └── Components/          → HeroSection, QuemSomos, Historia, MEJSection,
│   │                               Beneficios, Cultura, Equipe
│   │
│   ├── Contato/                 → /contatos — Hero, Form, InfoCards, Mapa
│   │   └── Components/          → Banner(Hero), Form, InfoCards, Map
│   │
│   ├── Servicos/                → /servicos — Hero, ServiceCards
│   │   ├── Sections/            → Hero, ServiceCards
│   │   └── Components/          → ServiceCard
│   │
│   ├── ErrorPage/               → /* — Página 404 com terminal animado
│   │
│   ├── Websites/                → /websites
│   ├── SistemasWeb/             → /sistemas-web
│   ├── AppMobile/               → /app-mobile
│   ├── ManutencaoEquipamentos/  → /manutencao-equipamentos
│   ├── DesenhoTecnico/          → /desenho-tecnico
│   ├── Prototipagem/            → /prototipagem
│   └── Automacao/               → /automacao
│       └── Sections/            → (todas: Hero, Servicos, Projetos, StackMarquee, CTA)
│
├── hooks/                       → 4 hooks customizados
│   ├── useHashFocus.ts          → Scroll para elemento por hash na URL
│   ├── useReducedMotion.ts      → Detecta prefers-reduced-motion
│   ├── useFocusTrap.ts          → Focus trap para modais
│   └── useScrollProgress.ts     → Progresso de scroll 0-1
│
├── data/                        → Dados estáticos do sistema
│   ├── members.ts               → Diretório de ~27 membros com LinkedIn
│   └── projects.ts              → Projetos de computação e mecânica (~16)
│
└── Services/                    → Dados de serviço e configurações
    ├── servicosData.ts          → 3 áreas de serviço (Computação, Mecânica, Serra Lab)
    ├── compData.ts              → 🔴 Dead code (não importado)
    ├── mechanicData.ts          → 🔴 Dead code (não importado)
    ├── aboutUsData.ts           → 🔴 Dead code (não importado)
    └── config.ts                → 🔴 Dead code (não importado)
```

## Relação entre Módulos

```
App.tsx (Router)
  ├── Header (sticky)
  │   ├── DesktopNavBar → react-router-dom Link/NavLink
  │   ├── MobileNavBar  → react-router-dom Link
  │   └── MenuButton    → toggle useState
  │
  ├── Routes → Page
  │   └── Page → Sections → Components
  │       ├── Sections → hooks (useHashFocus, useScrollProgress)
  │       └── Components → data/ + Services/
  │
  ├── Footer
  └── WhatsAppButton
```
