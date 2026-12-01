"use client";
import Link from "next/link";
import "./PraznikCard.scss";
import { useScriptContext } from "../../../shared/ScriptProvider.js";
import { formatMonthDay, getPreUrlTitle } from "../../../shared/utility.js";

export default function PraznikCard({ data }) {
  const { cyr } = useScriptContext();
  if (!data) return null;

  const preUrlTitle = getPreUrlTitle(data);
  const title = data.title_2 || data.title;
  const date = data.holidayDate
    ? formatMonthDay(data.holidayDate[0], data.holidayDate[1])
    : null;

  return (
    <Link prefetch={false} href={preUrlTitle} className="praznikCard">
      {data.pics?.[0] && (
        <div className="praznikCard-img">
          <img src={data.pics[0]} alt={title} loading="lazy" />
        </div>
      )}
      <div className="praznikCard-body">
        {date && (
          <span className="praznikCard-date">
            <i className="fa-solid fa-calendar-days"></i>
            {cyr(date)}
          </span>
        )}
        <h3 className="praznikCard-title">{cyr(title)}</h3>
        {data.lead && <p className="praznikCard-lead">{cyr(data.lead)}</p>}
      </div>
    </Link>
  );
}
