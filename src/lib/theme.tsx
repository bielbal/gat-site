import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export type Theme = "light" | "dark";

const KEY = "gat-theme";

function persist(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* ignora */
  }
  // Cookie espelho: o servidor lê e já renderiza no tema certo (sem flash).
  document.cookie = `${KEY}=${theme}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "light",
  toggle: () => {},
});

export function ThemeProvider({
  initial,
  children,
}: {
  initial: Theme;
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>(initial);
  const first = useRef(true);

  // Primeira visita (sem cookie): o script inline já aplicou
  // prefers-color-scheme/localStorage no <html>; adota esse valor.
  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if ((attr === "dark" || attr === "light") && attr !== theme) setTheme(attr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0c0c10" : "#fff6e9");
    if (first.current) {
      first.current = false;
      return;
    }
    persist(theme);
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((t) => (t === "light" ? "dark" : "light")),
    [],
  );

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
