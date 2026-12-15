import { monthSerb } from "../../Calendar/calendar-data/calendar-data";

export const DRAWER_TILES = [
  { href: "/slave/", title: "Krsne slave", icon: "fa-house" },
  { href: "/zadusnice/", title: "Zadušnice", icon: "fa-fire" },
  { href: "/molitvenik/", title: "Molitvenik", icon: "fa-book-open" },
  { href: "/hriscanski-post/", title: "Hrišćanski post", icon: "fa-bowl-food" },
  { href: "/meseceve-mene/", title: "Mesečeve mene", icon: "fa-moon" },
  { href: "/imenoslov/", title: "Imenoslov", icon: "fa-users" },
];

export const monthName = (month) =>
  monthSerb[month].charAt(0).toUpperCase() + monthSerb[month].slice(1);

export const monthHref = (year, month) => `/${year}/${monthSerb[month]}/`;

export const toDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};

// Sledeci praznici koji imaju clanak, racunajuci i danasnji.
export function upcomingFeasts(feasts, today, count = 3) {
  return feasts
    .map((feast) => {
      const thisYear = new Date(today.getFullYear(), feast.month, feast.day);
      const date =
        thisYear < today
          ? new Date(today.getFullYear() + 1, feast.month, feast.day)
          : thisYear;
      return { ...feast, date };
    })
    .sort((a, b) => a.date - b.date)
    .slice(0, count);
}
