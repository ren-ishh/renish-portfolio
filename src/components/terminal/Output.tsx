import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, FileCode2, Folder, GitCommitHorizontal } from "lucide-react";
import { activityStats, type Day } from "@/lib/contributions";
import { sourceNote } from "@/lib/source-notes";
import { siteConfig } from "@/lib/data";
import type { Project } from "@/types";
import { matchingProjects, parseCommand, sections } from "./commands";
import styles from "./terminal.module.css";

export type TerminalData = { projects: Project[]; days: Day[]; synced: boolean };
type Run = (text: string) => void;

function Help({ run, example }: { run: Run; example?: string }) {
  const hints = [
    ["game", "Play Peak Run or Glide"],
    ["terrain", "Edit the mountains"],
    ["audio", "Visualize your audio"],
    ["find python", "Search tools and projects"],
    ...(example ? [["open " + example, "Inspect a project"]] : []),
    ["whoami", "About Renish"],
  ];
  return <>
    <div className={styles.rows}>
      {hints.map(([cmd, description]) => (
        <button key={cmd} onClick={() => run(cmd)}>
          <b>{cmd}</b><span>{description}</span><ChevronRight size={14}/>
        </button>
      ))}
    </div>
    <div className={styles.shortcuts}>
      {[...sections, "theme", "shuffle", "clear"].map(name =>
        <button key={name} onClick={() => run(name)}>{name}</button>)}
    </div>
  </>;
}

function Inspect({ project, run }: { project: Project; run: Run }) {
  const note = sourceNote(project.slug);
  return <>
    <h3>{project.title}</h3>
    <p>{project.tech.join(" · ")}</p>
    {project.description && <p>{project.description}</p>}
    {note && <div className={styles.note}>
      <a href={project.github + "/blob/" + note.url} target="_blank" rel="noreferrer">
        <FileCode2 size={15}/>{note.file}<ArrowUpRight size={14}/>
      </a>
      <p>{note.note}</p>
    </div>}
    <div className={styles.shortcuts}>
      <button onClick={() => run("git log " + project.slug)}>git log</button>
      <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={14}/></a>}
    </div>
  </>;
}

type Commit = { sha: string; commit: { message: string; committer: { date: string } } };
function Log({ slug }: { slug: string }) {
  const [entries, setEntries] = useState<Commit[] | null>();
  const repo = siteConfig.github + "/" + slug;
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    let current = true;
    // Only repository slugs from the public feed, never raw commands or tokens.
    const url = "https://api.github.com/repos/ren-ishh/" + encodeURIComponent(slug) + "/commits?per_page=5";
    fetch(url, { signal: controller.signal, referrerPolicy: "no-referrer" })
      .then(async response => {
        if (!response.ok) throw new Error("GitHub unavailable");
        const data: Commit[] = await response.json();
        if (current) setEntries(data);
      }).catch(() => { if (current) setEntries(null); });
    return () => {
      current = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [slug]);
  return <>
    <a href={repo + "/commits"} target="_blank" rel="noreferrer" className={styles.repo}>
      <GitCommitHorizontal size={17}/> {slug} <ArrowUpRight size={15}/>
    </a>
    {entries === undefined ? <p role="status">Reading public commits…</p> :
      entries === null ? <p role="status">Couldn’t load commits. Open the GitHub history above.</p> :
      entries.length === 0 ? <p>No commits yet.</p> :
      <div className={styles.commits}>
        {entries.map(({sha, commit}) => (
          <a key={sha} target="_blank" rel="noreferrer" href={repo + "/commit/" + sha}>
            <b>{sha.slice(0,7)}</b><span>{commit.message.split("\n")[0]}</span>
            <time dateTime={commit.committer.date}>{commit.committer.date.slice(0,10)}</time>
          </a>
        ))}
      </div>}
  </>;
}

function Stats({ days, run }: { days: Day[]; run: Run }) {
  const [hover, setHover] = useState<number>();
  if (!days.length) return <a className={styles.repo} href={siteConfig.github} target="_blank" rel="noreferrer">
    View activity on GitHub <ArrowUpRight size={16}/>
  </a>;
  const { total, activeDays, longest } = activityStats(days);
  const recent = days.slice(-28);
  const max = Math.max(1, ...recent.map(d => d.count));
  const selected = recent[hover ?? recent.length - 1];
  return <>
    <p>Last year · {total} contributions · {activeDays} active days · {longest} day best streak</p>
    <div className={styles.graph} role="group" aria-label="Daily contributions over the last 28 days"
      onMouseLeave={() => setHover(undefined)}>
      {recent.map((day,i) => (
        <button key={day.date} aria-label={day.date+" · "+day.count+" contributions"}
          onFocus={() => setHover(i)} onClick={() => setHover(i)} onMouseEnter={() => setHover(i)}
          aria-pressed={day === selected}>
          <span style={{ height: Math.max(3, 100 * day.count / max) + "%" }} />
        </button>
      ))}
    </div>
    <p>{selected.date} · {selected.count} contribution{selected.count === 1 ? "" : "s"}</p>
    <div className={styles.shortcuts}><button onClick={() => run("activity")}>Full calendar →</button></div>
  </>;
}

export default function Output({ projects, synced, days, command, run }: TerminalData & { command: string; run: Run }) {
  const parsed = parseCommand(command);
  const name = parsed?.name;
  const arg = parsed?.argument ?? "";
  if (name === "whoami") return <>
    <h3>Renish R</h3>
    <p>Software developer · Punjab, India</p>
    <p>I study computer science at Lovely Professional University and build web apps with TypeScript, Python and PostgreSQL.</p>
    <div className={styles.shortcuts}>
      {["about", "education", "contact"].map(s => <button key={s} onClick={() => run(s)}>{s}</button>)}
    </div>
  </>;
  if (name === "stats") return <Stats days={days} run={run}/>;
  if (name === "git log" && !arg) return <Log slug="renish-portfolio"/>;
  if (name === "ls" || name === "open" || name === "find" || name === "git log") {
    const matches = matchingProjects(projects, arg);
    if (arg && matches.length === 1) {
      if (name === "open") return <Inspect project={matches[0]} run={run}/>;
      if (name === "git log") return <Log slug={matches[0].slug}/>;
    }
    return <>
      <p>{matches.length} {synced ? "" : "saved "}project{matches.length === 1 ? "" : "s"}{!matches.length ? ". Try another name or technology." : ""}</p>
      <div className={styles.rows}>
        {matches.map(p => (
          <button key={p.slug} onClick={() => run((name === "git log" ? "git log " : "open ") + p.slug)}>
            <b><Folder size={15}/>{p.title}</b><span>{p.tech.slice(0,3).join(" · ")}</span><ChevronRight size={14}/>
          </button>
        ))}
      </div>
    </>;
  }
  return <>
    {!parsed && <p>Unknown command. Choose a command below.</p>}
    <Help run={run} example={projects[0]?.slug}/>
  </>;
}
