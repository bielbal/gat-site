/**
 * Sugestões e reportes de bug -> webhooks do Discord, SÓ no servidor.
 * Sugestões vão pra DISCORD_WEBHOOK_SUGGESTIONS; bugs vão pra
 * DISCORD_WEBHOOK_BUGS. As URLs vêm de env e nunca chegam ao
 * cliente nem ficam no código/repo.
 * Anti-spam básico: honeypot, tempo mínimo de preenchimento,
 * rate limit por IP em memória e limites de tamanho.
 */

export type FeedbackKind = "sugestao" | "bug";

export interface FeedbackInput {
  nome: string;
  contato: string;
  tipo: FeedbackKind;
  mensagem: string;
  /** Só no reporte de bug: versão do gat / sistema (opcionais). */
  versao: string;
  sistema: string;
}

export type FeedbackResult =
  | { ok: true }
  | { ok: false; code: "not_configured" | "invalid" | "rate_limited" | "send_failed"; message: string };

const TIPOS: Record<FeedbackKind, string> = {
  sugestao: "💡 Sugestão",
  bug: "🐛 Reporte de bug",
};

function webhookUrl(tipo: string): string | undefined {
  return tipo === "sugestao"
    ? process.env.DISCORD_WEBHOOK_SUGGESTIONS
    : process.env.DISCORD_WEBHOOK_BUGS;
}

export function feedbackConfiguredFor(kind: FeedbackKind): boolean {
  return Boolean(webhookUrl(kind));
}

// Rate limit simples: 5 envios / 10 min por IP (memória do processo).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 1000) hits.clear(); // não deixa o mapa crescer sem fim
  return false;
}

export function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "desconhecido";
}

export function validateFeedback(
  form: FormData,
): FeedbackInput | Extract<FeedbackResult, { ok: false }> {
  // Honeypot: campo invisível que humano não preenche.
  if (String(form.get("website") ?? "").trim() !== "") {
    return { ok: false, code: "invalid", message: "Envio recusado." };
  }
  // Tempo mínimo: formulário enviado rápido demais é robô.
  const startedAt = Number(form.get("startedAt") ?? 0);
  if (!startedAt || Date.now() - startedAt < 2000) {
    return {
      ok: false,
      code: "invalid",
      message: "Calma, gatinho: espera um segundinho e tenta de novo. 🐾",
    };
  }

  const nome = String(form.get("nome") ?? "").trim().slice(0, 60);
  const contato = String(form.get("contato") ?? "").trim().slice(0, 120);
  const tipoRaw = String(form.get("tipo") ?? "");
  const tipo: FeedbackKind = tipoRaw === "bug" ? "bug" : "sugestao";
  if (tipoRaw !== "sugestao" && tipoRaw !== "bug") {
    return { ok: false, code: "invalid", message: "Tipo inválido." };
  }
  const versao = String(form.get("versao") ?? "").trim().slice(0, 40);
  const sistema = String(form.get("sistema") ?? "").trim().slice(0, 80);
  const mensagem = String(form.get("mensagem") ?? "").trim();

  if (mensagem.length < 10) {
    return {
      ok: false,
      code: "invalid",
      message: "Conta um pouquinho mais: a mensagem precisa de pelo menos 10 caracteres.",
    };
  }
  if (mensagem.length > 2000) {
    return {
      ok: false,
      code: "invalid",
      message: "Mensagem muito longa (máximo 2000 caracteres). Resume um pouquinho? 🐾",
    };
  }
  if (contato && contato.includes("@") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato)) {
    return { ok: false, code: "invalid", message: "Esse e-mail de contato parece inválido." };
  }
  return { nome, contato, tipo, mensagem, versao, sistema };
}

export async function sendFeedback(
  request: Request,
  input: FeedbackInput,
): Promise<FeedbackResult> {
  const url = webhookUrl(input.tipo);
  if (!url) {
    return {
      ok: false,
      code: "not_configured",
      message:
        "O canal de sugestões ainda não foi configurado neste site. Enquanto isso, abre uma issue no GitHub — a gente lê tudo por lá. 🐾",
    };
  }
  if (rateLimited(clientIp(request))) {
    return {
      ok: false,
      code: "rate_limited",
      message: "Muitas mensagens seguidas! Espera uns minutinhos e tenta de novo. 🐾",
    };
  }

  const embed = {
    title: `${TIPOS[input.tipo]} — site do gat`,
    description: input.mensagem.slice(0, 4000),
    color: 0xb7f04a,
    fields: [
      { name: "Nome", value: input.nome || "(anônimo)", inline: true },
      { name: "Contato", value: input.contato || "(não informado)", inline: true },
      ...(input.tipo === "bug"
        ? [
            { name: "Versão do gat", value: input.versao || "(não informada)", inline: true },
            { name: "Sistema", value: input.sistema || "(não informado)", inline: true },
          ]
        : []),
    ],
    footer: { text: "gat-site · formulário do site" },
    timestamp: new Date().toISOString(),
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "gat 🐾",
        embeds: [embed],
        allowed_mentions: { parse: [] }, // ninguém é pingado por texto de visitante
      }),
    });
    if (!res.ok) throw new Error(`Discord ${res.status}`);
    return { ok: true };
  } catch {
    return {
      ok: false,
      code: "send_failed",
      message:
        "Não consegui entregar sua mensagem agora. Tenta de novo em instantes ou abre uma issue no GitHub. 🐾",
    };
  } finally {
    clearTimeout(timer);
  }
}
