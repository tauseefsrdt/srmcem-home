import { useEffect, useState } from "react";
import reels1 from "../assets/reels/Abhiyukti.mp4";
import reels2 from "../assets/reels/Spardha.mp4";
import reels3 from "../assets/reels/industrial visit.mp4";
import reels4 from "../assets/reels/gantavya.mp4";
import reels5 from "../assets/reels/Anvarat.mp4";
import reels6 from "../assets/reels/Dadiya Nights.mp4";
import reels7 from "../assets/reels/Diwali Mela.mp4";
import reels8 from "../assets/reels/Xero Night Abhivyakti.mp4";

import {
  section,
  sectionTitle,
  eyebrow,
} from "../utils/tw";

import Icon, { IconName } from "./Icon";
import LazyVideo from "./LazyVideo";

const chapters: {
  icon: IconName;
  title: string;
  subtitle: string;
  video: string;
}[] = [
    {
      icon: "cpu",
      title: "Abhiyukti",
      subtitle: "The Annual Cultural Fest",
      video: reels1,
    },
    {
      icon: "radio",
      title: "Spardha",
      subtitle: "The Annual Sports Fest",
      video: reels2,
    },
    {
      icon: "zap",
      title: "Industrial Visit",
      subtitle: "Exploring Real-World Applications",
      video: reels3,
    },
    {
      icon: "battery",
      title: "Gantavya",
      subtitle: "Annual Cultural & Technical Fest",
      video: reels4,
    },
    {
      icon: "battery",
      title: "Anvarat",
      subtitle: "Annual Cultural Festival",
      video: reels5,
    },
    {
      icon: "battery",
      title: "Dadiya Nights",
      subtitle: "Grand Navratri Celebration",
      video: reels6,
    },
    {
      icon: "battery",
      title: "Diwali Mela",
      subtitle: "Festival of Lights Celebration",
      video: reels7,
    },
    {
      icon: "battery",
      title: "Xero Night Abhivyakti",
      subtitle: "Annual Cultural Night & Talent Showcase",
      video: reels8,
    },
  ];

const ITEMS_PER_PAGE_MOBILE = 2;
const ITEMS_PER_PAGE_DESKTOP = 4;

const Reels = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE_DESKTOP);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const applyItemsPerPage = () => {
      setItemsPerPage(mql.matches ? ITEMS_PER_PAGE_MOBILE : ITEMS_PER_PAGE_DESKTOP);
      setStartIndex(0);
    };
    applyItemsPerPage();
    mql.addEventListener("change", applyItemsPerPage);
    return () => mql.removeEventListener("change", applyItemsPerPage);
  }, []);

  const canPrev = startIndex > 0;
  const canNext = startIndex + itemsPerPage < chapters.length;

  const prev = () => {
    if (canPrev) setStartIndex((i) => i - itemsPerPage);
  };

  const next = () => {
    if (canNext) setStartIndex((i) => i + itemsPerPage);
  };

  const visible = chapters.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="bg-[#DBC5C5]">
      <div className={`${section} `}>
        <div className="mb-14 reveal">
          <div className={`${eyebrow} before:!bg-[#C11E24]`}>Campus Life</div>
          <h2 className={sectionTitle}>
            Vibrant Events.
            <span className="text-[#C11E24]"> Unforgettable Memories. </span>
          </h2>
        </div>

        <div className="relative reveal">
          {/* Arrow Buttons */}
          <button
            onClick={prev}
            disabled={!canPrev}
            className="absolute -left-5 top-1/2 z-10 -translate-y-1/2 hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md border border-slate-200 transition hover:bg-[#C11E24] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={next}
            disabled={!canNext}
            className="absolute -right-5 top-1/2 z-10 -translate-y-1/2 hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md border border-slate-200 transition hover:bg-[#C11E24] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards */}
          <div className="grid gap-3 md:gap-6 grid-cols-2 md:grid-cols-4">
            {visible.map((chapter, index) => (
              <article
                key={startIndex + index}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[9/16] overflow-hidden">
                  <LazyVideo
                    src={chapter.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-2 p-4">
                  {/* <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-navy-mid">
                  <Icon name={chapter.icon} className="h-5 w-5" />
                </div> */}
                  <h3 className="text-sm font-semibold text-navy-dark">{chapter.title}</h3>
                  <h4 className="text-[9px] text-[#C11E24] font-semibold uppercase">{chapter.subtitle}</h4>
                </div>
              </article>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: Math.ceil(chapters.length / itemsPerPage) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i * itemsPerPage)}
                className={`h-2 w-2 rounded-full transition-all ${i === Math.floor(startIndex / itemsPerPage)
                  ? "w-6 bg-[#C11E24]"
                  : "bg-slate-300 hover:bg-slate-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reels;