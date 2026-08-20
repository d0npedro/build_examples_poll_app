import { createFileRoute } from "@tanstack/react-router";
import { PollApp } from "@/components/poll/poll-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <PollApp />;
}
