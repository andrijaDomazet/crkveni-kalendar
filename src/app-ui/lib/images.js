import { cloudinaryTransform } from "../../shared/cloudinary";

// Cloudinary pravi umanjenu verziju slike kad se sirina zada u adresi,
// a format (webp/avif) i kvalitet bira sam prema telefonu. Ostale adrese ostaju iste.
export const IMAGE_WIDTH = {
  thumb: 240, // slicica u listi (84px na ekranu, do 3x gustina piksela)
  full: 900, // slika preko cele sirine kartice
};

export const sizedImage = (url, width) =>
  cloudinaryTransform(url, `c_limit,w_${width},f_auto,q_auto`);
