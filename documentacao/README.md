# Serra Jr. Engenharia — Site Institucional

## Objetivo

Site institucional da **Serra Jr. Engenharia**, Empresa Júnior do Instituto Politécnico da UERJ (IPRJ/UERJ). O site funciona como vitrine digital da EJ, apresentando seus serviços de Computação e Mecânica, portfólio de projetos realizados, informações institucionais e canal de contato para captação de novos clientes.

## Problema que Resolve

- Ausência de presença digital profissional da EJ
- Dificuldade de clientes em potencial conhecerem os serviços oferecidos
- Falta de um portfólio centralizado dos projetos já executados
- Necessidade de um canal de contato direto para orçamentos

## Stack Principal

| Tecnologia | Versão | Função |
|-----------|--------|--------|
| React | ^18.3.1 | Biblioteca de componentes |
| TypeScript | ~5.6.2 | Tipagem estática |
| Vite | ^5.4.10 | Bundler e dev server |
| Tailwind CSS | ^4.3.0 | Framework CSS utilitário |
| React Router | ^6.27.0 | Roteamento SPA |
| EmailJS | ^4.4.1 | Envio de formulário sem backend |

## Como Rodar Localmente

```bash
npm install
npm run dev      # Dev server em http://localhost:5173
npm run build    # Build de produção em dist/
npm run preview  # Preview do build
npm run lint     # ESLint
```

## Deploy

O deploy é feito automaticamente pelo **Vercel** ao fazer push na branch `main`. O arquivo `vercel.json` configura rewrites para SPA (toda rota cai em `index.html`).

## Ordem Recomendada de Leitura da Documentação

1. `onboarding-dev.md` — Guia inicial para novos desenvolvedores
2. `arquitetura.md` — Entenda como o sistema funciona
3. `stack-tecnologica.md` — Tecnologias utilizadas
4. `estrutura-pastas.md` — Organização do código
5. `rotas.md` — Navegação do sistema
6. `componentes.md` — Componentes do sistema
7. `fluxo-dados.md` — Como os dados trafegam
8. `estilos-design-system.md` — Sistema de design
9. Demais arquivos conforme necessidade
