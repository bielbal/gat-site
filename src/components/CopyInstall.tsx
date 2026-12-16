import { useEffect, useRef, useState } from "react";
import { usePick } from "../lib/lang";

export function CopyInstall({
  command,
  small = false,
}: {
  command: string;
  small?: boolean;
}) {
  const pick = usePick();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback pra contextos sem Clipboard API.
      const ta = document.createElement("textarea");
      ta.value = command;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={`instalador${small ? " instalador-menor" : ""}`}
      role="group"
      aria-label={pick("Comando de instalação", "Install command")}
    >
      <span className="instalador-prompt" aria-hidden="true">
        $
      </span>
      <code>{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={pick("Copiar comando de instalação", "Copy install command")}
        aria-live="polite"
      >
        {copied ? pick("Copiado ✓", "Copied ✓") : pick("Copiar", "Copy")}
      </button>
    </div>
  );
}
