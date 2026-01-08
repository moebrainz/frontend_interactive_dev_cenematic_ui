"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

type TimelineFactory = () => void;

export default function useCinematicScroll(
  ref: RefObject<HTMLElement>,
  timelineFn: TimelineFactory
): void {
  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      timelineFn();
    }, ref);

    return () => ctx.revert();
  }, [ref, timelineFn]);
}
