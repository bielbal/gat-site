import { GITHUB_URL } from "../lib/content";

export const meta = () => [{ title: "Segurança — guia do gat 🐾" }];

export default function GuiaSeguranca() {
  return (
    <article className="guia-conteudo">
      <h1>Segurança 🛡️</h1>
      <p className="guia-intro">
        O gat foi auditado arquivo a arquivo; os achados e correções estão no{" "}
        <a href={`${GITHUB_URL}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer">
          SECURITY.md
        </a>{" "}
        do repositório. O essencial:
      </p>

      <ul className="guia-lista">
        <li>
          <strong>Token criptografado</strong> no seu PC (AES-256-GCM, permissão 600), nunca em
          texto puro, nunca no projeto, nunca em log ou mensagem de erro.
        </li>
        <li>
          <strong>Confirmação forte</strong> no que é destrutivo: apagar repositório exige digitar
          o nome; Enter nunca confirma destruição.
        </li>
        <li>
          <strong>Sem shell escondido:</strong> comandos rodam com argumentos separados; URL de
          clone/connect é validada contra transportes perigosos.
        </li>
        <li>
          <strong>Update só do oficial:</strong> baixa o instalador do repositório do gat via HTTPS
          e valida antes de executar.
        </li>
        <li>
          <strong>Logout de verdade:</strong> apaga cofre, credencial e sessão do <code>gh</code>,
          e verifica antes de dizer "desconectado".
        </li>
        <li>
          <strong>Histórico preservado:</strong> <code>undo</code> de envio e <code>cancel</code>{" "}
          usam revert — nada some do histórico sem você mandar.
        </li>
      </ul>

      <aside className="dica">
        💡 Limite honesto: sem senha (<code>--com-senha</code>), o cofre protege como o gerenciador
        de credenciais do sistema — quem tem acesso ao seu usuário no PC tem acesso ao token. Pra
        mais proteção, use <code>gat login --com-senha</code>.
      </aside>
    </article>
  );
}
