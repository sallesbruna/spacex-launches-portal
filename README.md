# SpaceX Launches Portal

Aplicação frontend construída com **Next.js (App Router)** para explorar lançamentos da SpaceX, consumindo a **SpaceX GraphQL API**.

Este projeto foi desenvolvido como **teste técnico**, com foco em:

- Arquitetura moderna com App Router (SSR + CSR)
- Consumo de API GraphQL
- Infinite scroll
- UI responsiva com Tailwind + shadcn/ui
- Testes unitários (Vitest) e E2E (Cypress)

---

## 🧱 Stack

- **Framework:** Next.js (App Router) + TypeScript  
- **Estilos:** Tailwind CSS + shadcn/ui  
- **Dados:** SpaceX GraphQL API (`https://spacex-production.up.railway.app/`)  
- **Client de dados:** Apollo Client (para a lista com infinite scroll)  
- **Testes unitários:** Vitest + React Testing Library + `@testing-library/jest-dom`  
- **Testes E2E:** Cypress  

---

## ✨ Funcionalidades

### Home (`/`)

- Hero centralizado com:
  - Título “Lançamentos SpaceX”
  - Descrição breve do portal
  - CTA primário **“Ver lançamentos”**
- Layout e cores alinhados com o Figma:
  - Fundo claro (`bg-slate-100`)
  - Tipografia escura para bom contraste
  - Botão roxo com bordas arredondadas e sombra suave

### Lista de lançamentos (`/launches`)

- Cabeçalho com:
  - Label “SPACEX PORTAL”
  - Título “Lançamentos SpaceX”
  - Descrição explicando a página
- Lista de lançamentos passados da SpaceX com:
  - **Infinite scroll** (carrega mais itens ao aproximar do fim da lista)
  - Cards com:
    - Inicial da missão como “avatar”
    - Nome da missão
    - Data e hora formatadas para `dd/MM/yyyy, HH:mm:ss`
    - Nome do foguete
    - Estado do lançamento com *status pill*:
      - `Sucesso` (verde)
      - `Falhou` (vermelho)
      - `TBD` (cinza / desconhecido)
    - Link “Ver detalhes” para a página de detalhe
- Estados tratados:
  - `loading` inicial com skeletons
  - Mensagem de erro amigável se a API falhar
  - Mensagem “Todos os lançamentos foram carregados.” quando não há mais dados

### Detalhe do lançamento (`/launches/[id]`)

- Renderização no servidor (Server Component) com `fetch` direto no endpoint GraphQL
- Mostra:
  - Nome da missão
  - Nome do foguete
  - Imagem principal (primeira imagem do `flickr_images` ou um fallback)
  - Descrição da missão
  - Link para a página da missão na Wikipedia (quando disponível)
- A página inclui link de navegação “← Voltar aos lançamentos”
- Estados de erro tratados:
  - Erro na chamada da API
  - Lançamento não encontrado

---

## 🔄 Arquitetura (SSR + CSR)

O projeto foi estruturado para demonstrar, de forma clara, os dois modelos de rendering:

### CSR (Client-Side Rendering)

- **Página:** `app/launches/page.tsx`
- Usa o componente `InfiniteLaunchList` (client component)
- Dados carregados via **Apollo Client**:
  - Cliente criado em `src/lib/apollo-client.ts`
  - Consulta GraphQL definida em `src/graphql/queries.ts`
  - Paginação manual com `limit` + `offset`
  - Infinite scroll com `react-intersection-observer`

### SSR (Server-Side Rendering)

- **Página:** `app/launches/[id]/page.tsx`
- Server Component assíncrono
- Usa `fetch` diretamente no endpoint GraphQL:
  - POST para `https://spacex-production.up.railway.app/`
  - `cache: "no-store"` para garantir dados frescos
- Faz parse do JSON e lida com:
  - Erros de rede
  - Respostas sem dados (`launch` nulo)

---

## 🧪 Testes

### ✅ Unitários – Vitest

- Configuração com:
  - `environment: "jsdom"`
  - `vitest.setup.ts` a importar `@testing-library/jest-dom`
- Teste principal:
  - `tests/LaunchCard.test.tsx`
    - Verifica se o `LaunchCard`:
      - Renderiza o nome da missão e do foguete
      - Mostra o *status pill* correto para lançamentos de sucesso (`Sucesso`)

Para correr os testes unitários:

```bash
npm test
# ou
npx vitest
