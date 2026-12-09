# Guia do CMS (Sanity.io) — Eventos e Projetos de Impacto

O site institucional está integrado ao **Sanity CMS** (plano gratuito) para permitir adicionar, editar ou remover cards sem precisar alterar código ou fazer novo deploy manual:

- **Eventos (`Sobre Nós`)**: foto + nome/legenda do evento + ordem opcional (o visual brutalista de fita, cor de etiqueta e rotação é aplicado automaticamente).
- **Projetos de Impacto (`Computação`, `Mecânica` e todas as 7 sub-páginas de serviço)**: título, logo, descrição, link externo, imagem de preview em tela cheia, membros envolvidos (com LinkedIn) e checkboxes para escolher em quais páginas o projeto deve aparecer.
- **Membros**: cadastro reutilizável de nome + LinkedIn para vincular rapidamente aos projetos.

---

## 1. Criar o Projeto Gratuito no Sanity (1x apenas)

1. Acesse [sanity.io/manage](https://www.sanity.io/manage) e entre com uma conta Google ou GitHub institucional da Serra Jr.
2. Clique em **Create new project**:
   - Nome sugerido: `Serra Jr Site`
   - Dataset: `production` (visibilidade **Public** — necessário para o site ler os cards publicados sem precisar de token secreto no front-end).
3. Copie o **Project ID** exibido no topo do painel (ex: `a1b2c3d4`).

---

## 2. Liberar o Domínio do Site (CORS Origins)

No painel do projeto em [sanity.io/manage](https://www.sanity.io/manage):

1. Vá na aba **API** → seção **CORS origins** → clique em **Add CORS origin**.
2. Adicione as URLs abaixo (deixe *Allow credentials* **desmarcado** para o site público):
   - `http://localhost:5173` (desenvolvimento local do site)
   - `https://SEU-DOMINIO.vercel.app` e/ou `https://www.serrajr.eng.br` (produção)
3. Caso vá rodar o painel Studio localmente, adicione também `http://localhost:3333` marcando **Allow credentials**.

---

## 3. Configurar as Variáveis de Ambiente do Site

### Localmente (raiz do repositório)
Copie `.env.example` para `.env` e preencha o `VITE_SANITY_PROJECT_ID`:

```env
VITE_SANITY_PROJECT_ID=a1b2c3d4
VITE_SANITY_DATASET=production
VITE_SANITY_USE_CDN=true
VITE_SANITY_MERGE_STATIC=true
```

### Na Vercel (Produção)
1. Abra o projeto no dashboard da **Vercel** → **Settings** → **Environment Variables**.
2. Adicione `VITE_SANITY_PROJECT_ID` com o seu Project ID e `VITE_SANITY_DATASET` = `production`.
3. Faça **um único Redeploy** para que o front-end passe a consultar o Sanity. Depois disso, **nunca mais será preciso fazer deploy para adicionar cards**!

---

## 4. Subir e Publicar o Painel Visual (Sanity Studio)

O código do painel administrativo já está pronto na pasta `studio/` deste repositório.

```bash
cd studio
npm install
```

Crie o arquivo `studio/.env` (baseado em `studio/.env.example`):

```env
SANITY_STUDIO_PROJECT_ID=a1b2c3d4
SANITY_STUDIO_DATASET=production
```

### Para testar o painel localmente:
```bash
npm run dev
```
Acesse `http://localhost:3333`.

### Para hospedar o painel online gratuitamente (Recomendado!):
```bash
npm run deploy
```
- Faça login quando solicitado (`npx sanity login`) e escolha um endereço como `serrajr` → o painel ficará disponível 24h em **`https://serrajr.sanity.studio`**.
- Qualquer diretor ou membro convidado em **sanity.io/manage → Members** poderá entrar pelo navegador (inclusive pelo celular), subir fotos e clicar em **Publish** sem ter Git, VS Code ou acesso à Vercel!

---

## 5. Como Funciona a Mesclagem com os Cards Atuais

- **Modo Padrão (`VITE_SANITY_MERGE_STATIC=true`)**:
  - Os projetos e eventos que já existiam no código continuam aparecendo normalmente.
  - Todo novo card publicado no Sanity aparece **no início da lista** imediatamente.
  - Se você cadastrar no Sanity um projeto ou evento com o **mesmo título/legenda** de um card antigo do código, a versão do Sanity substitui automaticamente a versão estática (sem duplicar).
- **Modo Somente Sanity (`VITE_SANITY_MERGE_STATIC=false`)**:
  - Exibe exclusivamente os cards publicados no Sanity (útil caso queiram migrar 100% do histórico para o painel e poder excluir cards antigos por lá).
