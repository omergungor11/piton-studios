// Grail: kitap açılışını bekle, imleci kart destesinin üstünde gezdir, sonra bölümleri kaydır.
export const url = "https://grail-konsept.vercel.app/";
export default async (page, y) => {
  await y.bekle(3200);
  await y.git(y.W * 0.66, y.H * 0.5, 1200);
  await y.git(y.W * 0.36, y.H * 0.58, 1300);
  await y.bekle(500);
  await y.kaydir(9000, 12000);
  await y.bekle(600);
};
