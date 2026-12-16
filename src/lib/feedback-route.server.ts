import {
  feedbackConfiguredFor,
  sendFeedback,
  validateFeedback,
} from "./feedback.server";
import type { FeedbackKind } from "./feedback.server";

/** Loader/action compartilhados por /sugestoes e /reportar-bug. */
export function feedbackLoader(kind: FeedbackKind) {
  // Só o booleano vai pro cliente — a URL do webhook nunca sai do servidor.
  return { configured: feedbackConfiguredFor(kind) };
}

export async function feedbackAction(request: Request) {
  const form = await request.formData();
  const values = {
    nome: String(form.get("nome") ?? ""),
    contato: String(form.get("contato") ?? ""),
    mensagem: String(form.get("mensagem") ?? ""),
    versao: String(form.get("versao") ?? ""),
    sistema: String(form.get("sistema") ?? ""),
  };
  const validated = validateFeedback(form);
  if (!("mensagem" in validated)) {
    return { ok: false, message: validated.message, values };
  }
  const result = await sendFeedback(request, validated);
  if (!result.ok) {
    return { ok: false, message: result.message, values };
  }
  return { ok: true, message: "", values: null };
}
