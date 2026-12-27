"use client";

import { useState, useRef, useEffect, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Search, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types";
import Modal from "../shared/Modal";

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
      cards.forEach((card, i) => {
        const offset = Math.max(-1, Math.min(1, (i * stride - left - center) / (center || stride || 1)));
        card.style.setProperty("--arc", offset.toFixed(3));
      });

      const first = left < 2;
      const last = el.scrollWidth - el.clientWidth - left < 2;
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
  const selected = detail?.project;
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const visible = projects.filter((p) =>
    [p.title, p.slug, ...p.tech].join(" ").toLowerCase().includes(query.toLowerCase().trim()),
  );
  function toggle() {
    setSearch(!search);
    setQuery("");
  }

  return (
    <section id="projects" className="wrap projects">
      <h2>
        Projects<sup>{visible.length}</sup>
      </h2>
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
      {visible.length ? (
        <Gallery
          key={query}
          projects={visible}
          select={(project, trigger) => setDetail({ project, trigger })}
        />
      ) : (
        <p className="empty" role="status">
          {query ? "No matches. Try another name or technology." : "No public projects available."}
        </p>
      )}
      {!synced && <small className="empty">Showing saved projects while GitHub is unavailable.</small>}
      {detail && selected && (
        <Modal trigger={detail.trigger} close={() => setDetail(undefined)}>
          {selected.image && (
            <div className="detail-image">
              <Image src={selected.image} alt="" unoptimized fill />
            </div>
          )}
          <h2 id="detail-title">{selected.title}</h2>
          <small>{selected.tech.join(" · ")}</small>
          {selected.description && <p>{selected.description}</p>}
          <div className="links">
            <a className="pill" href={selected.github} target="_blank" rel="noreferrer">
              <FaGithub size={17} /> View code
            </a>
            {selected.live && (
              <a className="link" href={selected.live} target="_blank" rel="noreferrer">
                Live site <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}
