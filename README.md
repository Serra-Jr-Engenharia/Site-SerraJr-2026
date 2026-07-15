# Serra Jr. Engenharia — Site Oficial 2026

Site institucional da **Serra Jr. Engenharia**, empresa júnior do Instituto Politécnico da Universidade do Estado do Rio de Janeiro (IPRJ/UERJ). Fundada em 2002, a Serra Jr. é formada exclusivamente por alunos dos cursos de Engenharia Mecânica e Engenharia de Computação, com o objetivo de proporcionar experiência prática empresarial aos estudantes.

Este repositório contém a versão **2026** do site, com redesign completo em estilo **Neo-Brutalista**, migração para **Tailwind CSS v4** e foco em performance, acessibilidade e identidade visual marcante.

## Tecnologias

- **React 18** + **TypeScript**
- **Tailwind CSS v4** — utilitário de estilização com tokens personalizados
- **Vite** — bundler e dev server
- **React Router DOM** — navegação SPA
- **EmailJS** — formulário de contato sem backend
- **react-fast-marquee** — animações de marquee
- **Swiper** — carrossel de banners

## Design System — Neo-Brutalista

- Bordas pretas grossas (4px–8px) e sombras sólidas sem blur
- Cantos retos como padrão
- Tipografia **Space Grotesk** (body) e **Material Symbols Outlined** (ícones)
- Paleta de cores vibrante e sólida, sem gradientes
- Mobile-first com breakpoint custom `max-[1100px]`

## Estrutura do Projeto

```
src/
├── Assets/          # Imagens, ícones e logos
├── Components/      # Componentes compartilhados (Header, Footer, Slider, etc.)
├── Pages/           # Páginas do site (Home, Computacao, Mecanica, SerraLab, Sobre, Contato, Servicos, ErrorPage)
├── Routes/          # Configuração de rotas
├── Styles/          # Estilos globais residuais
├── Utils/           # Utilitários
├── index.css        # Tokens Tailwind e classes utilitárias
└── main.tsx         # Entry point
```

## Páginas

- **Home** — Banner com carrossel, seção Sobre Nós, marquee de empresas parceiras
- **Computação** — Projetos e serviços de Engenharia de Computação
- **Mecânica** — Projetos e serviços de Engenharia Mecânica
- **SerraLab** — Laboratório de inovação (mantém GearsBackground)
- **Sobre** — Histórico e equipe
- **Contato** — Formulário via EmailJS
- **Serviços** — Portfólio de serviços oferecidos

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Equipe 2026

| Membro | Papel |
|--------|-------|
| Igor Carvalhaes | Design e Desenvolvimento |
| Kamay | Desenvolvimento |
| João Victor | Desenvolvimento |
| João Henrique | Marketing |

---

## Equipe 2024

| Membro | Papel |
|--------|-------|
| João Victor de Oliveira | Desenvolvimento |
| Carolina Dornellas | Desenvolvimento |
| Matheus Lopes | Desenvolvimento |
| Bryan Angel | Desenvolvimento |
| Wanessa de Souza | Desenvolvimento |
| Victor Hugo | Desenvolvimento |
| Luis Eduardo | Desenvolvimento |
| Lorena | Desenvolvimento |

---

Feito com ❤️ pela equipe de desenvolvimento da Serra Jr. Engenharia.
