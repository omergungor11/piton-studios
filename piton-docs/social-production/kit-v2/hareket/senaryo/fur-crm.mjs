// FurCRM: veresiye defterini aç, bir müşterinin kaydını aç (taksit planı), planı gez. Yalnız bakar; kayıt ekleyen/silen düğmeye basmaz.
export const url = "https://fur-crm.vercel.app/";
export const masaustu = [1100, 836]; // ekran yayını alttan 88 px kırpıyor → kare 1100×748 (MacBook ekran oranı)
export const gpu = false;
export default async (page, y) => {
  const uzerine = async (metin, ms = 900) => { const b = await page.getByText(metin, { exact: true }).first().boundingBox(); const f = y.MOBIL ? 0.9 : 1; await y.git((b.x + Math.min(b.width / 2, 90)) * f, (b.y + b.height / 2) * f, ms); }; // mobil kayıtta sayfa 0,9 ölçekle çizilir, fare koordinatı da öyle
  await y.bekle(1200);
  await uzerine("Veresiye Defteri"); await y.bekle(300); await y.tikla(); await y.bekle(1500);
  if (y.MOBIL) { await y.git(y.W * 0.5, y.H * 0.6, 500); await y.kaydir(1560, 3200); await y.bekle(700); } // mobilde menü üstte: karta kadar in
  await uzerine("Zeynep & Emre Kaya"); await y.bekle(400); await y.tikla(); await y.bekle(1800);
  await y.git(y.W * 0.6, y.H * 0.62, 900);
  await y.kaydir(y.MOBIL ? 620 : 380, 4200); await y.bekle(1600);
  await y.kaydir(y.MOBIL ? -260 : -380, 2600); await y.bekle(1200);
};
