// The terminal is a local navigation UI. It accepts only the actions listed here.
export const sections = ["projects", "skills", "activity", "about", "education", "contact"];
export const commands = ["help", ...sections, "whoami", "theme", "shuffle", "clear"];

export function commandFor(value: string) {
  const name = value
    .trim()
    .toLowerCase()
    .replace(/^cd\s+/, "")
    .replace(/\/$/, "");
  if (name === "ls" || name === "?") return "help";
  if (name === "reset" || name === "home") return "clear";
  return commands.includes(name) ? name : null;
}

export function complete(value: string) {
  const prefix = value.trim().toLowerCase();
  if (!prefix) return value;
  const matches = commands.filter((word) => word.startsWith(prefix));
  return matches.length === 1 ? matches[0] : value;
}
