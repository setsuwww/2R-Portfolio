
export type PortfolioMode = "rifqi" | "rizal" | "dual";

export type SkillType =
  | "frontend"
  | "backend"
  | "design"
  | "tools";

export interface PortfolioDetail {
  label: string;
  value: string;
}

export interface SkillCategory {
  type: SkillType;
  title: string;
  description: string;
  items: string[];
}

export interface Portfolio {
  name: string;
  role: string;

  about: {
    headline: string;
    description: string;
    details: PortfolioDetail[];
  };

  skills: SkillCategory[];

  socials?: {
    github?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface PortfolioSectionProps {
  data: Portfolio[];
  mode: PortfolioMode;
}
