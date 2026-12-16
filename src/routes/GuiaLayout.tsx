import { NavLink, Outlet } from "react-router";
import { Paw } from "../components/Cat";

const PAGINAS = [
  { to: "/guia", label: "Primeiros passos", end: true },
  { to: "/guia/comandos", label: "Comandos", end: false },
  { to: "/guia/login", label: "Login e token", end: false },
  { to: "/guia/seguranca", label: "Segurança", end: false },
  { to: "/guia/faq", label: "FAQ", end: false },
];

export default function GuiaLayout() {
  return (
    <div className="guia">
      <p className="etiqueta">
        <Paw className="etiqueta-pata" />
        guia do gat 🐾
      </p>
      <nav className="guia-nav" aria-label="Páginas do guia">
        {PAGINAS.map((p) => (
          <NavLink
            key={p.to}
            to={p.to}
            end={p.end}
            className={({ isActive }) => (isActive ? "ativo" : undefined)}
          >
            {p.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}
