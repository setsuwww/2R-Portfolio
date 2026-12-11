
import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import type { PortfolioSectionProps } from "../types/portfolio";

export default function About({ data, mode }: PortfolioSectionProps) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [data]);

  const isDual = data.length > 1;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#080808] px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">

        <div className="about-reveal mb-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-white/35">
            01 / About
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.045em] text-white md:text-6xl">
            {isDual ? (
              <>
                Different perspectives.
                <br />
                <span className="text-white/35">
                  A shared passion for creating.
                </span>
              </>
            ) : (
              <>
                More than just
                <br />
                <span className="text-white/35">
                  what I do.
                </span>
              </>
            )}
          </h2>
        </div>

        <div className={`grid gap-12 ${isDual ? "md:grid-cols-2 md:gap-20" : "max-w-3xl"}`}>
          {data.map((person, index) => (
            <article
              key={person.name}
              className="about-reveal border-t border-white/10 pt-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm text-white/40">
                  {person.name}
                </span>

                <span className="text-xs text-white/25">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-2xl font-medium tracking-tight text-white md:text-3xl">
                {person.about?.headline || person.role}
              </h3>

              <p className="mt-6 text-sm leading-8 text-white/45 md:text-base">
                {person.about?.description}
              </p>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
                {person.about?.details?.map((detail) => (
                  <div key={detail.label}>
                    <p className="text-xs text-white/30">
                      {detail.label}
                    </p>
                    <p className="mt-2 text-sm text-white/80">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>

              {person.socials?.website && (
                <a
                  href={person.socials.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  Explore my work
                  <ArrowUpRight size={15} />
                </a>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
