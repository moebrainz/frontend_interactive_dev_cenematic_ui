"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SceneIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !subtitleRef.current)
      return;

    // Set initial state
    gsap.set([titleRef.current, subtitleRef.current], { opacity: 0, y: 40 });
    if (videoRef.current) {
      // start slightly scaled for a slow-zoom-in effect
      gsap.set(videoRef.current, { scale: 1.3 });
      // slow down playback for slow-motion feel
      try {
        videoRef.current.playbackRate = 0.65;
        // ensure autoplay (muted) plays
        videoRef.current.play().catch(() => {
          /* ignore autoplay rejection */
        });
      } catch {
        /* ignore */
      }
    }

    // Animate title and subtitle in when the section enters the viewport
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
        immediateRender: false,
        delay: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Create a scrubbed timeline for video slow-zoom and fade-out on scroll
    gsap
      .timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub: true,
          pin: true,
          // keep space for the pinned element so the next scene sits below it
          pinSpacing: true,
          markers: false,
        },
      })
      // slowly scale the video down from the initial scale to 1.0
      .to(
        videoRef.current || containerRef.current,
        { scale: 1, duration: 1 },
        0
      );
    // fade the title and subtitle out as the user scrolls
    //   .to(
    //     [titleRef.current, subtitleRef.current],
    //     { opacity: 0, duration: 0.5 },
    //     0.8
    //   );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      id="intro"
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden grain-overlay bg-linear-to-b from-stone-900 via-stone-800 to-stone-900"
    >
      {/* Background video (full-screen hero) */}
      <video
        ref={videoRef}
        className="bg-video intro-video absolute inset-0 w-full h-full object-cover z-0"
        src="/videos/afcon-cere.mp4"
        muted
        loop
        autoPlay
        playsInline
      />
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        {/* <div className="absolute top-0 left-0 w-150 h-96 bg-[#F9BF10] rounded-full mix-blend-screen blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-150 h-96 bg-[#12A165] rounded-full mix-blend-screen blur-3xl"></div> */}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6">
        <div ref={titleRef} className="mb-4">
          <h1 className="text-6xl md:text-7xl lg:text-9xl font-black text-primary text-[#F9BF10] drop-shadow-lg">
            AFCON -2025
          </h1>
        </div>

        <div ref={subtitleRef}>
          <p className="text-xl md:text-2xl lg:text-3xl text-white font-light tracking-widest">
            THE STAGE IS SET
          </p>
          <p className="text-sm md:text-base text-white mt-4 font-light">
            Where Dreams Become Reality
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
        <div className="text-white text-sm">Scroll to begin</div>
        <div className="text-xl text-white mt-2 text-center">↓</div>
      </div>
    </div>
  );
}
