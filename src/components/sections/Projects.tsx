"use client";

import { useState, useRef, useEffect, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Search, LayoutGrid, List, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types";
import ProjectDetail from "./ProjectDetail";
import Skills from "./Skills";

function Gallery({
  projects,
  select,
}: {
  projects: Project[];
  select: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ first: true, last: false });
  const drag = useRef({ x: 0, left: 0, moved: false });

  useEffect(() => {
    const el = rail.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".print"));
    let stride = 0;
    let center = 0;

    function update() {
      const left = el.scrollLeft;
      const max = el.scrollWidth - el.clientWidth;
      const progress = center === 0 && max > 0 ? (left / max) * stride * (cards.length - 1) : left;
      cards.forEach((card, i) => {
        const offset = Math.max(
          -1,
          Math.min(1, (i * stride - progress - center) / (center || stride || 1)),
        );
        card.style.setProperty("--arc", offset.toFixed(3));
      });

      const first = left < 2;
      const last = max - left < 2;
      setEdges((old) => (old.first === first && old.last === last ? old : { first, last }));
    }
    function measure() {
      const [a, b] = el.querySelectorAll<HTMLElement>(".project");
      stride = b ? b.offsetLeft - a.offsetLeft : 0;
      center =
        el.clientWidth < 550 || cards.length < 2
          ? 0
          : Math.min(el.clientWidth - a.offsetWidth, stride * (cards.length - 1)) / 2;
      update();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  function step(direction: number) {
    const el = rail.current!;
    const [a, b] = el.children;
    if (!b) return;
    const stride = b.getBoundingClientRect().left - a.getBoundingClientRect().left;
    el.scrollTo({ left: stride * (Math.round(el.scrollLeft / stride) + direction) });
  }

  // Touch uses native momentum. Capture on the original button for mouse
  // dragging, suppressing a click only after the pointer actually moves.
  function move(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    if (
      e.pointerType !== "mouse" ||
      e.buttons !== 1 ||
      !(e.target as Element).hasPointerCapture(e.pointerId)
    )
      return;
    const delta = drag.current.x - e.clientX;
    if (!drag.current.moved && Math.abs(delta) < 5) return;
    drag.current.moved = true;
    el.classList.add("dragging");
    el.scrollLeft = drag.current.left + delta;
  }

  return (
    <>
      <div className="paging">
        <button
          className="glass icon-btn"
          aria-label="Previous project"
          disabled={edges.first}
          onClick={() => step(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          className="glass icon-btn"
          aria-label="Next project"
          disabled={edges.last}
          onClick={() => step(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <div
        ref={rail}
        className="rail"
        role="region"
        aria-label="Projects"
        aria-roledescription="carousel"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          if (e.pointerType === "mouse" && e.button === 0)
            (e.target as Element).setPointerCapture(e.pointerId);
        }}
        onPointerMove={move}
        onLostPointerCapture={(e) => e.currentTarget.classList.remove("dragging")}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const index = Array.from(e.currentTarget.children).indexOf(e.target as HTMLElement);
            (
              e.currentTarget.children[index + (e.key === "ArrowRight" ? 1 : -1)] as HTMLElement
            )?.focus();
          }
        }}
      >
        {projects.map((p, i) => (
          <button
            key={p.slug}
            className="project"
            aria-haspopup="dialog"
            aria-label={p.title + ", " + (i + 1) + " of " + projects.length}
            onClick={(e) => {
              if (!drag.current.moved || !e.detail) select(p, e.currentTarget);
            }}
          >
            <span className="print glass">
              <span className="cover">
                <span className="frame-number" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.image ? (
                  <Image src={p.image} alt="" unoptimized fill draggable={false} />
                ) : (
                  <CodeXml size={36} />
                )}
                <span className="expand">
                  <ArrowUpRight size={17} />
                </span>
              </span>
              <strong>{p.title}</strong>
              <small>{p.tech.join("  ·  ") || p.slug}</small>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

export default function Projects({ projects, synced }: { projects: Project[]; synced: boolean }) {
  const [detail, setDetail] = useState<{ project: Project; trigger: HTMLButtonElement }>();
  const [skill, setSkill] = useState("");
  const [list, setList] = useState(false);
  function select(project: Project, trigger: HTMLButtonElement) {
    setDetail({ project, trigger });
  }
  function choose(skill: string) {
    setSkill(skill);
    setQuery("");
    setSearch(false);
  }
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const visible = projects.filter(
    (p) =>
      (!skill || p.tech.includes(skill)) &&
      [p.title, p.slug, ...p.tech].join(" ").toLowerCase().includes(query.toLowerCase().trim()),
  );
  function toggle() {
    setSearch(!search);
    setQuery("");
  }

  return (
    <>
      <Skills projects={projects} skill={skill} choose={choose} />
      <section id="projects" className="wrap projects">
        <h2>
          Projects<sup aria-live="polite">{visible.length}</sup>
        </h2>
        <button
          className="glass icon-btn mode"
          aria-label={list ? "Show project cards" : "Show project list"}
          onClick={() => setList(!list)}
        >
          {list ? <LayoutGrid size={17} /> : <List size={18} />}
        </button>
        <button
          className="glass icon-btn find"
          aria-expanded={search}
          aria-label={search ? "Close search" : "Search projects"}
          onClick={toggle}
        >
          {search ? <X size={17} /> : <Search size={17} />}
        </button>
        {search && (
          <label className="glass search">
            <Search size={16} />{" "}
            <input
              type="search"
              aria-label="Project or technology"
              placeholder="Project or technology"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Escape") toggle();
              }}
            />
          </label>
        )}
        {skill && (
          <div className="selected-filter">
            <button
              className="glass"
              onClick={() => setSkill("")}
              aria-label={"Clear " + skill + " filter"}
            >
              {skill}
              <X size={14} />
            </button>
          </div>
        )}
        {visible.length && list ? (
          <div className="index-list glass">
            {visible.map((project, i) => (
              <div className="index-entry" key={project.slug}>
                <button aria-haspopup="dialog" onClick={(e) => select(project, e.currentTarget)}>
                  <span className="index-no">{String(i + 1).padStart(2, "0")}</span>
                  {project.image ? (
                    <Image src={project.image} unoptimized alt="" width={64} height={44} />
                  ) : (
                    <CodeXml />
                  )}
                  <strong>{project.title}</strong>
                  <small>{project.tech.join(" · ") || project.slug}</small>
                  <ArrowUpRight size={18} />
                </button>
                <a
                  aria-label={"View " + project.title + " on GitHub"}
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub size={18} />
                </a>
              </div>
            ))}
          </div>
        ) : visible.length ? (
          <Gallery key={skill + "-" + query} projects={visible} select={select} />
        ) : (
          <p className="empty" role="status">
            {query || skill
              ? "No matches. Try another name or technology."
              : "No public projects available."}
          </p>
        )}
        {!synced && <small className="empty">Showing saved projects while GitHub is unavailable.</small>}
        {detail && <ProjectDetail {...detail} close={() => setDetail(undefined)} />}
      </section>
    </>
  );
}
