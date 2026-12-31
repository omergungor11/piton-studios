// 3 Monkey Burger House (reklam-01 · B): anasayfa, burgerlere in, sonra menü sayfası. Yalnız bakar; sipariş, arama, form yok.
export const url = "https://3monkeysbozuyuk.vercel.app/";
export default async (page, y) => {
  await y.bekle(1400);
  await y.git(y.W * 0.5, y.H * 0.55, 400);
  await y.kaydir(1100, 3000); await y.bekle(700);
  await page.goto("https://3monkeysbozuyuk.vercel.app/menu", { waitUntil: "load" }); await y.bekle(1500);
  await y.kaydir(1500, 4600); await y.bekle(900);
};
