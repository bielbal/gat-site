import { FaqList } from "../components/Faq";
import { FAQ } from "../lib/content";

export const meta = () => [{ title: "FAQ — guia do gat 🐾" }];

// FAQ do guia: subconjunto essencial, em português.
const ESSENCIAL = [FAQ[0], FAQ[11], FAQ[3], FAQ[6], FAQ[7], FAQ[8], FAQ[10]];

export default function GuiaFaq() {
  return (
    <article className="guia-conteudo">
      <h1>Perguntas frequentes 🐾</h1>
      <FaqList items={ESSENCIAL} />
    </article>
  );
}
