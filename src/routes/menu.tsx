import { createFileRoute, redirect } from "@tanstack/react-router";
import { getOrderAheadUrl } from "@/lib/order-ahead";

export const Route = createFileRoute("/menu")({
  beforeLoad: () => {
    const orderAheadUrl = getOrderAheadUrl();
    if (orderAheadUrl) {
      throw redirect({ href: orderAheadUrl, statusCode: 302 });
    }
    throw redirect({ to: "/", statusCode: 302 });
  },
});
