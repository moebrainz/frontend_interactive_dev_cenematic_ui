"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type Nation = {
  name: string;
  nickname: string;
  flag: string;
  des: string;
  players: string[];
  dream: string;
  strength: string;
  style: string;
  pressure: "Low" | "Medium" | "High";
  bestFinish: string;
  colors: {
    primary: string;
    secondary: string;
  };
};

const nations: Nation[] = [
  {
    name: "Nigeria",
    nickname: "Super Eagles",
    flag: "/images/flags/nig.webp",
    des: "2-time champions · Qualified 15 times",
    players: [
      "Victor Osimhen — Striker",
      "Alex Iwobi — Midfielder",
      "Ademola Lookman — Attacker",
    ],
    dream: "Chasing a third crown",
    strength: "Explosive attack",
    style: "Fast, physical",
    pressure: "High",
    bestFinish: "Champions (2013)",
    colors: {
      primary: "#008753",
      secondary: "#FFFFFF",
    },
  },
  {
    name: "Senegal",
    nickname: "Lions of Teranga",
    flag: "/images/flags/sen.jpg",
    des: "1-time champions · Qualified 10 times",
    players: [
      "Sadio Mané — Attacker",
      "Édouard Mendy — Goalkeeper",
      "Kalidou Koulibaly — Defender",
    ],
    dream: "Defending their crown",
    strength: "Defensive solidity",
    style: "Disciplined, powerful",
    pressure: "High",
    bestFinish: "Champions (2021)",
    colors: {
      primary: "#00853F",
      secondary: "#FCD116",
    },
  },
  {
    name: "Morocco",
    nickname: "Atlas Lions",
    flag: "/images/flags/mor.jpg",
    des: "1-time champions · Qualified 12 times",
    players: [
      "Hakim Ziyech — Attacker",
      "Achraf Hakimi — Defender",
      "Youssef En-Nesyri — Forward",
    ],
    dream: "Turning belief into glory",
    strength: "Tactical discipline",
    style: "Structured, technical",
    pressure: "Medium",
    bestFinish: "Champions (1976)",
    colors: {
      primary: "#C1272D",
      secondary: "#006233",
    },
  },
  {
    name: "Egypt",
    nickname: "The Pharaohs",
    flag: "/images/flags/egy.avif",
    des: "3-time champions · Qualified 15 times",
    players: [
      "Mohamed Salah — Attacker",
      "Mohamed Elneny — Midfielder",
      "Trezeguet — Midfielder",
    ],
    dream: "Restoring former dominance",
    strength: "Winning pedigree",
    style: "Experienced, composed",
    pressure: "High",
    bestFinish: "Champions (2010)",
    colors: {
      primary: "#CE1126",
      secondary: "#000000",
    },
  },
  {
    name: "Ivory Coast",
    nickname: "The Elephants",
    flag: "/images/flags/ivy.jpg",
    des: "2-time champions · Qualified 12 times",
    players: [
      "Amad Diallo — Attacker",
      "Wilfried Zaha — Striker",
      "Nicolas Pépé — Attacker",
    ],
    dream: "A new golden generation",
    strength: "Individual brilliance",
    style: "Direct, creative",
    pressure: "Medium",
    bestFinish: "Champions (2015)",
    colors: {
      primary: "#F77F00",
      secondary: "#009E60",
    },
  },
  {
    name: "Cameroon",
    nickname: "Indomitable Lions",
    flag: "/images/flags/cam.jpg",
    des: "5-time champions · Qualified 10 times",
    players: [
      "Bryan Mbeumo — Attacker",
      "Carlos Baleba — Midfielder",
      "Ebong — Midfielder",
    ],
    dream: "Reclaiming past glory",
    strength: "Physical dominance",
    style: "Aggressive, relentless",
    pressure: "High",
    bestFinish: "Champions (2017)",
    colors: {
      primary: "#007A5E",
      secondary: "#CE1126",
    },
  },
  {
    name: "Mali",
    nickname: "Les Aigles",
    flag: "/images/flags/mali.webp",
    des: "0-time champions · Qualified 5 times",
    players: [
      "Yves Bissouma — Midfielder",
      "Moussa Djenepo — Winger",
      "Ibrahima Koné — Striker",
    ],
    dream: "Breaking the final barrier",
    strength: "Midfield control",
    style: "Disciplined, direct",
    pressure: "Medium",
    bestFinish: "Runners-up (1972)",
    colors: {
      primary: "#14B53A",
      secondary: "#FCD116",
    },
  },
  {
    name: "South Africa",
    nickname: "Bafana Bafana",
    flag: "/images/flags/rsa.png",
    des: "1-time champions · Qualified 10 times",
    players: [
      "Percy Tau — Attacker",
      "Ronwen Williams — Goalkeeper",
      "Teboho Mokoena — Midfielder",
    ],
    dream: "Reliving the 1996 miracle",
    strength: "Team cohesion",
    style: "Balanced, energetic",
    pressure: "Medium",
    bestFinish: "Champions (1996)",
    colors: {
      primary: "#007A4D",
      secondary: "#FFB612",
    },
  },
  {
    name: "Tunisia",
    nickname: "Eagles of Carthage",
    flag: "/images/flags/tuns.jpg",
    des: "1-time champions · Qualified 20 times",
    players: [
      "Wahbi Khazri — Attacker",
      "Ellyes Skhiri — Midfielder",
      "Ali Maâloul — Defender",
    ],
    dream: "Turning consistency into glory",
    strength: "Defensive structure",
    style: "Compact, tactical",
    pressure: "High",
    bestFinish: "Champions (2004)",
    colors: {
      primary: "#E70013",
      secondary: "#FFFFFF",
    },
  },
];

export default function SceneNations() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titlePinRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLElement[];
    if (!items.length) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const titlePin = titlePinRef.current;
      const title = titlePin?.querySelector("h2");

      if (titlePin && title) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=300",
              scrub: true,
              pin: titlePin,
              pinSpacing: false,
              anticipatePin: 1,
            },
          })
          .to(title, {
            scale: 0.4,
            y: -20,
            ease: "none",
          });
      }

      //   const titleEl = containerRef.current?.querySelector(
      //     "#title"
      //   ) as HTMLElement | null;
      //   if (titleEl) {
      //     gsap.set(titleEl, {
      //       transformOrigin: "50% 0%",
      //       willChange: "transform",
      //     });
      //     gsap
      //       .timeline({
      //         scrollTrigger: {
      //           trigger: titleEl,
      //           start: "top top+=72",
      //           end: "+=120",
      //           scrub: true,
      //           pin: true,
      //           pinSpacing: false,
      //         },
      //       })
      //       .to(titleEl, { scale: 0.7, y: -6, ease: "power1.out" });
      //   }
    });

    mm.add("(min-width: 768px)", () => {
      // pin and shrink the main section title when it reaches the top
      //   const titleEl = containerRef.current?.querySelector(
      //     "#title"
      //   ) as HTMLElement | null;
      //   if (titleEl) {
      //     gsap.set(titleEl, {
      //       transformOrigin: "50% 0%",
      //       willChange: "transform",
      //     });
      //     gsap
      //       .timeline({
      //         scrollTrigger: {
      //           trigger: titleEl,
      //           start: "top top+=72",
      //           end: "+=120",
      //           scrub: true,
      //           pin: true,
      //           pinSpacing: false,
      //         },
      //       })
      //       .to(titleEl, { scale: 0.7, y: -6, ease: "power1.out" });
      //   }

      // ensure the top label is hidden initially
      if (topRef.current) gsap.set(topRef.current, { opacity: 0, x: -24 });

      items.forEach((el) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top center",
            end: "+=100%",
            scrub: true,
            pin: true,
            pinSpacing: true,
          },
        });

        // animate label in, then reveal the item, then hide the label as the item leaves
        tl.fromTo(
          topRef.current,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" },
          0
        )
          .fromTo(
            el,
            { opacity: 0, y: 60, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, ease: "power2.out" },
            0.25
          )
          .to(el, { opacity: 0, y: -60, ease: "power2.in" }, "+=0.5")
          .to(
            topRef.current,
            { opacity: 0, x: -24, duration: 0.2, ease: "power2.in" },
            "-=0.2"
          );
      });
    });

    mm.add("(max-width: 767px)", () => {
      // mobile: show top label when an item enters the viewport, hide when it leaves back
      if (topRef.current) gsap.set(topRef.current, { opacity: 0, x: -16 });

      items.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              onEnter: () => {
                if (!topRef.current) return;
                gsap.killTweensOf(topRef.current);
                gsap.to(topRef.current, {
                  opacity: 1,
                  x: 0,
                  duration: 0.25,
                  ease: "power2.out",
                });
              },
              onLeaveBack: () => {
                if (!topRef.current) return;
                gsap.killTweensOf(topRef.current);
                gsap.to(topRef.current, {
                  opacity: 0,
                  x: -16,
                  duration: 0.15,
                  ease: "power2.in",
                });
              },
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="nations"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 bg-[#12A165] overflow-hidden"
    >
      <div className="absolute inset-0 bg-linear-to-br from-stone-900 via-stone-800 to-black opacity-50" />

      <div className="relative z-10 w-full max-w-6xl ">
        <div
          id="title"
          ref={titlePinRef}
          className="relative h-30 md:h-40 flex items-center justify-center"
        >
          <h2
            id="title"
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white will-change-transform"
          >
            The Nations - Top Contenders
          </h2>
        </div>

        <div className="relative min-h-screen px-8 md:px-16 py-1 md:py-20 mx-auto">
          <div className="space-y-3 md:space-y-8">
            {nations.map((nation, idx) => (
              <div
                key={nation.name}
                // className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                className="grid min-h-screen grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 items-center"
              >
                {/* Nation name */}
                <div
                  className="flex flex-col justify-end text-white"
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                >
                  <h3 className="text-[4rem] md:text-6xl font-bold leading-tight">
                    {nation.name}
                  </h3>
                  <p className="text-lg">Nickname: {nation.nickname}</p>
                  <p className="text-lg">Strength: {nation.strength}</p>
                  <p className="text-lg">Style: {nation.style}</p>
                  <p className="text-lg">Best Finish: {nation.bestFinish}</p>
                  <p className="text-lg flex gap-3">
                    Colors:{" "}
                    <span
                      className="h-7 w-7 rounded-full border-4 border-white flex items-center justify-center"
                      style={{ backgroundColor: nation.colors.primary }}
                    ></span>
                    <span
                      className="h-7 w-7 rounded-full border-4 border-white flex items-center justify-center"
                      style={{ backgroundColor: nation.colors.secondary }}
                    ></span>
                  </p>

                  <p className="text-lg">{nation.des}</p>
                </div>

                {/* Nation flag */}

                {/* <div className="relative flex justify-center py-6">
                  <div
                    className="relative rotate-[-4deg] rounded-2xl overflow-hidden shadow-xl w-44 h-44 md:w-100 md:h-100 hover:scale-105 hover:rotate-[8deg] transition-transform duration-300"
                    tabIndex={0}
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                    onFocus={() => setHoverIdx(idx)}
                    onBlur={() => setHoverIdx(null)}
                  >
                    <Image
                      src={nation.flag}
                      alt={`${nation.name} flag`}
                      fill
                      className="w-90 md:w-150 object-cover"
                    />

                   
                    {hoverIdx === idx && nation.players && (
                      <div
                        role="dialog"
                        aria-label={`${nation.name} key players`}
                        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-56 md:w-64 bg-white text-black rounded-lg p-3 shadow-2xl z-50"
                      >
                        <strong className="block text-sm font-semibold mb-1">
                          Key players
                        </strong>
                        <ul className="text-sm list-disc list-inside space-y-1">
                          {nation.players.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 bg-white rotate-45" />
                      </div>
                    )}
                  </div>
                </div> */}

                <div className="relative flex justify-center md:py-6">
                  <div className="group relative">
                    {/* Flag card */}
                    <div className="relative rotate-[-4deg] rounded-2xl overflow-hidden shadow-xl w-44 h-44 md:w-65 md:h-65 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[4deg]">
                      <Image
                        src={nation.flag}
                        alt={`${nation.name} flag`}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Hover tooltip */}
                    {nation.players && (
                      <div
                        role="dialog"
                        aria-label={`${nation.name} key players`}
                        className="
                        pointer-events-none
                        absolute z-9999
                        -top-36 left-1/2 -translate-x-1/2
                        w-56 md:w-64
                      bg-white text-black
                        rounded-lg p-3 shadow-2xl
                        opacity-0 scale-95
                        transition-all duration-200 ease-out
                        group-hover:opacity-100
                        group-hover:scale-100
                            "
                      >
                        <strong className="block text-xl font-semibold mb-1">
                          Key players
                        </strong>

                        <ul className="text-sm list-disc list-inside space-y-1">
                          {nation.players.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>

                        {/* Tooltip arrow */}
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 bg-white rotate-45" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Nation description */}

                {/* <div
                    className="text-lg max-w-sm ml-auto"
                    ref={(el) => {
                      descRefs.current[idx] = el;
                    }}
                  >
                    <p>{nation.des}</p>
                  </div> */}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-white font-light">
            Each nation brings passion, skill, and the dreams of millions
          </p>
        </div>
      </div>
    </section>
  );
}
