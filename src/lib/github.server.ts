/**
 * Dados do repo bielbal/gat, buscados SÓ no servidor:
 * - versão: package.json raw (fallback 0.1.1)
 * - novidades: releases + commits recentes via API do GitHub
 * Cache em memória do processo (leve) + fallback gracioso se a API falhar.
 * GITHUB_TOKEN (opcional) aumenta o rate limit; nunca vai pro cliente.
 */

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
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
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
