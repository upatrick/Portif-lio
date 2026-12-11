export type Project = {
  id: string;
  slug: string;
  name: string;
  category: "professional" | "personal";
  technologies: string[];
  contributionKey?: string;
  highlightsKey?: string;
  image?: { src: string; altKey: string; illustrative?: boolean; fit?: "contain"; width?: number; height?: number };
  links: { href: string; labelKey: string }[];
};

// Project copy and highlights are translated in both locale files.
export const projects: Project[] = [
  {
    id: "janssenpro", slug: "janssenpro", name: "JanssenPro", category: "professional",
    technologies: ["Drupal", "JavaScript", "PHP", "Twig", "PHPUnit", "Jest"],
    contributionKey: "projects.items.janssenpro.contribution",
    highlightsKey: "experience.items.jnjDeveloper.highlights", links: [],
    image: { src: "/projects/janssen-acesso.png", altKey: "projects.photos.janssenpro", fit: "contain", width: 1857, height: 925 },
  },
  { id: "edge", slug: "edge-latam", name: "EDGE LATAM", category: "professional",
    technologies: ["Next.js", "JavaScript", "NextAuth.js", "Microsoft Azure AD"],
    contributionKey: "projects.items.edge.contribution",
    highlightsKey: "projects.items.edge.highlights", links: [],
    image: { src: "/projects/edge-equipe.jpg", altKey: "projects.photos.edge", fit: "contain", width: 1600, height: 1200 } },
  { id: "minifazenda", slug: "minifazenda", name: "Mini Fazenda", category: "personal",
    technologies: ["React", "JavaScript", "Vite", "Node.js", "SQLite", "PostgreSQL", "PGlite"],
    contributionKey: "projects.items.minifazenda.contribution",
    highlightsKey: "projects.items.minifazenda.highlights", links: [],
    image: { src: "/projects/minifazenda-game.png", altKey: "projects.photos.minifazenda", width: 769, height: 573 } },
];
