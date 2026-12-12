"use client";
import ArticleScreen from "../article/ArticleScreen";
import { getPraznik } from "../lib/content";
import { praznikItem } from "../follow/items";
import { praznikSharePayload } from "../../shared/share/payloads";

export default function PraznikScreen({ slug }) {
  const article = getPraznik(slug);
  return (
    <ArticleScreen
      article={article}
      followItem={praznikItem(article)}
      showHero
      getSharePayload={(article, cyr) => praznikSharePayload(article, slug, cyr)}
    />
  );
}
