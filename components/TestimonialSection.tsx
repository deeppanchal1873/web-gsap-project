"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "Eloqwnt handled our full rebrand, website, and digital asset creation and absolutely nailed it. Their team was proactive, detail-oriented, and genuinely invested in getting things right. Feedback was implemented quickly and without friction. A top-tier agency we'd happily recommend.",
    name: "Joseph Moreton",
    role: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    text: "Eloqwnt delivered a clean, fast, conversion-focused website for XIM that clarified our messaging and elevated the overall user experience. They communicated clearly, stayed flexible, provided strong creative direction, and delivered on time. Our site not only look great, it performs too.",
    name: "Taylor Scharman",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    text: "An incredibly talented UX/UI team, thoughtful, collaborative, and laser-focused on creating an excellent user experience. They transformed our product into something truly world-class, with a design that captures our essence. Can't wait for the next chapter.",
    name: "Rei Celo",
    role: "Product Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 4,
    text: "Eloqwnt did a great job defining our brand identity and product design. They were able to capture our vision and turn it into something tangible and beautiful. We're extremely happy with the results of being a small business of being.",
    name: "Mavrik",
    role: "CEO",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
  },
  // Adding more items for a better scroll experience
  {
    id: 5,
    text: "The team exceeded expectations in every way.",
    name: "Sarah J.",
    role: "COO",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 6,
    text: "Pixel perfect execution and smooth project management.",
    name: "Alex Chen",
    role: "Tech Lead",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
  },
];

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      const totalWidth = container.scrollWidth + 5;
      const windowWidth = window.innerWidth;

      const scrollAmount = totalWidth - windowWidth;

      // Calculate thumb width - scales based on total cards
      const thumbWidthPercent = (windowWidth / totalWidth) * 100;
      gsap.set(progressThumbRef.current, {
        width: `${Math.max(thumbWidthPercent, 8)}%`,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollAmount * 1.5}`,
          invalidateOnRefresh: true,
        },
      });

      // Move cards
      tl.to(container, { x: -scrollAmount, ease: "none" }, 0);

      tl.to(
        progressThumbRef.current,
        {
          left: `${100 - Math.max(thumbWidthPercent, 8)}%`,
          ease: "none",
        },
        0,
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#e8ebeb] h-screen w-full flex flex-col justify-center relative overflow-hidden"
    >
      {/* 1. STICKY TITLE - Absolute inside pinned section */}
      <div className="absolute top-10 left-6 md:left-10 z-20 flex items-center gap-2 pointer-events-none">
        <div className="w-1.5 h-1.5 bg-black rounded-full" />
        <span className="text-black font-medium text-base md:text-xl tracking-tight">
          Testimonials
        </span>
      </div>

      {/* Testimonials List */}
      <div
        ref={containerRef}
        className="flex gap-4 items-center will-change-transform  "
      >
        {testimonials.map((testi) => (
          <article
            key={testi.id}
            className="shrink-0 w-[78vw] md:w-[420px] lg:w-[480px] bg-white rounded-[2.5rem] p-7 md:p-10 shadow-sm flex flex-col justify-between gap-8 min-h-[320px] md:min-h-[360px]"
          >
            <p className="text-sm md:text-base text-[#2d2d2d] font-normal leading-[1.65] break-words">
              {testi.text}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-zinc-100 shrink-0">
                  <img
                    src={testi.image}
                    alt={testi.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-base md:text-lg font-semibold text-zinc-950 leading-none mb-1">
                    {testi.name}
                  </h4>
                  <p className="text-xs text-zinc-500 font-medium">
                    {testi.role}
                  </p>
                </div>
              </div>

              <div className="w-9 h-9 md:w-11 md:h-11 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-950 font-bold shrink-0">
                <span className="text-xs md:text-sm">in</span>
              </div>
            </div>
          </article>
        ))}
        {/* End spacer — matches pl-10 start padding so last card is fully visible */}
        <div className="shrink-0 w-10 md:w-16 h-10" />
      </div>

      {/* Progress Bar Container - Matches padding of the cards */}
      <div className="absolute bottom-24 left-10 md:left-24 right-10 md:right-24">
        <div className="w-full h-[2px] bg-zinc-200 relative">
          <div
            ref={progressThumbRef}
            className="absolute top-0 left-0 h-full bg-zinc-950"
            style={{ width: "10%" }}
          />
        </div>
      </div>
    </section>
  );
}
