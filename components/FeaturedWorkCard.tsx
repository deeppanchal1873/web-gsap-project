"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface FeaturedWorkProps {
  category: string;
  location: string;
  title: string;
  description: string;
  tags: string[];
  number: string;
  imageUrl: string;
  reverse?: boolean;
  frameColor?: string;
}

export default function FeaturedWorkCard({
  category,
  location,
  title,
  description,
  tags,
  number,
  imageUrl,
  reverse,
  frameColor,
}: Readonly<FeaturedWorkProps>) {
  const rowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(rowRef.current, {
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 88%",
        },
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    },
    { scope: rowRef },
  );

  return (
    <div
      ref={rowRef}
      className="w-full px-6 py-8 md:px-8 pt-10 overflow-hidden"
    >
      <div
        className={`max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-8 lg:gap-24 
        ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}
      >
        {/* --- Content Side --- */}
        <div className="flex-1 w-full flex flex-col h-full min-w-0 gap-10 md:gap-20 lg:gap-25">
          {/* Header: Category + Number */}
          <div>
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div className="flex items-center gap-2 text-zinc-600 lg:text-zinc-950 font-medium tracking-tight">
                <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-zinc-950 rounded-full" />
                <span className="text-sm lg:text-lg">
                  {category}, {location}
                </span>
              </div>
              <span className="text-base font-medium text-zinc-900 lg:hidden">
                {number}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-3xl lg:text-3xl font-medium tracking-tight text-zinc-950 mb-4 md:mb-6 pb-2 border-b-[2.5px] lg:border-b-[3px] border-zinc-950 inline-block w-fit">
              {title}
            </h3>

            {/* Description */}
            <p className="text-[15px] md:text-sm lg:text-lg leading-relaxed text-zinc-700 font-normal max-w-lg mb-6 lg:mb-12">
              <span className="font-medium text-zinc-950">{title}</span>{" "}
              {title === "Alpha Ledger" ? "— is a" : "—"} {description}
            </p>
          </div>

          {/* Tags Section: Modified for Single Row Scroll */}
          <div className="flex w-full items-end justify-between mt-auto gap-4">
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 lg:gap-2.5 pb-2 -mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 lg:px-6 lg:py-2 rounded-lg lg:rounded-xl border border-zinc-200 lg:border-zinc-100 text-xs lg:text-sm font-medium text-zinc-600 bg-[#f8f9fa] shadow-sm whitespace-nowrap transition-all hover:border-zinc-900 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
            {/* Number: Desktop Only */}
            <span className="hidden lg:block text-2xl font-medium tracking-tighter text-zinc-900 opacity-80 shrink-0">
              {number}
            </span>
          </div>
        </div>

        {/* --- Image Side --- */}
        <div className="shrink-0 w-full md:w-[45%] lg:flex-1 group cursor-pointer mt-4 md:mt-0">
          <div
            className={`w-full aspect-video md:aspect-4/3 overflow-hidden ${frameColor || "bg-[#1a1a1a]"} 
            p-4 md:p-3 lg:p-12 
            rounded-2xl lg:rounded-[4rem] 
            shadow-lg lg:shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]`}
          >
            <div className="w-full h-full rounded-xl lg:rounded-[1.75rem] overflow-hidden border border-white/5 bg-zinc-900 shadow-inner relative">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
