"use client";
import ArticleScreen from "../article/ArticleScreen";
import { displayTitle, getPrayer } from "../lib/content";
import { pageSharePayload } from "../../shared/share/payloads";

export default function PrayerScreen({ slug }) {
  return (
    <ArticleScreen
      article={getPrayer(slug)}
      shareAt="end"
      getSharePayload={(prayer, cyr) =>
        pageSharePayload(displayTitle(prayer), `/molitvenik/${slug}/`, cyr)
      }
    />
  );
}
