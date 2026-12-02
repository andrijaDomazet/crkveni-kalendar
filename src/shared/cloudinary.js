// Cloudinary menja sliku prema transformaciji upisanoj u adresu (velicina, format, kvalitet).
// Adrese koje nisu sa Cloudinary-ja ostaju iste.
const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

export function cloudinaryTransform(url, transform) {
  const match = typeof url === "string" && url.match(CLOUDINARY_UPLOAD);
  return match ? `${match[1]}${transform}/${match[2]}` : url;
}
