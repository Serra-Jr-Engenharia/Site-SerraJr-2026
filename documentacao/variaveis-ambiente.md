# Variáveis de Ambiente

## Arquivo `.env`

O arquivo `.env` está no `.gitignore` e **não é versionado**. É necessário criá-lo manualmente na raiz do projeto.

## Variáveis Obrigatórias e Opcionais

| Variável | Obrigatória | Onde é Usada | Função |
|----------|-------------|-------------|--------|
| `VITE_EMAILJS_SERVICE_ID` | Sim (Contato) | `src/Pages/Contato/Components/Form/index.tsx` | ID do serviço EmailJS |
| `VITE_EMAILJS_TEMPLATE_ID` | Sim (Contato) | `src/Pages/Contato/Components/Form/index.tsx` | ID do template de e-mail |
| `VITE_EMAILJS_USER_ID` | Sim (Contato) | `src/Pages/Contato/Components/Form/index.tsx` | Public key / User ID do EmailJS |
| `VITE_SANITY_PROJECT_ID` | Opcional (CMS) | `src/Services/sanity.ts` | Project ID do Sanity CMS para Eventos e Projetos |
| `VITE_SANITY_DATASET` | Opcional (CMS) | `src/Services/sanity.ts` | Dataset do Sanity (padrão: `production`) |
| `VITE_SANITY_USE_CDN` | Opcional (CMS) | `src/Services/sanity.ts` | Usa CDN do Sanity (`true` por padrão) |
| `VITE_SANITY_MERGE_STATIC` | Opcional (CMS) | `src/Services/sanity.ts` | Mantém cards estáticos junto aos do CMS (`true` por padrão) |

> **Atenção:** Variáveis com prefixo `VITE_` são expostas no bundle do front-end (padrão Vite). Não coloque secrets reais aqui — o EmailJS é feito para uso cliente-side.

## Como Configurar

1. Crie uma conta em [emailjs.com](https://www.emailjs.com)
2. Crie um Service (ex: Gmail, Outlook)
3. Crie um Email Template com as variáveis `{{name}}`, `{{email}}`, `{{phone}}`, `{{message}}`
4. Crie o arquivo `.env` na raiz do projeto:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxx
VITE_EMAILJS_USER_ID=xxxxxx_xxxxxx
```

## Comportamento sem Configuração

Se as variáveis não estiverem definidas, o formulário exibe um `alert()` informando que o EmailJS não está configurado. O resto do site funciona normalmente.
