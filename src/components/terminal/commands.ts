import type { Project } from "@/types";

// All commands operate on the page or a known public repository.
export const sections = ["projects", "skills", "lab", "activity", "about", "education", "contact"];
export const modes = ["game", "glide", "terrain", "audio"] as const;
export type Mode = typeof modes[number];
export const commands = [
  "help", "ls", "find", "open", "git log", "stats", ...modes, ...sections,
  "whoami", "theme", "shuffle", "clear",
];

export function parseCommand(value: string) {
  const text = value.trim().toLowerCase().replace(/\s+/g, " ").replace(/\/$/, "");
  const match = text.match(/^(find|open|git log) (.+)$/);
  if (match) return { name: match[1], argument: match[2] };
  const name = text.replace(/^cd /, "");
  if (name === "?") return { name: "help", argument: "" };
  if (name === "reset" || name === "home") return { name: "clear", argument: "" };
  if (name === "game glide") return { name: "glide", argument: "" };
  if (name === "spectrum") return { name: "audio", argument: "" };
  return commands.includes(name) ? { name, argument: "" } : null;
}

export function matchingProjects(projects: Project[], query: string) {
  const q = query.toLowerCase();
  const exact = projects.find(p => p.slug.toLowerCase() === q || p.title.toLowerCase() === q);
  if (exact) return [exact];
  return projects.filter(p => [p.slug, p.title, ...p.tech].some(field => field.toLowerCase().includes(q)));
}

export function complete(value: string, projects: Project[] = []) {
  const prefix = value.trimStart().toLowerCase();
  if (!prefix) return value;
  const parameter = prefix.match(/^(open|git log|find) (.*)$/);
  if (parameter) {
    const [, command, part] = parameter;
    const choices = command === "find" ? [...new Set(projects.flatMap(p => p.tech))] : projects.map(p => p.slug);
    const matches = choices.filter(x => x.toLowerCase().startsWith(part));
    return matches.length === 1 ? command + " " + matches[0] : value;
  }
  const names = prefix.startsWith("cd ") ? sections.map(s => "cd " + s) : commands;
  const matches = names.filter(word => word.startsWith(prefix));
  return matches.length === 1 ? matches[0] : value;
}
