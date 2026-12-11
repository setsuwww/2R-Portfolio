import { useEffect } from "react";
import gsap from "gsap";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contributors", href: "#contributors" },
  { label: "Contact", href: "#contact" },
];

import type { PortfolioMode } from "../types/portfolio";

interface NavbarProps {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
}

const modes: PortfolioMode[] = [
  "rifqi",
  "rizal",
  "dual",
];

export default function Navbar({
  mode,
  setMode,
}: NavbarProps) {

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".navbar-content", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full px-5 pt-5 md:px-10">
      <nav className="navbar-content mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/[0.08] bg-[#111111]/85 px-5 py-3 backdrop-blur-xl md:px-7">

        {/* Brand */}
        <img
          className="w-10 h-10"
          src="/Icon.png"
        >

        </img>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] text-white/50 transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
          {modes.map((item) => (
            <button
              key={item}
              onClick={() => setMode(item)}
              style={
                mode === item
                  ? {
                      backgroundColor:
                        item === "dual"
                          ? "#ffffff"
                          : `var(--${item}-accent)`,
                    }
                  : {}
              }
              className={`rounded-full px-3 py-2 text-[10px] font-medium capitalize transition-all duration-300 md:px-4 md:text-xs ${
                mode === item
                  ? "text-black"
                  : "text-white/45 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
