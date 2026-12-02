"use client";
import { useState, useEffect, lazy, Suspense } from "react";
import { useParams } from "next/navigation";
import { usePathname } from "next/navigation";
import "./SinglePost2.scss";
import { urlTitle2 } from "../../shared/utility";
import NoMatch from "../NoMatch/NoMatch";
import molitve from "../../molitve.json";
import AdManagerSlot from "../../components/AdvModule/AdManagerSlot";
import { useScriptContext } from "../../shared/ScriptProvider.js";
import JsonLd from "../../shared/JsonLd.js";
import WebShare from "../../components/Share/WebShare";
import { pageSharePayload } from "../../shared/share/payloads";

const MolitvaLazy = lazy(() => import("../../components/Molitva/Molitva.js"));
const setTitle = (postTitle) => {
  return postTitle.title_2 ? postTitle.title_2 : postTitle.title;
};

export default function SinglePost2() {
  const params = useParams();
  const test = params?.test;
  const pathname = usePathname();
  const { cyr, cyrHtml } = useScriptContext();

  const newData = () => {
    let dd = molitve.filter((item) => {
      return urlTitle2(item.title) === test;
    });
    return dd[0];
  };
  const [newsPost, setNewsPost] = useState(newData);
  useEffect(() => {
    setNewsPost(newData);
  }, [pathname]);

  if (!newsPost) {
    return <NoMatch />;
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: setTitle(newsPost),
    description: newsPost.lead,
    image: newsPost.pics?.[0] ? [newsPost.pics[0]] : undefined,
    author: { "@type": "Organization", name: "crkveni-kalendar.net" },
    publisher: { "@type": "Organization", name: "crkveni-kalendar.net" },
    mainEntityOfPage: `https://crkveni-kalendar.net${pathname}`,
  };

  return (
    <div className="singlePost2">
      <JsonLd data={articleJsonLd} />
      <div className="banner-wrapper bilbord">
        <div id="onBid_billboard"></div>
      </div>
      <div className="content">
        <main className="mainContent">
          <article className="mainContent-wrapper">
            <h1 className="mainContent-title">{cyr(`${setTitle(newsPost)}`)}</h1>
            <WebShare
              className="mainContent-share"
              payload={pageSharePayload(setTitle(newsPost), pathname, cyr)}
            />
            <div className="mainContent-img">
              <img src={`${newsPost.pics[0]}`} alt="" />
              <div className="mainContent-img_source">
                {cyr(`Foto:`)} {cyr(`${newsPost.pics[1]}`)}
              </div>
            </div>
            <div className="mainContent-text">
              <Suspense fallback={<div></div>}>
                <MolitvaLazy molitva={newsPost} />
              </Suspense>
            </div>
          </article>
          <div className="banner-wrapper fix-size-horizontal">
            <AdManagerSlot slotNumber={"div-gpt-ad-1750409157804-0"} />
          </div>
        </main>
      </div>
    </div>
  );
}
