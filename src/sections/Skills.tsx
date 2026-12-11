
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Database,
  Palette,
  Wrench,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const categoryIcons = {
  frontend: Code2,
  backend: Database,
  design: Palette,
  tools: Wrench,
};

import type { PortfolioSectionProps } from "../types/portfolio";

export default function Skills({ data, mode }: PortfolioSectionProps) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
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
      id="skills"
      className="border-t border-white/[0.06] bg-[#0c0c0c] px-6 py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-white/35">
            02 / Expertise
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-white md:text-6xl">
            Tools are just tools.
            <br />
            <span className="text-white/35">
              It's what you create with them.
            </span>
          </h2>
        </div>

        <div className={`grid gap-16 ${isDual ? "lg:grid-cols-2 lg:gap-12" : ""}`}>
          {data.map((person) => (
            <div key={person.name} className="space-y-8">

              {isDual && (
                <div className="border-b border-white/10 pb-5">
                  <h3 className="text-xl font-medium text-white">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/35">
                    {person.role}
                  </p>
                </div>
              )}

              <div className="space-y-4">
                {person.skills?.map((category, index) => {
                  const Icon =
                    categoryIcons[category.type] || Code2;

                  return (
                    <article
                      key={category.title}
                      className="skill-card group border border-white/[0.08] bg-white/[0.015] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.035] md:p-8"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="mb-6 flex h-10 w-10 items-center justify-center border border-white/10 text-white/65">
                            <Icon size={19} strokeWidth={1.5} />
                          </div>

                          <h4 className="text-lg font-medium text-white">
                            {category.title}
                          </h4>

                          <p className="mt-2 max-w-md text-sm leading-7 text-white/40">
                            {category.description}
                          </p>
                        </div>

                        <span className="text-xs text-white/25">
                          0{index + 1}
                        </span>
                      </div>

                      <div className="mt-8 flex flex-wrap gap-2">
                        {category.items?.map((skill) => (
                          <span
                            key={skill}
                            className="border border-white/10 px-3 py-2 text-xs text-white/55 transition-colors duration-300 group-hover:border-white/20 group-hover:text-white/80"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
