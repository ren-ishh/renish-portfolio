import type { Project } from "@/types";

const user = "ren-ishh";
const excluded = new Set([user, "renish-portfolio"]);

type Repository = {
  name: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
  owner: { login: string };
  homepage: string | null;
  description: string | null;
  language: string | null;
};

// GitHub doesn't always have a description or the complete stack.
// These notes also let the site render useful work during an API outage.
type Notes = Pick<Project, "title" | "description" | "tech" | "image" | "live">;
const notes: Record<string, Notes> = {
  quickrent: {
    title: "QuickRent",
    description:
      "Compare local car, bike and scooter rentals, request a booking and manage a shop’s fleet.",
    tech: ["Flask", "JavaScript", "Supabase", "Python", "SQL"],
    image: "/projects/quickrent.webp",
    live: "https://quickrent.vercel.app",
  },
  TerraVise: {
    title: "TerraVise",
    description:
      "Ask questions about satellite images and compare scenes to see how a landscape has changed.",
    tech: ["Python", "FastAPI", "NumPy", "MiniLM"],
    image: "/projects/terravise.webp",
    live: null,
  },
  "product-site": {
    title: "Paprish Foods",
    description:
      "A product catalog for an Indian food brand with an admin interface for managing the range.",
    tech: ["TypeScript", "React", "Supabase"],
    image: "/projects/product-site.webp",
    live: "https://www.paprishfoods.com/",
  },
  portfolio2: {
    image: "/projects/portfolio2.webp",
    title: "Portfolio II",
    description: "A personal portfolio built with React and TypeScript.",
    tech: ["TypeScript", "React"],
    live: "https://portfolio2-ruddy-two-88.vercel.app",
  },
  "business-management-system-": {
    image: "/projects/business-management-system-.webp",
    title: "Business Management System",
    description: "A dashboard and API for managing business operations.",
    tech: ["JavaScript", "Python", "SQL"],
    live: null,
  },
  project121: {
    image: "/projects/project121.webp",
    title: "School Website",
    description: "A responsive school website built with HTML and Tailwind CSS.",
    tech: ["HTML", "Tailwind CSS"],
    live: null,
  },
  "campus-connect": {
    image: "/projects/campus-connect.webp",
    title: "Campus Connect",
    description: "Find campus events, discover clubs and message classmates.",
    tech: ["TypeScript", "React", "Node.js"],
    live: null,
  },
  "student-institution-management-system": {
    image: "/projects/student-institution-management-system.webp",
    title: "Student Institution Management",
    description: "Manage student records and course information in the browser.",
    tech: ["JavaScript", "HTML", "CSS"],
    live: null,
  },
  "business-card": {
    image: "/projects/business-card.webp",
    title: "Digital Business Card",
    description: "A lightweight, shareable profile page.",
    tech: ["HTML", "CSS"],
    live: null,
  },
  "text-game": {
    image: "/projects/text-game.webp",
    title: "Text Adventure Game",
    description:
      "Explore connected rooms, collect items and follow branching story paths in the terminal.",
    tech: ["Python"],
    live: null,
  },
};

function project(slug: string, repo?: Repository): Project {
  const info = Object.hasOwn(notes, slug) ? notes[slug] : undefined;
  const homepage = repo ? repo.homepage : info?.live;
  return {
    slug,
    title: info?.title ?? slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: repo?.description?.trim() || info?.description || "",
    tech: info?.tech ?? (repo?.language ? [repo.language] : []),
    github: `https://github.com/${user}/${slug}`,
    live: homepage && /^https?:\/\//i.test(homepage) && URL.canParse(homepage) ? homepage : null,
    image: info?.image,
  };
}

function featuredFirst(projects: Project[]) {
  const index = projects.findIndex(({ slug }) => slug.toLowerCase() === "terravise");
  if (index > 0) projects.unshift(...projects.splice(index, 1));
  return projects;
}

export async function getGitHubProjects() {
  try {
    const projects: Project[] = [];
    for (let page = 1; ; page++) {
      const url = `https://api.github.com/users/${user}/repos?type=owner&sort=pushed&per_page=100&page=${page}`;
      const res = await fetch(url, {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
        },
        signal: AbortSignal.timeout(8000),
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
      const repos: Repository[] = await res.json();
      for (const repo of repos) {
        if (
          repo.owner.login !== user ||
          repo.private ||
          repo.fork ||
          repo.archived ||
          excluded.has(repo.name)
        )
          continue;
        projects.push(project(repo.name, repo));
      }
      if (repos.length < 100) break;
    }
    return { projects: featuredFirst(projects), synced: true };
  } catch (error) {
    console.warn("Using saved projects", error);
    return { projects: featuredFirst(Object.keys(notes).map((slug) => project(slug))), synced: false };
  }
}
