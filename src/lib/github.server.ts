/**
 * Dados do repo bielbal/gat, buscados SÓ no servidor:
 * - versão: package.json raw (fallback 0.1.1)
 * - comandos: commands.json raw (fallback local em lib/content.ts)
 * - novidades: releases + commits recentes via API do GitHub
 * Cache em memória do processo (leve) + fallback gracioso se a API falhar.
 * GITHUB_TOKEN (opcional) aumenta o rate limit; nunca vai pro cliente.
 */

import { FALLBACK_COMMANDS } from "./content";
import type { Accent, Command, Localized } from "./content";

export type { Command };


export const FALLBACK_VERSION = "0.1.1";
const REPO = "bielbal/gat";
const SEMVER = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

interface CacheEntry<T> {
  value: T;
  ts: number;
}
const cache = new Map<string, CacheEntry<unknown>>();

async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key) as CacheEntry<T> | undefined;
  if (hit && Date.now() - hit.ts < ttlMs) return hit.value;
  try {
    const value = await load();
    cache.set(key, { value, ts: Date.now() });
    return value;
  } catch (err) {
    if (hit) return hit.value; // serve o cache velho em vez de quebrar
    throw err;
  }
}

async function fetchJson(url: string, timeoutMs = 5000): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "gat-site",
    };
    // Token só pra hosts do GitHub (a URL de comandos pode ser sobrescrita
    // via env pra teste/preview — nunca vaza credencial pra outro host).
    let host = "";
    try { host = new URL(url).hostname; } catch { /* url inválida: fetch falha abaixo */ }
    if (process.env.GITHUB_TOKEN && (host === "api.github.com" || host === "raw.githubusercontent.com")) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(url, { signal: ctrl.signal, headers });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function getGatVersion(): Promise<string> {
  try {
    return await cached("version", 60 * 60 * 1000, async () => {
      const pkg = (await fetchJson(
        `https://raw.githubusercontent.com/${REPO}/main/package.json`,
        4000,
      )) as { version?: unknown };
      if (typeof pkg.version !== "string" || !SEMVER.test(pkg.version)) {
        throw new Error("versão inválida");
      }
      return pkg.version;
    });
  } catch {
    return FALLBACK_VERSION;
  }
}

export interface Release {
  tag: string;
  name: string;
  date: string;
  notes: string;
  url: string;
}

export interface Commit {
  sha: string;
  message: string;
  date: string;
  author: string;
  url: string;
}

export interface News {
  ok: boolean;
  version: string;
  releases: Release[];
  commits: Commit[];
}

function excerpt(md: string, max = 600): string {
  const text = md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`[\]()!-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

export async function getNews(): Promise<News> {
  const version = await getGatVersion();
  try {
    const data = await cached("news", 30 * 60 * 1000, async () => {
      const [releasesRaw, commitsRaw] = await Promise.all([
        fetchJson(`https://api.github.com/repos/${REPO}/releases?per_page=5`),
        fetchJson(`https://api.github.com/repos/${REPO}/commits?per_page=8`),
      ]);

      const releases: Release[] = (Array.isArray(releasesRaw) ? releasesRaw : [])
        .filter((r) => r && !r.draft)
        .map((r) => ({
          tag: String(r.tag_name ?? ""),
          name: String(r.name || r.tag_name || ""),
          date: String(r.published_at ?? r.created_at ?? ""),
          notes: excerpt(String(r.body ?? "")),
          url: String(r.html_url ?? `https://github.com/${REPO}/releases`),
        }));

      const commits: Commit[] = (Array.isArray(commitsRaw) ? commitsRaw : []).map((c) => ({
        sha: String(c.sha ?? "").slice(0, 7),
        message: String(c.commit?.message ?? "").split("\n")[0],
        date: String(c.commit?.author?.date ?? ""),
        author: String(c.author?.login ?? c.commit?.author?.name ?? ""),
        url: String(c.html_url ?? `https://github.com/${REPO}/commits`),
      }));

      return { releases, commits };
    });
    return { ok: true, version, ...data };
  } catch {
    // Fallback: site continua de pé, mostrando a versão conhecida.
    return { ok: false, version, releases: [], commits: [] };
  }
}

/* ------------------------------------------------------------------ */
/* Comandos: commands.json do repo bielbal/gat (fonte de verdade).     */
/* Mudar comando lá atualiza o site sozinho, sem rebuild: o loader     */
/* busca no servidor, com cache de 1h (mesmo padrão da versão) e       */
/* fallback local embutido (FALLBACK_COMMANDS) se o fetch falhar.     */
/* O parser é tolerante de propósito: o arquivo evolui em outro repo,  */
/* então aceita array na raiz ou objeto com commands/comandos (ou      */
/* categorias aninhadas, ou mapa nome -> comando), campos em PT ou EN  */
/* (name/nome, description/descricao, git/equivalente, aliases/        */
/* atalhos, examples/exemplos, category/categoria...), texto solto ou  */
/* { pt, en } / *_pt / *_en, e ignora campos extras. Campo que faltar  */
/* num comando conhecido é completado pelo fallback local.             */
/* GAT_COMMANDS_URL (opcional, só servidor) sobrescreve a URL —        */
/* útil pra testar com um JSON local/preview sem mexer no código.      */
/* ------------------------------------------------------------------ */

const COMMANDS_URL = `https://raw.githubusercontent.com/${REPO}/main/commands.json`;
const ACCENTS: Accent[] = ["lime", "pink", "cyan", "yellow", "violet", "orange"];

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, 2000) : undefined;
const pick = (o: Obj, keys: string[]): unknown => {
  for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k];
  return undefined;
};

/** Texto localizado parcial a partir de string, {pt,en} ou campos *_pt/*_en. */
function localizedPartial(
  o: Obj,
  keys: string[],
  ptKeys: string[],
  enKeys: string[],
): Partial<Localized> {
  const v = pick(o, keys);
  if (typeof v === "string") return str(v) ? { pt: str(v), en: str(v) } : {};
  if (isObj(v)) {
    return {
      pt: str(pick(v, ["pt", "pt-BR", "pt_br", "portugues", "português"])),
      en: str(pick(v, ["en", "en-US", "en_us", "english", "ingles", "inglês"])),
    };
  }
  return { pt: str(pick(o, ptKeys)), en: str(pick(o, enKeys)) };
}

/** Completa com o fallback local por idioma; idioma que faltar herda o outro. */
function mergeLocalized(
  remote: Partial<Localized>,
  fallback?: Localized,
): Localized | undefined {
  const pt = remote.pt ?? fallback?.pt;
  const en = remote.en ?? fallback?.en;
  if (!pt && !en) return undefined;
  return { pt: pt ?? en ?? "", en: en ?? pt ?? "" };
}

function stringList(v: unknown, itemKeys: string[]): string[] {
  const raw = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,\n]/) : [v];
  const out: string[] = [];
  for (const item of raw) {
    const s =
      typeof item === "string" ? str(item) : isObj(item) ? str(pick(item, itemKeys)) : undefined;
    if (s && !out.includes(s)) out.push(s);
  }
  return out;
}

function parseExamples(v: unknown): Localized[] {
  const raw = Array.isArray(v) ? v : v === undefined ? [] : [v];
  const out: Localized[] = [];
  for (const item of raw.slice(0, 5)) {
    if (typeof item === "string" && str(item)) {
      out.push({ pt: str(item)!, en: str(item)! });
    } else if (isObj(item)) {
      const code = str(pick(item, ["command", "comando", "cmd", "code", "codigo", "código", "usage", "uso"]));
      if (code) out.push({ pt: code, en: code });
      else {
        const loc = mergeLocalized(
          localizedPartial(item, ["text", "texto", "example", "exemplo"], ["pt"], ["en"]),
        );
        if (loc) out.push(loc);
      }
    }
  }
  return out;
}

/** Extrai a lista bruta de comandos de qualquer formato razoável da raiz. */
function extractList(root: unknown): { item: unknown; category?: unknown }[] {
  if (Array.isArray(root)) return root.map((item) => ({ item }));
  if (!isObj(root)) return [];
  const direct = pick(root, ["commands", "comandos", "items", "itens", "data", "list", "lista"]);
  if (Array.isArray(direct)) return direct.map((item) => ({ item }));
  // Categorias aninhadas: { categories: [{ name, commands: [...] }] }
  const cats = pick(root, ["categories", "categorias", "groups", "grupos", "sections", "secoes", "seções"]);
  if (Array.isArray(cats)) {
    const out: { item: unknown; category?: unknown }[] = [];
    for (const cat of cats) {
      if (!isObj(cat)) continue;
      const inner = pick(cat, ["commands", "comandos", "items", "itens"]);
      if (Array.isArray(inner)) {
        const category = pick(cat, ["name", "nome", "title", "titulo", "título", "category", "categoria"]);
        for (const item of inner) out.push({ item, category });
      }
    }
    if (out.length) return out;
  }
  // Mapa nome -> comando: { up: {...}, save: {...} }
  const meta = new Set(["version", "versao", "versão", "updatedAt", "updated_at", "name", "nome"]);
  return Object.entries(root)
    .filter(([k, v]) => !meta.has(k) && (isObj(v) || typeof v === "string"))
    .map(([k, v]) => ({ item: isObj(v) ? { name: k, ...v } : { name: k, description: v } }));
}

const MENU_NAMES = new Set(["", "menu", "(menu)", "sem comando", "sem-comando", "(sem comando)"]);

function normalizeCommands(root: unknown): Command[] {
  const fallbackByName = new Map(FALLBACK_COMMANDS.map((c) => [c.name, c]));
  const seen = new Set<string>();
  const parsed: { cmd: Command; order?: number; index: number }[] = [];

  extractList(root).slice(0, 200).forEach(({ item, category: categoryHint }, index) => {
    const o: Obj = typeof item === "string" ? { name: item } : isObj(item) ? item : {};
    if (!Object.keys(o).length) return;
    if (
      pick(o, ["hidden", "oculto"]) === true ||
      pick(o, ["visible", "visivel", "visível", "show", "mostrar"]) === false
    ) {
      return;
    }
    let name = str(pick(o, ["name", "nome", "command", "comando", "id", "slug"])) ?? "";
    name = name.replace(/^gat\s+/i, "").trim();
    if (MENU_NAMES.has(name.toLowerCase())) name = "";
    else name = name.split(/\s+/)[0];
    if (seen.has(name)) return;
    seen.add(name);
    const fb = fallbackByName.get(name);

    const desc =
      mergeLocalized(
        localizedPartial(
          o,
          ["description", "descricao", "descrição", "desc", "summary", "resumo", "about", "sobre", "details", "detalhes"],
          ["description_pt", "descricao_pt", "desc_pt", "pt"],
          ["description_en", "desc_en", "en"],
        ),
        fb?.desc,
      ) ?? { pt: "", en: "" };

    const git =
      mergeLocalized(
        localizedPartial(
          o,
          ["git", "gitEquivalent", "git_equivalent", "equivalenteGit", "equivalente_git", "equivalente", "equivalent", "gitCommand", "comandoGit"],
          ["git_pt", "equivalente_pt"],
          ["git_en", "equivalente_en"],
        ),
        fb?.git,
      ) ?? { pt: "", en: "" };

    // Argumento/uso: "gat up \"msg\"" vira só "\"msg\"".
    const argRaw = localizedPartial(
      o,
      ["arg", "args", "argument", "arguments", "argumento", "argumentos", "usage", "uso", "syntax", "sintaxe"],
      ["arg_pt", "uso_pt"],
      ["arg_en", "uso_en"],
    );
    const cleanArg = (a?: string) => {
      if (!a) return undefined;
      let t = a.replace(/^gat\b\s*/i, "").trim();
      if (name && t.toLowerCase().startsWith(name.toLowerCase())) t = t.slice(name.length).trim();
      return t && t.toLowerCase() !== name.toLowerCase() ? t : undefined;
    };
    const arg = mergeLocalized({ pt: cleanArg(argRaw.pt), en: cleanArg(argRaw.en) }, fb?.arg);

    const categoryOwn = localizedPartial(
      o,
      ["category", "categoria", "group", "grupo", "section", "secao", "seção"],
      ["category_pt", "categoria_pt"],
      ["category_en", "categoria_en"],
    );
    const category = mergeLocalized(
      categoryOwn.pt || categoryOwn.en
        ? categoryOwn
        : localizedPartial({ category: categoryHint }, ["category"], [], []),
      fb?.category,
    );

    let badge = mergeLocalized(
      localizedPartial(o, ["badge", "selo", "label", "tag"], ["badge_pt", "selo_pt"], ["badge_en", "selo_en"]),
      fb?.badge,
    );
    if (!badge && pick(o, ["destructive", "danger", "perigoso", "definitivo", "permanent"]) === true) {
      badge = { pt: "definitivo", en: "permanent" };
    }

    const aliases = stringList(pick(o, ["aliases", "alias", "atalhos", "atalho", "shortcuts", "shortcut"]), [
      "name", "nome", "alias", "atalho",
    ])
      .map((a) => a.replace(/^gat\s+/i, "").trim())
      .filter((a) => a && a !== name)
      .slice(0, 8);

    const examples = parseExamples(pick(o, ["examples", "exemplos", "example", "exemplo"]));
    const accentRaw = str(pick(o, ["accent", "cor", "color", "accentColor"]))?.toLowerCase();
    const homeRaw = pick(o, ["home", "showOnHome", "mostrarNaHome", "featured", "destaque"]);
    const orderRaw = pick(o, ["order", "ordem", "position", "posicao", "posição"]);

    parsed.push({
      index,
      order: typeof orderRaw === "number" && Number.isFinite(orderRaw) ? orderRaw : undefined,
      cmd: {
        name,
        desc,
        git,
        ...(arg ? { arg } : {}),
        ...(badge ? { badge } : {}),
        ...(category ? { category } : {}),
        ...(aliases.length ? { aliases } : fb?.aliases ? { aliases: fb.aliases } : {}),
        ...(examples.length ? { examples } : fb?.examples ? { examples: fb.examples } : {}),
        accent: (ACCENTS as string[]).includes(accentRaw ?? "")
          ? (accentRaw as Accent)
          : (fb?.accent ?? ACCENTS[index % ACCENTS.length]),
        ...(typeof homeRaw === "boolean" ? { home: homeRaw } : fb?.home === false ? { home: false } : {}),
      },
    });
  });

  if (parsed.some((p) => p.order !== undefined)) {
    parsed.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.index - b.index);
  }
  return parsed.map((p) => p.cmd);
}

// Se o fetch falhar, serve o fallback sem martelar a rede a cada request:
// tenta de novo em 5 min (quando o arquivo subir, o site pega sozinho).
let commandsFallbackUntil = 0;

export async function getCommands(): Promise<Command[]> {
  if (Date.now() < commandsFallbackUntil) return FALLBACK_COMMANDS;
  try {
    return await cached("commands", 60 * 60 * 1000, async () => {
      const url = process.env.GAT_COMMANDS_URL || COMMANDS_URL;
      const commands = normalizeCommands(await fetchJson(url, 4000));
      if (!commands.length) throw new Error("commands.json sem comandos válidos");
      return commands;
    });
  } catch {
    commandsFallbackUntil = Date.now() + 5 * 60 * 1000;
    return FALLBACK_COMMANDS;
  }
}
