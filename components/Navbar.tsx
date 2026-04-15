"use client";

import { ArrowDown, AudioLines } from "lucide-react";
import MagneticMenuButton from "./MagneticMenuButton";
import LiquidButton from "./LiquidButton";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-5 z-50 bg-transparent">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <AudioLines className="text-blue-300 w-8 h-8" strokeWidth={1.5} />
        <span className="text-2xl tracking-tight" style={{ fontWeight: 400 }}>
          eloqwnt
        </span>
      </div>

      {/* Links */}
      <div className="hidden lg:flex items-center gap-8 text-[15px] text-zinc-700">
        <a href="/" className="hover:text-black transition-colors">
          Home
        </a>
        <a
          href="/about"
          className="hover:text-black transition-colors flex items-center gap-1"
        >
          About <ArrowDown size={12} />
        </a>
        <a
          href="/"
          className="hover:text-black transition-colors flex items-center gap-1"
        >
          Projects <ArrowDown size={12} />
        </a>
        <a
          href="/services"
          className="hover:text-black transition-colors flex items-center gap-1"
        >
          Services <ArrowDown size={12} />
        </a>
        <a href="/" className="hover:text-black transition-colors">
          For Startups
        </a>
        <a
          href="/resources"
          className="hover:text-black transition-colors flex items-center gap-1"
        >
          Resources <ArrowDown size={12} />
        </a>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 md:gap-2 sm:flex-row-reverse">
        <MagneticMenuButton />
        <LiquidButton
          text={<>Let's chat 👏</>}
          className="w-28 h-10 md:w-36 md:h-12 border-none text-[13px] md:text-sm"
          bgClass="bg-[#e4e7e9]"
        />
      </div>
    </nav>
  );
}
