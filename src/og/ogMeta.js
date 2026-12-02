// Adresa slike za pregled linka (og:image) za stranicu sa datom putanjom.
// Slike crta ruta /og/...; adresa se zavrsava kosom crtom, pa nema preusmerenja
// (sajt koristi trailingSlash), sto je vazno za Viber i druge mreze.
export const OG_SIZE = { width: 1200, height: 630 };

export function ogImages(pagePath) {
  return [{ url: `/og${pagePath}`, ...OG_SIZE, alt: "Crkveni kalendar", type: "image/png" }];
}
