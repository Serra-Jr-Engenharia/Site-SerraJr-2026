# Services e API

## 1. EmailJS

**Arquivo:** `src/Pages/Contato/Components/Form/index.tsx`

**Endpoint:** Serviço externo configurado no dashboard do EmailJS

**Método:** `emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, USER_ID)`

**Payload enviado:**
```typescript
interface EmailJSPayload {
  name: string     // Nome do remetente
  email: string    // E-mail do remetente
  phone: string    // Telefone (10-11 dígitos)
  message: string  // Mensagem
}
```

**Tratamento de erros:**
- `.then()` → alert("Mensagem enviada com sucesso!")
- `.catch()` → alert("Erro ao enviar mensagem. Tente novamente.")
- Se `VITE_EMAILJS_*` não configurado → alert("EmailJS não configurado")

**Configuração necessária:**
- `VITE_EMAILJS_SERVICE_ID` no `.env`
- `VITE_EMAILJS_TEMPLATE_ID` no `.env`
- `VITE_EMAILJS_USER_ID` no `.env`

---

## 2. servicosData.ts

**Arquivo:** `src/Services/servicosData.ts`

**Responsabilidade:** Fonte de verdade para as 3 áreas de serviço da EJ.

**Estrutura de dados:**
```typescript
interface ServiceItem {
  title: string      // Nome do serviço
  description: string // Descrição curta
}

interface ServiceArea {
  id: string              // slug (computacao, mecanica, serraLab)
  title: string           // Nome da área
  icon: string            // Nome do ícone Material Symbols
  description: string     // Descrição da área
  color: string           // Cor primária (classe Tailwind)
  secondaryColor: string  // Cor secundária
  route: string           // Rota no site
  services: ServiceItem[] // Lista de serviços
}
```

**Dados exportados:**
- 3 áreas: Computação (6 serviços), Mecânica (4 serviços), Serra Lab (7 serviços)
- Exporta tipos `ServiceArea` e `ServiceItem`

**Consumido por:** `src/Pages/Servicos/Sections/ServiceCards.tsx`, `src/Pages/Servicos/Components/ServiceCard.tsx`

---

## 3. members.ts

**Arquivo:** `src/data/members.ts`

**Responsabilidade:** Diretório central de membros com links para LinkedIn.

**Estrutura:**
```typescript
interface Member {
  name: string  // Nome do membro
  link: string  // URL do LinkedIn (vazio se não disponível)
}

membersDirectory: Record<string, string>  // 27 membros mapeados
```

**Função auxiliar:**
```typescript
getMembers(names: string[]): Member[]
// Converte array de nomes em Member[] fazendo lookup no diretório
```

**Consumido por:** `src/Pages/Computacao/projectsData.ts`, `src/data/projects.ts`

**Como adicionar um membro:**
```typescript
// Em membersDirectory:
"Fulano Silva": "https://www.linkedin.com/in/fulano-silva/"
```

---

## 4. projects.ts

**Arquivo:** `src/data/projects.ts`

**Responsabilidade:** Dados centralizados de todos os projetos.

**Estrutura:**
```typescript
interface Project {
  title: string
  img: string
  description: string
  link: string
  info: string
  members: Member[]
  siteImage?: string   // Screenshot para preview no Popup
}
```

**Arrays exportados:**
| Array | Quantidade | Usado em |
|-------|-----------|----------|
| `computacaoProjects` | 9 projetos | Página Computação |
| `mecanicaProjects` | 7 projetos | Página Mecânica |
| `automacaoProjects` | filtrado | Automação |
| `prototipagemProjects` | filtrado | Prototipagem |
| `desenhoTecnicoProjects` | filtrado | Desenho Técnico |
| `manutencaoEquipamentosProjects` | filtrado | Manutenção |

**Como adicionar um projeto:**
1. Adicione a imagem em `src/Assets/Projects/` ou pasta apropriada
2. Importe a imagem no `projects.ts`
3. Adicione o objeto `Project` ao array correspondente
4. Se o membro não existir, adicione em `members.ts`

---

## 5. Dados Legados (Dead Code)

| Arquivo | Conteúdo | Status |
|---------|----------|--------|
| `src/Services/compData.ts` | 7 projetos de computação | 🔴 Não importado por nenhum arquivo |
| `src/Services/mechanicData.ts` | 7 projetos de mecânica | 🔴 Não importado por nenhum arquivo |
| `src/Services/aboutUsData.ts` | Texto e ícones da página Sobre | 🔴 Não importado por nenhum arquivo |
| `src/Services/config.ts` | Breakpoints de largura | 🔴 Não importado por nenhum arquivo |
