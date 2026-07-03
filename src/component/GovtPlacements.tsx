import { useState } from "react";

type Person = { name: string; role: string; avatarId: number; photo?: string };
type Cell = { title: string; badge: string; people: Person[] };

import upsc1 from "../assets/upsc/01.webp";
import upsc2 from "../assets/upsc/02.webp";
import upsc3 from "../assets/upsc/03.webp";
import upsc4 from "../assets/upsc/04.webp";
const cells: Cell[] = [
  {
    title: "UPSC / Civil Services",
    badge: "Civil Services",
    people: [
      {
        name: "Disha Srivastava",
        role: "IAS Officer",
        avatarId: 47,
        photo: upsc1,
      },
      {
        name: "Vaibhav Chaudhary",
        role: "IAS Officer",
        avatarId: 11,
        photo: "/assets/govt-sector/vaibhav-chaudhary.jpg",
      },
      {
        name: "Akshat Jain",
        role: "IRS Officer",
        avatarId: 3,
        photo: "/assets/govt-sector/akshat-jain.jpg",
      },
      {
        name: "Shivanchal Asthana",
        role: "Wing Commander, IAF",
        avatarId: 15,
        photo: "/assets/govt-sector/shivanchal-asthana.jpg",
      },
    ],
  },
  {
    title: "IPS & Police Services",
    badge: "Police Services",
    people: [
      {
        name: "Sakshi Singh",
        role: "IPS, Bihar Cadre 2022",
        avatarId: 26,
        photo: upsc2,
      },
    ],
  },
  {
    title: "Defence & Research",
    badge: "Defence · ISRO · RDSO",
    people: [
      {
        name: "Abhilash Ojha",
        role: "Scientist, ISRO",
        avatarId: 52,
        photo: upsc3,
      },
      {
        name: "Anurag Verma",
        role: "Research Engineer, RDSO",
        avatarId: 57,
        photo: "/assets/govt-sector/anurag-verma.jpg",
      },
      {
        name: "Neeraj Upadhyay",
        role: "Patent Officer, Govt. of India",
        avatarId: 60,
        photo: "/assets/govt-sector/neeraj-upadhyay.jpg",
      },
    ],
  },
  {
    title: "PSU & UPSC-ESE",
    badge: "PSU · BHEL · NTPC · ONGC",
    people: [
      {
        name: "Vaishnavi Mishra",
        role: "UPSC-ESE, Govt. of India",
        avatarId: 44,
        photo: upsc4,
      },
    ],
  },
  {
    title: "IAS, IPS & IRS Officers",
    badge: "Civil Services Legacy",
    people: [
      {
        name: "Disha Srivastava",
        role: "IAS Officer",
        avatarId: 47,
        photo: "/assets/govt-sector/disha-srivastava.jpg",
      },
      {
        name: "Vaibhav Chaudhary",
        role: "IAS Officer",
        avatarId: 11,
        photo: "/assets/govt-sector/vaibhav-chaudhary.jpg",
      },
      {
        name: "Sakshi Singh",
        role: "IPS, Bihar Cadre",
        avatarId: 26,
        photo: "/assets/govt-sector/sakshi-singh.jpg",
      },
      {
        name: "Akshat Jain",
        role: "IRS Officer",
        avatarId: 3,
        photo: "/assets/govt-sector/akshat-jain.jpg",
      },
    ],
  },
  {
    title: "ISRO & Global Engineers",
    badge: "ISRO · Gates · PayPal",
    people: [
      {
        name: "Abhilash Ojha",
        role: "Scientist, ISRO",
        avatarId: 52,
        photo: "/assets/govt-sector/abhilash-ojha.jpg",
      },
      {
        name: "Dharmaveer Gupta",
        role: "Engineer, Gates Corporation",
        avatarId: 12,
        photo: "/assets/govt-sector/dharmaveer-gupta.jpg",
      },
      {
        name: "Vijayeta Suryawanshi",
        role: "Engineer, PayPal Santa Clara",
        avatarId: 49,
        photo: "/assets/govt-sector/vijayeta-suryawanshi.jpg",
      },
    ],
  },
];

const VISIBLE = 4;

const src = (p: Person) =>
  p.photo ?? `https://i.pravatar.cc/220?img=${p.avatarId}`;

const fallback = (avatarId: number) =>
  `https://i.pravatar.cc/220?img=${avatarId}`;

const NavBtn = ({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={dir === "prev" ? "Previous" : "Next"}
    className={`absolute top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full
      bg-white border border-[rgba(27,58,111,0.15)] shadow-[0_2px_12px_rgba(0,0,0,0.10)] text-[#1B3A6F]
      transition-all duration-200 hover:bg-[#1B3A6F] hover:border-[#1B3A6F] hover:text-white hover:shadow-[0_4px_20px_rgba(27,58,111,0.25)]
      disabled:opacity-30 disabled:cursor-not-allowed
      ${dir === "prev" ? "left-[-22px]" : "right-[-22px]"}`}
  >
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dir === "prev" ? (
        <path d="M15 18l-6-6 6-6" />
      ) : (
        <path d="M9 18l6-6-6-6" />
      )}
    </svg>
  </button>
);

const GovtPlacements = () => {
  const [start, setStart] = useState(0);
  const visible = cells.slice(start, start + VISIBLE);

  return (
    <section className="relative py-8 lg:py-12 px-[max(24px,calc((100%-1220px)/2))] overflow-hidden bg-[linear-gradient(160deg,#F0F0F1_0%,#ffffff_50%,#E6E6E7_100%)]">
      {/* Subtle background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(27,58,111,0.05)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 right-0 w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(193,30,36,0.08)_0%,transparent_70%)]"
      />

      {/* ── Heading ── */}
      <div className="mb-14 reveal relative z-10">
        <div className="inline-flex items-center gap-2.5 text-[11px] font-bold tracking-[4px] uppercase mb-5 text-[#1B3A6F] before:content-[''] before:block before:w-7 before:h-0.5 before:bg-[#C11E24]">
          Government Sector
        </div>
        <h2 className="font-serif font-black text-[clamp(26px,2.2vw,36px)] leading-[1.1] tracking-[-0.5px] text-[#0A1F3D]">
          Proudly Serving the <span className="text-[#C11E24]">Nation</span>
        </h2>
        <p className="mt-4 text-base leading-[1.85] text-[#5a7a99]">
          From IAS to ISRO — SRMCEM alumni serve at the highest levels of
          India's government and public sector.
        </p>
      </div>

      {/* ── Cards ── */}
      <div className="reveal relative z-10">
        <NavBtn
          dir="prev"
          disabled={start === 0}
          onClick={() => setStart((s) => Math.max(0, s - 1))}
        />
        <NavBtn
          dir="next"
          disabled={start >= cells.length - VISIBLE}
          onClick={() =>
            setStart((s) => Math.min(cells.length - VISIBLE, s + 1))
          }
        />

        <div className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {visible.map((c, i) => {
            const [featured, ...others] = c.people;
            return (
              <article
                key={start + i}
                className="group flex flex-col rounded-2xl overflow-hidden bg-white
                  border border-[rgba(27,58,111,0.09)]
                  shadow-[0_4px_24px_rgba(27,58,111,0.07)]
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_16px_48px_rgba(27,58,111,0.14)]
                  hover:border-[rgba(27,58,111,0.18)]"
              >
                {/* Red top accent */}
                <div className="h-[3px] bg-gradient-to-r from-[#C11E24] via-[#8F171C] to-[#C11E24]/30" />

                {/* Category header */}
                <div className="px-5 pt-4 pb-3.5 border-b border-[rgba(27,58,111,0.07)] bg-[#fafcff]">
                  <h3 className="text-[13px] font-bold text-[#0A1F3D] leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-[9px] font-bold tracking-[1.3px] uppercase text-[#C11E24] mt-0.5">
                    {c.badge}
                  </p>
                </div>

                {/* ── Featured portrait ── */}
                <div className="flex flex-col items-center pt-7 pb-5 px-5">
                  <div className="w-full relative">
                    {/* Soft accent glow behind avatar */}

                    <div className="relative w-full h-[250px] rounded-t-full overflow-hidden">
                      <div className={`absolute w-full h-full ${i%2==0 ? 'bg-[#C11E24]' : 'bg-[#8F171C]'} rounded-t-full`}></div>
                      <img
                        src={src(featured)}
                        alt={featured.name}
                        loading="lazy"
                        className="w-full mx-auto max-w-[90%] relative pt-6 z-50  object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = fallback(
                            featured.avatarId,
                          );
                        }}
                      />
                    </div>
                  </div>

                  <p className="text-[#0A1F3D] font-bold text-[14px] mt-4 text-center leading-tight">
                    {featured.name}
                  </p>
                  <p className="text-[#8F171C] text-[11px] font-semibold text-center mt-1 leading-tight">
                    {featured.role}
                  </p>
                </div>

                {/* ── Others ── */}
                {/* {others.length > 0 && (
                  <div className="px-5 pb-5 border-t border-[rgba(27,58,111,0.07)] pt-4 bg-[#fafcff]">
                    <p className="text-[8.5px] font-bold tracking-[1.8px] uppercase text-[#8faabf] mb-3">
                      Also Selected
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {others.map((p) => (
                        <div
                          key={p.name}
                          className="flex flex-col items-center gap-1.5"
                        >
                          <div className="w-[42px] h-[42px] rounded-full overflow-hidden ring-[1.5px] ring-[rgba(27,58,111,0.20)] ring-offset-[2px] ring-offset-white shadow-[0_2px_8px_rgba(27,58,111,0.10)]">
                            <img
                              src={src(p)}
                              alt={p.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-top"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src =
                                  fallback(p.avatarId);
                              }}
                            />
                          </div>
                          <p className="text-[#5a7a99] text-[8px] text-center leading-tight max-w-[48px] font-semibold">
                            {p.name.split(" ")[0]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )} */}

                {/* ── Footer ── */}
                {/* <div className="mt-auto px-5 py-2.5 bg-[#f4f8ff] border-t border-[rgba(27,58,111,0.07)] flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[1.4px] uppercase text-[#8faabf]">
                    SRMCEM Alumni
                  </span>
                  <span className="text-[9px] font-black text-[#1B3A6F]/50">
                    {c.people.length} Selected
                  </span>
                </div> */}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GovtPlacements;
