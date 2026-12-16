import { Link } from "react-router";
import { Paw } from "../components/Cat";

export const meta = () => [{ title: "404 — gat 🐾" }];

// Status HTTP 404 de verdade (a tela é o ErrorBoundary do root).
export function loader() {
  throw new Response("Not Found", { status: 404 });
}

export default function NotFound() {
  return (
    <section className="erro-pagina">
      <Paw className="erro-pata" />
      <h1>404 — essa página fugiu 🐾</h1>
      <p>O gatinho procurou em todo canto e não achou. Volta pra página inicial?</p>
      <Link className="cta cta-primario" to="/">
        Voltar pra página inicial
      </Link>
    </section>
  );
}
