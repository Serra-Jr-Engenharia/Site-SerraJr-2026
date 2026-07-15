# Fluxo de Dados

## Fluxo Genérico (React)

```
Evento do usuário (clique, scroll, input)
  → Handler (onClick, onChange, onScroll)
    → useState / useReducer (atualiza estado)
      → Re-renderização do componente
        → DOM atualizado
```

## Fluxo 1 — Formulário de Contato (EmailJS)

Arquivo: `src/Pages/Contato/Components/Form/index.tsx`

```
Usuário preenche campos (name, email, phone, message)
  → useState armazena valores em FormValues
  → Clique em "Enviar"
    → Validação dos campos (telefone 10-11 dígitos)
    → emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, USER_ID)
      → Sucesso: alert("Mensagem enviada com sucesso!")
      → Erro: alert("Erro ao enviar mensagem")
      → Sem config: alert("EmailJS não configurado")
```

**Dependências:**
- `@emailjs/browser` (biblioteca)
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_USER_ID` (`.env`)
- Ver `variaveis-ambiente.md` para detalhes da configuração

## Fluxo 2 — Carrossel de Projetos (CardPBrutalist + Popup)

Arquivo: `src/Pages/Computacao|Mecanica|.../Sections/Projetos.tsx`

```
Dados estáticos (projectsData / mecanicaProjects)
  → useState currentPage (0..n)
  → useEffect calcula totalPages com base no window.innerWidth
  → Renderiza CardPBrutalist para cada projeto da página atual
    → Clique no card → expande/recolhe (isExpanded)
    → Clique "Saiba Mais" → abre Popup com detalhes
      → Popup recebe title, img, info, members, siteImage
        → Navegação: setas esquerda/direita (onPrev/onNext)
        → Preview fullscreen do site (siteImage)
        → Fechar (onClose) → foco retorna ao elemento anterior
```

## Fluxo 3 — Banner Home (Carrossel Custom)

Arquivo: `src/Pages/Home/Components/Banner/index.tsx`

```
Dados estáticos (slidesData.ts) → 3 slides
  → useState currentSlide (0, 1, 2)
  → useEffect setInterval 5s → auto-play (currentSlide++)
  → onMouseEnter pausa, onMouseLeave retoma
  → translateX animação: -currentSlide * 100%
  → Clique setas → prev/next manual
  → Dots indicadores → clique direto no slide
```

## Fluxo 4 — Modal de Saída (ExitIntentModal)

Arquivo: `src/Pages/Home/Components/ExitIntentModal/`

```
Componente monta → useExitIntent()
  → sessionStorage.getItem("exitIntentShown")
  → Se já exibido: shouldShow = false
  → Se não: setTimeout 15s inactivity → shouldShow = true
  → Eventos de atividade resetam o timer (mouse, teclado, scroll, touch, wheel)
  → Botões: "Ver Serviços" → /servicos | "Pedir Orçamento" → /contatos
  → dismiss() → sessionStorage + shouldShow = false
```

## Fluxo 5 — Menu Mobile

Arquivo: `src/Components/Header/Main/index.tsx` + `MobileNavBar`

```
useState toggleMenu (false)
  → MenuButton onClick → toggleMenu = !toggleMenu
    → toggleMenu = true:
      → MobileNavBar opacity-100 + visible + pointer-events-auto
      → MenuButton ícone "close"
    → toggleMenu = false:
      → MobileNavBar opacity-0 + invisible + pointer-events-none
      → MenuButton ícone "menu"
  → Clique em link → toogle(false) → fecha menu
```

## Fluxo 6 — Header Sticky + Scroll Effect

Arquivo: `src/Components/Header/Main/index.tsx`

```
useEffect(scroll listener)
  → scrollY > 8 → scrolled = true
    → Header: bg-white/85 + backdrop-blur-md + shadow-brutalist-1
  → scrollY ≤ 8 → scrolled = false
    → Header: bg-white + shadow-brutalist-2
```
