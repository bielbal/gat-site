export const meta = () => [{ title: "Login e token — guia do gat 🐾" }];

export default function GuiaLogin() {
  return (
    <article className="guia-conteudo">
      <h1>Login e token 🔑</h1>
      <p className="guia-intro">
        <code>gat login</code> conecta sua conta uma vez e deixa salvo no PC. Se o GitHub CLI (
        <code>gh</code>) estiver instalado, ele usa esse login; senão, guia você pelo token.
      </p>

      <h2>Criando o token</h2>
      <ol className="guia-lista">
        <li>
          Abra{" "}
          <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer">
            github.com/settings/tokens
          </a>{" "}
          (o próprio <code>gat login --tutorial</code> mostra os links).
        </li>
        <li>
          <strong>Fine-grained</strong> (recomendado): em <em>Repository access</em>, marque{" "}
          <em>All repositories</em>; em <em>Permissions → Repository permissions</em>, marque{" "}
          <em>Contents: Read and write</em>.
        </li>
        <li>
          Ou <strong>classic</strong>: marque só o escopo <code>repo</code>.
        </li>
        <li>
          Copie o token e cole no <code>gat login</code> — a digitação fica escondida.
        </li>
        <li>
          O gat confere o token com o GitHub na hora, descobre sua conta e configura seu
          nome/e-mail do git se estiverem vazios.
        </li>
      </ol>

      <h2>Onde fica guardado</h2>
      <p>
        Criptografado no seu PC (AES-256-GCM, arquivo só seu), nunca em texto puro e nunca dentro
        do projeto. Com <code>gat login --com-senha</code>, a chave vem de uma senha sua e não fica
        salva. Pra sair de verdade: <code>gat logout</code> apaga o cofre e confere que sumiu.
      </p>

      <aside className="dica">
        💡 Token vazou? Revogue em{" "}
        <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer">
          github.com/settings/tokens
        </a>{" "}
        e rode <code>gat login</code> de novo. Seu código não é afetado.
      </aside>
    </article>
  );
}
