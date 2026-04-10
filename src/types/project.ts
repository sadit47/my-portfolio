export type ProjectChallenge = {
  problem: string;
  solution: string;
};

export type ProjectCategory = "fullstack" | "backend" | "learning" | "management";

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  techStack: string[];
  features: string[];
  challenges: ProjectChallenge[];
  githubUrl?: string;
  demoUrl?: string | null;
  image: string;
  category: ProjectCategory;
  featured?: boolean;
};