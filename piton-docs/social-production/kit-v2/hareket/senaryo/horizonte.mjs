// Horizonte: seçim ekranında önce Residences'ın, sonra Villas'ın üstüne gel, tıkla, açılan sayfayı kaydır.
export const url = "https://horizonte-opal.vercel.app/";
export default async (page, y) => {
  await y.bekle(900);
  await y.git(y.W * 0.71, y.H * 0.48, 900);
  await y.bekle(700);
  await y.git(y.W * 0.27, y.H * 0.48, 1100);
  await y.bekle(900);
  await y.tikla();
  await y.bekle(3200);
  await y.kaydir(6500, 9000);
  await y.bekle(600);
};
