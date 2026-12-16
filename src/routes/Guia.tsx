import { Link } from "react-router";
import { CopyInstall } from "../components/CopyInstall";
import { INSTALL_SH } from "../lib/content";

export const meta = () => [{ title: "Primeiros passos — guia do gat 🐾" }];

export default function Guia() {
  return (
    <article className="guia-conteudo">
      <h1>Primeiros passos 🐾</h1>
      <p className="guia-intro">
        Do zero ao primeiro envio em quatro comandos. O gat usa o git que já está no seu PC — só
        traduz os comandos pra linguagem simples.
      </p>

      <ol className="guia-passos">
        <li>
          <h2>1. Instale</h2>
          <CopyInstall command={INSTALL_SH} small />
          <p>
            No Windows, use o script PowerShell da <Link to="/#instalar">página inicial</Link>. Não
            precisa de admin. Pré-requisitos: Node.js 22+ e git.
          </p>
        </li>
        <li>
          <h2>2. Conecte sua conta (uma vez só)</h2>
          <pre>
            <code>gat login</code>
          </pre>
          <p>
            Ele guia você pelo token, confere com o GitHub e guarda tudo criptografado no seu PC.
            Detalhes em <Link to="/guia/login">Login e token</Link>.
          </p>
        </li>
        <li>
          <h2>3. Conecte o projeto</h2>
          <pre>
            <code>{`gat connect
# abre um menu: conectar um repositório existente,
# clonar um do GitHub ou criar um novo`}</code>
          </pre>
        </li>
        <li>
          <h2>4. Salve e envie — e seja feliz</h2>
          <pre>
            <code>gat up "primeira versão"</code>
          </pre>
          <p>
            Um comando salva (add + commit) e envia (push). Só local?{" "}
            <code>gat save "mensagem"</code>. Sem mensagem no terminal, o gat pergunta e oferece{" "}
            <strong>enviar ou local</strong> numa tecla — Enter envia. Pra sincronizar os dois
            lados de uma vez (baixar + enviar), rode <code>gat sync</code>.
          </p>
        </li>
      </ol>

      <aside className="dica">
        <strong>💡 Perdeu-se?</strong> Rode <code>gat</code> sem nada: abre um menu com todos os
        comandos. E <code>gat check</code> mostra a saúde de tudo (internet, login, repo, versão).
      </aside>
    </article>
  );
}
