import { ShoppingBag } from "lucide-react";
import { getOrderAheadUrl } from "@/lib/order-ahead";

export function OrderAheadBanner() {
  const orderAheadUrl = getOrderAheadUrl();
  if (!orderAheadUrl) return null;

  return (
    <a
      href={orderAheadUrl}
      target="_blank"
      rel="noreferrer"
      className="block border-b-[3px] border-butty-ink bg-butty-red px-4 py-3 text-butty-cream no-underline"
    >
      <span className="mx-auto flex max-w-[720px] items-center justify-center gap-2 text-center font-tag text-[0.95rem] leading-snug font-bold tracking-wide sm:text-base">
        <ShoppingBag size={18} className="shrink-0" aria-hidden />
        Order ahead is now live — order on your phone and collect in store
      </span>
    </a>
  );
}
