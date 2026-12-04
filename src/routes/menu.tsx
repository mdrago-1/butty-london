import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Butty & Co." },
      {
        name: "description",
        content:
          "The Butty & Co. menu. Sandwiches and juices from 19 Replingham Road, Southfields.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return <AppShell />;
}
