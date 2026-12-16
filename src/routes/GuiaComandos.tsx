import { useLoaderData } from "react-router";
import { getCommands } from "../lib/github.server";

export const meta = () => [{ title: "Comandos — guia do gat 🐾" }];

export async function loader() {
  // Comandos vêm do commands.json do repo bielbal/gat (server-side, cache
  // de 1h, fallback local) — mudar comando lá atualiza aqui sem rebuild.
  return { commands: await getCommands() };
}

export default function GuiaComandos() {
  const { commands } = useLoaderData<typeof loader>();

  return (
    <article className="guia-conteudo">
      <h1>Comandos 🐾</h1>
      <p className="guia-intro">
        {commands.length} comandos cobrem a rotina inteira. Qualquer coisa destrutiva pede
        confirmação antes.
      </p>

      <div className="tabela-rolagem">
        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Comando</th>
              <th scope="col">O que faz</th>
              <th scope="col">Equivalente git</th>
            </tr>
          </thead>
          <tbody>
            {commands.map((cmd) => (
              <tr key={cmd.name || "menu"}>
                <td>
                  <code>
                    gat{cmd.name ? ` ${cmd.name}` : ""}
                    {cmd.arg && cmd.name !== "delete" ? ` ${cmd.arg.pt}` : ""}
                  </code>
                  {cmd.badge ? <span className="comando-selo">{cmd.badge.pt}</span> : null}
                  {cmd.category ? <span className="tabela-meta">{cmd.category.pt}</span> : null}
                  {cmd.aliases?.length ? (
                    <span className="tabela-meta">
                      atalhos: {cmd.aliases.map((a) => `gat ${a}`).join(" · ")}
                    </span>
                  ) : null}
                </td>
                <td data-rotulo="O que faz">
                  {cmd.desc.pt}
                  {cmd.examples?.length ? (
                    <ul className="comando-exemplos">
                      {cmd.examples.map((ex, i) => (
                        <li key={i}>
                          <code>{ex.pt}</code>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </td>
                <td data-rotulo="Equivalente git">{cmd.git.pt ? <code>{cmd.git.pt}</code> : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className="dica">
        💡 Sem mensagem no terminal, <code>gat up</code> e <code>gat save</code> perguntam a
        mensagem e oferecem <strong>enviar ou local</strong> numa tecla. Com mensagem ou flag (
        <code>--local</code>, <code>--enviar</code>), nenhum prompt atrapalha. E o <code>gat sync</code> baixa e envia de uma vez, sincronizando os dois lados.
      </aside>
    </article>
  );
}
