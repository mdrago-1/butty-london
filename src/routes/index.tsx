import { createFileRoute, Navigate } from "@tanstack/react-router";
import { Landing } from "@/components/landing";
import { PUBLIC_PAGE_HEADERS } from "@/lib/public-cache";
import { localBusinessJsonLd } from "@/lib/venue";

type Search = { view?: string };

export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): Search => {
    if (typeof raw.view === "string") return { view: raw.view };
    return {};
  },
  headers: () => PUBLIC_PAGE_HEADERS,
  head: () => {
    const json = JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c");
    return {
      meta: [
        { title: "Butty & Co. — Sandwich & Juice Bar" },
        {
          name: "description",
          content:
            "Butty & Co. sandwich and juice bar, 19 Replingham Road, Southfields. Order ahead for collection, or visit us in the shop.",
        },
      ],
      links: [
        {
          rel: "alternate",
          type: "text/plain",
          href: "/llms.txt",
          title: "Butty & Co. shop details for assistants",
        },
      ],
      scripts: [{ type: "application/ld+json", children: json }],
    };
  },
  component: Home,
});

function Home() {
  const { view } = Route.useSearch();
  if (view === "kitchen") return <Navigate to="/kitchen" />;
  if (view === "manager" || view === "office") return <Navigate to="/office" />;
  return <Landing />;
}
