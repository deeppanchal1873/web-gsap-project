"use client";

import { useRef } from "react";
import gsap from "gsap";
import FeaturedWorkCard from "./FeaturedWorkCard";
import LiquidButton from "./LiquidButton";

export default function FeaturedWorksSection() {
  const headerImgWrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    gsap.to(headerImgWrapperRef.current, {
      width: 140,
      marginLeft: 24,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(headerImgWrapperRef.current, {
      width: 0,
      marginLeft: 0,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
    });
  };

  const projects = [
    {
      category: "Sales Technology",
      location: "US",
      title: "TitanX",
      description:
        "Sales intelligence platform delivering 300% higher connect rates with its AI Phone Intent Engine, positioned through a results-first brand identity built on measurable ROI, credible authority, and career-staking testimonials from sales leaders.",
      tags: ["Branding", "Web Design", "Webflow Dev"],
      number: "54",
      imageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      reverse: false,
      frameColor: "bg-[#1e1e1e]",
    },
    {
      category: "Technology",
      location: "SE",
      title: "Metapic",
      description:
        "Europe's leading influencer marketing platform — 100,000+ creators, major brand partnerships, and a platform growing faster than its brand could keep up with. When they came to us, the product had outpaced the story.",
      tags: ["Branding", "Web Design", "Webflow Dev"],
      number: "42",
      imageUrl:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
      reverse: true,
      frameColor: "bg-[#ffe4cc]",
    },
    {
      category: "Technology",
      location: "CA",
      title: "QDT",
      description:
        "Enterprise AI company offering quantum machine learning solutions, data lake technology, and predictive analytics that specializes in ML Ops, forecasting, and marketing analytics for Fortune 500 companies.",
      tags: ["Web Design", "Branding", "Webflow Dev"],
      number: "35",
      imageUrl:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
      reverse: false,
      frameColor: "bg-[#25333f]",
    },
    {
      category: "Trading Platform",
      location: "UK",
      title: "Alpha Ledger",
      description:
        "UK-based sophisticated fintech platform aiming to create a transparent, data-driven marketplace connecting skilled traders with capital, while providing institutional-grade analytics and verification systems to support both sides of the equation.",
      tags: ["Branding", "Web Design", "UX/UI"],
      number: "16",
      imageUrl:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
      reverse: true,
      frameColor: "bg-black",
    },
  ];

  return (
    <section className="w-full bg-[#e8ebeb] py-10">
      <div className="w-full max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="flex items-center gap-2 mt-4">
          <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full" />
          <span className="text-zinc-950 font-medium tracking-tight">
            Featured Works
          </span>
        </div>

        <div
          className="max-w-6xl flex items-start cursor-pointer group ml-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <h2 className="text-3xl md:text-4xl lg:text-3xl font-medium tracking-tight text-zinc-950 leading-[1.2] md:leading-[1.1] max-w-lg">
            Brand and digital work built for tech and corporate companies at
            inflection points.
          </h2>
          <div
            ref={headerImgWrapperRef}
            className="opacity-0 w-0 h-16 md:h-20 flex-shrink-0 rounded-xl overflow-hidden shadow-lg transform -translate-y-1 bg-zinc-200"
          >
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"
              className="w-full h-full object-cover origin-left"
            />
          </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-[2.5rem] md:rounded-[3rem] overflow-hidden">
        {/* Projects */}
        <div className="flex flex-col w-full">
          {projects.map((proj) => (
            <FeaturedWorkCard key={proj.number} {...proj} />
          ))}
        </div>

        {/* All Projects Button */}
        <div className="w-full flex justify-center py-4  md:py-14">
          <LiquidButton text="All projects" />
        </div>
      </div>
    </section>
  );
}
