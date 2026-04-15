"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu } from "lucide-react";

export default function MagneticMenuButton() {
  const magneticAreaRef = useRef<HTMLDivElement>(null);
  const magneticTargetRef = useRef<HTMLDivElement>(null);
  const scrollIconRef = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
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
          xTo(x * 0.5);
          yTo(y * 0.5);
        });

        magneticAreaRef.current.addEventListener("mouseenter", () => {
          gsap.to(scrollIconRef.current, {
            backgroundColor: "rgb(229, 233, 235)",
            scale: 1.1,
            duration: 0.3,
          });
        });

        magneticAreaRef.current.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
          gsap.to(scrollIconRef.current, {
            backgroundColor: "transparent",
            scale: 1,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
          });
        });
      }
    },
    { scope: magneticAreaRef },
  );

  return (
    <div
      ref={magneticAreaRef}
      className="w-16 h-16 flex items-center justify-center cursor-pointer rounded-full relative"
    >
      <div ref={magneticTargetRef}>
        <button
          ref={scrollIconRef}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-zinc-300 pointer-events-none"
        >
          <Menu className="w-5 h-5 text-zinc-600" />
        </button>
      </div>
    </div>
  );
}
