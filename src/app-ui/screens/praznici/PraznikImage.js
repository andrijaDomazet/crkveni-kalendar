import { CrossIcon } from "../../icons/AppIcons";

// Slika clanka; krst ispod nje se vidi dok se ucitava ili ako je nema.
export default function PraznikImage({ src, children }) {
  return (
    <div className="app-story__image">
      <CrossIcon />
      {src && <img src={src} alt="" loading="lazy" decoding="async" />}
      {children}
    </div>
  );
}
