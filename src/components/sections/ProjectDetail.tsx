import { ArrowUpRight, FileCode2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import type { Project } from "@/types";
import Modal from "../shared/Modal";
import { sourceNote } from "@/lib/source-notes";

export default function ProjectDetail({
  project,
  trigger,
  close,
}: {
  project: Project;
  trigger: HTMLButtonElement;
  close: () => void;
}) {
  const source = sourceNote(project.slug);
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
