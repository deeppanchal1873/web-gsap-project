"use client";

import React, { useRef } from "react";
import gsap from "gsap";

const footerData = {
  company: [
    "About",
    "Services",
    "Projects",
    "For startups",
    "Lab",
    "Blog",
    "Resources",
    "Contacts",
    "Careers",
    "Testimonials",
  ],
  services: [
    "Web Design",
    "Branding",
    "UX/UI",
    "Motion",
    "SEO",
    "Content Creation",
    "Landing Page",
    "Webflow Dev",
  ],
  industries: [
    "Healthcare",
    "Fintech",
    "Web3",
    "Technology",
    "Corporate",
    "AI",
    "Real Estate",
    "E-commerce",
    "FMCG",
    "Hospitality",
  ],
};

interface AnimatedLinkProps {
  children: React.ReactNode;
  href?: string;
}

const AnimatedLink = ({ children, href = "/" }: AnimatedLinkProps) => {
  const lineRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    gsap.to(lineRef.current, {
      scaleX: 1,
      transformOrigin: "left",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(lineRef.current, {
      scaleX: 0,
      transformOrigin: "right",
      duration: 0.3,
      ease: "power2.in",
    });
  };

  return (
    <a
      href={href}
      className="relative inline-flex items-center py-1.5 w-fit group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="relative z-10 text-[15px] tracking-wide text-gray-900">
        {children}
      </span>
      <span
        ref={lineRef}
        className="absolute left-0 bottom-1 w-full h-[1.5px] bg-black pointer-events-none"
        style={{ transform: "scaleX(0)" }}
      />
    </a>
  );
};

export default function Footer() {
  return (
    <footer className="bg-[#EBECEE] px-5 pt-10 pb-5 font-sans text-gray-900">

      {/*
        Single responsive grid:
        ─ mobile  : grid-cols-2  → Company(1), Services(1), Industries(full-row), Subscribe(full-row)
        ─ md      : grid-cols-4  → all 4 side by side
        ─ lg      : grid-cols-9  → 2+2+2+3 span layout
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-x-6 gap-y-10 md:gap-8 mb-10 md:mb-6">

        {/* ── Company ── */}
        <div className="col-span-1 lg:col-span-2 flex flex-col">
          <h3 className="text-base md:text-lg font-semibold mb-2">Company:</h3>
          {footerData.company.map((item) => (
            <AnimatedLink key={item}>{item}</AnimatedLink>
          ))}
        </div>

        {/* ── Services ── */}
        <div className="col-span-1 lg:col-span-2 flex flex-col">
          <h3 className="text-base md:text-lg font-semibold mb-2">Services:</h3>
          {footerData.services.map((item) => (
            <AnimatedLink key={item}>{item}</AnimatedLink>
          ))}
        </div>

        {/* ── Industries ──
            mobile : col-span-2 (full row), items in 2-column inner grid
            md+    : col-span-1, items in single column list           */}
        <div className="col-span-2 md:col-span-1 lg:col-span-2 flex flex-col">
          <h3 className="text-base md:text-lg font-semibold mb-2">Industries:</h3>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-x-6">
            {footerData.industries.map((item) => (
              <AnimatedLink key={item}>{item}</AnimatedLink>
            ))}
          </div>
        </div>

        {/* ── Subscribe + Follow ──
            mobile : col-span-2 (full row) — shows full-width Submit button
            md+    : col-span-1            — shows inline arrow button        */}
        <div className="col-span-2 md:col-span-1 lg:col-span-3 flex flex-col gap-4 lg:px-5">
          <h3 className="text-base md:text-[17px] font-medium md:mb-3">
            Subscribe to our news and updates
          </h3>

          {/* Input + inline arrow (arrow hidden on mobile) */}
          <div className="relative pb-3 group">
            <input
              type="email"
              placeholder="Your email here"
              className="bg-transparent w-full outline-none text-sm md:text-[12px] placeholder-gray-400 focus:ring-0"
            />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gray-400/60 group-hover:bg-black transition-colors" />
            {/* Arrow button — md+ only */}
            <button className="hidden md:block absolute right-1 top-0 transition-transform group-hover:translate-x-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Full-width Submit button — mobile only */}
          <button className="md:hidden w-full bg-black text-white text-sm font-medium py-4 rounded-full hover:opacity-90 transition-opacity">
            Submit
          </button>

          <p className="text-xs md:text-[12px] text-gray-500 leading-relaxed md:max-w-[340px] md:mb-3">
            By signing up, you agree to our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2">
              Privacy Policy.
            </a>{" "}
            We respect your data. Unsubscribe anytime.
          </p>

          <h3 className="text-base md:text-[17px] font-medium md:mb-5">Follow us on:</h3>
          <div className="flex gap-2.5 md:gap-3">
            {["Dribbble", "Behance", "Instagram", "LinkedIn", "X"].map(
              (social) => (
                <a
                  key={social}
                  href={`https://${social.toLowerCase()}.com`}
                  className="w-11 h-11 md:w-[46px] md:h-[46px] rounded-full border border-gray-400/60 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-medium">
                    {social.charAt(0)}
                  </span>
                </a>
              ),
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-t border-gray-300/40 gap-4 md:gap-0">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex gap-[2px] h-6 items-center">
            <div className="w-1 h-3 bg-blue-200 rounded-full"></div>
            <div className="w-1 h-5 bg-blue-300 rounded-full"></div>
            <div className="w-1 h-6 bg-blue-400 rounded-full"></div>
            <div className="w-1 h-4 bg-blue-300 rounded-full"></div>
            <div className="w-1 h-2 bg-blue-200 rounded-full"></div>
          </div>
          <span className="text-2xl tracking-tight ml-1">eloqwnt</span>
        </div>

        {/* Copyright */}
        <div className="flex items-center gap-3 text-[14px] text-gray-500 font-normal">
          <p>© 2026 Eloqwnt. All rights reserved</p>
          <span className="text-black text-[15px]">●</span>
          <a
            href="/privacy-policy"
            className="text-[16px] text-black hover:opacity-70 transition-opacity font-bold"
          >
            Privacy Policy
          </a>
        </div>

        <div>
          <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:-translate-y-1 transition-transform">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
