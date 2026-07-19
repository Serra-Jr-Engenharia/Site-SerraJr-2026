# Componentes

## 1. Header (`src/Components/Header/`)

### Header Main (`src/Components/Header/Main/index.tsx`)

**Responsabilidade:** Container sticky da navegação principal. Gerencia o estado do menu mobile e o efeito de blur ao scroll.

**Props:** Nenhuma

**Estado interno:**
- `toggleMenu: boolean` — controle do menu mobile
- `scrolled: boolean` — true se scrollY > 8

**Onde é usado:** `src/App.tsx` (renderizado sempre, fora do Routes)

**Dependências:** DesktopNavBar, MobileNavBar, MenuButton

### DesktopNavBar (`src/Components/Header/Components/DesktopNavBar/index.tsx`)

**Responsabilidade:** Barra de navegação para desktop (visível acima de 1100px). Inclui logo, links de navegação, dropdown SERVIÇOS e CTA.

**Props:** Nenhuma

**Estado interno:**
- `subMenu: boolean` — controle do dropdown SERVIÇOS

**Constantes:**
- `SERVICE_GROUPS` — 2 grupos (COMPUTAÇÃO com 3 itens, MECÂNICA com 4 itens), cada item com label, rota e ícone Material Symbols

**Comportamento:**
- Dropdown abre/fecha ao clicar no botão SERVIÇOS
- Fecha ao clicar fora (event listener mousedown + useRef)
- Fecha ao pressionar Escape
- Fecha ao selecionar um item (navega com useNavigate)
- Link "FAÇA SEU PROJETO" → `/contatos`
- Logo com borda preta e efeito hover (translate + shadow)
- NavLinks com destaque via `useMatch` para active state

### MobileNavBar (`src/Components/Header/Components/MobileNavBar/index.tsx`)

**Responsabilidade:** Menu de navegação para mobile (oculto acima de 1100px). Dropdown absoluto com links e sub-seções.

**Props:**
- `status: boolean` — aberto/fechado
- `toogle: (value: boolean) => void` — função para alterar estado

**Comportamento:**
- Visibilidade controlada por opacity/visibility/pointer-events
- Seções: HOME, SOBRE NÓS, ÁREAS, COMPUTAÇÃO (3 links), MECÂNICA (4 links), CONTATO
- Cada link → toogle(false) para fechar o menu

### MenuButton (`src/Components/Header/Components/MenuButton/index.tsx`)

**Responsabilidade:** Botão hamburger para mobile. Alterna entre ícone `menu` e `close`.

**Props:**
- `status: boolean` — estado atual do menu
- `onClick: () => void` — callback de toggle

**Acessibilidade:** `aria-expanded`, `aria-controls="mobile-nav"`, `aria-label` dinâmico

---

## 2. Footer (`src/Components/Footer/index.tsx`)

**Responsabilidade:** Rodapé global do site.

**Props:** Nenhuma

**Estrutura:**
- Coluna esquerda: logo "SERRA JR." rotacionado, tagline, redes sociais (Instagram, Facebook, LinkedIn)
- Coluna direita: Navegação + Contato (e-mail, horário)
- Copyright com ano dinâmico

**Responsivo:** `flex-col` mobile, `flex-row` desktop (min-[1101px])

---

## 3. CardPBrutalist (`src/Components/CardPBrutalist/index.tsx`)

**Responsabilidade:** Card de projeto no estilo neo-brutalista. Recolhido (estreito, 100px) ou expandido (largo, 230px).

**Props:**
- `title: string` — título do projeto
- `img?: string` — imagem ilustrativa
- `description?: string` — descrição
- `link: string` — URL externa
- `isExpanded: boolean` — estado de expansão
- `onClick: () => void` — toggle expandir/recolher
- `onSaibaMais: () => void` — abre Popup
- `showTopRightImage?: boolean` — mostra botão de link externo

**Acessibilidade:** `role="button"`, `tabIndex={0}`, navegação por teclado (Enter/Space)

---

## 4. PopUp (`src/Components/PopUp/index.tsx`)

**Responsabilidade:** Modal de detalhes de projeto. Exibe informações completas, lista de membros e preview do site.

**Props:**
- `title: string` — título
- `img: string` — logo do projeto
- `info: string` — descrição detalhada
- `members: MemberInfo[]` — membros envolvidos
- `onClose: () => void` — fechar
- `onPrev?: () => void` — projeto anterior
- `onNext?: () => void` — próximo projeto
- `siteImage?: string` — screenshot do site para preview

**Comportamento:**
- Focus trap ativo (useFocusTrap)
- Navegação por setas do teclado
- Bloqueio de scroll do body
- Preview fullscreen ao clicar "Visualizar projeto"
- Botão de LinkedIn para cada membro (se disponível; se não, ícone desbotado)

---

## 5. Slider (`src/Components/Slider/index.tsx`)

**Responsabilidade:** Marquee de empresas parceiras (InovaFri, RioJunior, IPRJ, LigaJr).

**Props:** Nenhuma

**Funcionamento:** `react-fast-marquee` com `autoFill`, `loop={0}`, `speed={50}`, `gradient={false}`. Logos em cards brutalistas com fundos coloridos.

---

## 6. WhatsAppButton (`src/Components/WhatsAppButton/index.tsx`)

**Responsabilidade:** Botão flutuante do WhatsApp, fixo no canto inferior.

**Props:** Nenhuma (número hardcoded no componente)

---

## 7. ImageModal (`src/Components/ImageModal/index.tsx`)

**Responsabilidade:** Modal para exibir imagens em fullscreen. Usado na galeria do SerraLab, fotos de equipe e eventos.

**Props:** `src`, `alt`, `onClose`

---

## 8. ScrollToTop (`src/Components/ScrollToTop/index.tsx`)

**Responsabilidade:** Scrolla para o topo da página sempre que a rota muda (usa `useLocation()` do React Router).

**Props:** Nenhuma

---

## 9. ServiceCard (`src/Pages/Servicos/Components/ServiceCard.tsx`)

**Responsabilidade:** Card de serviço genérico usado na página `/servicos`.

**Props:**
- `area: ServiceArea` — dados da área (id, título, ícone, descrição, cor, rota, serviços)

**Estrutura:** Header colorido, ícone, título, descrição, lista de serviços, link "VER DETALHES"

---
