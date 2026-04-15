"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function InfinityFooter() {
  const marqueeContainerRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (marqueeInnerRef.current) {
        tween.current = gsap.to(marqueeInnerRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 30,
          repeat: -1,
        });
      }
    },
    { scope: marqueeContainerRef },
  );

  const onLeave = () => {
    if (tween.current)
      gsap.to(tween.current, {
        timeScale: 1,
        duration: 0.5,
        ease: "power2.inOut",
      });
  };

  return (
    <div
      ref={marqueeContainerRef}
      className="absolute bottom-0 left-0 w-full overflow-hidden bg-white text-black py-5 cursor-default"
      onMouseLeave={onLeave}
    >
      <div
        ref={marqueeInnerRef}
        className="flex whitespace-nowrap min-w-max items-center"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-10 px-5">
            <span className="text-3xl  tracking-[0.2em] uppercase">
              /The Endless Web
            </span>
            <span className="text-3xl  tracking-[0.2em] uppercase">
              /Smooth GSAP Control
            </span>
            <span className="text-3xl  tracking-[0.2em] uppercase">
              /Pixel Perfect
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
