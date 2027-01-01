/**
 * SumUp Order & Pay URL for the public site.
 *
 * Set `VITE_ORDER_AHEAD_URL` in the environment (Vercel project env, or a
 * local `.env` / process env). You can also paste the URL into
 * `ORDER_AHEAD_URL` below. The env var wins when both are set.
 *
 * Leave both empty until the SumUp link is ready: the Order ahead button
 * stays hidden and `/menu` redirects to the home page.
 */
export const ORDER_AHEAD_URL = "";

export function parseOrderAheadUrl(raw: string | undefined | null): string | null {
  const value = (raw ?? "").trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function readConfiguredOrderAheadUrl(): string {
  let fromVite = "";
  try {
    const env = import.meta.env as { VITE_ORDER_AHEAD_URL?: string } | undefined;
    if (typeof env?.VITE_ORDER_AHEAD_URL === "string") {
      fromVite = env.VITE_ORDER_AHEAD_URL;
    }
  } catch {
    fromVite = "";
  }
  const fromProcess =
    typeof process !== "undefined" ? (process.env.VITE_ORDER_AHEAD_URL ?? "") : "";
  return (fromVite || fromProcess || ORDER_AHEAD_URL).trim();
}

export function getOrderAheadUrl(): string | null {
  return parseOrderAheadUrl(readConfiguredOrderAheadUrl());
}
