"use client";
import ArticleScreen from "./ArticleScreen";
import { getPageArticle } from "../lib/content";

// Clanak koji se u app-u nalazi na svojoj ruti (postovi, zadusnice, mesec...).
// intro: opciona kartica odmah ispod naslova i uvoda (npr. veliki postovi).
export default function PageArticleScreen({ slug, intro = null, children }) {
  return (
    <ArticleScreen article={getPageArticle(slug)} intro={intro}>
      {children}
    </ArticleScreen>
  );
}
