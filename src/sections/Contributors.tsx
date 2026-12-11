
import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Terminal } from "lucide-react";

import type {
  Portfolio,
  PortfolioMode,
} from "../types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ContributorsProps {
  data: Portfolio[];
  mode: PortfolioMode;
}

const ASCII_CHARS = "!@#$%^&*()_+-={}[]<>?/\\|~01";
const COLS = 56;
const ROWS = 18;

const getRandomChar = () =>
  ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];

export const Contributors: React.FC<ContributorsProps> = ({
  data,
  mode,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hoveredSide, setHoveredSide] = useState<
    "rifqi" | "rizal" | null
  >(null);

  const pointerRef = useRef({
    x: -1000,
    y: -1000,
    active: false,
  });

  const activeSideRef = useRef<"rifqi" | "rizal" | null>(null);

  const intensityRef = useRef({
    rifqi: 0,
    rizal: 0,
  });

  const gridRef = useRef<
    Array<{
      char: string;
      baseAlpha: number;
      phase: number;
      glowSeed: number;
    }>
  >([]);

  // Ambil data Rifqi dan Rizal berdasarkan nama.
  const { rifqiData, rizalData } = useMemo(() => {
    return {
      rifqiData:
        data.find(
          (item) => item.name.toLowerCase() === "rifqi"
        ) ?? null,

      rizalData:
        data.find(
          (item) => item.name.toLowerCase() === "rizal"
        ) ?? null,
    };
  }, [data]);

  // Inisialisasi ASCII matrix.
  useEffect(() => {
    gridRef.current = Array.from(
      { length: COLS * ROWS },
      (_, i) => ({
        char: getRandomChar(),
        baseAlpha: 0.04 + ((i * 17) % 10) * 0.008,
        phase:
          (i % COLS) * 0.25 +
          Math.floor(i / COLS) * 0.4,
        glowSeed: ((i * 31) % 100) / 100,
      })
    );
  }, []);

  useEffect(() => {
    activeSideRef.current = hoveredSide;
  }, [hoveredSide]);

  // ASCII Canvas Engine.
  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = panelRef.current;

    if (!canvas || !panel) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    let animationFrameId = 0;
    let lastMutationTime = 0;

    const resizeCanvas = () => {
      const rect = panel.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(panel);

    const render = (time: number) => {
      const rect = panel.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const isMobile = width < 768;

      ctx.clearRect(0, 0, width, height);

      const targetRifqi =
        activeSideRef.current === "rifqi"
          ? 1
          : mode === "rifqi"
            ? 0.28
            : 0;

      const targetRizal =
        activeSideRef.current === "rizal"
          ? 1
          : mode === "rizal"
            ? 0.28
            : 0;

      intensityRef.current.rifqi +=
        (targetRifqi - intensityRef.current.rifqi) * 0.08;

      intensityRef.current.rizal +=
        (targetRizal - intensityRef.current.rizal) * 0.08;

      const rifqiIntensity = intensityRef.current.rifqi;
      const rizalIntensity = intensityRef.current.rizal;

      // Character mutation.
      if (
        !prefersReducedMotion &&
        !isTouchDevice &&
        time - lastMutationTime > 95 &&
        (rifqiIntensity > 0.15 || rizalIntensity > 0.15)
      ) {
        lastMutationTime = time;

        const grid = gridRef.current;

        for (let m = 0; m < 10; m++) {
          const idx = Math.floor(Math.random() * grid.length);
          const row = Math.floor(idx / COLS);
          const col = idx % COLS;

          const isRifqiZone = isMobile
            ? row < ROWS / 2
            : col < COLS / 2;

          if (
            (isRifqiZone && rifqiIntensity > 0.2) ||
            (!isRifqiZone && rizalIntensity > 0.2)
          ) {
            grid[idx].char = getRandomChar();
          }
        }
      }

      // Pointer spotlight.
      if (pointerRef.current.active && !isTouchDevice) {
        const activeColor =
          activeSideRef.current === "rifqi"
            ? "41, 151, 255"
            : activeSideRef.current === "rizal"
              ? "255, 69, 58"
              : "255, 255, 255";

        const activeLevel =
          activeSideRef.current === "rifqi"
            ? rifqiIntensity
            : activeSideRef.current === "rizal"
              ? rizalIntensity
              : 0.15;

        if (activeLevel > 0.02) {
          const radius = Math.max(width, height) * 0.36;

          const gradient = ctx.createRadialGradient(
            pointerRef.current.x,
            pointerRef.current.y,
            0,
            pointerRef.current.x,
            pointerRef.current.y,
            radius
          );

          gradient.addColorStop(
            0,
            `rgba(${activeColor}, ${0.09 * activeLevel})`
          );

          gradient.addColorStop(
            0.55,
            `rgba(${activeColor}, ${0.03 * activeLevel})`
          );

          gradient.addColorStop(1, `rgba(${activeColor}, 0)`);

          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Draw ASCII matrix.
      const cellW = width / COLS;
      const cellH = height / ROWS;

      const fontSize = Math.max(
        10,
        Math.min(12.5, cellW * 0.62)
      );

      ctx.font = `400 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const grid = gridRef.current;
      const maxDist = Math.min(width, height) * 0.42;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const idx = r * COLS + c;
          const cell = grid[idx];

          if (!cell) continue;

          const x = (c + 0.5) * cellW;
          const y = (r + 0.5) * cellH;

          const isRifqiZone = isMobile
            ? r < ROWS / 2
            : c < COLS / 2;

          const zoneIntensity = isRifqiZone
            ? rifqiIntensity
            : rizalIntensity;

          const mobileScale = isMobile ? 0.55 : 1;

          const wave = prefersReducedMotion
            ? 0
            : Math.sin(time * 0.0012 + cell.phase) * 0.018;

          let proximityBoost = 0;

          if (
            pointerRef.current.active &&
            !isTouchDevice &&
            zoneIntensity > 0.05
          ) {
            const dx = x - pointerRef.current.x;
            const dy = y - pointerRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxDist) {
              proximityBoost = Math.pow(
                1 - dist / maxDist,
                1.8
              );
            }
          }

          const baseOpacity =
            (cell.baseAlpha + wave) * mobileScale;

          if (zoneIntensity > 0.02) {
            const rgb = isRifqiZone
              ? "41, 151, 255"
              : "255, 69, 58";

            const alpha = Math.min(
              0.72,
              baseOpacity +
                zoneIntensity * 0.14 * mobileScale +
                proximityBoost * 0.48 * zoneIntensity
            );

            if (
              !prefersReducedMotion &&
              proximityBoost > 0.55 &&
              cell.glowSeed > 0.65 &&
              zoneIntensity > 0.4
            ) {
              ctx.shadowColor = `rgba(${rgb}, 0.65)`;
              ctx.shadowBlur = 8;
            } else {
              ctx.shadowBlur = 0;
            }

            ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          } else {
            ctx.shadowBlur = 0;

            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(
              0.02,
              baseOpacity
            ).toFixed(3)})`;
          }

          ctx.fillText(cell.char, x, y);
        }
      }

      ctx.shadowBlur = 0;

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [mode]);

  // GSAP entrance animation.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const elements = [
        ".contrib-eyebrow",
        ".contrib-headline",
        ".contrib-subhead",
        ".contrib-panel",
        ".contrib-stagger",
      ];

      if (prefersReducedMotion) {
        gsap.set(elements, {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });

        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.from(".contrib-eyebrow", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".contrib-headline",
          {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".contrib-subhead",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".contrib-panel",
          {
            y: 30,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .from(
          ".contrib-stagger",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.55"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePanelPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch" || !panelRef.current) return;

      const rect = panelRef.current.getBoundingClientRect();

      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    },
    []
  );

  const handlePanelPointerLeave = useCallback(() => {
    pointerRef.current.active = false;
    setHoveredSide(null);
  }, []);

  const isRifqiActive =
    hoveredSide === "rifqi" || mode === "rifqi";

  const isRizalActive =
    hoveredSide === "rizal" || mode === "rizal";

  const renderContributorZone = (
    person: Portfolio | null,
    side: "rifqi" | "rizal",
    indexLabel: string
  ) => {
    if (!person) return null;

    const isRifqi = side === "rifqi";
    const isActive = isRifqi
      ? isRifqiActive
      : isRizalActive;

    const isDimmed =
      (hoveredSide !== null && hoveredSide !== side) ||
      (hoveredSide === null &&
        mode !== "dual" &&
        mode !== side);

    const accentHex = isRifqi ? "#2997FF" : "#FF453A";

    const displayName = person.name;
    const githubUrl = person.socials?.github;
    const websiteUrl = person.socials?.website;
    const profileUrl = websiteUrl || githubUrl;

    const skills = person.skills
      .flatMap((category) => category.items)
      .slice(0, 3);

    return (
      <div
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") {
            setHoveredSide(side);
          }
        }}
        className={`group relative z-10 flex flex-1 flex-col justify-between p-8 sm:p-10 md:p-14 lg:p-16 transition-opacity duration-500 ${
          isDimmed ? "opacity-50" : "opacity-100"
        }`}
      >
        <div className="contrib-stagger flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] uppercase text-white/45">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full transition-all duration-500"
              style={{
                backgroundColor: isActive
                  ? accentHex
                  : "rgba(255,255,255,0.28)",
                boxShadow: isActive
                  ? `0 0 10px ${accentHex}`
                  : "none",
              }}
            />

            <span>CONTRIBUTOR {indexLabel}</span>
          </div>

          <span
            className="font-mono text-[11px] tracking-widest uppercase transition-colors duration-500"
            style={{
              color: isActive
                ? accentHex
                : "rgba(255,255,255,0.28)",
            }}
          >
            {isRifqi ? "SYS // 01" : "SYS // 02"}
          </span>
        </div>

        <div className="contrib-stagger my-12 md:my-20">
          <h3
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] transition-all duration-500 select-none"
            style={{
              color: isActive ? accentHex : "#F5F5F7",
              textShadow:
                hoveredSide === side
                  ? `0 0 32px ${
                      isRifqi
                        ? "rgba(41,151,255,0.15)"
                        : "rgba(255,69,58,0.15)"
                    }`
                  : "none",
            }}
          >
            {displayName}
          </h3>

          <p className="mt-3 text-base sm:text-lg font-normal tracking-[-0.01em] text-white/75">
            {person.role}
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/45">
            {person.about.description}
          </p>
        </div>

        <div className="contrib-stagger flex flex-wrap items-end justify-between gap-4 pt-6 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="font-mono text-[11px] tracking-wide px-2.5 py-1 border border-white/[0.08] text-white/50 bg-[#080808]/60"
              >
                {skill}
              </span>
            ))}
          </div>

          {profileUrl && (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore ${displayName}'s profile`}
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase text-white/50 hover:text-white transition-colors duration-300"
            >
              <span>Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      id="contributors"
      ref={sectionRef}
      aria-labelledby="contributors-heading"
      className="relative w-full bg-[#080808] text-[#F5F5F7] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 sm:mb-20">
          <div className="contrib-eyebrow flex items-center gap-2 font-mono text-xs tracking-[0.22em] uppercase text-white/45">
            <Terminal className="h-3.5 w-3.5 text-white/40" />
            <span>03 / THE PEOPLE</span>
          </div>

          <h2
            id="contributors-heading"
            className="contrib-headline mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#F5F5F7]"
          >
            Two minds. One creation.
          </h2>

          <p className="contrib-subhead mt-4 max-w-xl text-base sm:text-lg font-normal tracking-[-0.01em] text-[#86868B]">
            Built together, shaped by different perspectives.
          </p>
        </header>

        <div
          ref={panelRef}
          onPointerMove={handlePanelPointerMove}
          onPointerLeave={handlePanelPointerLeave}
          className="contrib-panel relative w-full border border-white/[0.11] bg-[#080808] overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full z-0"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(8,8,8,0.18) 0%, rgba(8,8,8,0.72) 100%)",
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row">
            {renderContributorZone(rifqiData, "rifqi", "01")}

            <div
              aria-hidden="true"
              className="relative flex items-center justify-center md:w-px md:h-auto h-px w-full bg-white/[0.1]"
            >
              <div
                className="h-2 w-2 border border-white/25 bg-[#080808] transition-colors duration-500"
                style={{
                  borderColor:
                    hoveredSide === "rifqi"
                      ? "#2997FF"
                      : hoveredSide === "rizal"
                        ? "#FF453A"
                        : "rgba(255,255,255,0.22)",
                }}
              />
            </div>

            {renderContributorZone(rizalData, "rizal", "02")}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contributors;
