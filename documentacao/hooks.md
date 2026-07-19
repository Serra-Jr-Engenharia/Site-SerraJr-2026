# Hooks Customizados

## 1. useHashFocus

**Arquivo:** `src/hooks/useHashFocus.ts`

**Responsabilidade:** Rolagem automática e foco em um elemento quando o hash da URL corresponde a um valor específico.

**Assinatura:**
```typescript
useHashFocus(hash: string, delay?: number = 300)
```

**Parâmetros:**
| Parâmetro | Tipo | Padrão | Descrição |
|-----------|------|--------|-----------|
| `hash` | `string` | - | Hash a observar (ex: `"#projetos"`) |
| `delay` | `number` | 300 | Delay em ms antes do scroll |

**Comportamento:**
- Verifica se `window.location.hash === hash`
- Se sim, após `delay` ms, faz `scrollIntoView` com `behavior: "smooth"`
- Foca o elemento (`focus({ preventScroll: true })`)
- Se o elemento não tiver `tabindex`, adiciona `tabindex="-1"` temporariamente (remove no blur)

**Onde é usado:** Páginas Computacao, Mecanica, SerraLab e sub-páginas de serviço

---

## 2. useReducedMotion

**Arquivo:** `src/hooks/useReducedMotion.ts`

**Responsabilidade:** Detecta a preferência do usuário por movimento reduzido (`prefers-reduced-motion: reduce`) e aplica uma classe CSS `motion-reduce` no `<html>`.

**Assinatura:**
```typescript
useReducedMotion(): boolean
```

**Retorno:**
| Valor | Tipo | Descrição |
|-------|------|-----------|
| `prefersReduced.current` | `boolean` | Preferência capturada na montagem (via useRef, não causa re-render) |

**Efeitos colaterais:**
- Adiciona/remove classe `motion-reduce` no `<html>` via `classList.toggle`
- Escuta mudanças na media query (`change` event)
- Cleanup: remove event listener

**Onde é usado:** Chamado no `App.tsx` (uma vez, global)

**Classes CSS afetadas:**
```css
html.motion-reduce * {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}
html.motion-reduce .highlight-marker {
  background-size: 100% 90% !important;
  animation: none !important;
}
```

---

## 3. useFocusTrap

**Arquivo:** `src/hooks/useFocusTrap.ts`

**Responsabilidade:** Prende o foco do teclado dentro de um modal/dialog quando ativo. Essencial para acessibilidade de modais.

**Assinatura:**
```typescript
useFocusTrap({ active, dialogRef, onClose }: UseFocusTrapOptions)
```

**Parâmetros:**
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `active` | `boolean` | Ativa/desativa o trap |
| `dialogRef` | `RefObject<HTMLDivElement \| null>` | Ref do elemento do diálogo |
| `onClose` | `() => void` (opcional) | Callback para fechar (chamado no Escape) |

**Comportamento:**
- Salva o elemento atualmente focado (`document.activeElement`)
- Foca o primeiro elemento focável dentro do diálogo
- Tab: cicla entre elementos focáveis (primeiro → último → primeiro)
- Shift+Tab: cicla reverso
- Escape: chama `onClose`
- Bloqueia scroll do body (`overflow: hidden`)
- Cleanup: restaura foco ao elemento anterior, libera scroll

**Seletor de elementos focáveis:**
```
button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])
```

**Onde é usado:** Popup, ExitIntentModal

---

## 4. useScrollProgress

**Arquivo:** `src/hooks/useScrollProgress.ts`

**Responsabilidade:** Retorna o progresso do scroll da página como um valor entre 0 e 1.

**Assinatura:**
```typescript
useScrollProgress(): number
```

**Retorno:**
| Valor | Tipo | Descrição |
|-------|------|-----------|
| `progress` | `number` | 0 (topo) a 1 (fim da página) |

**Comportamento:**
- Calcula: `scrollY / (docHeight - window.innerHeight)`
- Clampa o valor máximo em 1 (evita > 1 em overscroll)
- Usa listener passivo para performance
- Atualiza no mount e no scroll

**Onde é usado:** Páginas com indicador de progresso de leitura
