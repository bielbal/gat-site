import { Link, useLoaderData } from "react-router";
import { Paw } from "../components/Cat";
import { Mark, SectionHeading } from "../components/SectionHeading";
import { GITHUB_URL } from "../lib/content";
import { fmtDate } from "../lib/format-date";
import { getNews } from "../lib/github.server";
import { useLang, usePick } from "../lib/lang";

export const meta = () => [
  { title: "Novidades — gat 🐾" },
  {
    name: "description",
    content: "Releases e commits recentes do gat, direto do GitHub: versão atual e o que mudou.",
  },
];

export async function loader() {
  const news = await getNews();
  return news;
}

export default function Novidades() {
  const pick = usePick();
  const { lang } = useLang();
  const { ok, version, releases, commits } = useLoaderData<typeof loader>();

  return (
    <section className="secao pagina">
      <p className="guia-trilha" aria-label={pick("Você está aqui", "You are here")}>
        <Link to="/">gat</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{pick("Novidades", "News")}</span>
      </p>
      <SectionHeading
        eyebrow={pick("novidades", "what's new")}
        title={
          <>
            {pick("O que mudou no ", "What's new in ")}
            <Mark tone="violet">gat</Mark>
          </>
        }
        intro={pick(
          "Releases e commits recentes, direto do GitHub (com cache no servidor).",
          "Recent releases and commits, straight from GitHub (cached on the server).",
        )}
      />

      <div className="novidade-cartao">
        <p className="novidade-versao">
          🐾 {pick("Versão atual", "Current version")}: <strong>v{version}</strong>
        </p>
        <a
          className="cta cta-secundario"
          href={`${GITHUB_URL}/releases`}
          target="_blank"
          rel="noreferrer"
        >
          {pick("Todas as releases no GitHub →", "All releases on GitHub →")}
        </a>
      </div>

      {!ok ? (
        <aside className="dica" role="status">
          <Paw className="dica-pata" />
          {pick(
            "Não consegui falar com a API do GitHub agora (pode ser rate limit ou rede). A versão atual continua aqui em cima — e as novidades completas estão no GitHub. Tenta de novo em alguns minutos. 🐾",
            "Couldn't reach the GitHub API right now (rate limit or network). The current version is still above — and the full news is on GitHub. Try again in a few minutes. 🐾",
          )}
        </aside>
      ) : null}

      {releases.length > 0 ? (
        <>
          <h2 className="pagina-subtitulo">{pick("Releases recentes", "Recent releases")}</h2>
          <div className="releases">
            {releases.map((r) => (
              <article className="release" key={r.tag}>
                <header>
                  <span className="release-tag">{r.tag}</span>
                  <h3>{r.name}</h3>
                  <time dateTime={r.date}>{fmtDate(r.date, lang, "long")}</time>
                </header>
                {r.notes ? <p>{r.notes}</p> : null}
                <a href={r.url} target="_blank" rel="noreferrer">
                  {pick("Ver no GitHub →", "View on GitHub →")}
                </a>
              </article>
            ))}
          </div>
        </>
      ) : ok ? (
        <p className="pagina-nota">
          {pick(
            "Ainda não há releases publicadas — o desenvolvimento aparece nos commits aqui embaixo. 🐾",
            "No published releases yet — development shows up in the commits below. 🐾",
          )}
        </p>
      ) : null}

      {commits.length > 0 ? (
        <>
          <h2 className="pagina-subtitulo">{pick("Commits recentes", "Recent commits")}</h2>
          <ul className="commits">
            {commits.map((c) => (
              <li key={c.sha}>
                <a className="commit-sha" href={c.url} target="_blank" rel="noreferrer">
                  {c.sha}
                </a>
                <span className="commit-msg">{c.message}</span>
                <span className="commit-meta">
                  {c.author ? `@${c.author} · ` : ""}
                  <time dateTime={c.date}>{fmtDate(c.date, lang, "long")}</time>
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
