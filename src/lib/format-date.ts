/** Data curta/longa no idioma da interface (home e novidades). */
export function fmtDate(iso: string, lang: string, month: "short" | "long" = "short") {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    day: "numeric",
    month,
    year: "numeric",
  });
}
