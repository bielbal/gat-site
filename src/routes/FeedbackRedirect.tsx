import { redirect } from "react-router";

// Rota antiga /feedback: manda pras sugestões.
export function loader() {
  return redirect("/sugestoes");
}
export default function FeedbackRedirect() {
  return null;
}
