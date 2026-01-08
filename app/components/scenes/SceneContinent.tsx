"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SceneContinent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subline1Ref = useRef<HTMLDivElement>(null);
  const subline2Ref = useRef<HTMLDivElement>(null);
  const subline3Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Use ScrollTrigger.matchMedia to create breakpoint-specific timelines and mask parameters
    ScrollTrigger.matchMedia({
      // Desktop: keep the larger scale and longer pin
      "(min-width: 1024px)": function () {
        const elems = [
          titleRef.current,
          subline1Ref.current,
          subline2Ref.current,
          subline3Ref.current,
        ].filter(Boolean) as HTMLElement[];
        if (elems.length) gsap.set(elems, { opacity: 0, y: 50 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current!,
            start: "top",
            end: "+=190%",
            scrub: true,
            pin: true,
            pinSpacing: true,
          },
        });

        tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1.5 }, 0)
          .to(subline1Ref.current, { opacity: 1, y: 0, duration: 1.5 }, 0.15)
          .to(subline3Ref.current, { opacity: 1, y: 0, duration: 1.5 }, 0.45)
          .to(contentRef.current, { y: -70, ease: "none", duration: 3.5 }, 0.3);

        const willFade = containerRef.current!.querySelectorAll(".will-fade");
        const maskedImg = containerRef.current!.querySelector(
          ".masked-img"
        ) as HTMLElement | null;
        const maskedContent = containerRef.current!.querySelector(
          "#masked-content"
        ) as HTMLElement | null;

        if (maskedImg) {
          gsap.set(maskedImg, {
            opacity: 1,
            scale: 1.3,
            transformOrigin: "center center",
            maskSize: "40%",
            webkitMaskSize: "40%",
          });
        }
        if (maskedContent) gsap.set(maskedContent, { opacity: 0 });

        tl.to(
          willFade,
          { opacity: 0, stagger: 0.3, ease: "power1.inOut" },
          "+=3"
        )
          .to(
            maskedImg,
            {
              y: -30,
              opacity: 1,
              scale: 2.5,
              maskSize: "400%",
              webkitMaskSize: "400%",
              duration: 2,
              ease: "power1.inOut",
            },
            "+=1"
          )
          .to(
            maskedContent,
            { opacity: 1, duration: 2, ease: "power1.inOut" },
            "+=1"
          );

        return () => {
          tl.kill();
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      },

      // Tablet: moderate scaling, slightly shorter pin
      "(min-width: 768px) and (max-width: 1023px)": function () {
        const elems = [
          titleRef.current,
          subline1Ref.current,
          subline2Ref.current,
          subline3Ref.current,
        ].filter(Boolean) as HTMLElement[];
        if (elems.length) gsap.set(elems, { opacity: 0, y: 40 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current!,
            start: "top",
            end: "+=150%",
            scrub: true,
            pin: true,
            pinSpacing: true,
          },
        });

        tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1.2 }, 0)
          .to(subline1Ref.current, { opacity: 1, y: 0, duration: 1.2 }, 0.12)
          .to(subline3Ref.current, { opacity: 1, y: 0, duration: 1.2 }, 0.3)
          .to(contentRef.current, { y: -60, ease: "none", duration: 3 }, 0.2);

        const willFade = containerRef.current!.querySelectorAll(".will-fade");
        const maskedImg = containerRef.current!.querySelector(
          ".masked-img"
        ) as HTMLElement | null;
        const maskedContent = containerRef.current!.querySelector(
          "#masked-content"
        ) as HTMLElement | null;

        if (maskedImg) {
          gsap.set(maskedImg, {
            opacity: 1,
            scale: 1.15,
            transformOrigin: "center center",
            maskSize: "50%",
            webkitMaskSize: "50%",
          });
        }
        if (maskedContent) gsap.set(maskedContent, { opacity: 0 });

        tl.to(
          willFade,
          { opacity: 0, stagger: 0.25, ease: "power1.inOut" },
          "+=2"
        )
          .to(
            maskedImg,
            {
              y: -20,
              opacity: 1,
              scale: 1.8,
              maskSize: "250%",
              webkitMaskSize: "250%",
              duration: 1.6,
              ease: "power1.inOut",
            },
            "+=0.6"
          )
          .to(
            maskedContent,
            { opacity: 1, duration: 1.6, ease: "power1.inOut" },
            "+=0.6"
          );

        return () => {
          tl.kill();
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      },

      // Mobile: conservative scaling, shorter pin and reduced motion for clarity
      "(max-width: 767px)": function () {
        const elems = [
          titleRef.current,
          subline1Ref.current,
          subline2Ref.current,
          subline3Ref.current,
        ].filter(Boolean) as HTMLElement[];
        if (elems.length) gsap.set(elems, { opacity: 0, y: 30 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current!,
            start: "top",
            end: "+=120%",
            scrub: true,
            pin: true,
            pinSpacing: true,
          },
        });

        tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1 }, 0)
          .to(subline1Ref.current, { opacity: 1, y: 0, duration: 1 }, 0.08)
          .to(subline3Ref.current, { opacity: 1, y: 0, duration: 1 }, 0.2)
          .to(contentRef.current, { y: -40, ease: "none", duration: 2.5 }, 0.1);

        const willFade = containerRef.current!.querySelectorAll(".will-fade");
        const maskedImg = containerRef.current!.querySelector(
          ".masked-img"
        ) as HTMLElement | null;
        const maskedContent = containerRef.current!.querySelector(
          "#masked-content"
        ) as HTMLElement | null;

        if (maskedImg) {
          gsap.set(maskedImg, {
            opacity: 1,
            scale: 1.05,
            transformOrigin: "center center",
            maskSize: "60%",
            webkitMaskSize: "60%",
          });
        }
        if (maskedContent) gsap.set(maskedContent, { opacity: 0 });

        tl.to(
          willFade,
          { opacity: 0, stagger: 0.2, ease: "power1.inOut" },
          "+=1.5"
        )
          .to(
            maskedImg,
            {
              y: -10,
              opacity: 1,
              scale: 1.4,
              maskSize: "200%",
              webkitMaskSize: "200%",
              duration: 1.2,
              ease: "power1.inOut",
            },
            "+=0.4"
          )
          .to(
            maskedContent,
            { opacity: 1, duration: 1.2, ease: "power1.inOut" },
            "+=0.4"
          );

        return () => {
          tl.kill();
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      },
    });

    return () => {
      // Ensure any active ScrollTriggers are killed when component unmounts.
      const all = ScrollTrigger.getAll() as unknown[];
      if (Array.isArray(all)) {
        all.forEach((t) => {
          const maybe = t as unknown as { kill?: () => void };
          if (maybe.kill) maybe.kill();
        });
      }
    };
  }, []);

  return (
    <div
      id="continent"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center py-30 px-6 bg-[#F9BF10] overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-72 h-72 bg-secondary rounded-full mix-blend-multiply blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary rounded-full mix-blend-multiply blur-3xl"></div>
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-4xl text-center">
        <div ref={titleRef} className="will-fade ">
          <h2 className="text-8xl md:text-5xl lg:text-[10rem] font-black text-blue-700 mb-1 md:mb-8">
            Africa
            {/* <br />
            United */}
          </h2>
        </div>

        <div ref={subline1Ref} className="mb-1 md:mb-6 will-fade">
          <p className="text-lg md:text-3xl text-white font-light">
            Many nations - One stage - Shared belief
          </p>
        </div>

        {/* <div ref={subline2Ref} className="mb-6">
          <p className="text-lg md:text-3xl text-muted-foreground font-light">
            From the Sahara to the shores of the Indian Ocean
          </p>
        </div> */}

        <div ref={subline3Ref} className="will-fade">
          <p className="text-lg md:text-2xl text-white font-light">
            This is where legends are born
          </p>
        </div>
        {/* additional masked content that will reveal when the mask animates */}
        <div className="masked-container mt-55 md:mt-40 ">
          <div
            id="masked-content"
            className="opacity-0 mt-4 max-w-3xl mx-auto text-center "
          >
            <h3 className="text-[28px] md:text-4xl lg:text-5xl font-bold text-blue-700">
              Here we play our Hearts out
            </h3>
            <p className="mt-2 text-white md:text-2xl lg:text-3xl font-light">
              From the subsaharan heat to the coastal breezes, football unites
              us all.
            </p>
          </div>
        </div>
        {/* masked map (centered behind content) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
          <div className="md:w-[50vw] w-full h-[40vh] md:h-[50vh] rounded-4xl overflow-hidden relative">
            <Image
              src="/images/bg-afcon.jpg"
              alt="afcon-cup"
              fill
              className="object-contain masked-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
