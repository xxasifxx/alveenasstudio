/**
 * Language is fixed per page load: `/ur/...` is Urdu, everything else English.
 * The router mounts with basename "/ur" in Urdu mode, so every internal <Link>
 * stays inside the Urdu site without per-link changes. Switching language is a
 * full navigation between the twin addresses.
 */
export type Lang = "en" | "ur";

export const UR_PREFIX = "/ur";

const detect = (): Lang => {
  if (typeof window === "undefined") return "en";
  const p = window.location.pathname;
  return p === UR_PREFIX || p.startsWith(`${UR_PREFIX}/`) ? "ur" : "en";
};

export const LANG: Lang = detect();

/** Pages whose Urdu copy is written. Others render English under /ur with a notice and noindex. */
export const URDU_READY: (string | RegExp)[] = ["/", "/match", "/join-guild"];

export const isUrduReady = (path: string) =>
  URDU_READY.some((r) => (typeof r === "string" ? r === path : r.test(path)));

/** Path inside the app (router basename stripped). */
export const appPath = () => {
  if (typeof window === "undefined") return "/";
  const p = window.location.pathname;
  if (LANG === "ur") return p.slice(UR_PREFIX.length) || "/";
  return p;
};

export const urPath = (path: string) => (path === "/" ? UR_PREFIX : `${UR_PREFIX}${path}`);

/** Address of the same page in the other language. */
export const otherLangHref = () => {
  const path = appPath();
  const tail = typeof window === "undefined" ? "" : window.location.search + window.location.hash;
  return (LANG === "ur" ? path : urPath(path)) + tail;
};

/**
 * Copy blocks are written as `{ en, ur }`. Typing `ur` as the same shape as `en`
 * means a missing Urdu line is a type error.
 */
export function copy<T>(block: { en: T; ur: NoInfer<T> }): T {
  return block[LANG];
}

export const useLang = () => LANG;

export const applyDocumentLang = () => {
  if (typeof document === "undefined") return;
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ur" ? "rtl" : "ltr";
};
