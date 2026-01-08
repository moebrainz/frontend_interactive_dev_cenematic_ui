# Frontend Interactive Cinematic UI

## Live Deployment

**Live URL:**  
https://frontend-interactive-dev-cenematic.vercel.app/

**Video Walkthrough URL:**
https://drive.google.com/file/d/1aSqRvAU77OLhHsXlIlDFCAHDW4vDU_Gl/view?usp=sharing

---

## Overview

This project is a cinematic, scroll-driven interactive UI experience built with **Next.js**, **GSAP**, and **Tailwind CSS**.  
The goal was to create an emotionally engaging narrative using motion, timing, and visual hierarchy rather than traditional page navigation.

The experience progresses through multiple scenes, each designed to build tension and immersion, culminating in an emotional peak (“The Dream”).

---

## Project Objective

This project was built to showcase my ability to design and implement a modern, non-standard, and highly interactive cinematic user interface. The focus is on scroll-driven storytelling, polished motion design, and attention to visual detail.

## Reference & Inspiration

The experience is inspired by the cinematic, scroll-driven website:
https://wakanda-forever-master.dogstudio-dev.co/zerolimits

The goal was to recreate the **core layout, typography, and scroll-synchronized animations**, while adapting the concept into a custom visual narrative.

## Creative Challenge — Replacing the 3D Experience

The original reference site relies heavily on complex 3D animation.  
Instead of replicating the 3D model, I replaced it with a custom cinematic solution built using:

- Layered animated gradients
- Scroll-driven opacity, scale, and pinning effects
- Atmosphere-focused motion design to preserve tension and immersion

This approach maintains the cinematic feel while remaining performant and fully custom.

## Key Focus Areas

- **Scroll-driven animations** using GSAP and ScrollTrigger
- **Strong layout & typography hierarchy**
- **Smooth performance across screen sizes**
- **Consistent cinematic atmosphere without 3D**

## Key Features

- Scroll-driven cinematic scenes using **GSAP + ScrollTrigger**
- Pinned sections with controlled animation timing
- Responsive motion behavior across desktop, tablet, and mobile
- Emotion-focused typography and pacing
- Modular scene-based architecture

---

## Technical Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Animation:** GSAP + ScrollTrigger
- **Deployment:** Vercel

---

## Animation Approach

- GSAP timelines are scoped per scene for clarity and control
- ScrollTrigger is used for pinning, scrubbing, and sequencing
- Animations are initialized inside `useEffect` hooks
- All ScrollTriggers and timelines are properly cleaned up to prevent memory leaks
- Motion intensity is reduced on smaller screens for performance

---

## Responsiveness & Performance

- Breakpoints are handled using Tailwind utility classes
- Heavy effects (pinning, blur, filters) are minimized on mobile
- Layout shifts are avoided by controlling pinned section heights
- Animations are hardware-accelerated where possible

---

## How to Run Locally

```bash
git clone https://github.com/obox-systems/test_task_frontend_interactive_dev_moses_benjamin_umana.git
cd frontend_interactive_dev_cenematic_ui
npm install
npm run dev
```
