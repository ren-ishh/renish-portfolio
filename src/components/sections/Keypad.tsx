"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/lib/data";
import Modal from "../shared/Modal";

// Pixel positions in the 1296 × 1166 render, in back-to-front order.
const keys = [
  {
    x: 399,
    y: 166,
    name: "Python",
    repo: "TerraVise",
    detail:
      "TerraVise uses Python and FastAPI to process satellite imagery and compare scenes across time.",
  },
  {
    x: 618,
    y: 257,
    name: "React",
    repo: "campus-connect",
    detail:
      "Campus Connect uses React components to bring events, study rooms and student profiles together.",
  },
  {
    x: 838,
    y: 348,
    name: "JavaScript",
    repo: "student-institution-management-system",
    detail:
      "My student management app uses JavaScript events and DOM updates to edit records in the browser.",
  },
  {
    x: 266,
    y: 317,
    name: "Terminal",
    repo: "text-game",
    detail:
      "I wrote a Python adventure game that turns commands typed in the terminal into movement, inventory changes and story decisions.",
  },
  {
    x: 486,
    y: 383,
    name: "Full-stack development",
    repo: "quickrent",
    detail:
      "QuickRent connects a vehicle search interface to a Flask backend and Supabase for rental listings and bookings.",
  },
  {
    x: 706,
    y: 500,
    name: "GitHub",
    repo: "renish-portfolio",
    detail:
      "This portfolio reads my public repositories from GitHub’s REST API and refreshes the project list hourly with Next.js.",
  },
  {
    x: 135,
    y: 470,
    name: "Git",
    repo: "quickrent",
    detail:
      "I use Git to track changes across the frontend and backend. Explore the history of QuickRent as it evolved into a rental marketplace.",
  },
  {
    x: 355,
    y: 560,
    name: "Databases",
    repo: "business-management-system-",
    detail:
      "My business management project uses SQL and Alembic migrations to keep database changes in version control.",
  },
  {
    x: 574,
    y: 651,
    name: "TypeScript",
    repo: "product-site",
    detail: "I used TypeScript with React and Supabase to build the product catalog for Paprish Foods.",
  },
];

export default function Keypad() {
  const [selected, select] = useState<(typeof keys)[number]>();
  return (
    <div className="art">
      <div className="dots" aria-hidden="true" />
      <div
        className="board"
        role="group"
        aria-label="Explore my skills"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const board = event.currentTarget;
          const { left, top, width, height } = board.getBoundingClientRect();
          const x = (event.clientX - left) / width - 0.5;
          const y = (event.clientY - top) / height - 0.5;
          board.style.transform = `perspective(950px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`;
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.transform = "";
        }}
      >
        {keys.map((key, i) => (
          <button
            key={key.name}
            className="key"
            aria-label={key.name}
            aria-haspopup="dialog"
            style={{
              top: (key.y / 1166) * 100 + "%",
              left: (key.x / 1296) * 100 + "%",
              backgroundPosition: `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`,
            }}
            onClick={() => select(key)}
          />
        ))}
      </div>
      <div className="note" aria-hidden="true">
        <svg width="71" height="52" viewBox="0 0 71 52" fill="none">
          <path
            d="M67 46C37 49 11 37 10 6M3 18L10 5L21 17"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Press a key
      </div>
      {selected && (
        <Modal close={() => select(undefined)}>
          <span className="eyebrow">In practice</span>
          <h2 id="detail-title">{selected.name}</h2>
          <p>{selected.detail}</p>
          <a
            className="pill"
            href={`${siteConfig.github}/${selected.repo}${selected.name === "Git" ? "/commits" : ""}`}
            target="_blank"
            rel="noreferrer"
          >
            Explore on GitHub <ArrowUpRight size={18} />
          </a>
        </Modal>
      )}
    </div>
  );
}
