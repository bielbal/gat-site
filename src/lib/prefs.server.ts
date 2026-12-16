import type { Lang } from "./lang";
import type { Theme } from "./theme";

/** Lê tema/idioma dos cookies pra renderizar já certo no servidor (sem flash). */
export function readPrefs(request: Request): { theme: Theme; lang: Lang } {
  const cookie = request.headers.get("Cookie") ?? "";
  const get = (name: string) =>
    cookie
      .split(";")
      .map((c) => c.trim())
      .find((c) => c.startsWith(`${name}=`))
      ?.slice(name.length + 1);

  const theme = get("gat-theme") === "dark" ? "dark" : "light";
  const langCookie = get("gat-lang");
  let lang: Lang = langCookie === "en" ? "en" : "pt";
  if (!langCookie) {
    const accept = (request.headers.get("Accept-Language") ?? "").toLowerCase();
    if (accept && !accept.startsWith("pt")) lang = "en";
  }
  return { theme, lang };
}
