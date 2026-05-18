"use client";

import { Button } from "@/components/ui/button";
import React from "react";

const ICONS_ROW1 = [
  "/logo cn/1.png",
  "/logo cn/2.png",
  "/logo cn/3.png",
  "/logo cn/4.png",
  "/logo cn/5.png",
  "/logo cn/6.png",
  "/logo cn/7.png",
  "/logo cn/8.png",
  "/logo cn/9.png",
  "/logo cn/10.png",
  "/logo cn/11.png",
  "/logo cn/12.png",
];

const ICONS_ROW2 = [
  "https://api.iconify.design/simple-icons:instagram.svg?color=%23E4405F",
  "https://api.iconify.design/simple-icons:facebook.svg?color=%231877F2",
  "https://api.iconify.design/simple-icons:linkedin.svg?color=%230A66C2",
  "https://api.iconify.design/simple-icons:pinterest.svg?color=%23E60023",
  "https://api.iconify.design/simple-icons:x.svg",
  "https://api.iconify.design/simple-icons:youtube.svg?color=%23FF0000",
  "https://api.iconify.design/simple-icons:whatsapp.svg?color=%2325D366",
  "https://api.iconify.design/simple-icons:meta.svg?color=%230668E1",
  "https://api.iconify.design/simple-icons:threads.svg",
];

// Utility to repeat icons enough times
const repeatedIcons = (icons: string[], repeat = 4) => Array.from({ length: repeat }).flatMap(() => icons);

export default function IntegrationHero() {
  return (
    <section className="relative py-32 overflow-hidden bg-white dark:bg-black">
      {/* Light grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <span className="inline-block px-3 py-1 mb-4 text-sm rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white">
          ⚡ Integrations
        </span>
        <h1 className="text-4xl lg:text-6xl font-oswald font-bold tracking-tight">
          Integrate Smarter, Not Harder
        </h1>
        <p className="mt-4 text-lg text-gray-500 dark:text-white max-w-xl mx-auto">
          Easily connect your essential tools and simplify your workflow like never before.
        </p>
        <Button variant="default" className="mt-8 px-6 py-3 rounded-lg bg-black text-white font-medium hover:bg-gray-800 transition">
          Get started
        </Button>

        {/* Carousel */}
        <div className="mt-12 overflow-hidden relative pb-2">
          {/* Row 1 */}
          <div className="flex gap-12 whitespace-nowrap animate-scroll-left items-center pt-4">
            {repeatedIcons(ICONS_ROW1, 4).map((src, i) => (
              <div key={i} className="h-20 w-20 flex-shrink-0 rounded-full bg-white dark:bg-gray-300 shadow-md flex items-center justify-center overflow-hidden">
                <img src={src} alt="icon" className="w-[85%] h-[85%] object-contain" />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex gap-10 whitespace-nowrap mt-8 animate-scroll-right items-center">
            {repeatedIcons(ICONS_ROW2, 4).map((src, i) => (
              <div key={i} className="h-10 w-10 flex-shrink-0 rounded-full bg-white dark:bg-gray-300 shadow-sm flex items-center justify-center overflow-hidden">
                <img src={src} alt="icon" className="w-[65%] h-[65%] object-contain" />
              </div>
            ))}
          </div>

          {/* Fade overlays */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white dark:from-black to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white dark:from-black to-transparent pointer-events-none" />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
