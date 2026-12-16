import { Link } from "react-router";
import { GITHUB_URL } from "../lib/content";
import { usePick } from "../lib/lang";
import { useGatVersion } from "../lib/version-context";
import { Paw } from "./Cat";

export function Footer() {
  const pick = usePick();
  const version = useGatVersion();
  const year = new Date().getFullYear();

  const colunas: { titulo: string; links: { to: string; label: string; externo?: boolean }[] }[] = [
    {
      titulo: pick("Produto", "Product"),
      links: [
        { to: "/#comandos", label: pick("Comandos", "Commands") },
        { to: "/#conectar", label: pick("Conectar", "Connect") },
        { to: "/#como-funciona", label: pick("Como funciona", "How it works") },
        { to: "/#instalar", label: pick("Instalar", "Install") },
        { to: "/novidades", label: pick("Novidades", "News") },
      ],
    },
    {
      titulo: pick("Guia", "Guide"),
      links: [
        { to: "/guia", label: pick("Primeiros passos", "Getting started") },
        { to: "/guia/comandos", label: pick("Comandos", "Commands") },
        { to: "/guia/login", label: "Login e token" },
        { to: "/guia/seguranca", label: pick("Segurança", "Security") },
        { to: "/guia/faq", label: "FAQ" },
      ],
    },
    {
      titulo: pick("Comunidade", "Community"),
      links: [
        { to: "/sugestoes", label: pick("Sugestões", "Suggestions") },
        { to: "/reportar-bug", label: pick("Reportar bug", "Report a bug") },
        { to: "/#faq", label: "FAQ" },
        { to: "/#contribuir", label: pick("Contribuir", "Contribute") },
      ],
    },
    {
      titulo: pick("Projeto", "Project"),
      links: [
        { to: GITHUB_URL, label: "GitHub ↗", externo: true },
        { to: `${GITHUB_URL}/releases`, label: "Releases ↗", externo: true },
        { to: `${GITHUB_URL}/issues`, label: "Issues ↗", externo: true },
        {
          to: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
          label: "CONTRIBUTING ↗",
          externo: true,
        },
      ],
    },
  ];

  return (
    <footer className="rodape">
      <div className="faixa" aria-hidden="true" />
      <div className="rodape-interno">
        <div className="rodape-marca">
          <p className="rodape-logo">
            gat<span className="ponto">.</span>
            <Paw className="rodape-pata" />
          </p>
          <p className="rodape-desc">
            {pick(
              "git sem complicação — comandos que fazem sentido, erros em português claro.",
              "git without the headache — commands that make sense, errors in plain language.",
            )}
          </p>
          <p className="rodape-versao">
            {pick("Versão atual", "Current version")}:{" "}
            <a href={`${GITHUB_URL}/releases`} target="_blank" rel="noreferrer">
              v{version}
            </a>
          </p>
        </div>

        <div className="rodape-colunas">
          {colunas.map((col) => (
            <nav key={col.titulo} className="rodape-coluna" aria-label={col.titulo}>
              <h3>{col.titulo}</h3>
              {col.links.map((l) =>
                l.externo ? (
                  <a key={l.to + l.label} href={l.to} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.to + l.label} to={l.to}>
                    {l.label}
                  </Link>
                ),
              )}
            </nav>
          ))}
        </div>
      </div>
      <div className="rodape-legal">
        <p>
          © {year} bielbal · MIT · {pick("feito com patinhas", "made with paws")} 🐾
        </p>
        <p className="rodape-legal-nota">
          {pick(
            "O gat usa o git instalado na sua máquina. Git é marca dos seus respectivos donos; o gat não é afiliado ao GitHub.",
            "gat uses the git installed on your machine. Git is a trademark of its respective owners; gat is not affiliated with GitHub.",
          )}
        </p>
      </div>
    </footer>
  );
}
