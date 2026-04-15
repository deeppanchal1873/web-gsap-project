"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface LiquidButtonProps {
  text: React.ReactNode;
  revealText?: React.ReactNode;
  className?: string;
  bgClass?: string;
  textClass?: string;
}

export default function LiquidButton({
  text,
  revealText,
  className = "w-50 p-5 mt-8 border-2 border-zinc-950",
  bgClass = "bg-transparent",
  textClass = "text-zinc-950",
}: Readonly<LiquidButtonProps>) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.set(revealRef.current, {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      });
    },
    { scope: btnRef },
  );

  const onMouseEnter = () => {
    if (tl.current) tl.current.kill();
    tl.current = gsap
      .timeline()
      .to(revealRef.current, {
        clipPath: "polygon(0% 40%, 100% 70%, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.in",
      })
      .to(revealRef.current, {
        clipPath: "polygon(0% -10%, 100% 10%, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out",
      })
      .to(revealRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.6,
        ease: "elastic.out(1, 0.6)",
      });
  };

  const onMouseLeave = () => {
    if (tl.current) tl.current.kill();
    tl.current = gsap.timeline().to(revealRef.current, {
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  return (
    <button
      ref={btnRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative rounded-full overflow-hidden group focus:outline-none cursor-pointer ${bgClass} ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span
          className={`${textClass} font-medium text-sm flex items-center justify-center gap-2`}
        >
          {text}
        </span>
      </div>

      <div
        ref={revealRef}
        className="absolute inset-0 bg-zinc-950 flex items-center justify-center pointer-events-none"
        style={{ clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" }}
      >
        <span className="text-white font-medium text-sm flex items-center justify-center gap-2">
          {revealText || text}
        </span>
      </div>
    </button>
  );
}
