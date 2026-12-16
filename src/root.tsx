import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
} from "react-router";
import type { LinksFunction, LoaderFunctionArgs, MetaFunction } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Paw } from "./components/Cat";
import { getGatVersion } from "./lib/github.server";
import { LangProvider } from "./lib/lang";
import { readPrefs } from "./lib/prefs.server";
import { ThemeProvider } from "./lib/theme";
import { VersionProvider } from "./lib/version-context";
import "./styles.css";

export const meta: MetaFunction = () => [
  { title: "gat — git sem complicação" },
  {
    name: "description",
    content:
      "gat é uma linha de comando que torna o git intuitivo: save, sync, up, down, status, undo, cancel, connect e login. Interface bonita com Ink, erros em português claro, instalador de 1 comando.",
  },
  { property: "og:title", content: "gat — git sem complicação" },
  {
    property: "og:description",
    content: "O git do dia a dia com comandos que fazem sentido. Instale em 1 comando, sem admin.",
  },
  { property: "og:type", content: "website" },
  { property: "og:image", content: "/favicon.svg" },
  { name: "twitter:card", content: "summary" },
];

export const links: LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap",
  },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const prefs = readPrefs(request);
  const version = await getGatVersion();
  return { ...prefs, version };
}

// Aplica tema/idioma salvos antes da pintura (primeira visita, sem cookie).
const INIT_SCRIPT = `(function(){try{
function cookie(n){var p=document.cookie.split(";");for(var i=0;i<p.length;i++){var c=p[i].trim();if(c.indexOf(n+"=")===0)return c.slice(n.length+1);}return null;}
var t=cookie("gat-theme")||localStorage.getItem("gat-theme");
if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}
document.documentElement.setAttribute("data-theme",t);
var m=document.querySelector('meta[name="theme-color"]');
if(m)m.setAttribute("content",t==="dark"?"#0c0c10":"#fff6e9");
var l=cookie("gat-lang")||localStorage.getItem("gat-lang");
if(l==="pt"||l==="en"){document.documentElement.setAttribute("data-lang",l);document.documentElement.lang=l==="pt"?"pt-BR":"en";}
}catch(e){}})();`;

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="light" data-lang="pt" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fff6e9" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { theme, lang, version } = useLoaderData<typeof loader>();
  return (
    <ThemeProvider initial={theme}>
      <LangProvider initial={lang}>
        <VersionProvider version={version}>
          <a className="pular" href="#conteudo">
            Pular pro conteúdo
          </a>
          <div className="faixa faixa-topo" aria-hidden="true" />
          <Header />
          <main id="conteudo">
            <Outlet />
          </main>
          <Footer />
        </VersionProvider>
      </LangProvider>
    </ThemeProvider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="erro-pagina">
      <Paw className="erro-pata" />
      <h1>{notFound ? "404 — essa página fugiu 🐾" : "Ops, algo quebrou 🐾"}</h1>
      <p>
        {notFound
          ? "O gatinho procurou em todo canto e não achou. Volta pra página inicial?"
          : "Tenta de novo em instantes. Se continuar, abre uma issue no GitHub."}
      </p>
      <a className="cta cta-primario" href="/">
        Voltar pra página inicial
      </a>
    </main>
  );
}
