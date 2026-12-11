
import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

import type { PortfolioSectionProps } from "../types/portfolio";

export default function Home({ data, mode }: PortfolioSectionProps) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 15,
        duration: 0.7,
      })
        .from(
          ".hero-title",
          {
            opacity: 0,
            y: 45,
            duration: 1,
          },
          "-=0.35"
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-actions",
          {
            opacity: 0,
            y: 15,
            duration: 0.7,
          },
          "-=0.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [data]);

  const isDual = data.length > 1;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] px-6 pb-24 pt-32 md:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">

        <p className="hero-eyebrow mb-8 text-xs font-medium uppercase tracking-[0.35em] text-white/40">
          {isDual ? "Independent Minds. Shared Vision." : "Personal Portfolio"}
        </p>

        <h1 className="hero-title max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-7xl md:text-8xl lg:text-[104px]">
          {isDual ? (
            <>
              Two minds.
              <br />
              <span style={{ color: "var(--rifqi-accent)" }}>
                One
              </span>{" "}
              <span style={{ color: "var(--rizal-accent)" }}>
                vision.
              </span>
            </>
          ) : (
            <>
              Hello, I'm
              <br />
              <span style={{ color: "var(--accent)" }}>
                {data[0]?.name}.
              </span>
            </>
          )}
        </h1>

        <div className="hero-description mt-10 max-w-2xl">
          {isDual ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {data.map((person) => (
                <div
                  key={person.name}
                  className="border-l border-white/20 pl-5"
                >
                  <h2 className="text-lg font-medium text-white">
                    {person.name}
                  </h2>
                  <p className="mt-1 text-sm text-white/40">
                    {person.role}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {person.about?.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <>
              <p className="text-lg text-white/60">
                {data[0]?.role}
              </p>
              <p className="mt-4 text-sm leading-8 text-white/45 md:text-base">
                {data[0]?.about?.description}
              </p>
            </>
          )}
        </div>

        <div className="hero-actions mt-10 flex flex-wrap items-center gap-5">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-colors hover:bg-white/85"
          >
            Discover more
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <a
            href="#contact"
            className="text-sm text-white/50 transition-colors hover:text-white"
          >
            Get in touch
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-24 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/30">
          <ArrowDown size={14} />
          Scroll to explore
        </div>
      </div>

      {/* Background Decoration */}
      <div className="pointer-events-none absolute bottom-0 right-0 -z-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-white/[0.025] blur-[120px]" />
    </section>
  );
}
