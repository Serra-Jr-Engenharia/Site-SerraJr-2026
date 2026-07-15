# Gerenciamento de Estado

## Ausência de Estado Global

**Não há estado global** neste projeto. Nenhum Context API, Redux, Zustand, ou qualquer outro sistema de gerenciamento de estado compartilhado.

Cada página é **autossuficiente** em termos de estado. Os únicos mecanismos de estado utilizados são:

- `useState` — estado local de componentes (ex: toggleMenu, currentSlide, isExpanded)
- `useEffect` — efeitos colaterais (ex: scroll listener, auto-play, EmailJS send)
- `useRef` — referências mutáveis que não causam re-render (ex: prefers-reduced-motion, diálogo focus trap)

## Único "Estado Compartilhado"

O hook `useReducedMotion()` é chamado no `App.tsx` e aplica um efeito colateral global (adiciona/remove classe CSS no `<html>`), mas **não compartilha estado** entre componentes — cada componente lê a preferência via CSS.

## Por que não há Estado Global

O projeto é um **site institucional estático** sem:
- Autenticação de usuário
- Dados dinâmicos que precisam ser compartilhados entre páginas
- Carrinho de compras ou estado de formulário multi-passo
- Cache de dados de API

Cada página carrega seus dados de arquivos estáticos (`data/`, `Services/`) e não precisa se comunicar com outras páginas.

## Quando Considerar Adicionar Estado Global

Se o projeto evoluir para incluir:
- **Tema dark/light**: localStorage + Context API
- **Múltiplas páginas com dados compartilhados**: React Context ou Zustand
- **Integração com API externa**: React Query / TanStack Query
- **Formulário multi-passo**: useReducer + Context
- **Autenticação**: Context API + localStorage/sessionStorage
