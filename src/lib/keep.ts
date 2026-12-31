import { useSyncExternalStore } from "react";

const spare: Record<string, string> = {};
/** Small notes kept in this browser only. If storage is off they last until the page closes. */
export function keep(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { spare[key] = value; }
  dispatchEvent(new Event("keep"));
}
export const kept = (key: string) => { try { return localStorage.getItem(key) ?? ""; } catch { return spare[key] ?? ""; } };
const listen = (go: () => void) => {
  addEventListener("keep", go);
  addEventListener("storage", go);
  return () => { removeEventListener("keep", go); removeEventListener("storage", go); };
};
export const useKept = (key: string) => useSyncExternalStore(listen, () => kept(key), () => "");

const never = () => () => {};
/** Which of `n` rounds is today's, by the visitor's own date. -1 until the browser knows. */
export const useToday = (n: number) => useSyncExternalStore(never, () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000) % n, () => -1);
/** False in the first HTML, true once scripts run. */
export const useAwake = () => useSyncExternalStore(never, () => true, () => false);
