"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SceneDream() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const descRef2 = useRef<HTMLDivElement>(null);
  const descRef3 = useRef<HTMLDivElement>(null);
  const descRef4 = useRef<HTMLDivElement>(null);
  const descRef5 = useRef<HTMLDivElement>(null);
  const descRef6 = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current || !descRef.current) return;

    // Set initial state
    gsap.set(textRef.current, { opacity: 0, scale: 0.95 });
    gsap.set(descRef.current, { opacity: 0 });
    gsap.set(descRef2.current, { opacity: 0 });
    gsap.set(descRef3.current, { opacity: 0 });
    gsap.set(descRef4.current, { opacity: 0 });
    gsap.set(descRef5.current, { opacity: 0 });
    gsap.set(descRef6.current, { opacity: 0 });
    gsap.set(bgRef.current, { filter: "brightness(0.8)" });

    // Create timeline for dream scene
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom center",
        scrub: 1,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });

    // Text fade in with scale
    tl.to(textRef.current, { opacity: 1, scale: 1, duration: 0.6 }, 0);

    // Description fade in
    tl.to(descRef.current, { opacity: 1, duration: 0.6 }, 0.2);
    tl.to(descRef2.current, { opacity: 1, duration: 0.6 }, 0.6);
    tl.to(descRef3.current, { opacity: 1, duration: 0.6 }, 1);
    tl.to(descRef4.current, { opacity: 1, duration: 0.6 }, 1.4);
    tl.to(descRef5.current, { opacity: 1, duration: 0.6 }, 1.8);
    tl.to(descRef6.current, { opacity: 1, duration: 0.6 }, 2.2);

    // Background brightness increase
    tl.to(bgRef.current, { filter: "brightness(1.1)", duration: 0.6 }, 0.2);

    // Hold state
    tl.to({}, {}, 2);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      id="dream"
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center justify-center py-7 px-6 overflow-hidden"
    >
      {/* Background with ref */}
      <div ref={bgRef} className="absolute inset-0 bg-white"></div>

      {/* Animated gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F9BF10] rounded-full mix-blend-screen blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#12A165] rounded-full mix-blend-screen blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center">
        <div ref={textRef}>
          <h2 className="text-5xl md:text-6xl lg:text-[8rem] font-black text-[#12A165] mb-5 leading-tight">
            The Dream
          </h2>
        </div>

        <div className="space-y-4">
          <p
            ref={descRef}
            className="text-2xl md:text-3xl font-light leading-relaxed text-[#12A165] "
          >
            &quot; Many dream. One ascends. &quot;
          </p>

          <p
            ref={descRef2}
            className="text-2xl md:text-3xl font-light leading-relaxed text-[#12A165] "
          >
            &quot; All paths narrow here. &quot;
          </p>
          <p
            ref={descRef3}
            className="text-2xl md:text-3xl font-light leading-relaxed text-[#12A165] "
          >
            &quot; Not all dreams survive &quot;
          </p>
          <p
            ref={descRef4}
            className="text-2xl md:text-3xl font-light leading-relaxed text-[#12A165] "
          >
            &quot; Every player carries the hopes of their people &quot;
          </p>

          <p
            ref={descRef5}
            className="text-2xl md:text-5xl text-[#12A165] font-semibold mt-8"
          >
            &quot; Only one will rise. &quot;
          </p>
        </div>
      </div>
    </div>
  );
}
