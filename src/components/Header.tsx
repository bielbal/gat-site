import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { GITHUB_URL } from "../lib/content";
import { useLang, usePick } from "../lib/lang";
import { useTheme } from "../lib/theme";
import { useGatVersion } from "../lib/version-context";
import { CatMascot } from "./Cat";

export function Header() {
  const pick = usePick();
  const { lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const version = useGatVersion();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Fecha o menu mobile ao navegar; Esc fecha e devolve o foco ao botão;
  // clique fora fecha; página não rola atrás do menu aberto.
  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      document.querySelector<HTMLButtonElement>(".menu-botao")?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".topo")) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const links = [
    { to: "/#comandos", label: pick("Comandos", "Commands") },
    { to: "/#faq", label: "FAQ" },
    { to: "/guia", label: pick("Guia", "Guide") },
    { to: "/novidades", label: pick("Novidades", "News") },
    { to: "/sugestoes", label: pick("Sugestões", "Suggestions") },
    { to: "/#instalar", label: pick("Instalar", "Install") },
  ];

  return (
    <header className="topo">
      <div className="topo-interno">
        <Link
          className="marca"
          to="/"
          aria-label={pick("gat — início", "gat — home")}
          aria-current={location.pathname === "/" && !location.hash ? "page" : undefined}
        >
          <span className="marca-gato" aria-hidden="true">
            <CatMascot />
          </span>
          gat<span className="ponto">.</span>
          <span
            className="versao-selo"
            title={pick("Versão atual do gat", "Current gat version")}
          >
            v{version}
          </span>
        </Link>

        <button
          type="button"
          className="menu-botao"
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          aria-label={
            menuOpen
              ? pick("Fechar o menu", "Close the menu")
              : pick("Abrir o menu", "Open the menu")
          }
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <nav
          id="menu-principal"
          className={`menu${menuOpen ? " aberto" : ""}`}
          aria-label={pick("Navegação principal", "Main navigation")}
        >
          {links.map((l) =>
            !l.to.includes("#") ? (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? "ativo" : undefined)}
              >
                {l.label}
              </NavLink>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                className={
                  location.pathname === "/" && location.hash === l.to.slice(1)
                    ? "ativo"
                    : undefined
                }
                aria-current={
                  location.pathname === "/" && location.hash === l.to.slice(1)
                    ? "true"
                    : undefined
                }
              >
                {l.label}
              </Link>
            ),
          )}

          <span
            className="idiomas"
            role="group"
            aria-label={pick("Idioma / Language", "Language / Idioma")}
          >
            <button
              type="button"
              aria-pressed={lang === "pt"}
              className={lang === "pt" ? "ativo" : undefined}
              onClick={() => setLang("pt")}
            >
              PT
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              className={lang === "en" ? "ativo" : undefined}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </span>

          <button
            type="button"
            className="tema-botao"
            onClick={toggle}
            aria-label={
              theme === "light"
                ? pick("Mudar para o modo escuro", "Switch to dark mode")
                : pick("Mudar para o modo claro", "Switch to light mode")
            }
            aria-pressed={theme === "dark"}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            <span className="tema-rotulo">
              {theme === "light" ? pick("Escuro", "Dark") : pick("Claro", "Light")}
            </span>
          </button>

          <a className="botao-github" href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
