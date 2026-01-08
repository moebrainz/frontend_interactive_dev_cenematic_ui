"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { FaInstagram, FaSquareXTwitter, FaTiktok } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

export default function SceneEnd() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const finalTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    const finalText = finalTextRef.current;
    if (!container || !content || !finalText) return;

    gsap.set(content, { opacity: 1 });
    gsap.set(finalText, { opacity: 0, scale: 0.9 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom center",
        scrub: 1,
        pin: true,
        pinSpacing: true,
      },
    });

    tl.to(content, { opacity: 0, duration: 0.6 }, 0)
      .to(finalText, { opacity: 1, scale: 1, duration: 0.6 }, 0.3)
      .to({}, {}, 0.8);

    return () => {
      try {
        const maybe = tl as unknown as { scrollTrigger?: { kill: () => void } };
        if (maybe.scrollTrigger) maybe.scrollTrigger.kill();
        tl.kill();
      } catch {
        // ignore
      }
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="end"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-red-800" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/2 w-80 h-80 bg-primary rounded-full mix-blend-screen blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-secondary rounded-full mix-blend-screen blur-3xl -translate-x-1/2" />
      </div>

      <div ref={contentRef} className="relative z-10 max-w-4xl text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8">
          The Journey
        </h2>
        <p className="text-lg md:text-xl text-white font-light">
          From qualification to glory, every moment matters
        </p>
      </div>

      <div
        ref={finalTextRef}
        className="absolute inset-0 flex flex-col items-center justify-center  z-20 px-6"
      >
        <div className="relative w-36 h-36 md:w-58 md:h-58">
          <Image
            src="/images/afcon-trans.png"
            alt="afcon-cup"
            fill
            className="object-contain"
          />
        </div>

        <div className="max-w-4xl text-center px-6">
          <h2 className="text-6xl md:text-7xl lg:text-8xl  text-white mb-6">
            AFCON
          </h2>
          <p className="text-lg md:text-xl lg:text-3xl text-white font-light ">
            The Stage Is Set
          </p>

          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="h-1 w-12 bg-primary" />
            <p className="text-sm text-white font-light tracking-widest">
              EXCELLENCE IN FOOTBALL
            </p>
            <div className="h-1 w-12 bg-primary" />
          </div>

          <p className="text-sm text-center text-white font-light tracking-widest mt-2">
            #WECELEBRATEDIFFERENT | #WEPLAYDIFFERENT
          </p>
        </div>
        {/* Social call-to-action */}
        <div className=" w-full mt-2 z-30 flex flex-col items-center">
          <p className="text-sm text-white text-center mb-3">
            visit the afcon official social media pages to enjoy every moment of
            the competition
          </p>

          <div className="flex items-center gap-4">
            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@caf_online"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AFCON on TikTok"
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            >
              <FaTiktok className="text-red-800" />
            </a>

            {/* X (Twitter) */}
            <a
              href="https://x.com/CAF_Online"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AFCON on X"
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            >
              <FaSquareXTwitter className="text-red-800" />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/caf_online/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AFCON on Instagram"
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            >
              <FaInstagram className="text-red-800" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
