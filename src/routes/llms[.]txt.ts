import { createFileRoute } from "@tanstack/react-router";
import { getOrderAheadUrl } from "@/lib/order-ahead";
import { PUBLIC_SHOP_CACHE_CONTROL } from "@/lib/public-cache";
import { shopForBotsText } from "@/lib/venue";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        return new Response(shopForBotsText(getOrderAheadUrl()), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": PUBLIC_SHOP_CACHE_CONTROL,
          },
        });
      },
    },
  },
});
