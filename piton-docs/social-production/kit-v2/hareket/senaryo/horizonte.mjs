// Horizonte: seçim ekranında önce Residences'ın, sonra Villas'ın üstüne gel, tıkla, açılan sayfayı kaydır.
export const url = "https://horizonte-opal.vercel.app/";
export default async (page, y) => {
  // çerez bildirimi kayıtta görünmesin
  await page.addStyleTag({ content: "[class*=cookie i], [id*=cookie i] { display: none !important }" });
  await page.evaluate(() => { for (const e of document.querySelectorAll("body *")) if (/uses cookies/i.test(e.textContent) && getComputedStyle(e).position === "fixed") e.style.display = "none"; });
  await y.bekle(900);
  await y.git(y.W * 0.71, y.H * 0.48, 900);
  await y.bekle(700);
  await y.git(y.W * 0.27, y.H * 0.48, 1100);
  await y.bekle(900);
  await y.tikla();
  await y.bekle(3200);
  await page.evaluate(() => { for (const e of document.querySelectorAll("body *")) if (/uses cookies/i.test(e.textContent) && getComputedStyle(e).position === "fixed") e.style.display = "none"; });
  await y.kaydir(6500, 9000);
  await y.bekle(600);
};
