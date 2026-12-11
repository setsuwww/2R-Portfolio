import { useState } from "react";
import type React from "react";

import rawPortfolioData from "./data/data.json";
import { portfolioThemes } from "./lib/theme";

import type {
  Portfolio,
  PortfolioMode,
} from "./types/portfolio";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contributors from "./sections/Contributors";

const portfolioData = rawPortfolioData as {
  rifqiData: Portfolio;
  rizalData: Portfolio;
};

export default function App() {
  const [mode, setMode] = useState<PortfolioMode>("dual");

  const portfolios: Record<PortfolioMode, Portfolio[]> = {
    rifqi: [portfolioData.rifqiData],
    rizal: [portfolioData.rizalData],
    dual: [
      portfolioData.rifqiData,
      portfolioData.rizalData,
    ],
  };

  const activePortfolios = portfolios[mode];

  const theme = {
    "--accent":
      mode === "dual"
        ? portfolioThemes.rifqi.primary
        : portfolioThemes[mode].primary,

    "--accent-rgb":
      mode === "dual"
        ? portfolioThemes.rifqi.rgb
        : portfolioThemes[mode].rgb,

    "--rifqi-accent": portfolioThemes.rifqi.primary,
    "--rizal-accent": portfolioThemes.rizal.primary,
  } as React.CSSProperties;

  return (
    <div
      style={theme}
      className="min-h-screen bg-[#080808] text-white"
    >
      <Navbar mode={mode} setMode={setMode} />

      <main>
        <Home data={activePortfolios} mode={mode} />
        <About data={activePortfolios} mode={mode} />
        <Skills data={activePortfolios} mode={mode} />
        <Contributors data={activePortfolios} mode={mode} />
      </main>

      <Footer data={activePortfolios} />
    </div>
  );
}
