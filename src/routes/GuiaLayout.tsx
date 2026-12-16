import { Link, NavLink, Outlet, useLoaderData, useLocation } from "react-router";
import { getCommands } from "../lib/github.server";
import { Paw } from "../components/Cat";

const PAGINAS = [
  { to: "/guia", label: "Primeiros passos", end: true, desc: "Instalar e usar" },
  { to: "/guia/comandos", label: "Comandos", end: false, desc: "" }, // desc vem do loader (contagem real)
  { to: "/guia/login", label: "Login e token", end: false, desc: "Conta do GitHub" },
  { to: "/guia/seguranca", label: "Segurança", end: false, desc: "Cofre e confirmações" },
  { to: "/guia/faq", label: "FAQ", end: false, desc: "Dúvidas comuns" },
];

export async function loader() {
  // Contagem real de comandos (commands.json do gat, cache de 1h/fallback).
  return { commandCount: (await getCommands()).length };
}

export default function GuiaLayout() {
  const { commandCount } = useLoaderData<typeof loader>();
  const { pathname } = useLocation();
  const atual = PAGINAS.find((p) => (p.end ? pathname === p.to : pathname.startsWith(p.to)));

  return (
    <div className="guia">
      <aside className="guia-lateral">
        <p className="guia-lateral-titulo">
          <Paw className="etiqueta-pata" />
          Guia do gat
        </p>
        <nav className="guia-nav" aria-label="Páginas do guia">
          {PAGINAS.map((p) => (
            <NavLink
              key={p.to}
              to={p.to}
              end={p.end}
              className={({ isActive }) => (isActive ? "ativo" : undefined)}
            >
              <span className="guia-nav-rotulo">{p.label}</span>
              <span className="guia-nav-desc">{p.to === "/guia/comandos" ? `Todos os ${commandCount}` : p.desc}</span>
            </NavLink>
          ))}
        </nav>
        <div className="guia-lateral-cartao">
          <strong>Travou em algo?</strong>
          <p>Rode gat check no terminal ou mande uma sugestão pra gente.</p>
          <Link to="/sugestoes">Mandar sugestão →</Link>
        </div>
      </aside>

      <div className="guia-principal">
        <p className="guia-trilha" aria-label="Você está aqui">
          <Link to="/">gat</Link>
          <span aria-hidden="true"> / </span>
          <Link to="/guia">Guia</Link>
          {atual ? (
            <>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{atual.label}</span>
            </>
          ) : null}
        </p>
        <Outlet />
      </div>
    </div>
  );
}
