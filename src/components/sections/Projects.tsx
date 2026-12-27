"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, CarFront, CodeXml, Orbit, Search, Sprout } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types";
import { siteConfig } from "@/lib/data";
import Modal from "../shared/Modal";

function Cover({ project }: { project: Project }) {
  const Icon =
    project.slug === "quickrent"
      ? CarFront
      : project.slug === "TerraVise"
        ? Orbit
        : project.slug === "product-site"
          ? Sprout
          : CodeXml;
  return (
    <div className="cover" aria-hidden="true">
      {project.image && <Image src={project.image} alt="" fill unoptimized />}
      <div>
        <Icon size={36} strokeWidth={1.9} /> {project.title}
      </div>
    </div>
  );
}

function Tags({ project }: { project: Project }) {
  return (
    <div className="tags">
      {project.tech.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

export default function Projects({ projects, synced }: { projects: Project[]; synced: boolean }) {
  const [selected, select] = useState<Project>();
  const [all, setAll] = useState(false);
  const [query, setQuery] = useState("");
  const visible = all
    ? projects.filter((p) =>
        [p.title, p.slug, ...p.tech].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
      )
    : projects.slice(0, 3);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-title">
          <h2>
            {all ? "All projects" : "Selected projects"}
            <span>.</span>
          </h2>
          {projects.length > 3 && (
            <button
              className="link"
              onClick={() => {
                setAll(!all);
                setQuery("");
              }}
              aria-expanded={all}
            >
              {all ? "Show selected" : "View all projects"} <ArrowRight size={18} />
            </button>
          )}
        </div>
        {all && (
          <label className="search">
            <Search size={18} />
            <input
              type="search"
              aria-label="Search projects or technologies"
              placeholder="Search projects or technologies"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span aria-live="polite">
              {visible.length} of {projects.length}
            </span>
          </label>
        )}
        <div className="cards">
          {visible.map((project) => (
            <article key={project.slug} className="card">
              <Cover project={project} />
              <div className="card-body">
                <h3>
                  <button onClick={() => select(project)} aria-haspopup="dialog">
                    {project.title}
                    <ArrowUpRight size={23} />
                  </button>
                </h3>
                {project.description && <p>{project.description}</p>}
                <Tags project={project} />
              </div>
            </article>
          ))}
        </div>
        {!visible.length && (
          <p>
            {query
              ? "No matching projects. Try another name or technology."
              : "No public projects available."}
          </p>
        )}
        <div className="feed">
          <FaGithub size={18} />
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            ren-ishh <ArrowUpRight size={14} />
          </a>
          <span>{synced ? "Updated hourly from GitHub" : "Saved projects · GitHub unavailable"}</span>
        </div>
      </div>
      {selected && (
        <Modal close={() => select(undefined)}>
          <span className="eyebrow">Project details</span>
          <h2 id="detail-title">{selected.title}</h2>
          <Tags project={selected} />
          <p>{selected.description || selected.slug}</p>
          <div className="links">
            <a className="pill" href={selected.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} /> View code
            </a>
            {selected.live && (
              <a className="link" href={selected.live} target="_blank" rel="noreferrer">
                Live site <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}
