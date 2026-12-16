import { useActionData, useLoaderData } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { FeedbackForm } from "../components/FeedbackForm";
import { feedbackAction, feedbackLoader } from "../lib/feedback-route.server";

export const meta = () => [
  { title: "Reportar bug — gat 🐾" },
  { name: "description", content: "Achou um bug no gat? Reporta aqui: cai direto no nosso Discord." },
];

export function loader() {
  return feedbackLoader("bug");
}

export async function action({ request }: ActionFunctionArgs) {
  return feedbackAction(request);
}

export default function ReportarBug() {
  const { configured } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  return <FeedbackForm kind="bug" configured={configured} actionData={actionData} />;
}
