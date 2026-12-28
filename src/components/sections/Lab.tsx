"use client";

import { ArrowUpRight } from "lucide-react";
import styles from "./lab.module.css";

const experiments = [
  ["terrain", "Terrain studio", "Shape a wireframe landscape"],
  ["audio", "Spectrum", "Visualize a local audio file"],
  ["game", "Pocket arcade", "Play Peak Run or Glide"],
] as const;

function Trace({ mode }: { mode: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" aria-hidden="true">
      {mode === "terrain" && Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M0 ${40+i*2} Q20 ${25+i*2} 38 ${32+i*2} T69 ${9+i*4} T100 ${23+i*3} L120 ${18+i*4}`} />
      ))}
      {mode === "audio" && Array.from({ length: 29 }, (_, i) => {
        const h = Math.round(2 + Math.abs(Math.sin(i * .36) * Math.cos(i * .87)) * 26);
        return <path key={i} strokeWidth={2.2} strokeLinecap="round" d={`M${4+i*4} ${30-h}v${2*h}`} />;
      })}
      {mode === "game" && (
        <g strokeWidth={2}>
          <path d="M0 48H120M12 34h8v-9h8v9h9v8H12zM85 45V30h9V16h7v14h8v15" />
          <path d="M45 31Q64 -7 83 25" strokeDasharray="3 5"/>
          <path fill="currentColor" d="M35 14h8v8h-8z" />
        </g>
      )}
    </svg>
  );
}

export default function Lab() {
  return (
    <section id="lab" className="wrap content">
      <h2>Lab</h2>
      <div className={`glass ${styles.lab}`}>
        {experiments.map(([mode, title, description]) => (
          <button key={mode} onClick={() => window.dispatchEvent(new CustomEvent("portfolio:launch", { detail: mode }))}>
            <Trace mode={mode} />
            <span className={styles.copy}>
              <strong>{title}</strong>
              <span>{description}</span>
              <code>❯ {mode}</code>
            </span>
            <ArrowUpRight size={17} />
          </button>
        ))}
      </div>
    </section>
  );
}
