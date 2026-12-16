import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  index("routes/Home.tsx"),
  layout("routes/GuiaLayout.tsx", [
    route("guia", "routes/Guia.tsx"),
    route("guia/comandos", "routes/GuiaComandos.tsx"),
    route("guia/login", "routes/GuiaLogin.tsx"),
    route("guia/seguranca", "routes/GuiaSeguranca.tsx"),
    route("guia/faq", "routes/GuiaFaq.tsx"),
  ]),
  route("novidades", "routes/Novidades.tsx"),
  route("sugestoes", "routes/Sugestoes.tsx"),
  route("reportar-bug", "routes/ReportarBug.tsx"),
  route("feedback", "routes/FeedbackRedirect.tsx"),
  route("*", "routes/NotFound.tsx"),
] satisfies RouteConfig;
