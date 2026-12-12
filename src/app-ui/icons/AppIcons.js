// Jednobojne linijske ikonice; boju preuzimaju iz currentColor.
import { useId } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

const make = (children) =>
  function Icon({ className = "app-icon", ...rest }) {
    return (
      <svg {...base} className={className} {...rest}>
        {children}
      </svg>
    );
  };

export const HomeIcon = make(
  <>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10.2V20h13V10.2" />
    <path d="M10 20v-5.5h4V20" />
  </>,
);

export const CalendarIcon = make(
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
);

export const CandleIcon = make(
  <>
    <path d="M12 2.8c1.7 2.1 2.2 3.5 0 5.4-2.2-1.9-1.7-3.3 0-5.4Z" />
    <rect x="9" y="10" width="6" height="10.5" rx="1" />
    <path d="M12 8.2V10" />
  </>,
);

// Slavski kolac (pogaca): puna silueta sa urezima. Urezi su rupe u masci,
// pa se kroz njih vidi pozadina i u svetloj i u tamnoj temi.
const LOAF =
  "M341 855C341 780 470 712 638 712S934 780 934 855C934 915 800 963 638 963S341 915 341 855Z";
const LOAF_CUTS = [
  "M493 902C500 835 555 785 638 757L645 780C575 803 520 850 493 902Z",
  "M386 860C395 805 455 762 540 760L575 767C490 785 425 815 386 860Z",
  "M454 742C505 718 590 725 645 765L622 776C575 738 520 732 454 742Z",
];

export function KolacIcon({ className = "app-icon", ...rest }) {
  const maskId = `kolac-${useId().replace(/:/g, "")}`;
  const cuts = LOAF_CUTS.map((d) => <path key={d} d={d} />);

  return (
    <svg {...base} viewBox="298 497 680 680" className={className} {...rest}>
      {/* razvuceno po visini da bude oblo i ravnopravno sa ostalim ikonicama */}
      <g transform="translate(0 837) scale(1 1.8) translate(0 -837)">
        <mask id={maskId} maskUnits="userSpaceOnUse" x="320" y="700" width="636" height="280">
          <rect x="320" y="700" width="636" height="280" fill="white" stroke="none" />
          <g fill="black" stroke="black" strokeWidth="14">
            {cuts}
            <g transform="translate(1276 0) scale(-1 1)">{cuts}</g>
          </g>
        </mask>
        <path d={LOAF} fill="currentColor" stroke="none" mask={`url(#${maskId})`} />
      </g>
    </svg>
  );
}

export const BookIcon = make(
  <>
    <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z" />
    <path d="M12 6.5v13" />
  </>,
);

export const MoreIcon = make(
  <>
    <circle cx="5.5" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="18.5" cy="12" r="1.6" fill="currentColor" stroke="none" />
  </>,
);

export const CrossIcon = make(<path d="M12 2.5v19M9 5.5h6M6.5 10h11M9.5 18l5-2.6" />);

export const BowlIcon = make(
  <>
    <path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" />
    <path d="M8.5 7.5c0-1.6 1-1.6 1-3.3M13.5 7.5c0-1.6 1-1.6 1-3.3" />
  </>,
);

export const ChevronRightIcon = make(<path d="m9 5 7 7-7 7" />);

export const ChevronLeftIcon = make(<path d="m15 5-7 7 7 7" />);

export const CloseIcon = make(<path d="M6 6l12 12M18 6 6 18" />);

export const ChevronDownIcon = make(<path d="m6 9 6 6 6-6" />);

export const StarIcon = make(
  <path d="m12 4 2.3 4.9 5.2.6-3.9 3.6 1.1 5.2L12 15.7l-4.7 2.6 1.1-5.2-3.9-3.6 5.2-.6Z" />,
);

export const MoonIcon = make(
  <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />,
);

export const PersonIcon = make(
  <>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c.8-3.8 3.6-5.5 7-5.5s6.2 1.7 7 5.5" />
  </>,
);

export const GearIcon = make(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M10.1 5.3L10.4 2.8L13.6 2.8L13.9 5.3L15.4 5.9L17.3 4.4L19.6 6.7L18.1 8.6L18.7 10.1L21.2 10.4L21.2 13.6L18.7 13.9L18.1 15.4L19.6 17.3L17.3 19.6L15.4 18.1L13.9 18.7L13.6 21.2L10.4 21.2L10.1 18.7L8.6 18.1L6.7 19.6L4.4 17.3L5.9 15.4L5.3 13.9L2.8 13.6L2.8 10.4L5.3 10.1L5.9 8.6L4.4 6.7L6.7 4.4L8.6 5.9Z" />
  </>,
);

// Android simbol za deljenje: tri povezana kruzica.
export const ShareIcon = make(
  <>
    <circle cx="17.5" cy="5.5" r="2.5" />
    <circle cx="6.5" cy="12" r="2.5" />
    <circle cx="17.5" cy="18.5" r="2.5" />
    <path d="m8.7 10.7 6.6-3.9M8.7 13.3l6.6 3.9" />
  </>,
);

export const CheckIcon = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);

export const BellIcon = make(
  <>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
    <path d="M10 21h4" />
  </>,
);

export const SearchIcon = make(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </>,
);
