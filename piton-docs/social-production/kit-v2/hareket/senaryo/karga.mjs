// Karga: panjurlu açılışın kendi geçişini izle, fareyi gezdir, sonra sayfayı kaydır.
export const url = "https://karga-konsept.vercel.app/";
export default async (page, y) => {
  await y.bekle(1200);
  await y.git(y.W * 0.65, y.H * 0.45, 1200);
  await y.bekle(4200);
  await y.git(y.W * 0.4, y.H * 0.55, 1000);
  await y.bekle(3000);
  await y.kaydir(3200, 7000);
  await y.bekle(600);
};
