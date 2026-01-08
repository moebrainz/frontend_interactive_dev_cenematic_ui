"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const players = [
  { name: "Sadio Mané", position: "Forward", nation: "Senegal", icon: "⚡" },
  { name: "Riyad Mahrez", position: "Winger", nation: "Algeria", icon: "🔥" },
  { name: "Mohamed Salah", position: "Forward", nation: "Egypt", icon: "🌟" },
  {
    name: "Victor Osimhen",
    position: "Striker",
    nation: "Nigeria",
    icon: "⚽",
  },
  { name: "Samuel Eto'o", position: "Legend", nation: "Cameroon", icon: "👑" },
];

export default function SceneStars() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const playerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Set initial state
    gsap.set(titleRef.current, { opacity: 0, y: -30 });
    playerRefs.current.forEach((ref) => {
      if (ref) gsap.set(ref, { opacity: 0, scale: 0.8 });
    });

    // Create timeline for stars scene
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });

    // Title fade in
    tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.5 }, 0);

    // Players staggered scale and opacity
    playerRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const delay = 0.2 + index * 0.15;
      tl.to(ref, { opacity: 1, scale: 1, duration: 0.5 }, delay);
    });

    // Hold state
    tl.to({}, {}, 1.2);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 bg-background overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl">
        <div ref={titleRef} className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-center text-primary mb-4">
            The Stars
          </h2>
          <p className="text-center text-lg text-muted-foreground">
            Where champions rise to legendary status
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {players.map((player, index) => (
            <div
              key={player.name}
              ref={(el) => {
                if (el) playerRefs.current[index] = el;
              }}
              className="group relative flex flex-col items-center justify-center p-6 bg-stone-800 bg-opacity-40 backdrop-blur border border-primary border-opacity-20 rounded-lg hover:border-opacity-50 transition-all duration-300 hover:scale-105"
            >
              {/* Icon background */}
              <div className="absolute inset-0 bg-linear-to-b from-primary to-secondary opacity-0 group-hover:opacity-10 rounded-lg transition-opacity duration-300"></div>

              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="text-4xl mb-2">{player.icon}</div>
                <h3 className="text-lg font-bold text-primary">
                  {player.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {player.position}
                </p>
                <p className="text-xs text-accent font-semibold mt-2">
                  {player.nation}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground font-light">
            Excellence on the pitch, inspiration off it
          </p>
        </div>
      </div>
    </div>
  );
}
