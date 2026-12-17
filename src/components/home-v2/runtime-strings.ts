/** messages.homeV2.rt ({ player: { prev } }) -> { 'player.prev': ... }: runtime/core/strings.ts düz anahtar okur. */
function flatten(node: unknown, prefix = '', out: Record<string, string> = {}): Record<string, string> {
  if (typeof node === 'string') out[prefix] = node;
  else if (node && typeof node === 'object')
    for (const [key, value] of Object.entries(node)) flatten(value, prefix ? `${prefix}.${key}` : key, out);
  return out;
}

export function flattenRuntimeStrings(messages: Record<string, unknown>): Record<string, string> {
  return flatten((messages.homeV2 as { rt?: unknown } | undefined)?.rt);
}
