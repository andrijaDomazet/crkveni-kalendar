import "../index.scss";
import "../App.scss";
import Providers from "./Providers";
import Bars from "../components/Bars/Bars";
import { getDrawerData } from "../components/Bars/SideDrawer/drawerFeasts";
import ScrollToTop from "../UI/ScrollToTop/ScrollToTop";
import Footer from "../components/Footer/Footer";
import PreFooter from "../components/Footer/PreFooter";
import {
  BaseHead,
  ConsentDefaults,
  Preconnects,
  JqueryScript,
} from "./head/SiteHead";
import { GoogleAnalytics, YandexMetrika } from "./head/AnalyticsScripts";
import { AdSenseScript, GptScripts } from "./head/AdScripts";
import JsonLd from "./JsonLd";

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Crkveni kalendar",
  url: "https://crkveni-kalendar.net/",
  inLanguage: "sr",
};

export default function WebDocument({ children }) {
  return (
    <html lang="sr">
      <head>
        <BaseHead />
        <ConsentDefaults />
        <Preconnects />
        <GoogleAnalytics />
        <AdSenseScript />
        <JqueryScript />
        <GptScripts />
        <YandexMetrika />
        <JsonLd data={WEBSITE_JSON_LD} />
      </head>
      <body suppressHydrationWarning>
        <noscript>You need to enable JavaScript to run this app.</noscript>
        <Providers>
          <Bars drawer={getDrawerData()} />
          <ScrollToTop />
          {children}
          <PreFooter />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
