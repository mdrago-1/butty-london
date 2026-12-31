import { Customer } from "@/components/customer";
import { Splash } from "@/components/logo";
import { useShop } from "@/lib/store";
import { useVisibleRefresh } from "@/lib/use-visible-refresh";

const PUBLIC_MENU_REFRESH_MS = 20 * 60 * 1000;

export function AppShell() {
  const refreshPublic = useShop((s) => s.refreshPublic);
  const ready = useShop((s) => s.ready);

  useVisibleRefresh(refreshPublic, PUBLIC_MENU_REFRESH_MS);

  if (!ready) return <Splash />;

  return (
    <div className="min-h-dvh bg-butty-yellow font-sans text-butty-ink">
      <Customer />
    </div>
  );
}
