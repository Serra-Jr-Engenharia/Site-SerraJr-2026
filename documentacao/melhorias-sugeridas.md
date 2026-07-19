# Melhorias Sugeridas

## 1. Componentes Grandes

Os seguintes componentes têm mais de 150 linhas e poderiam ser extraídos em sub-componentes:

| Arquivo | Linhas | Sugestão |
|---------|--------|----------|
| `Home/Components/Banner/index.tsx` | ~211 | Extrair slide item, navegação, dots |
| `Computacao/Sections/Servicos.tsx` | ~241 | Extrair cards de serviço |
| `Mecanica/Sections/Servicos.tsx` | ~220 | Extrair cards de serviço |
| `SerraLab/Sections/Servicos.tsx` | ~288 | Extrair cards de serviço |
| `Sobre/Components/QuemSomos/index.tsx` | ~147 | Extrair card de membro |

## 2. Testes

O projeto não possui testes unitários ou de integração. Considerar adicionar:
- Testes de renderização dos componentes principais (Vitest + React Testing Library)
- Testes de acessibilidade (jest-axe)
- Testes de fluxo do formulário de contato
