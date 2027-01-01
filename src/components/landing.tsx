import { Navigation, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/logo";
import { OrderAheadBanner } from "@/components/order-ahead-banner";
import { getOrderAheadUrl } from "@/lib/order-ahead";
import { SHOP_MAPS_DIR } from "@/lib/venue";

export function Landing() {
  const orderAheadUrl = getOrderAheadUrl();

  return (
    <div className="flex min-h-dvh flex-col bg-butty-yellow text-butty-ink">
      <OrderAheadBanner />
      <div className="flex flex-1 flex-col md:grid md:place-items-center">
        <main className="mx-auto w-full max-w-[440px] px-5 pt-9 pb-28">
          <Logo size={78} align="start" />
          <p className="mt-5 mb-0 text-sm font-bold tracking-wide">
            Monday to Friday 8am–4pm
            <br />
            Saturday and Sunday 9am–4pm
            <span className="mt-1 block font-semibold text-butty-muted">
              {orderAheadUrl
                ? "Order ahead for collection"
                : "Order at the counter"}
            </span>
          </p>
          <section className="mt-5 rounded-[18px] border-[3px] border-butty-ink bg-butty-paper px-5 py-5 shadow-[4px_4px_0_var(--color-butty-ink)]">
            <h1 className="m-0 font-tag text-[1.35rem] leading-tight font-bold tracking-wide">
              Southfields' new favourite sandwich.
            </h1>
            <p className="mt-3 mb-0 text-lg leading-snug font-semibold">
              Slow-cooked British pork (14 hours, we counted), Italian mortadella
              and prosciutto sliced fresh, and handmade ciabatta out of the oven
              every morning. Come hungry to 19 Replingham Road, Southfields, SW18
              5LT.
            </p>
            {orderAheadUrl && (
              <a
                href={orderAheadUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-butty-red px-4 py-3 text-base font-bold text-butty-cream no-underline shadow-[0_4px_0_var(--color-butty-red-deep)]"
              >
                <ShoppingBag size={18} aria-hidden />
                Order ahead
              </a>
            )}
            <a
              href="https://www.instagram.com/buttyandco_/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-base font-bold text-butty-red no-underline"
            >
              @buttyandco_
            </a>
          </section>
        </main>
      </div>
      <nav
        aria-label="Shop"
        className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-butty-ink bg-butty-paper pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={
            orderAheadUrl
              ? "mx-auto grid max-w-[440px] grid-cols-2"
              : "mx-auto grid max-w-[440px] grid-cols-1"
          }
        >
          <a
            href={SHOP_MAPS_DIR}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-16 items-center justify-center gap-2 text-base font-bold text-butty-ink no-underline"
          >
            <Navigation size={18} aria-hidden />
            Directions
          </a>
          {orderAheadUrl && (
            <a
              href={orderAheadUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-16 items-center justify-center gap-2 border-l-[3px] border-butty-ink text-base font-bold text-butty-ink no-underline"
            >
              <ShoppingBag size={18} aria-hidden />
              Order ahead
            </a>
          )}
        </div>
      </nav>
    </div>
  );
}
