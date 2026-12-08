import type { Division } from "../content/site";

const storageKey = "nice-it-division";

export function getSavedDivision(): Division | null {
  try {
    const saved = sessionStorage.getItem(storageKey);
    return saved === "it" || saved === "ftth" ? saved : null;
  } catch {
    return null;
  }
}

export function rememberDivision(division: Division) {
  try {
    sessionStorage.setItem(storageKey, division);
  } catch {
    // Direct homepage links still work in browsers that block session storage.
  }
  return null;
}
