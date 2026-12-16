import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

// React Router em MODO FRAMEWORK com SSR:
// - loaders/actions rodam no servidor (feedback -> Discord, novidades -> GitHub)
//   sem expor segredos no cliente;
// - vercelPreset() gera as Functions da Vercel no build (importar o repo e deployar).
export default {
  appDirectory: "src",
  ssr: true,
  presets: [vercelPreset()],
} satisfies Config;
