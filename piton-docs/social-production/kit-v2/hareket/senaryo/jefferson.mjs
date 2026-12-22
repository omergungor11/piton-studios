// Jefferson: video yansımalı açılışı izle, fareyi gezdir, sonra sayfayı kaydır.
export const url = "https://jefferson-sooty-psi.vercel.app/";
export default async (page, y) => {
  await y.bekle(2500);
  await y.git(y.W * 0.62, y.H * 0.42, 1200);
  await y.git(y.W * 0.38, y.H * 0.56, 1200);
  await y.bekle(800);
  await y.kaydir(5200, 11000);
  await y.bekle(600);
};
