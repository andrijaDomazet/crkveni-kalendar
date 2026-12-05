import PageArticleScreen from "../../../../src/app-ui/article/PageArticleScreen";
import FastsCard from "../../../../src/app-ui/screens/post/FastsCard";

export const metadata = { title: "Hrišćanski post | Crkveni kalendar" };

export default function AppFastsPage() {
  return <PageArticleScreen slug="hriscanski-post" intro={<FastsCard />} />;
}
