export const GITHUB_URL = "https://github.com/bielbal/gat";
export const INSTALL_SH =
  "curl -fsSL https://raw.githubusercontent.com/bielbal/gat/main/install.sh | sh";
export const INSTALL_PS1 =
  "irm https://raw.githubusercontent.com/bielbal/gat/main/install.ps1 | iex";

export type Accent = "lime" | "pink" | "cyan" | "yellow" | "violet" | "orange";

export interface Localized {
  pt: string;
  en: string;
}

export interface Command {
  name: string;
  arg?: Localized;
  desc: Localized;
  git: Localized;
  accent: Accent;
  badge?: Localized;
  /** Atalhos/aliases (ex.: ["s"]), quando o commands.json traz. */
  aliases?: string[];
  /** Exemplos de uso (linhas de terminal), quando o commands.json traz. */
  examples?: Localized[];
  /** Categoria (ex.: "dia a dia"), quando o commands.json traz. */
  category?: Localized;
  /** false = só aparece no guia (ex.: logout, que na home vive na seção conectar). */
  home?: boolean;
}

/**
 * FALLBACK local dos comandos (cópia dos dados atuais do site).
 * A fonte de verdade é o commands.json do repo bielbal/gat, buscado no
 * servidor em lib/github.server.ts (getCommands, cache de 1h); esta lista
 * só entra se o fetch falhar/ vier inválido, e completa campos que o
 * JSON remoto não trouxer (descrição, equivalente git, cor...).
 * Os 19 da home + logout (só no guia), na mesma ordem do site original.
 */
export const COMMANDS: Command[] = [
  {
    name: "up",
    arg: { pt: '"mensagem"', en: '"message"' },
    desc: {
      pt: "Salva e envia num comando só — e seja feliz. Sem mensagem, só envia o que já foi salvo.",
      en: "Saves and pushes in a single command — and be happy. Without a message, it just pushes what's already saved.",
    },
    git: { pt: "git add -A && git commit && git push", en: "git add -A && git commit && git push" },
    accent: "lime",
  },
  {
    name: "save",
    arg: { pt: '"mensagem"', en: '"message"' },
    desc: {
      pt: "Salva tudo só local. Sem mensagem, pergunta e oferece local ou enviar numa tecla.",
      en: "Saves everything locally only. Without a message, it asks and offers local-or-push in one keypress.",
    },
    git: { pt: 'git add -A && git commit -m "mensagem"', en: 'git add -A && git commit -m "message"' },
    accent: "cyan",
  },
  {
    name: "down",
    desc: {
      pt: "Baixa as novidades do remoto para a sua máquina.",
      en: "Downloads what's new on the remote to your machine.",
    },
    git: { pt: "git pull", en: "git pull" },
    accent: "yellow",
  },
  {
    name: "sync",
    desc: {
      pt: "Sincroniza os dois lados num comando só: baixa as novidades do remoto e envia as suas.",
      en: "Syncs both ways in a single command: downloads what's new on the remote and pushes yours.",
    },
    git: { pt: "git pull && git push", en: "git pull && git push" },
    accent: "pink",
  },
  {
    name: "status",
    desc: {
      pt: "Estado do projeto bonito e legível: branch, arquivos modificados, novos e apagados, e se você está à frente ou atrás do remoto.",
      en: "A beautiful, readable project status: branch, modified, new and deleted files, and whether you're ahead of or behind the remote.",
    },
    git: { pt: "git status", en: "git status" },
    accent: "violet",
  },
  {
    name: "undo",
    desc: {
      pt: "Lista os últimos commits/envios pra você escolher qual voltar: local desfaz mantendo alterações, enviado reverte com segurança.",
      en: "Lists your latest commits/pushes so you pick which to roll back: local undoes keeping changes, pushed reverts safely.",
    },
    git: { pt: "git reset --soft HEAD~1", en: "git reset --soft HEAD~1" },
    accent: "orange",
  },
  {
    name: "cancel",
    desc: {
      pt: "Cancela o último envio com segurança: cria um commit novo que desfaz o anterior, sem apagar a história. Ideal quando já foi pro GitHub.",
      en: "Safely cancels the last push: creates a new commit that undoes the previous one, without erasing history. Ideal when it's already on GitHub.",
    },
    git: { pt: "git revert HEAD && git push", en: "git revert HEAD && git push" },
    accent: "pink",
  },
  {
    name: "clean",
    desc: {
      pt: "Limpa arquivos não rastreados e temporários. Lista tudo antes e só apaga com a sua confirmação.",
      en: "Cleans untracked and temporary files. Lists everything first and only deletes with your confirmation.",
    },
    git: { pt: "git ls-files --others + apagar", en: "git ls-files --others + delete" },
    accent: "cyan",
  },
  {
    name: "cache",
    desc: {
      pt: "Limpa o cache do gat e do git quando algo fica estranho por cache velho. Pede confirmação antes e não toca no seu código nem nos commits.",
      en: "Clears the gat and git caches when something acts weird due to stale cache. Asks first and never touches your code or commits.",
    },
    git: { pt: "cache do gat + cache do git", en: "gat cache + git cache" },
    accent: "yellow",
  },
  {
    name: "clone",
    arg: { pt: "bielbal/gat", en: "bielbal/gat" },
    desc: {
      pt: "Clona pelo atalho usuario/repo e já deixa conectado e pronto pra usar.",
      en: "Clones via the user/repo shortcut and leaves it connected and ready to use.",
    },
    git: { pt: "git clone https://github.com/bielbal/gat.git", en: "git clone https://github.com/bielbal/gat.git" },
    accent: "lime",
  },
  {
    name: "new",
    arg: { pt: "meu-projeto", en: "my-project" },
    desc: {
      pt: "Cria o repositório no GitHub com a sua conta, conecta esta pasta e deixa pronto pro primeiro save. --private cria privado.",
      en: "Creates the repo on GitHub with your account, connects this folder and gets it ready for the first save. --private makes it private.",
    },
    git: { pt: "API do GitHub + git remote add", en: "GitHub API + git remote add" },
    accent: "violet",
  },
  {
    name: "check",
    desc: {
      pt: "Checa a saúde de tudo em paralelo: internet, GitHub, login/token válido, repositório conectado, git e versão — com ✓/✗ e dica por item.",
      en: "Checks the health of everything in parallel: internet, GitHub, login/token, connected repo, git and version — with ✓/✗ and a tip per item.",
    },
    git: { pt: "diagnóstico rápido, sem espera", en: "fast diagnostics, no waiting" },
    accent: "orange",
  },
  {
    name: "version",
    desc: {
      pt: "Mostra a versão atual e se há nova disponível, recomendando o update. A checagem é leve, com cache — nunca trava o comando.",
      en: "Shows the current version and whether a new one is available, recommending the update. The check is light and cached — it never blocks the command.",
    },
    git: { pt: "versão atual + checagem com cache de 24h", en: "current version + 24h-cached check" },
    accent: "cyan",
  },
  {
    name: "update",
    desc: {
      pt: "Atualiza o gat para a versão mais nova, sem reinstalar na mão.",
      en: "Updates gat to the newest version, no manual reinstall.",
    },
    git: { pt: "baixa a versão mais recente do GitHub", en: "downloads the latest release from GitHub" },
    accent: "lime",
  },
  {
    name: "remove",
    desc: {
      pt: "Remove o gat deste PC: instalação, comando e linha do PATH, com confirmação. Pergunta se apaga o login e a config ou mantém pra reinstalar depois já conectado. Seu código nunca é tocado.",
      en: "Removes gat from this PC: install, command and PATH entry, with confirmation. Asks whether to delete your login/config or keep them to reinstall already connected. Your code is never touched.",
    },
    git: { pt: "desinstalador validado, sem admin", en: "validated uninstaller, no admin" },
    accent: "yellow",
  },
  {
    name: "delete",
    arg: { pt: "definitivo", en: "permanent" },
    badge: { pt: "definitivo", en: "permanent" },
    desc: {
      pt: "Apaga o repositório inteiro no GitHub, pela API. É definitivo e sem volta: o gat só faz depois que você digitar o nome do repositório pra confirmar.",
      en: "Deletes the entire repository on GitHub via the API. It's permanent, no way back: gat only does it after you type the repository name to confirm.",
    },
    git: { pt: "API do GitHub · DELETE /repos/usuario/repo", en: "GitHub API · DELETE /repos/user/repo" },
    accent: "pink",
  },
  {
    name: "",
    desc: {
      pt: "Sem comando, abre o menu interativo. Navegue com as setas e escolha o que fazer.",
      en: "With no command, opens the interactive menu. Navigate with the arrow keys and pick what to do.",
    },
    git: { pt: "menu interativo com Ink", en: "interactive menu with Ink" },
    accent: "violet",
  },
  {
    name: "login",
    desc: {
      pt: "Conecta sua conta do GitHub e deixa salva neste PC — cifrada (AES-256-GCM), nunca em texto puro, nunca no projeto.",
      en: "Connects your GitHub account and keeps it saved on this PC — encrypted (AES-256-GCM), never in plain text, never in the project.",
    },
    git: { pt: "gh auth login / credential helper do git", en: "gh auth login / git credential helper" },
    accent: "orange",
  },
  {
    name: "connect",
    desc: {
      pt: "Abre um menu pra conectar o projeto, sem decorar comando: conectar um repositório existente, clonar um do GitHub ou criar um novo — e já deixa tudo pronto pro gat up.",
      en: "Opens a menu to connect your project, no commands to memorize: connect an existing repository, clone one from GitHub or create a new one — ready for gat up.",
    },
    git: {
      pt: "menu: conectar existente · clonar · criar novo",
      en: "menu: connect existing · clone · create new",
    },
    accent: "cyan",
  },
  {
    name: "logout",
    home: false,
    desc: {
      pt: "Remove o login salvo deste PC, sem tocar no código nem no repositório.",
      en: "Removes the login saved on this PC, without touching your code or repository.",
    },
    git: { pt: "remove o token salvo", en: "removes the saved token" },
    accent: "pink",
  },
];

/** Nome explícito pro uso como fallback no servidor. */
export const FALLBACK_COMMANDS = COMMANDS;

export interface FaqItem {
  q: { pt: string; en: string };
  a: { pt: string; en: string };
}

export const FAQ: FaqItem[] = [
  {
    q: { pt: "Preciso saber git pra usar o gat?", en: "Do I need to know git to use gat?" },
    a: {
      pt: "Não. Os comandos são palavras do dia a dia — save, up, down, sync — e rodar só gat abre um menu interativo. Ajuda entender a ideia de salvar, enviar e baixar, mas você não precisa decorar comando nem flag nenhuma. E como por baixo é o git de verdade, dá pra usar o git puro no mesmo projeto quando quiser.",
      en: "No. The commands are everyday words — save, up, down, sync — and running plain gat opens an interactive menu. It helps to get the idea of saving, pushing and pulling, but you don't need to memorize any command or flag. And since it's real git underneath, you can use plain git in the same project whenever you want.",
    },
  },
  {
    q: { pt: "Onde pego o token e o que eu marco nele?", en: "Where do I get the token and what do I check on it?" },
    a: {
      pt: "Rode gat login e siga o passo a passo: se o GitHub CLI estiver instalado, o gat usa o login dele e você nem vê token. Senão, ele guia você até o GitHub (Settings → Developer settings → Personal access tokens), diz exatamente quais permissões marcar, confere o token e salva cifrado no seu PC. Nunca compartilhe o token nem coloque ele dentro do projeto.",
      en: "Run gat login and follow the walkthrough: if GitHub CLI is installed, gat uses its login and you never see a token. Otherwise it guides you to GitHub (Settings → Developer settings → Personal access tokens), tells you exactly which permissions to check, verifies the token and saves it encrypted on your PC. Never share the token or put it inside the project.",
    },
  },
  {
    q: { pt: "O gat logout apaga o quê?", en: "What does gat logout delete?" },
    a: {
      pt: "Só o login salvo neste PC. Seu código, seus commits e o repositório no GitHub continuam intactos — na próxima vez que precisar enviar, é só fazer login de novo. Se quiser invalidar o token de vez, revogue ele nas configurações do GitHub.",
      en: "Only the login saved on this PC. Your code, commits and the GitHub repository stay intact — next time you need to push, just log in again. To invalidate the token for good, revoke it in your GitHub settings.",
    },
  },
  {
    q: { pt: "Qual a diferença entre undo, cancel e delete?", en: "What's the difference between undo, cancel and delete?" },
    a: {
      pt: "gat undo desfaz o último commit que ainda está só na sua máquina, mantendo suas alterações. gat cancel desfaz o último envio que já foi pro GitHub, com segurança. Já gat delete apaga o repositório inteiro no GitHub — é definitivo, sem volta, e por isso pede que você digite o nome do repositório pra confirmar.",
      en: "gat undo undoes the last commit that's still only on your machine, keeping your changes. gat cancel safely undoes the last push that already went to GitHub. gat delete, on the other hand, deletes the entire repository on GitHub — permanent, no way back, which is why it asks you to type the repository name to confirm.",
    },
  },
  {
    q: { pt: "O gat cancel apaga a história do projeto?", en: "Does gat cancel erase the project history?" },
    a: {
      pt: "Não. Ele cria um commit novo que desfaz o anterior (um revert), então a história continua completa e visível. É o jeito seguro de cancelar um envio numa branch que outras pessoas também usam.",
      en: "No. It creates a new commit that undoes the previous one (a revert), so history stays complete and visible. It's the safe way to cancel a push on a branch other people also use.",
    },
  },
  {
    q: { pt: "O gat cache apaga o quê?", en: "What does gat cache delete?" },
    a: {
      pt: "Só os caches temporários do gat e do git, e ele pede confirmação antes. Não toca no seu código, nos seus commits nem no repositório. Use quando algo se comportar de forma estranha por causa de cache velho.",
      en: "Only the temporary gat and git caches, and it asks for confirmation first. It doesn't touch your code, commits or repository. Use it when something behaves strangely because of stale cache.",
    },
  },
  {
    q: { pt: "Funciona no Windows, Mac e Linux?", en: "Does it work on Windows, Mac and Linux?" },
    a: {
      pt: "Sim, nos três. Linux e macOS instalam com um comando no terminal, Windows com um script no PowerShell — tudo sem admin. Os pré-requisitos são Node.js 22+ e git instalados.",
      en: "Yes, all three. Linux and macOS install with one terminal command, Windows with a PowerShell script — all without admin. Prerequisites are Node.js 22+ and git installed.",
    },
  },
  {
    q: { pt: "Precisa pagar?", en: "Does it cost anything?" },
    a: {
      pt: "Não. O gat é gratuito e de código aberto (licença MIT), e uma conta gratuita do GitHub já basta pra usar.",
      en: "No. gat is free and open source (MIT license), and a free GitHub account is all you need.",
    },
  },
  {
    q: { pt: "O que acontece sem internet?", en: "What happens without internet?" },
    a: {
      pt: "O que é local continua funcionando: save, status, undo, clean e cache. O que fala com o GitHub — up, down, sync, login, new e delete — precisa de conexão. Seus commits ficam salvos na sua máquina e você envia depois com gat up.",
      en: "Local stuff keeps working: save, status, undo, clean and cache. Anything that talks to GitHub — up, down, sync, login, new and delete — needs a connection. Your commits stay saved on your machine and you push later with gat up.",
    },
  },
  {
    q: { pt: "É seguro guardar o token no PC?", en: "Is it safe to keep the token on my PC?" },
    a: {
      pt: "O gat salva o token cifrado no seu PC (AES-256-GCM) — nunca em texto puro e nunca dentro do projeto. Mesmo assim, trate o token como uma senha: não compartilhe, use gat logout num PC que não é seu e revogue o token no GitHub se suspeitar de qualquer coisa.",
      en: "gat saves the token encrypted on your PC (AES-256-GCM) — never in plain text and never inside the project. Still, treat the token like a password: don't share it, use gat logout on a PC that isn't yours, and revoke it on GitHub if you suspect anything.",
    },
  },
  {
    q: { pt: "Como removo o gat do PC?", en: "How do I remove gat from my PC?" },
    a: {
      pt: "Rode gat remove: ele pede confirmação, apaga a instalação, o comando e a linha do PATH, e pergunta se você quer apagar também o login, o cofre e a config — ou manter tudo pra reinstalar depois já conectado. Seu código e seus repositórios nunca são tocados. Em script: gat remove -y --manter-dados ou --apagar-dados.",
      en: "Run gat remove: it asks for confirmation, deletes the install, the command and the PATH entry, and asks whether to also delete your login, vault and config — or keep everything to reinstall already connected. Your code and repositories are never touched. In scripts: gat remove -y --manter-dados or --apagar-dados.",
    },
  },
  {
    q: { pt: "Como salvo e envio de uma vez? E se eu quiser só local?", en: "How do I save and push at once? What if I want local only?" },
    a: {
      pt: 'gat up "mensagem" salva e envia num comando só. Só local é gat save "mensagem". Sem mensagem no terminal, o gat pergunta e oferece enviar ou local numa tecla — Enter envia. Pra baixar as novidades do remoto é gat down, e pra sincronizar os dois lados de uma vez (baixar + enviar) é gat sync.',
      en: 'gat up "message" saves and pushes in one command. Local only is gat save "message". With no message in the terminal, gat asks and offers push-or-local in one keypress — Enter pushes. To pull what is new on the remote, use gat down — and to sync both ways at once (pull + push), use gat sync.',
    },
  },
];
