/**
 * chrome/haptics — Android'de çok kısa titreşim (MOBIL.md). Yalnız iki yerde çağrılır: bölüm değişimi ve "Tura katıl".
 * iPhone `navigator.vibrate` desteklemez; destek ya da kullanıcı etkileşimi yoksa hiçbir şey yapmaz.
 */
import { hv2Root } from "@/components/home-v2/runtime/core/root";
import { isAndroid } from "@/components/home-v2/runtime/core/config";

const PULSE_MS = 12; // ≤15 ms
const MIN_GAP_MS = 700; // seyrek: art arda bölüm geçişlerinde yığılmasın
let last = 0;

export function buzz(): void {
  if (!isAndroid || typeof navigator.vibrate !== "function") return;
  // Chrome, hiç dokunulmamış sayfada vibrate'i engeller (konsola uyarı yazar): etkileşim gelene kadar deneme.
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  if (hv2Root().classList.contains("reduce-motion")) return;
  const now = performance.now();
  if (now - last < MIN_GAP_MS) return;
  last = now;
  navigator.vibrate(PULSE_MS);
}
