import PrayerScreen from "../../../../../src/app-ui/screens/PrayerScreen";
import { notFound } from "next/navigation";
import { getPrayer, getPrayers, slugOf } from "../../../../../src/app-ui/lib/content";

export const metadata = { title: "Molitva | Crkveni kalendar" };

export function generateStaticParams() {
  return getPrayers().map((prayer) => ({ slug: slugOf(prayer.title) }));
}

export default async function AppPrayerPage({ params }) {
  const { slug } = await params;
  if (!getPrayer(slug)) notFound();
  return <PrayerScreen slug={slug} />;
}
