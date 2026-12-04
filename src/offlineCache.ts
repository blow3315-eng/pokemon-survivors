/**
 * Registers `public/sw.js` (each file kept after its first load, rate-limited
 * requests tried again) on a built site served under a base path, as this
 * fork's GitHub Pages copy is; the main site and the dev server never run it.
 */
export const registerOfflineCache = () => {
  if (import.meta.env.DEV || import.meta.env.BASE_URL === '/' || !('serviceWorker' in navigator)) return
  const base = import.meta.env.BASE_URL
  navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {})
}
