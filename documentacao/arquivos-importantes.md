# Arquivos Importantes

## Tabela de Arquivos Críticos

| Arquivo | Responsabilidade | Impacto ao Alterar |
|---------|-----------------|-------------------|
| `src/App.tsx` | Roteamento global (15 rotas + 404) | **Crítico** — quebra toda a navegação do site |
| `src/main.tsx` | Entry point React (StrictMode + createRoot) | **Crítico** — quebra todo o app |
| `src/index.css` | Tema global Tailwind v4 (@theme + classes utilitárias) | **Alto** — afeta TODAS as páginas visualmente |
| `src/Pages/Home/index.tsx` | Página inicial | Médio — apenas a home quebra |
| `src/Pages/Computacao/index.tsx` | Página Eng. Computação | Médio — apenas a página quebra |
| `src/Pages/Mecanica/index.tsx` | Página Eng. Mecânica | Médio — apenas a página quebra |
| `src/Pages/SerraLab/index.tsx` | Página Serra Lab | Médio — apenas a página quebra |
| `src/Pages/Sobre/index.tsx` | Página Sobre Nós | Médio — apenas a página quebra |
| `src/Pages/Contato/index.tsx` | Página Contato | Médio — apenas a página quebra |
| `src/Pages/Servicos/index.tsx` | Página Serviços | Médio — apenas a página quebra |
| `src/Components/Header/Main/index.tsx` | Container do Header | **Alto** — navegação principal quebra |
| `src/Components/Header/Components/DesktopNavBar/index.tsx` | Navegação desktop + dropdown SERVIÇOS | **Alto** — navegação desktop quebra |
| `src/Components/Header/Components/MobileNavBar/index.tsx` | Navegação mobile | Médio — navegação mobile quebra |
| `src/Components/Footer/index.tsx` | Rodapé global | Médio — rodapé quebra em todas as páginas |
| `src/Components/CardPBrutalist/index.tsx` | Card de projeto expansível | **Alto** — usado em TODAS as páginas de serviço |
| `src/Components/PopUp/index.tsx` | Modal de detalhes de projeto | **Alto** — usado em TODOS os carrosséis de projeto |
| `src/Components/Slider/index.tsx` | Marquee de empresas parceiras | Baixo — apenas na Home |
| `src/Components/WhatsAppButton/index.tsx` | Botão flutuante WhatsApp | Baixo — apenas o botão some |
| `src/Components/ScrollToTop/index.tsx` | Scroll to top ao navegar | Baixo — sem ele, scroll acumula entre páginas |
| `src/data/projects.ts` | Dados de todos os projetos (computação + mecânica) | **Alto** — projetos somem das páginas |
| `src/data/members.ts` | Diretório central de ~27 membros | Médio — LinkedIn links quebram |
| `src/Services/servicosData.ts` | Dados das 3 áreas de serviço | Médio — página Servicos quebra |
| `src/Pages/Contato/Components/Form/index.tsx` | Formulário de contato com EmailJS | Médio — apenas o formulário quebra |
| `src/hooks/useFocusTrap.ts` | Focus trap para acessibilidade em modais | Baixo — acessibilidade de modais comprometida |
| `src/hooks/useReducedMotion.ts` | Detecção prefers-reduced-motion | Baixo — animações ignoram preferência do usuário |
| `src/hooks/useHashFocus.ts` | Scroll automático para hash na URL | Baixo — scroll para #projetos não funciona |
| `vite.config.ts` | Configuração do Vite + Tailwind plugin | **Crítico** — quebra o build |
| `vercel.json` | Configuração de deploy Vercel | **Crítico** — quebra o deploy (rewrites SPA) |
| `tsconfig.json` | Configuração TypeScript | **Alto** — quebra compilação |
| `eslint.config.js` | Regras de lint | Baixo — não quebra build (apenas alertas) |
| `.env` | Variáveis de ambiente (EmailJS) | Médio — formulário de contato para de funcionar |
