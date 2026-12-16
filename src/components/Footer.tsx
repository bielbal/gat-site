import { Link } from "react-router";
import { GITHUB_URL } from "../lib/content";
import { usePick } from "../lib/lang";
import { useGatVersion } from "../lib/version-context";
import { Paw } from "./Cat";

export function Footer() {
  const pick = usePick();
  const version = useGatVersion();
  const year = new Date().getFullYear();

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

        <nav className="rodape-links" aria-label={pick("Links do rodapé", "Footer links")}>
          <Link to="/#comandos">{pick("Comandos", "Commands")}</Link>
          <Link to="/#conectar">{pick("Conectar", "Connect")}</Link>
          <Link to="/#faq">FAQ</Link>
          <Link to="/guia">{pick("Guia", "Guide")}</Link>
          <Link to="/novidades">{pick("Novidades", "News")}</Link>
          <Link to="/sugestoes">{pick("Sugestões", "Suggestions")}</Link>
          <Link to="/reportar-bug">{pick("Reportar bug", "Report a bug")}</Link>
          <Link to="/#instalar">{pick("Instalar", "Install")}</Link>
          <Link to="/#contribuir">{pick("Contribuir", "Contribute")}</Link>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>
      <p className="rodape-legal">
        © {year} bielbal · MIT · {pick("feito com patinhas", "made with paws")} 🐾
      </p>
    </footer>
  );
}
