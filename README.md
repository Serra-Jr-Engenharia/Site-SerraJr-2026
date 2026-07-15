<div align="center">

# 🔷 SERRA JR. ENGENHARIA — SITE OFICIAL 2026

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

<br>

<img src="src/Assets/Global/LogoSiteSerraJr.svg" alt="Serra Jr. Engenharia" width="320">

</div>

---

<div align="center" style="border: 6px solid #000; padding: 32px 24px; background: #ffe083; margin: 24px 0;">

## 🏛️ SOBRE O PROJETO

</div>

Site institucional da **Serra Jr. Engenharia**, empresa júnior do **Instituto Politécnico da Universidade do Estado do Rio de Janeiro (IPRJ/UERJ)**. Fundada em **8 de maio de 2002**, a Serra Jr. é formada exclusivamente por alunos dos cursos de **Engenharia Mecânica** e **Engenharia de Computação**, com o objetivo de proporcionar experiência prática empresarial aos estudantes.

> 🔧 **Missão:** Incentivar a inserção e o desenvolvimento dos alunos na prática empresarial, oferecendo serviços de engenharia de qualidade ao mercado.

Este repositório contém a versão **2026** do site, com redesign completo em estilo **Neo-Brutalista**, migração para **Tailwind CSS v4** e foco em performance, acessibilidade e identidade visual marcante.

<div align="center" style="border: 6px solid #000; padding: 24px; background: #fd761a; color: #fff; margin: 32px 0;">

## ⚡ TECNOLOGIAS

</div>

<div align="center">

| Frontend              | Estilização         | Build      | Utilitários        |
| :-------------------- | :------------------ | :--------- | :----------------- |
| React 18 + TypeScript | Tailwind CSS v4     | Vite       | EmailJS            |
| React Router DOM      | Space Grotesk 🔤    | TypeScript | react-fast-marquee |
| Swiper                | Material Symbols 🎯 | ESLint     | react-tooltip      |

</div>

<div align="center" style="border: 6px solid #000; padding: 24px; background: #004ac6; color: #fff; margin: 32px 0;">

## 🎨 DESIGN SYSTEM — NEO-BRUTALISTA

</div>

<div align="center">

| Tokens            | Valores                                                      |
| :---------------- | :----------------------------------------------------------- |
| 🖤 **Bordas**     | Grossas (4px–8px), pretas sólidas                            |
| 🌑 **Sombras**    | Sólidas sem blur (4px–16px)                                  |
| 📐 **Cantos**     | Retos (`border-radius: 0` como padrão)                       |
| 🔤 **Tipografia** | `Space Grotesk` (body), `Material Symbols Outlined` (ícones) |
| 🎯 **Paleta**     | Cores vibrantes e sólidas, sem gradientes                    |
| 📱 **Responsivo** | Mobile-first com breakpoint `max-[1100px]`                   |
| 🔲 **Badges**     | Rotação sutil (`rotate-1`, `-rotate-2`, `±12deg`)            |

</div>

<div align="center" style="border: 6px solid #000; padding: 24px; background: #dbe1ff; color: #000; margin: 32px 0;">

## 📁 ESTRUTURA DO PROJETO

</div>

```
src/
├── 📂 Assets/          # Imagens, ícones e logos
├── 📂 Components/      # Componentes compartilhados (Header, Footer, Slider, etc.)
├── 📂 Pages/           # Páginas do site
│   ├── 🏠 Home         # Banner, Sobre Nós, marquee de parceiros
│   ├── 💻 Computação   # Projetos e serviços de Computação
│   ├── ⚙️ Mecânica     # Projetos e serviços de Mecânica
│   ├── 🔬 SerraLab     # Laboratório de inovação
│   ├── 📖 Sobre        # Histórico e equipe
│   ├── 📞 Contato      # Formulário via EmailJS
│   ├── 🛠️ Serviços     # Portfólio de serviços
│   └── ❌ ErrorPage    # Página 404
├── 📂 Routes/          # Configuração de rotas
├── 📂 Styles/          # Estilos globais residuais
├── 📂 Utils/           # Utilitários
├── 🎨 index.css        # Tokens Tailwind e classes utilitárias
└── 🚀 main.tsx         # Entry point
```

<div align="center" style="border: 6px solid #000; padding: 24px; background: #fcf9f8; color: #000; margin: 32px 0;">

## 📚 DOCUMENTAÇÃO

</div>

A documentação técnica completa do projeto está em [`documentacao/`](documentacao/), incluindo stack, arquitetura, rotas, componentes, hooks, design system e guia de manutenção.

<div align="center" style="border: 6px solid #000; padding: 24px; background: #000; color: #fff; margin: 32px 0;">

## 🚀 COMO RODAR

</div>

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview
```

<div align="center" style="border: 6px solid #000; padding: 24px; background: #ffb690; color: #000; margin: 32px 0;">

## 👥 EQUIPE

</div>

### 🟦 2026

<div align="center">

| Membro                                                       | Papel                       |
| :----------------------------------------------------------- | :-------------------------- |
| [**Igor Carvalhaes**](https://github.com/igcarvalhaes)       | 🎨 Design e Desenvolvimento |
| [**Kamay**](https://github.com/Kamay821)                     | 💻 Desenvolvimento          |
| [**João Victor de Oliveira**](https://github.com/TheVicttor) | 💻 Desenvolvimento          |
| **João Henrique**                                            | 📢 Marketing                |

</div>

### 🟧 2024

<div align="center">

| Membro                                                       | Papel              |
| :----------------------------------------------------------- | :----------------- |
| [**João Victor de Oliveira**](https://github.com/TheVicttor) | 💻 Desenvolvimento |
| [**Carolina Dornellas**](https://github.com/cdornellas)      | 💻 Desenvolvimento |
| [**Matheus Lopes**](https://github.com/lopesmatheus1)        | 💻 Desenvolvimento |
| [**Bryan Angel**](https://github.com/BryanDevil12)           | 💻 Desenvolvimento |
| [**Wanessa de Souza**](https://github.com/wanessasfernandes) | 💻 Desenvolvimento |
| [**Victor Hugo**](https://github.com/arsvictorhugo)          | 💻 Desenvolvimento |
| [**Luis Eduardo**](https://github.com/EduH3435)              | 💻 Desenvolvimento |
| [**Lorena**](https://github.com/lenaalves)                   | 💻 Desenvolvimento |

</div>

---

<div align="center" style="border: 6px solid #000; padding: 24px; background: #fcf9f8; margin: 24px 0;">
Feito com ❤️ pela equipe de desenvolvimento da Serra Jr. Engenharia

</div>
