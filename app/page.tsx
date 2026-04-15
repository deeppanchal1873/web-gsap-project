"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import LiquidButton from "@/components/LiquidButton";
import FeaturedWorksSection from "@/components/FeaturedWorksSection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";
import CreativeLabSection from "@/components/CreativeLabSection";
import InfinityFooter from "@/components/InfinityFooter";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const layoutContentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const scrollIconRef = useRef<HTMLDivElement>(null);
  const magneticAreaRef = useRef<HTMLDivElement>(null);
  const magneticTargetRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const jumpAnim = gsap.to(scrollIconRef.current, {
        y: 16,
        duration: 0.8,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "10px top",
        onToggle: (self) => {
          if (self.isActive) {
            gsap.to(layoutContentRef.current, {
              width: "93%",
              borderRadius: "32px",
              duration: 2.5,
              ease: "elastic.out(1, 0.75)",
            });
          } else {
            gsap.to(layoutContentRef.current, {
              width: "100%",
              borderRadius: "0px",
              duration: 2.5,
              ease: "elastic.out(1, 0.75)",
            });
          }
        },
      });

      if (magneticTargetRef.current && magneticAreaRef.current) {
        const xTo = gsap.quickTo(magneticTargetRef.current, "x", {
          duration: 0.4,
          ease: "power3",
        });
        const yTo = gsap.quickTo(magneticTargetRef.current, "y", {
          duration: 0.4,
          ease: "power3",
        });

        magneticAreaRef.current.addEventListener("mousemove", (e) => {
          const { left, top, width, height } =
            magneticAreaRef.current!.getBoundingClientRect();
          const x = e.clientX - (left + width / 2);
          const y = e.clientY - (top + height / 2);
          xTo(x * 0.2);
          yTo(y * 0.2);
        });

        magneticAreaRef.current.addEventListener("mouseenter", () => {
          gsap.to(scrollIconRef.current, {
            backgroundColor: "rgb(229, 233, 235)",
            color: "black",
            scale: 1.1,
            duration: 0.3,
          });
        });

        magneticAreaRef.current.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
          gsap.to(scrollIconRef.current, {
            backgroundColor: "#09090b",
            color: "white",
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
          });
        });
      }
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="bg-[#e8ebeb] w-full min-h-[300vh] relative pt-0 selection:bg-indigo-200 overflow-x-hidden"
    >
      <Navbar />
      <main
        ref={layoutContentRef}
        className="w-full mx-auto bg-white min-h-[300vh] relative z-10 transition-colors duration-500 overflow-hidden rounded-[2.5rem] md:rounded-[3rem]"
      >
        {/* Section 1: Hero */}
        <section className="min-h-screen md:h-screen w-full flex flex-col items-center justify-center relative bg-white pb-32 md:pb-15 gap-32 sm:gap-0">
          <div className="relative text-center px-4 mt-20 md:mt-0 flex flex-col justify-center items-center h-full">
            <h1 className="text-[2rem] leading-[1.05] tracking-tight md:text-7xl font-medium text-zinc-950 mb-5 py-2 md:pb-4 max-w-[250px] md:max-w-5xl mx-auto">
              Design & branding studio for scaling B2B tech companies
            </h1>
            <p className="text-[15px] leading-snug md:text-xl text-zinc-800 md:text-zinc-600 font-medium tracking-tight max-w-[310px] md:max-w-4xl mx-auto line-clamp-3 md:line-clamp-2">
              We help tech leaders shape the brand and digital presence that
              drives the next stage of growth.
            </p>

            {/* Liquid Fill Button */}
            <LiquidButton
              text={<>Request a quote 👏</>}
              className="w-48 h-12 md:w-56 md:h-14 mt-8 md:mt-10 border-none "
              bgClass="bg-[#e4e7e9]"
            />
          </div>

          {/* 2. Jumping Scroll Indicator */}
          <div
            id="scroll-indicator"
            ref={scrollIndicatorRef}
            className="absolute bottom-25 flex flex-col items-center justify-center z-50"
          >
            <div
              ref={magneticAreaRef}
              className="w-24 h-24 flex items-center justify-center cursor-pointer rounded-full"
            >
              <div ref={magneticTargetRef}>
                <div
                  ref={scrollIconRef}
                  className="w-10 h-10 flex items-center justify-center bg-zinc-950 rounded-full shadow-2xl text-white pointer-events-none"
                >
                  <ArrowDown size={15} strokeWidth={2} />
                </div>
              </div>
            </div>
          </div>
          <InfinityFooter />
        </section>

        {/* Section 2: Featured Works */}
        <FeaturedWorksSection />

        {/* Section 3: Creative Lab */}
        <CreativeLabSection />

        {/* Section 4: Testimonials */}
        <TestimonialSection />
        <Footer />
      </main>
    </div>
  );
}
