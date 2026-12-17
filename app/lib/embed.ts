// Public Puter link of this app. Puter can only show its sign-in inside the
// page (no pop-up) when the app runs embedded in a Puter host, so visitors who
// open the standalone site are sent here instead.
export const PUTER_APP_URL = "https://desktop.puter.com/app/resumind-g9oy";

/**
 * Sends a visitor who opened the standalone production site to the Puter
 * app link. Returns true when a redirect was started.
 *
 * Skipped in development, when the page is already embedded in Puter, and
 * when the URL has a `direct` query parameter (escape hatch for debugging).
 */
export function redirectToPuterApp(): boolean {
  if (typeof window === "undefined") return false;
  if (!import.meta.env.PROD) return false;
  if (window.top !== window.self) return false;
  if (new URLSearchParams(window.location.search).has("direct")) return false;

  window.location.replace(PUTER_APP_URL);
  return true;
}
