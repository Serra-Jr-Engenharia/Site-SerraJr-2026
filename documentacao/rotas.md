# Rotas e Navegação

## Mapa de Rotas

| Path | Página | Seções | Componentes Consumidos | Dados Carregados |
|------|--------|--------|----------------------|-----------------|
| `/` | Home | Banner, SobreNos, Empresas | Banner, SobreNos, Slider, ExitIntentModal | slidesData.ts |
| `/SobreNos` | Sobre | HeroSection, QuemSomos, Historia, MEJSection, Beneficios, Cultura, Equipe | ImageModal, Marquee | aboutUsData.ts |
| `/contatos` | Contato | Hero, Form, InfoCards, Mapa | Form (EmailJS), Google Maps iframe | - |
| `/servicos` | Servicos | Hero, ServiceCards | ServiceCard | servicosData.ts |
| `/computacao` | Computacao | Hero, Servicos (terminal), Projetos, StackMarquee, CTA | CardPBrutalist, Popup | computacaoProjects |
| `/mecanica` | Mecanica | Hero, Servicos (CAD), Projetos, StackMarquee, CTA | CardPBrutalist, Popup | mecanicaProjects |
| `/serraLab` | SerraLab | Hero, Servicos (3D Printer), Galeria, StackMarquee, CTA | CardPBrutalist, Popup, ImageModal | - |
| `/websites` | Websites | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | computacaoProjects (filtrado) |
| `/sistemas-web` | SistemasWeb | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | computacaoProjects (filtrado) |
| `/app-mobile` | AppMobile | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | Array vazio ("Em Breve") |
| `/manutencao-equipamentos` | ManutencaoEquipamentos | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | manutencaoEquipamentosProjects |
| `/desenho-tecnico` | DesenhoTecnico | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | desenhoTecnicoProjects |
| `/prototipagem` | Prototipagem | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | prototipagemProjects |
| `/automacao` | Automacao | Hero, Servicos, Projetos, StackMarquee, CTA | CardPBrutalist, Popup | automacaoProjects |
| `*` | ErrorPage | Terminal animado 404 | - | - |

## Fluxo de Navegação

```
Header (sticky, sempre visível)
  ├── Logo → "/" (Home)
  ├── HOME → "/"
  ├── SOBRE NÓS → "/SobreNos"
  ├── ÁREAS → "/servicos"
  ├── SERVIÇOS (dropdown)
  │   ├── COMPUTAÇÃO
  │   │   ├── Websites → "/websites"
  │   │   ├── Sistemas Web → "/sistemas-web"
  │   │   └── App Mobile → "/app-mobile"
  │   └── MECÂNICA
  │       ├── Manut. Equipamentos → "/manutencao-equipamentos"
  │       ├── Desenho Técnico → "/desenho-tecnico"
  │       ├── Prototipagem → "/prototipagem"
  │       └── Automação → "/automacao"
  └── FAÇA SEU PROJETO → "/contatos"

Footer
  ├── Navegação: Home, Sobre Nós, Computação, Mecânica, Serra Lab
  └── Redes sociais (links externos)

Botão WhatsApp (flutuante, sempre visível) → link externo
```

## Hash Navigation

As páginas de serviço usam `useHashFocus("#projetos")` para scroll automático até a seção de projetos quando a URL contém `#projetos`. Isso permite que links internos naveguem diretamente para o portfólio.

## Fallback 404

Qualquer rota não mapeada cai no `ErrorPage`, que exibe um terminal animado com efeito typewriter e botão "Voltar para página principal".
