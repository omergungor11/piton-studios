/**
 * UI strings of the runtime (the parts of the page the draft builds from script: player, cookie sheet, scroll button...).
 * The Turkish text stays in the code as the fallback; /v2 hands the active locale's strings over from
 * `homeV2.rt` of the messages (src/components/home-v2/runtime-host.tsx) before the runtime starts.
 * Not localized yet (still Turkish only): the accessibility panel (chrome/a11y.ts), the insights lines
 * (chrome/insights.ts) and the keyboard shortcut list (chrome/shortcuts.ts).
 */
let dict: Record<string, string> = {};

export function setRuntimeStrings(next: Record<string, string>) {
  dict = next;
}

/** `t("player.prev", "Önceki şarkı")`; `{name}` style placeholders are filled from `vars`. */
export function t(key: string, fallback: string, vars?: Record<string, string | number>): string {
  const text = dict[key] ?? fallback;
  return vars ? text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? "")) : text;
}
