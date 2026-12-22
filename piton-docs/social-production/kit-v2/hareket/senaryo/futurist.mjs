// Futurist: açılış efektini bekle, fareyi gezdir (parçacıklar tepki verir), sayfayı kaydır.
export const url = "https://futurist-konsept.vercel.app/";
export default async (page, y) => {
  await y.bekle(1800);
  await y.git(y.W * 0.7, y.H * 0.4, 1200);
  await y.git(y.W * 0.35, y.H * 0.55, 1200);
  await y.bekle(400);
  await y.kaydir(3400, 11000);
  await y.bekle(600);
};
