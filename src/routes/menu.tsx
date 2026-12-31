import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PUBLIC_PAGE_HEADERS } from "@/lib/public-cache";

export const Route = createFileRoute("/menu")({
  headers: () => PUBLIC_PAGE_HEADERS,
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
