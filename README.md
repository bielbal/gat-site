# gat-site 🐾

Site do [gat](https://github.com/bielbal/gat) — git sem complicação.
Neo-brutalismo fofo de gato: creme, bordas pretas grossas, sombras duras,
cores vivas e patinhas, com modo claro e escuro.

## Stack e escolhas

- **React Router 7 em modo framework (SSR)** + **TypeScript (TSX)** + **Vite 7**.
  O modo framework (e não só biblioteca/SPA) foi escolhido porque o site tem
  partes server-side de verdade: os formulários de sugestões/bug enviam pro
  Discord via **action** do React Router e as novidades vêm da API do GitHub
  via **loader** — tudo no servidor, sem expor segredo no cliente.
  (A linha 7.x é a suportada pelo preset oficial da Vercel,
  `@vercel/react-router`.)
- **Deploy na Vercel** com `vercelPreset()` em `react-router.config.ts`:
  o build gera as Functions automaticamente. É só importar o repo.
- **Neo-brutalismo com componentes próprios** (`src/styles.css` + componentes):
  não existe lib npm estável/mantida de neo-brutalismo (o neobrutalism.dev é
  copy-paste de componentes shadcn/Tailwind). Componentes próprios = zero
  dependência de UI, controle total do claro/escuro e do mobile.
- **Tema claro/escuro** com seletor, persistido em `localStorage` + cookie
  espelho (o servidor já renderiza no tema certo, sem flash). Primeira visita
  respeita o `prefers-color-scheme` do sistema.
- **PT/EN** na home, novidades e formulários (persistido do mesmo jeito);
  o guia é em português.
- **Versão do gat** buscada no servidor do `package.json` raw de
  `bielbal/gat` (cache de 1h em memória, fallback `0.1.1` se a rede falhar),
  mostrada no header, hero, stats e rodapé.
- **Comandos** buscados no servidor do `commands.json` raw de `bielbal/gat`
  (mesmo padrão: cache de 1h, fallback local em `src/lib/content.ts` se o
  fetch falhar) e renderizados na home e em `/guia/comandos` — mudar um
  comando no repo do gat atualiza o site sozinho, sem rebuild. O parser
  aceita array na raiz ou objeto com `commands`/`comandos`, campos em
  PT/EN (`nome`, `descricao`, `equivalente`, `atalhos`, `exemplos`,
  `categoria`...) e texto solto ou `{ pt, en }`. `GAT_COMMANDS_URL`
  (opcional, só servidor) sobrescreve a URL pra teste/preview.

## Rodar local

Pré-requisitos: Node.js 20+.

```bash
npm install
cp .env.example .env   # opcional: preencha os webhooks se quiser testar o envio
npm run dev            # http://localhost:5173
```

Outros comandos:

```bash
npm run build       # build de produção (client + server, formato Vercel)
npm run typecheck   # react-router typegen + tsc --noEmit
```

Sem as variáveis de ambiente o site roda normal: os formulários mostram um
aviso gracioso e as novidades usam a API pública do GitHub.

## Variáveis de ambiente

Só existem **no servidor** — nunca vão pro cliente nem ficam no código/repo.
Local: arquivo `.env` (não commitado). Na Vercel: **Project → Settings →
Environment Variables** (marque Production e Preview), depois redeploy.

| Variável | Pra quê |
|---|---|
| `DISCORD_WEBHOOK_SUGGESTIONS` | Webhook do canal que recebe o formulário **/sugestoes** |
| `DISCORD_WEBHOOK_BUGS` | Webhook do canal que recebe o formulário **/reportar-bug** |
| `GITHUB_TOKEN` | Opcional. Aumenta o rate limit da API do GitHub nas /novidades |

Pra criar um webhook: no Discord, **Configurações do canal → Integrações →
Webhooks → Novo webhook → Copiar URL** e cole o valor na variável.
Veja `.env.example` (só os nomes, sem valores).

## Deploy na Vercel

1. Suba este repo pro GitHub (ex.: `bielbal/gat-site`).
2. Na Vercel: **Add New → Project → Import** o repositório.
   O framework React Router é detectado automaticamente (build `npm run build`);
   não precisa mexer em comando nem pasta de saída.
3. Em **Settings → Environment Variables**, cadastre
   `DISCORD_WEBHOOK_SUGGESTIONS` e `DISCORD_WEBHOOK_BUGS` (e `GITHUB_TOKEN`
   se quiser).
4. **Deploy**. Pronto: páginas SSR, formulários e novidades funcionando.

## Rotas

| Rota | O que é |
|---|---|
| `/` | Home: hero, comandos (do `commands.json` do gat), antes × depois, conectar, como funciona, novidades (teaser), FAQ, instalar, contribuir |
| `/guia` | Guia: primeiros passos |
| `/guia/comandos` | Guia: tabela de comandos |
| `/guia/login` | Guia: login e token |
| `/guia/seguranca` | Guia: segurança |
| `/guia/faq` | Guia: FAQ essencial |
| `/novidades` | Releases + commits recentes de `bielbal/gat` (API do GitHub, server-side, cache de 30 min, fallback gracioso) |
| `/sugestoes` | Formulário de sugestões → Discord (`DISCORD_WEBHOOK_SUGGESTIONS`) |
| `/reportar-bug` | Formulário de bug → Discord (`DISCORD_WEBHOOK_BUGS`) |
| `/feedback` | Rota antiga: redireciona pra `/sugestoes` |

Os formulários têm validação no servidor, honeypot anti-spam, tempo mínimo
de preenchimento, rate limit por IP (5 envios/10 min) e limites de tamanho.
Sem webhook configurado, mostram aviso claro em vez de quebrar.

## Estrutura

```
src/
  root.tsx              layout, meta, loader de tema/idioma/versão
  routes.ts             config de rotas
  entry.client.tsx      hidratação
  entry.server.tsx      SSR (streaming)
  styles.css            design system neo-brutalista (claro/escuro, mobile-first)
  components/           Header, Footer, Cat (mascote/patinha), Terminal,
                        CopyInstall, Faq, SectionHeading, FeedbackForm
  routes/               Home, Guia*, Novidades, Sugestoes, ReportarBug, NotFound
  lib/
    content.ts          fallback local dos comandos, FAQ e links (PT/EN)
    theme.tsx           tema claro/escuro (localStorage + cookie)
    lang.tsx            idioma PT/EN
    version-context.tsx versão atual do gat (vinda do servidor)
    prefs.server.ts     lê tema/idioma dos cookies (SSR sem flash)
    github.server.ts    versão + comandos + releases/commits (cache + fallback) — servidor
    feedback.server.ts  validação, anti-spam e envio pro Discord — servidor
    feedback-route.server.ts  loader/action compartilhados dos formulários
public/favicon.svg      gatinho >_ (mesma identidade do site original)
```

Arquivos `*.server.ts` nunca entram no bundle do cliente — é assim que as
URLs dos webhooks e o token do GitHub ficam fora do navegador.
