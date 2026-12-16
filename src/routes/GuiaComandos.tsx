import { COMMANDS } from "../lib/content";

export const meta = () => [{ title: "Comandos — guia do gat 🐾" }];

export default function GuiaComandos() {
  return (
    <article className="guia-conteudo">
      <h1>Comandos 🐾</h1>
      <p className="guia-intro">
        Dezenove comandos cobrem a rotina inteira. Qualquer coisa destrutiva pede confirmação
        antes.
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
            {COMMANDS.map((cmd) => (
              <tr key={cmd.name || "menu"}>
                <td>
                  <code>
                    gat{cmd.name ? ` ${cmd.name}` : ""}
                    {cmd.arg && cmd.name !== "delete" ? ` ${cmd.arg.pt}` : ""}
                  </code>
                </td>
                <td>{cmd.desc.pt}</td>
                <td>
                  <code>{cmd.git.pt}</code>
                </td>
              </tr>
            ))}
            <tr>
              <td>
                <code>gat logout</code>
              </td>
              <td>Remove o login salvo deste PC, sem tocar no código nem no repositório.</td>
              <td>
                <code>remove o token salvo</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <aside className="dica">
        💡 Sem mensagem no terminal, <code>gat up</code> e <code>gat save</code> perguntam a
        mensagem e oferecem <strong>enviar ou local</strong> numa tecla. Com mensagem ou flag (
        <code>--local</code>, <code>--enviar</code>), nenhum prompt atrapalha.
      </aside>
    </article>
  );
}
