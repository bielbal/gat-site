import { useState } from "react";
import { FAQ } from "../lib/content";
import { useLang } from "../lib/lang";

export function FaqList({ items = FAQ }: { items?: typeof FAQ }) {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-lista">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item${isOpen ? " aberto" : ""}`} key={item.q.pt}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-painel-${i}`}
                id={`faq-botao-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q[lang]}</span>
                <span className="faq-icone" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              className="faq-painel"
              id={`faq-painel-${i}`}
              role="region"
              aria-labelledby={`faq-botao-${i}`}
              hidden={!isOpen}
            >
              <p>{item.a[lang]}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
