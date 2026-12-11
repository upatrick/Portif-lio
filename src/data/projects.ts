export type Project = {
  id: string;
  slug: string;
  name: string;
  category: "professional" | "personal";
  technologies: string[];
  contributionKey?: string;
  highlightsKey?: string;
  image?: { src: string; altKey: string; illustrative?: boolean };
  links: { href: string; labelKey: string }[];
};

// Public JanssenPro content is sourced from experience.items.jnjDeveloper.
// Optional fields stay empty until project-specific information is supplied.
export const projects: Project[] = [
  {
    id: "janssenpro", slug: "janssenpro", name: "JanssenPro", category: "professional",
    technologies: ["Drupal", "JavaScript", "PHP", "Twig", "PHPUnit", "Jest"],
    contributionKey: "projects.items.janssenpro.contribution",
    highlightsKey: "experience.items.jnjDeveloper.highlights", links: [],
    image: { src: "/projects/janssenpro.jpg", altKey: "projects.photos.janssenpro", illustrative: true },
  },
  { id: "edge", slug: "edge-latam", name: "Edge LATAM", category: "professional", technologies: [], links: [],
    image: { src: "/projects/edge-latam.jpg", altKey: "projects.photos.edge", illustrative: true } },
  { id: "minifazenda", slug: "minifazenda", name: "MiniFazenda", category: "personal", technologies: [], links: [],
    image: { src: "/projects/minifazenda.jpg", altKey: "projects.photos.minifazenda", illustrative: true } },
];
