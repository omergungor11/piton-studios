/**
 * The element that stands in for <html> and <body> of the draft: `.hv2` (src/components/home-v2/home-v2.tsx).
 * The draft's runtime puts state classes (menu-mode, reduce-motion, intro-pending, loading, ...) and CSS variables on
 * <html>/<body>; here they live on this root, so nothing is left on the real document of the rest of the site.
 */
let cached: HTMLElement | null = null;

export function hv2Root(): HTMLElement {
  if (!cached || !cached.isConnected) cached = document.querySelector<HTMLElement>(".hv2") ?? document.documentElement;
  return cached;
}

export function resetHv2Root() {
  cached = null;
}
