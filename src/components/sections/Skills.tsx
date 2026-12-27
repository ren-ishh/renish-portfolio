import { ChevronDown, Database } from "lucide-react";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiFastapi,
  SiFlask,
  SiSupabase,
  SiNumpy,
  SiTailwindcss,
} from "react-icons/si";
import type { Project } from "@/types";

const tools = [
  ["Python", SiPython, "#326d9f"],
  ["TypeScript", SiTypescript, "#2f75c8"],
  ["React", SiReact, "#139fd1"],
  ["JavaScript", SiJavascript, "#f7df1e"],
  ["FastAPI", SiFastapi, "#009b85"],
  ["Flask", SiFlask, "var(--ink)"],
  ["Supabase", SiSupabase, "#1dac77"],
  ["SQL", Database, "#387abc"],
  ["NumPy", SiNumpy, "#4a78c2"],
  ["Tailwind CSS", SiTailwindcss, "#00a5c6"],
] as const;

export default function Skills({
  projects,
  skill,
  choose,
}: {
  projects: Project[];
  skill: string;
  choose: (value: string) => void;
}) {
  return (
    <section id="skills" className="wrap">
      <div className="row">
        <h2>Skills & tools</h2>
        <span className="filter-hint">Filter projects by skill</span>
      </div>
      <div className="glass toolkit">
        {tools.map(([name, Icon, color]) => {
          const count = projects.filter((p) => p.tech.includes(name)).length;
          return (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-pressed={name === skill}
              disabled={!count}
              aria-controls="projects"
              title={count ? `Show ${count} ${name} project${count === 1 ? "" : "s"}` : name}
              onClick={() => choose(name === skill ? "" : name)}
            >
              <Icon color={color} size={29} aria-hidden="true" />
              {name === "Tailwind CSS" ? "Tailwind" : name}
            </button>
          );
        })}
      </div>
      <details className="extra-tools">
        <summary>
          More tools <ChevronDown size={14} />
        </summary>
        <div className="tags">
          {["Next.js", "HTML", "CSS", "C", "Git", "GitHub", "Linux CLI", "Vercel"].map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </details>
    </section>
  );
}
