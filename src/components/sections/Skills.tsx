import { Braces, Database, PanelsTopLeft, Terminal } from "lucide-react";

const groups = [
  { Icon: Braces, title: "Languages", tools: ["Python", "TypeScript", "JavaScript", "C", "SQL"] },
  { Icon: PanelsTopLeft, title: "Frontend", tools: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { Icon: Database, title: "Backend & data", tools: ["FastAPI", "Flask", "Supabase", "NumPy"] },
  { Icon: Terminal, title: "Developer tools", tools: ["Git", "GitHub", "Linux CLI", "Vercel"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <h2>
          Skills & tools<span>.</span>
        </h2>
        <div className="toolkit">
          {groups.map(({ Icon, title, tools }) => (
            <div key={title}>
              <h3>
                <Icon size={23} />
                {title}
              </h3>
              <div className="tags">
                {tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
