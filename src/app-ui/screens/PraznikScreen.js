"use client";
import ArticleScreen from "../article/ArticleScreen";
import { getPraznik } from "../lib/content";
import { praznikSharePayload } from "../../shared/share/payloads";

export default function PraznikScreen({ slug }) {
  return (
    <ArticleScreen
      article={getPraznik(slug)}
      showHero
      getSharePayload={(article, cyr) => praznikSharePayload(article, slug, cyr)}
    />
  );
}
