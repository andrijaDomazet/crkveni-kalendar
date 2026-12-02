import { CrossIcon } from "../../icons/AppIcons";
import { IMAGE_WIDTH, sizedImage } from "../../lib/images";

// Slika clanka; krst ispod nje se vidi dok se ucitava ili ako je nema.
// size: "thumb" za slicicu u listi, "full" za veliku karticu.
export default function PraznikImage({ src, size = "full", children }) {
  return (
    <div className="app-story__image">
      <CrossIcon />
      {src && (
        <img
          src={sizedImage(src, IMAGE_WIDTH[size])}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
      {children}
    </div>
  );
}
