import { useActionData, useLoaderData } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { FeedbackForm } from "../components/FeedbackForm";
import { feedbackAction, feedbackLoader } from "../lib/feedback-route.server";

export const meta = () => [
  { title: "Sugestões — gat 🐾" },
  { name: "description", content: "Manda uma sugestão ou ideia pro gat. Cai direto no nosso Discord." },
];

export function loader() {
  return feedbackLoader("sugestao");
}

export async function action({ request }: ActionFunctionArgs) {
  return feedbackAction(request);
}

export default function Sugestoes() {
  const { configured } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  return <FeedbackForm kind="sugestao" configured={configured} actionData={actionData} />;
}
