# Estilos e Design System

## Configuração Tailwind v4

O Tailwind CSS v4 é configurado via diretiva `@theme` no arquivo `src/index.css`. Não há arquivo `tailwind.config.js` (Tailwind v4 usa configuração via CSS nativamente).

## Tokens de Design

### Cores — Paleta Neo-Brutalista (Stitch)

| Token | Hex | Uso |
|-------|-----|-----|
| `background` | `#fcf9f8` | Fundo principal (off-white) |
| `on-background` | `#1c1b1b` | Texto sobre fundo |
| `primary` | `#004ac6` | Azul primário (cards recolhidos, CTA) |
| `primary-container` | `#2563eb` | Azul claro (logo header, hover links) |
| `secondary-container` | `#fd761a` | Laranja (badges, CTAs) |
| `secondary-fixed-dim` | `#ffb690` | Laranja claro (cards de serviço) |
| `tertiary-fixed` | `#ffe083` | Amarelo (badges, destaques) |
| `primary-fixed` | `#dbe1ff` | Azul claro (cards computação) |
| `surface-variant` | `#e5e2e1` | Cinza claro (superfícies secundárias) |
| `error-container` | `#ffdad6` | Vermelho claro (cards erro/alerta) |
| `outline` | `#737686` | Contornos |
| `purple-dark` | `#2D1547` | Fundo Serra Lab |

### Cores — Paleta Antiga (serra-*, mantida para transição)

| Token | Hex | Status |
|-------|-----|--------|
| `serra-dark` | `#000d1a` | Legado |
| `serra-cyan` | `#04add7` | Legado |
| `serra-orange` | `#fd6300` | Legado |
| `serra-navy` | `#001830` | Legado |
| `serra-slate` | `#1a3350` | Legado |

### Sombras Sólidas (Brutalistas)

| Token | Valor | Uso |
|-------|-------|-----|
| `shadow-brutalist-1` | `4px 4px 0 0 #000` | Botões, badges |
| `shadow-brutalist-2` | `8px 8px 0 0 #000` | Cards, header |
| `shadow-brutalist-3` | `12px 12px 0 0 #000` | Dropdowns, cards grandes |
| `shadow-brutalist-heavy` | `16px 16px 0 0 #000` | Modais, Popup |

Todas as sombras são **pretas sólidas sem blur** (característica neo-brutalista).

### Espaçamentos

| Token | Valor | Uso |
|-------|-------|-----|
| `margin-desktop` | `64px` | Padding lateral em desktop |
| `margin-mobile` | `20px` | Padding lateral em mobile |
| `gutter` | `24px` | Gap entre elementos |
| `stroke-bold` | `6px` | Bordas grossas (cards principais) |
| `stroke-thin` | `3px` | Bordas finas |

### Raio

| Token | Valor | Uso |
|-------|-------|-----|
| `radius-brutalist` | `0px` | Cantos retos para elementos brutalistas |

**Nota:** `radius-brutalist` NÃO sobrescreve `rounded-lg`, `rounded-xl`, `rounded-full` — que podem ser usados em elementos não-brutalistas.

### Fonte

| Token | Valor | Uso |
|-------|-------|-----|
| `--font-display` | `"Space Grotesk", sans-serif` | Títulos e body |

## Classes Utilitárias Customizadas

### Botão Brutalista (`.brutalist-button`)

```css
.brutalist-button {
  border: 4px solid #000;
  box-shadow: 6px 6px 0px 0px #000;
  font-weight: 800;
  text-transform: uppercase;
}
.brutalist-button:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px 0px #000;
}
.brutalist-button:active {
  transform: translate(4px, 4px);
  box-shadow: 2px 2px 0px 0px #000;
}
```

### Card Brutalista (`.brutalist-card`)

```css
.brutalist-card {
  border: 6px solid #000;
  box-shadow: 12px 12px 0px 0px #000;
}
.brutalist-card:hover {
  transform: translate(-4px, -4px);
  box-shadow: 16px 16px 0px 0px #000;
}
```

### Fundos Decorativos

| Classe | Aparência | Uso |
|--------|-----------|-----|
| `.dot-grid-bg` | Pontos pretos 1.5px, fundo azul claro | Seções de destaque |
| `.dot-grid-bg-yellow` | Pontos pretos 1.5px, fundo amarelo | Sobre Nós (Home) |
| `.dot-grid-bg-purple` | Pontos pretos 1.5px, fundo roxo | Serra Lab |
| `.dot-grid-bg-navy` | Pontos brancos translúcidos, fundo escuro | Seções dark |
| `.dot-grid-bg-primary` | Pontos brancos 1.5px, fundo azul primário | Seções primary |
| `.blueprint-bg` | Pontos azuis translúcidos, fundo off-white | Blueprint |
| `.graph-paper-bg` | Grid fino cinza, fundo off-white | Papel quadriculado |
| `.graph-paper-fade` | Máscara radial no graph-paper | Efeito fade |
| `.orange-texture` | Pontos translúcidos, fundo laranja | Textura laranja |
| `.orange-grid-bg` | Grid laranja escuro | Fundo grid laranja |
| `.diagonal-stripe-bg` | Listras diagonais sutis | Contato |
| `.dark-grid-bg` | Grid azul escuro | Fundo dark |
| `.washi-tape` | Fita adesiva decorativa (com pseudo-elementos) | Polaroids, cartões |

### Highlights Animados

```css
.highlight-marker {
  background-size: 0% 90%;
  animation: markerReveal 0.25s forwards;
}
.highlight-yellow  → fundo #ffe083
.highlight-blue    → fundo #dbe1ff
.highlight-orange  → fundo #ffb690
```

## Animações

| Nome | Propósito |
|------|-----------|
| `blink` | Cursor piscante (typewriter) |
| `fade-down` | Dropdown SERVIÇOS (fade + translateY) |
| `waFadeIn` | Entrada do WhatsApp button |
| `waPulse` | Pulsação do WhatsApp button |
| `pulse-shadow` | Efeito de glow pulsante |
| `markerReveal` | Animação de highlight em textos |

## Responsividade

Breakpoint definido como token no `@theme` (`src/index.css`):

| Variante | Equivalente | Alvo |
|----------|-------------|------|
| `max-desktop:` | `@media (width < 1101px)` | Mobile/tablet (até 1100px) |
| `desktop:` | `@media (width >= 1101px)` | Desktop (acima de 1101px) |

Mobile-first: o layout padrão é mobile, com ajustes para desktop usando `desktop:`.

Para uso em CSS puro, existe também `@media (--mobile)` (custom-media).

## Tipografia

- **Headings (h1-h6):** font-weight 900, letter-spacing -0.05em (regra global)
- **Body:** Space Grotesk, regular
- **Badges/títulos:** uppercase, font-black (900), tracking apertado

## Acessibilidade Visual

- `.skip-link`: link de pular para conteúdo (focado via teclado)
- `:focus-visible`: outline 4px azul + offset 4px
- `html.motion-reduce *`: desativa animações e transições via classe no `<html>`
- `.highlight-marker`: animação condicional via `motion-reduce`
