import { useEffect, useRef, useState } from "react";
import { Form, Link, useNavigation } from "react-router";
import { Paw } from "./Cat";
import { Mark, SectionHeading } from "./SectionHeading";
import { GITHUB_URL } from "../lib/content";
import { usePick } from "../lib/lang";

export type FeedbackKind = "sugestao" | "bug";

export interface FeedbackActionData {
  ok: boolean;
  message: string;
  values: {
    nome: string;
    contato: string;
    mensagem: string;
    versao: string;
    sistema: string;
  } | null;
}

/** Formulário compartilhado: /sugestoes e /reportar-bug (webhooks separados no servidor). */
export function FeedbackForm({
  kind,
  configured,
  actionData,
}: {
  kind: FeedbackKind;
  configured: boolean;
  actionData: FeedbackActionData | undefined;
}) {
  const pick = usePick();
  const navigation = useNavigation();
  const sending = navigation.state === "submitting";
  const [startedAt, setStartedAt] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const bug = kind === "bug";

  useEffect(() => setStartedAt(Date.now()), []);
  useEffect(() => {
    if (actionData?.ok) formRef.current?.reset();
  }, [actionData]);

  const values = actionData && !actionData.ok ? actionData.values : null;

  return (
    <section className="secao pagina">
      <p className="guia-trilha" aria-label={pick("Você está aqui", "You are here")}>
        <Link to="/">gat</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">
          {bug ? pick("Reportar bug", "Report a bug") : pick("Sugestões", "Suggestions")}
        </span>
      </p>
      <SectionHeading
        eyebrow={bug ? pick("reportar bug", "report a bug") : pick("sugestões", "suggestions")}
        title={
          bug ? (
            <>
              {pick("Achou um ", "Found a ")}
              <Mark tone="pink">bug</Mark>? 🐛
            </>
          ) : (
            <>
              {pick("Conta sua ", "Share your ")}
              <Mark tone="pink">{pick("ideia", "idea")}</Mark> 💡
            </>
          )
        }
        intro={
          bug
            ? pick(
                "Conta o que aconteceu que a gente caça esse bug. A mensagem cai direto no nosso Discord — sem conta, sem cadastro.",
                "Tell us what happened and we'll hunt that bug down. Your message lands straight in our Discord — no account needed.",
              )
            : pick(
                "Ideia, melhoria ou só um oi: sua sugestão cai direto no nosso Discord. Sem conta, sem cadastro.",
                "An idea, an improvement or just a hi: your suggestion lands straight in our Discord. No account needed.",
              )
        }
      />

      <nav className="feedback-abas" aria-label={pick("Tipo de formulário", "Form type")}>
        <Link to="/sugestoes" className={!bug ? "ativo" : undefined} aria-current={!bug || undefined}>
          💡 {pick("Sugestões", "Suggestions")}
        </Link>
        <Link to="/reportar-bug" className={bug ? "ativo" : undefined} aria-current={bug || undefined}>
          🐛 {pick("Reportar bug", "Report a bug")}
        </Link>
      </nav>

      {!configured ? (
        <aside className="dica" role="status">
          <Paw className="dica-pata" />
          {pick(
            "Este canal ainda não foi configurado neste site. Enquanto isso, abre uma issue no GitHub — a gente lê tudo por lá.",
            "This channel isn't configured on this site yet. Meanwhile, open an issue on GitHub — we read everything there.",
          )}{" "}
          <a href={`${GITHUB_URL}/issues`} target="_blank" rel="noreferrer">
            GitHub →
          </a>
        </aside>
      ) : null}

      {actionData?.ok ? (
        <div className="feedback-sucesso" role="status">
          <Paw className="feedback-sucesso-pata" />
          <h2>{pick("Recebido! Obrigado 🐾", "Received! Thank you 🐾")}</h2>
          <p>
            {bug
              ? pick(
                  "Seu reporte já caiu no nosso Discord. Se deixou contato e precisar de mais detalhes, a gente chama.",
                  "Your report just landed in our Discord. If you left contact info and we need more details, we'll reach out.",
                )
              : pick(
                  "Sua sugestão já caiu no nosso Discord. Se deixou contato e precisar de resposta, a gente chama.",
                  "Your suggestion just landed in our Discord. If you left contact info and it needs a reply, we'll reach out.",
                )}
          </p>
          <Link className="cta cta-secundario" to="/">
            {pick("Voltar pra página inicial", "Back to home")}
          </Link>
        </div>
      ) : (
        <Form method="post" className="feedback-form" ref={formRef}>
          {actionData && !actionData.ok ? (
            <p className="feedback-erro" role="alert">
              {actionData.message}
            </p>
          ) : null}

          <div className="campo-linha">
            <div className="campo">
              <label htmlFor="fb-nome">{pick("Seu nome (opcional)", "Your name (optional)")}</label>
              <input
                id="fb-nome"
                name="nome"
                type="text"
                maxLength={60}
                autoComplete="name"
                placeholder={pick("Como te chamamos?", "What should we call you?")}
                defaultValue={values?.nome ?? ""}
              />
            </div>
            <div className="campo">
              <label htmlFor="fb-contato">{pick("Contato (opcional)", "Contact (optional)")}</label>
              <input
                id="fb-contato"
                name="contato"
                type="text"
                maxLength={120}
                autoComplete="email"
                placeholder={pick("e-mail ou @usuario", "email or @username")}
                defaultValue={values?.contato ?? ""}
              />
            </div>
          </div>

          {bug ? (
            <div className="campo-linha">
              <div className="campo">
                <label htmlFor="fb-versao">
                  {pick("Versão do gat (opcional)", "gat version (optional)")}
                </label>
                <input
                  id="fb-versao"
                  name="versao"
                  type="text"
                  maxLength={40}
                  placeholder="ex.: 0.1.2 (gat version)"
                  defaultValue={values?.versao ?? ""}
                />
              </div>
              <div className="campo">
                <label htmlFor="fb-sistema">
                  {pick("Sistema (opcional)", "System (optional)")}
                </label>
                <input
                  id="fb-sistema"
                  name="sistema"
                  type="text"
                  maxLength={80}
                  placeholder={pick("ex.: Ubuntu 24.04, Windows 11, macOS", "e.g. Ubuntu 24.04, Windows 11, macOS")}
                  defaultValue={values?.sistema ?? ""}
                />
              </div>
            </div>
          ) : null}

          <div className="campo">
            <label htmlFor="fb-mensagem">
              {bug ? pick("O que aconteceu?", "What happened?") : pick("Sua sugestão", "Your suggestion")}
            </label>
            <textarea
              id="fb-mensagem"
              name="mensagem"
              required
              minLength={10}
              maxLength={2000}
              rows={6}
              placeholder={
                bug
                  ? pick(
                      "O que você fez, o que esperava e o que aconteceu de verdade. Se tiver mensagem de erro, cola aqui.",
                      "What you did, what you expected and what actually happened. If there's an error message, paste it here.",
                    )
                  : pick(
                      "Conta sua ideia com detalhes: que problema ela resolve, como você imagina…",
                      "Tell us your idea in detail: what problem it solves, how you imagine it…",
                    )
              }
              defaultValue={values?.mensagem ?? ""}
            />
            <p className="campo-ajuda">
              {pick("Entre 10 e 2000 caracteres.", "Between 10 and 2000 characters.")}
            </p>
          </div>

          {/* Honeypot anti-spam: invisível pra humanos. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="fb-website">Não preencha este campo</label>
            <input id="fb-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="tipo" value={kind} />
          <input type="hidden" name="startedAt" value={startedAt} />

          <button type="submit" className="cta cta-primario feedback-enviar" disabled={sending}>
            {sending
              ? pick("Enviando… 🐾", "Sending… 🐾")
              : bug
                ? pick("Reportar bug 🐛", "Report bug 🐛")
                : pick("Enviar sugestão 💡", "Send suggestion 💡")}
          </button>
          <p className="campo-ajuda">
            {pick(
              "Sem spam: a mensagem vai só pro nosso Discord, sem rastreio.",
              "No spam: the message goes only to our Discord, no tracking.",
            )}
          </p>
        </Form>
      )}
    </section>
  );
}
