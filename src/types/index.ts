export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string | null;
  image?: string;
}
