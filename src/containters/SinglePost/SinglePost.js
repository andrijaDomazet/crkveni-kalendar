"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import "./SinglePost.scss";
import BodyText from "../../components/BodyText/BodyText";
import {
  urlTitle2,
  formatArticleDate,
  formatMonthDay,
} from "../../shared/utility";
import AdManagerSlot from "../../components/AdvModule/AdManagerSlot";
import ArticleBox from "../../components/Boxes/ArticleBox/ArticleBox";
import molitve from "../../molitve.json";
import PostImage from "./img/PostImage";
import data from "../../all__news.json";
import { calendarYears } from "../../components/Calendar/calendar-data/calendar-data.js";
import { useCalendarContext } from "../../shared/CalendarProvider.js";
import { useRouteContext } from "../../shared/RouteProvider.js";
import { useScriptContext } from "../../shared/ScriptProvider.js";
import Zadusnice from "../../components/Boxes/Zadusnice/Zadusnice.js";
import JsonLd from "../../shared/JsonLd.js";
import WebShare from "../../components/Share/WebShare";
import {
  pageSharePayload,
  praznikSharePayload,
} from "../../shared/share/payloads";
// import ImenoslovTabela from "../../components/Boxes/Names.js";

const WidgetLazy = lazy(() => import("../../UI/Widget/Widget.js"));
const CrossingDataLazy = lazy(
  () => import("../../components/CrossingData/CrossingData.js"),
);
const ImenoslovTabelaLazy = lazy(
  () => import("../../components/Boxes/Names.js"),
);
const MoonWidgetBoxLazy = lazy(
  () => import("../../UI/Widget/MoonWidgetBox.jsx"),
);

export default function SinglePost() {
  const { yearIndex } = useCalendarContext();
  const { pathPart, pageSlug, location } = useRouteContext();
  const [isNews, setIsNews] = useState(() => setArticleState());
  const { cyr, cyrHtml } = useScriptContext();

  useEffect(() => {
    setIsNews(setArticleState());
  }, [pageSlug]);

  function setArticleState() {
    return data.find((post) => {
      return urlTitle2(post.title) === pageSlug; // umesto pathPart[1]
    });
  }
  function molitveBoxes() {
    return (
      <div className="molitveBoxes">
        {molitve.map((item, index) => {
          return (
            item.published && (
              <ArticleBox key={index} n={item} classes="boxWrapper topNews" />
            )
          );
        })}
      </div>
    );
  }

  const displayTitle = isNews.title_2 || isNews.title;
  const heroDate = isNews.holidayDate
    ? formatMonthDay(isNews.holidayDate[0], isNews.holidayDate[1])
    : formatArticleDate(isNews.time2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: displayTitle,
    description: isNews.lead,
    image: isNews.pics?.[0] ? [isNews.pics[0]] : undefined,
    ...(isNews.published ? { datePublished: isNews.published } : {}),
    author: { "@type": "Organization", name: "crkveni-kalendar.net" },
    publisher: { "@type": "Organization", name: "crkveni-kalendar.net" },
    mainEntityOfPage: `https://crkveni-kalendar.net${location.pathname}`,
  };

  return (
    <div className="singlePost">
      <JsonLd data={articleJsonLd} />
      <div className="banner-wrapper bilbord">
        {/* <AdManagerSlot slotNumber={"div-gpt-ad-1761641124263-0"} /> */}
        <div id="onBid_billboard"></div>
      </div>
      <div className="content">
        <main className="mainContent">
          <div className="mainContent-hero">
            <figure
              className="mainContent-img"
              itemProp="image"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <PostImage
                src={isNews.pics[0]}
                alt={displayTitle}
                loading="eager"
              />
              <div className="mainContent-img_source">
                {cyr(`Foto:`)} {cyr(`${isNews.pics && isNews.pics[1]}`)}
              </div>
            </figure>
            <div className="mainContent-hero-body">
              {heroDate && (
                <span className="mainContent-hero-date">
                  <i className="fa-solid fa-calendar-days"></i>
                  {heroDate}
                </span>
              )}
              <h1 className="mainContent-title">{cyr(`${displayTitle}`)}</h1>
              <p className="mainContent-hero-lead">{cyr(`${isNews.lead}`)}</p>
              <WebShare
                className="mainContent-share"
                payload={
                  isNews.type === "praznik"
                    ? praznikSharePayload(isNews, pageSlug, cyr)
                    : pageSharePayload(displayTitle, location.pathname, cyr)
                }
              />
            </div>
          </div>

          <div className="mainContent-body">
            <div className="mainContent-text">
              {pathPart[1] === "meseceve-mene" && (
                <Suspense fallback={<div></div>}>
                  <div style={{ margin: "1rem 0" }}>
                    <MoonWidgetBoxLazy layout="horizontal" />
                  </div>
                </Suspense>
              )}
              <BodyText bodyText={isNews.body} />
              {pathPart[1] === "molitvenik" && molitveBoxes()}
              <div>
                {pathPart[1] === "slave" && (
                  <Suspense fallback={<div></div>}>
                    <CrossingDataLazy />
                  </Suspense>
                )}
              </div>
              <div>
                {pathPart[1] === "imenoslov" && (
                  <Suspense fallback={<div></div>}>
                    <ImenoslovTabelaLazy />
                  </Suspense>
                )}
              </div>
              {/* <ImenoslovTabela/> */}
              <div className="banner-wrapper">
                <AdManagerSlot slotNumber={"div-gpt-ad-1750409157804-0"} />
              </div>
              <div className="tags">
                <span className="tags-title">{cyr(`Tagovi`)}</span>
                <div className="tags__arr">
                  {isNews.tags.map((x, index) => {
                    return <span key={index}>{cyr(`${x}`)}</span>;
                  })}
                </div>
              </div>
              {/* <div className="banner-wrapper">
                <AdManagerSlot slotNumber={"div-gpt-ad-1750409277034-0"} />
              </div> */}
            </div>

            <div className="home__wrapper-right">
              {["slave", "meseceve-mene"].includes(pathPart[1]) && (
                <Zadusnice
                  setYear={2027}
                  boxTitle={`🕯 Zadušnice u ${2027}. godini`}
                  data={calendarYears[0].item_list[yearIndex]}
                />
              )}
              <div className="banner-wrapper xl_sticky">
                <AdManagerSlot slotNumber={"div-gpt-ad-1750411708088-0"} />
              </div>
            </div>
          </div>
        </main>
      </div>
      <Suspense fallback={<div></div>}>
        <WidgetLazy />
      </Suspense>
    </div>
  );
}
