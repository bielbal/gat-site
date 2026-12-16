import { Link, useLoaderData } from "react-router";
import { CatMascot, Paw } from "../components/Cat";
import { CopyInstall } from "../components/CopyInstall";
import { FaqList } from "../components/Faq";
import { Mark, SectionHeading } from "../components/SectionHeading";
import { Hi, Ok, P, Str, Terminal } from "../components/Terminal";
import { GITHUB_URL, INSTALL_PS1, INSTALL_SH } from "../lib/content";
import { fmtDate } from "../lib/format-date";
import { getCommands, getNews } from "../lib/github.server";
import { useLang, usePick } from "../lib/lang";
import { useGatVersion } from "../lib/version-context";

export async function loader() {
  // Comandos vêm do commands.json do repo bielbal/gat (server-side, cache
  // de 1h, fallback local) — mudar comando lá atualiza aqui sem rebuild.
  const [news, commands] = await Promise.all([getNews(), getCommands()]);
  return {
    latestRelease: news.releases[0] ?? null,
    latestCommit: news.commits[0] ?? null,
    newsOk: news.ok,
    commands: commands.filter((c) => c.home !== false),
  };
}

export default function Home() {
  const pick = usePick();
  const { lang } = useLang();
  const version = useGatVersion();
  const { latestRelease, latestCommit, newsOk, commands } = useLoaderData<typeof loader>();

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-brilho" aria-hidden="true" />
        <Paw className="hero-pata hero-pata-a" />
        <Paw className="hero-pata hero-pata-b" />
        <div className="hero-centro">
          <p className="selo">
            <span className="selo-ponto" aria-hidden="true" />
            {pick("git intuitivo, em português claro", "intuitive git, in plain language")}
            <span className="selo-versao">v{version}</span>
          </p>
          <h1 className="hero-titulo">
            {pick("O git que ", "The git that ")}
            <span className="hero-destaque">{pick("faz sentido", "makes sense")}</span>
            <span className="ponto">.</span>
          </h1>
          <p className="subtitulo">
            {pick(
              "O gat é a linha de comando que traduz o git pra comandos do dia a dia. Salvar, enviar e baixar ",
              "gat is the command line that translates git into everyday commands. Save, push and pull ",
            )}
            <strong>{pick("sem decorar flag nenhuma", "without memorizing a single flag")}</strong>.
          </p>
          <div className="hero-ctas">
            <a className="cta cta-primario" href="#instalar">
              {pick("Instalar em 1 comando", "Install in 1 command")} ↓
            </a>
            <a className="cta cta-secundario" href="#comandos">
              {pick("Ver os comandos", "See the commands")}
            </a>
          </div>
          <div className="hero-instalar">
            <CopyInstall command={INSTALL_SH} />
          </div>
          <p className="nota">
            {pick(
              "Linux e macOS em 1 comando · Windows com script PowerShell · sem admin",
              "Linux and macOS in 1 command · Windows via PowerShell script · no admin",
            )}
          </p>
        </div>

        <div className="hero-visual">
          <div className="mascote-adesivo" aria-hidden="true">
            <CatMascot className="mascote" />
            <span className="adesivo">save · up · down · sync</span>
          </div>
          <Terminal
            title={pick("meu-projeto — gat", "my-project — gat")}
            ariaLabel={pick(
              "Exemplo de uso do gat no terminal: gat up com mensagem salva e envia, depois gat status e gat version",
              "Example of gat in the terminal: gat up with a message saves and pushes, then gat status and gat version",
            )}
          >
            <P />
            {'gat up '}
            <Str>{pick('"arrumei o login"', '"fixed the login"')}</Str>
            {"\n"}
            <Ok />
            {pick("Salvo e enviado! 🚀", "Saved and pushed! 🚀")}
            {"\n"}
            <P />
            {"gat status\n"}
            <Hi>main</Hi>
            {pick(" · tudo limpo, nada pendente ", " · all clean, nothing pending ")}
            <Ok />
            {"\n"}
            <P />
            {"gat version\n"}
            <Ok />
            {pick(
              `gat v${version} · você está na versão mais recente`,
              `gat v${version} · you're on the latest version`,
            )}
          </Terminal>
        </div>

        <ul className="stats" aria-label={pick("Resumo do gat", "gat at a glance")}>
          <li className="stat">
            <strong>{commands.length}</strong>
            <span>{pick("comandos curtos", "short commands")}</span>
          </li>
          <li className="stat">
            <strong>1</strong>
            <span>{pick("comando pra instalar", "command to install")}</span>
          </li>
          <li className="stat">
            <strong>0</strong>
            <span>{pick("flags pra decorar", "flags to memorize")}</span>
          </li>
          <li className="stat">
            <strong>v{version}</strong>
            <span>{pick("versão atual", "current version")}</span>
          </li>
        </ul>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-trilho">
          <span>
            {commands
              .map((c) => c.name)
              .filter(Boolean)
              .join(" 🐾 ")}{" "}
            🐾
          </span>
        </div>
      </div>

      {/* ---------- COMANDOS ---------- */}
      <section className="secao" id="comandos">
        <SectionHeading
          eyebrow={pick("o dia a dia", "day to day")}
          title={
            <>
              {pick("Comandos que você ", "Commands you ")}
              <Mark>{pick("entende de primeira", "get right away")}</Mark>
            </>
          }
          intro={pick(
            `${commands.length} comandos cobrem a rotina inteira. O que é destrutivo, o gat pergunta antes de fazer.`,
            `${commands.length} commands cover the whole routine. Anything destructive, gat asks before doing.`,
          )}
        />
        <div className="comandos-grade">
          {commands.map((cmd) => (
            <article className={`comando acento-${cmd.accent}`} key={cmd.name || "menu"}>
              <h3>
                <code>
                  gat{cmd.name ? ` ${cmd.name}` : ""}
                  {cmd.arg && cmd.name !== "delete" ? (
                    <span className="comando-arg"> {cmd.arg[lang]}</span>
                  ) : null}
                </code>
                {cmd.badge ? <span className="comando-selo">{cmd.badge[lang]}</span> : null}
              </h3>
              {cmd.category ? <p className="comando-categoria">{cmd.category[lang]}</p> : null}
              {cmd.desc[lang] ? <p>{cmd.desc[lang]}</p> : null}
              {cmd.aliases?.length ? (
                <p className="comando-meta">
                  {pick("atalhos: ", "aliases: ")}
                  {cmd.aliases.map((a) => (
                    <code key={a}>gat {a}</code>
                  ))}
                </p>
              ) : null}
              {cmd.examples?.length ? (
                <ul className="comando-exemplos">
                  {cmd.examples.map((ex, i) => (
                    <li key={i}>
                      <code>{ex[lang]}</code>
                    </li>
                  ))}
                </ul>
              ) : null}
              {cmd.git[lang] ? (
                <p className="comando-git">
                  <span aria-hidden="true">↳ </span>
                  <code>{cmd.git[lang]}</code>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* ---------- ANTES × DEPOIS ---------- */}
      <section className="secao">
        <SectionHeading
          eyebrow={pick("antes × depois", "before × after")}
          title={
            <>
              {pick("O mesmo trabalho, ", "The same job, ")}
              <Mark tone="pink">{pick("sem a cerimônia", "without the ceremony")}</Mark>
            </>
          }
          intro={pick(
            "Salvar e enviar não precisa de cinco comandos nem de decorar a ordem deles.",
            "Saving and pushing doesn't need five commands or memorizing their order.",
          )}
        />
        <div className="antes-depois">
          <div className="painel painel-antes">
            <p className="painel-rotulo">{pick("git cru", "raw git")}</p>
            <pre>{`git add -A
git commit -m "${pick("arrumei o login", "fixed the login")}"
git push origin main
git status`}</pre>
          </div>
          <div className="antes-seta" aria-hidden="true">
            →
          </div>
          <div className="painel painel-depois">
            <p className="painel-rotulo">gat 🐾</p>
            <pre>
              <P />
              {"gat up "}
              <Str>{pick('"arrumei o login"', '"fixed the login"')}</Str>
              {"\n"}
              <Ok />
              {pick("Salvo e enviado! 🚀", "Saved and pushed! 🚀")}
            </pre>
            <p className="painel-nota">
              {pick(
                "Um comando. Erro em português, com a dica de como resolver.",
                "One command. Errors in plain language, with a tip on how to fix them.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CONECTAR ---------- */}
      <section className="secao" id="conectar">
        <SectionHeading
          eyebrow={pick("conta e repositório", "account and repository")}
          title={
            <>
              {pick("Conectou uma vez, ", "Connect once, ")}
              <Mark tone="cyan">{pick("esqueceu pra sempre", "forget forever")}</Mark>
            </>
          }
          intro={pick(
            "Login salvo no PC pelo cofre do sistema e projeto conectado por um menu simples — existente, clone ou novo.",
            "Login saved on your PC in the system vault and project connected through a simple menu — existing, clone or new.",
          )}
        />
        <div className="conectar-grade">
          <div className="conectar-cartoes">
            <article className="mini-cartao acento-orange">
              <h3>
                <code>gat login</code>
              </h3>
              <p>
                {pick(
                  "Conecta sua conta do GitHub e deixa salva neste PC. Se o GitHub CLI estiver instalado, o gat usa o login dele; senão, guia você passo a passo a criar um token, confere ele com o GitHub e salva ",
                  "Connects your GitHub account and keeps it saved on this PC. If GitHub CLI is installed, gat uses its login; otherwise it walks you through creating a token, verifies it with GitHub and saves it ",
                )}
                <strong>{pick("cifrado no seu PC", "encrypted on your PC")}</strong>
                {pick(
                  " (AES-256-GCM) — nunca em texto puro, nunca no projeto.",
                  " (AES-256-GCM) — never in plain text, never in the project.",
                )}
              </p>
            </article>
            <article className="mini-cartao acento-cyan">
              <h3>
                <code>gat connect</code>
              </h3>
              <p>
                {pick(
                  "Abre um menu pra conectar o projeto, sem decorar comando: conectar um repositório existente, clonar um do GitHub ou criar um novo. Ele inicializa o git se preciso, configura o origin e o upstream, e já deixa tudo pronto pro gat up.",
                  "Opens a menu to connect your project, no commands to memorize: connect an existing repository, clone one from GitHub or create a new one. It initializes git if needed, sets origin and upstream, and leaves everything ready for gat up.",
                )}
              </p>
            </article>
            <article className="mini-cartao acento-pink">
              <h3>
                <code>gat logout</code>
              </h3>
              <p>
                {pick(
                  "Remove o login salvo deste PC. Não apaga seu código, seus commits nem o repositório — só pede login de novo na próxima vez que precisar enviar.",
                  "Removes the login saved on this PC. It doesn't delete your code, commits or repository — it just asks you to log in again next time you push.",
                )}
              </p>
            </article>
          </div>
          <Terminal
            title={pick("primeira vez num PC novo", "first time on a new PC")}
            ariaLabel={pick(
              "Exemplo: gat login e gat connect abrindo o menu de conexão do projeto",
              "Example: gat login and gat connect opening the project connection menu",
            )}
          >
            <P />
            {"gat login\n"}
            <Ok />
            {pick("conta conectada e salva neste PC", "account connected and saved on this PC")}
            {"\n\n"}
            <P />
            {"gat connect\n"}
            <Ok />
            {pick("menu: ", "menu: ")}
            <Hi>{pick("conectar existente", "connect existing")}</Hi>
            {" · "}
            <Hi>{pick("clonar", "clone")}</Hi>
            {" · "}
            <Hi>{pick("criar novo", "create new")}</Hi>
          </Terminal>
        </div>
      </section>

      {/* ---------- COMO FUNCIONA ---------- */}
      <section className="secao" id="como-funciona">
        <SectionHeading
          eyebrow={pick("por baixo do capô", "under the hood")}
          title={
            <>
              {pick("É o git de verdade. ", "It's real git. ")}
              <Mark tone="yellow">{pick("O gat só traduz.", "gat just translates.")}</Mark>
            </>
          }
          intro={pick(
            "Nada de motor próprio nem formato novo: seus repositórios continuam sendo repositórios git comuns.",
            "No custom engine or new format: your repositories stay plain git repositories.",
          )}
        />
        <ol className="passos">
          <li className="passo acento-lime">
            <span className="passo-numero" aria-hidden="true">
              1
            </span>
            <h3>{pick("Você digita simples", "You type it simple")}</h3>
            <p>
              <code>{pick('gat up "mensagem"', 'gat up "message"')}</code>
              {pick(
                " salva e envia de uma vez, em vez de lembrar a ordem de add, commit, push e flags.",
                " saves and pushes at once, instead of remembering the order of add, commit, push and flags.",
              )}
            </p>
          </li>
          <li className="passo acento-cyan">
            <span className="passo-numero" aria-hidden="true">
              2
            </span>
            <h3>{pick("O gat chama o git", "gat calls git")}</h3>
            <p>
              {pick(
                "Usa o git já instalado na sua máquina, então funciona em qualquer repositório, com qualquer remoto.",
                "It uses the git already installed on your machine, so it works in any repository, with any remote.",
              )}
            </p>
          </li>
          <li className="passo acento-pink">
            <span className="passo-numero" aria-hidden="true">
              3
            </span>
            <h3>{pick("Erro vira explicação", "Errors become explanations")}</h3>
            <p>
              {pick(
                "Se algo der errado, a mensagem vem em português claro, com a dica de como resolver — sem parede de texto em inglês.",
                "If something goes wrong, the message comes in plain language, with a tip on how to fix it — no wall of cryptic text.",
              )}
            </p>
          </li>
        </ol>

        <div className="fluxo" aria-label={pick("Fluxo do gat", "gat flow")}>
          <div className="fluxo-caixa">
            <strong>{pick("Seu PC", "Your PC")}</strong>
            <span>
              <code>gat save</code> {pick("salva local", "saves locally")}
            </span>
          </div>
          <div className="fluxo-setas" aria-hidden="true">
            <span>gat up 🚀 →</span>
            <span>← gat down</span>
            <span>⇄ gat sync</span>
          </div>
          <div className="fluxo-caixa fluxo-github">
            <strong>GitHub</strong>
            <span>{pick("repositório remoto", "remote repository")}</span>
          </div>
        </div>

        <Terminal
          title={pick("quando dá errado", "when things go wrong")}
          ariaLabel={pick(
            "Exemplo de erro explicado: o remoto tem novidades, rode gat down",
            "Example of an explained error: the remote has updates, run gat down",
          )}
        >
          <P />
          {"gat up\n"}
          <span className="erro-x">✗ </span>
          {pick(
            "O remoto tem novidades que você ainda não baixou.",
            "The remote has updates you haven't downloaded yet.",
          )}
          {"\n💡 "}
          {pick("Rode ", "Run ")}
          <Hi>gat down</Hi>
          {pick(" para baixar as novidades, e depois ", " to pull what's new, then ")}
          <Hi>gat up</Hi>
          {pick(" para enviar.", " to push.")}
        </Terminal>
      </section>

      {/* ---------- NOVIDADES (teaser) ---------- */}
      <section className="secao" id="novidades">
        <SectionHeading
          eyebrow={pick("novidades", "what's new")}
          title={
            <>
              {pick("O gat está ", "gat is ")}
              <Mark tone="violet">{pick("sempre evoluindo", "always evolving")}</Mark>
            </>
          }
        />
        <div className="novidade-cartao">
          <div>
            <p className="novidade-versao">
              {pick("Versão atual", "Current version")}: <strong>v{version}</strong>
              {latestRelease ? (
                <>
                  {" · "}
                  {latestRelease.name} ({fmtDate(latestRelease.date, lang)})
                </>
              ) : null}
            </p>
            <p className="novidade-texto">
              {latestRelease?.notes
                ? latestRelease.notes
                : latestCommit
                  ? `${pick("Último commit", "Latest commit")}: ${latestCommit.message} (${latestCommit.sha}, ${fmtDate(latestCommit.date, lang)})`
                  : newsOk
                    ? pick(
                        "Acompanhe releases e commits recentes direto do GitHub.",
                        "Follow recent releases and commits straight from GitHub.",
                      )
                    : pick(
                        "Não consegui falar com o GitHub agora, mas as novidades estão todas lá.",
                        "Couldn't reach GitHub right now, but all the news is over there.",
                      )}
            </p>
          </div>
          <Link className="cta cta-secundario" to="/novidades">
            {pick("Ver novidades", "See what's new")} →
          </Link>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="secao" id="faq">
        <SectionHeading
          eyebrow={pick("perguntas frequentes", "frequently asked questions")}
          title={
            <>
              {pick("Dúvidas ", "Common ")}
              <Mark>{pick("comuns", "questions")}</Mark>
            </>
          }
          intro={pick(
            "O essencial antes de instalar — sem letra miúda.",
            "The essentials before installing — no fine print.",
          )}
        />
        <FaqList />
      </section>

      {/* ---------- INSTALAR ---------- */}
      <section className="secao" id="instalar">
        <SectionHeading
          eyebrow={pick("comece agora", "get started")}
          title={
            <>
              <Mark tone="pink">{pick("Instalar", "Install")}</Mark>
            </>
          }
          intro={pick(
            "Um comando, qualquer PC, sem pedir senha de admin. Pré-requisitos: Node.js 22+ e git.",
            "One command, any PC, no admin password. Prerequisites: Node.js 22+ and git.",
          )}
        />
        <div className="instalar-grade">
          <article className="instalar-cartao acento-lime">
            <h3>Linux e macOS</h3>
            <CopyInstall command={INSTALL_SH} small />
            <p>
              {pick("Instala em ", "Installs to ")}
              <code>~/.local/share/gat</code>
              {pick(" e ajusta o PATH uma vez só.", " and adjusts your PATH just once.")}
            </p>
          </article>
          <article className="instalar-cartao acento-cyan">
            <h3>Windows</h3>
            <CopyInstall command={INSTALL_PS1} small />
            <p>
              {pick(
                "No PowerShell. Instala na sua pasta de usuário e ajusta o PATH.",
                "In PowerShell. Installs into your user folder and adjusts your PATH.",
              )}
            </p>
          </article>
        </div>
        <div className="depois-instalar">
          <h3>{pick("Depois é só usar", "Then just use it")}</h3>
          <p>
            {pick("Entre em qualquer repositório git e rode ", "Enter any git repository and run ")}
            <code>gat</code>
            {pick(". Para atualizar, ", ". To update, ")}
            <code>gat update</code>
            {pick(". Para remover, ", ". To remove, ")}
            <code>gat remove</code>.
          </p>
          <div className="hero-ctas">
            <Link className="cta cta-primario" to="/guia">
              {pick("Ler o guia 🐾", "Read the guide 🐾")}
            </Link>
            <a className="cta cta-secundario" href={GITHUB_URL} target="_blank" rel="noreferrer">
              {pick("Ver o código no GitHub →", "See the code on GitHub →")}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- CONTRIBUIR / FEEDBACK ---------- */}
      <section className="secao" id="contribuir">
        <div className="contribuir-cartao">
          <Paw className="contribuir-pata" />
          <p className="etiqueta etiqueta-clara">{pick("código aberto", "open source")}</p>
          <h2>
            {pick("Contribua com o ", "Contribute to ")}gat
            <span className="ponto">.</span>
          </h2>
          <p>
            {pick(
              "Achou um bug, teve uma ideia ou quer mandar um PR? O guia é curto: como rodar, testar e os padrões do projeto estão no CONTRIBUTING.md. Templates de issue e PR já vêm prontos no GitHub.",
              "Found a bug, had an idea or want to send a PR? The guide is short: how to run, test and the project standards are in CONTRIBUTING.md. Issue and PR templates are ready on GitHub.",
            )}
          </p>
          <div className="hero-ctas">
            <a
              className="cta cta-primario"
              href={`${GITHUB_URL}/issues`}
              target="_blank"
              rel="noreferrer"
            >
              {pick("Abrir uma issue ou PR no GitHub →", "Open an issue or PR on GitHub →")}
            </a>
            <Link className="cta cta-claro" to="/sugestoes">
              {pick("Mandar uma sugestão 💡", "Send a suggestion 💡")}
            </Link>
            <Link className="cta cta-secundario" to="/reportar-bug">
              {pick("Reportar bug 🐛", "Report a bug 🐛")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
