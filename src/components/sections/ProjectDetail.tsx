import { ArrowUpRight, FileCode2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types";
import Modal from "../shared/Modal";

const sources: Record<string, { note: string; file: string; url: string }> = {
  TerraVise: {
    note: "Clear questions go straight to a specialist tool. For ambiguous queries, the router compares MiniLM embeddings and falls back to keywords if the model is unavailable.",
    file: "router.py",
    url: "45ec35c1df355be39deab5fc62716c9332617bb2/agent/router.py#L130-L265",
  },
  quickrent: {
    note: "When two riders request the same vehicle, PostgreSQL locks the vehicle row before checking availability, calculating the price and saving the booking.",
    file: "quickrent_atomic_booking.sql",
    url: "c967d59d90f0561ece5e2e3bbdc417a4a2206f47/supabase/migrations/202612200002_quickrent_atomic_booking.sql#L63-L91",
  },
};

export default function ProjectDetail({
  project,
  trigger,
  close,
}: {
  project: Project;
  trigger: HTMLButtonElement;
  close: () => void;
}) {
  const source = Object.hasOwn(sources, project.slug) ? sources[project.slug] : undefined;
  return (
    <Modal trigger={trigger} close={close}>
      {project.image && (
        <div className="detail-image">
          <Image src={project.image} alt="" unoptimized fill />
        </div>
      )}
      <h2 id="detail-title">{project.title}</h2>
      <small>{project.tech.join(" · ")}</small>
      {project.description && <p>{project.description}</p>}
      {source && (
        <div className="source-note">
          <p>{source.note}</p>
          <a
            className="link"
            href={project.github + "/blob/" + source.url}
            target="_blank"
            rel="noreferrer"
          >
            <FileCode2 size={15} />
            {source.file}
            <ArrowUpRight size={14} />
          </a>
        </div>
      )}
      <div className="links">
        <a className="pill" href={project.github} target="_blank" rel="noreferrer">
          <FaGithub size={17} /> View code
        </a>
        {project.live && (
          <a className="link" href={project.live} target="_blank" rel="noreferrer">
            Live site <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </Modal>
  );
}
