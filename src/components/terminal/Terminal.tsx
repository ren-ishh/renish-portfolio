"use client";

import { useEffect, useRef, useState } from "react";
import { CornerDownLeft, Shuffle, SquareTerminal, X } from "lucide-react";
import { FaPython, FaReact } from "react-icons/fa6";
import { mountTerrain } from "./terrain";
import { commandFor, commands, complete, sections } from "./commands";
import styles from "./terminal.module.css";

function Terrain({ seed }: { seed: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => mountTerrain(canvas.current!, seed), [seed]);
  return (
    <canvas
      ref={canvas}
      width={1120}
      height={408}
      aria-label="Animated wireframe mountains at sunset"
      role="img"
    />
  );
}

export default function Terminal() {
  const [seed, setSeed] = useState(0);
  const [output, setOutput] = useState("");
  const [query, setQuery] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focus(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")
      ) {
        event.preventDefault();
        input.current?.focus({ preventScroll: true });
        input.current?.scrollIntoView({ block: "center" });
      }
    }
    document.addEventListener("keydown", focus);
    return () => document.removeEventListener("keydown", focus);
  }, []);

  function run(value: string) {
    const text = value.trim() || "help";
    history.current = [...history.current.slice(-29), text];
    cursor.current = history.current.length;
    setQuery("");
    const cmd = commandFor(text);
    if (!cmd) {
      setOutput("unknown");
      return;
    }
    if (sections.includes(cmd)) {
      input.current?.blur();
      setOutput("");
      if (cmd === "education") document.getElementById("education-tab")?.click();
      const section = document.getElementById(cmd);
      section?.setAttribute("tabindex", "-1");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: "start" });
      return;
    }
    if (cmd === "theme") document.querySelector<HTMLButtonElement>(".theme")?.click();
    if (cmd === "shuffle") setSeed((s) => s + 1);
    setOutput(cmd === "help" || cmd === "whoami" ? cmd : "");
  }

  return (
    <div className={styles.shell} role="region" aria-label="Portfolio terminal">
      <div className={styles.badge} aria-hidden="true">
        <FaPython />
      </div>
      <div className={styles.badge} aria-hidden="true">
        <FaReact />
      </div>
      <div className={styles.bar}>
        <span className={styles.lights} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>
          <SquareTerminal size={15} /> renish@portfolio <b>~</b>
        </span>
        <button
          aria-label={output ? "Back to landscape" : "Generate new terrain"}
          title={output ? "Back" : "Generate new terrain"}
          onClick={() => run(output ? "clear" : "shuffle")}
        >
          {output ? <X size={16} /> : <Shuffle size={16} />}
        </button>
      </div>
      <div className={styles.stage}>
        {output ? (
          <div className={styles.output}>
            <strong role="status">
              {output === "unknown"
                ? "Unknown command. Try one below."
                : output === "help"
                  ? "Available commands"
                  : "Renish R · Software developer"}
            </strong>
            {output === "whoami" && (
              <p>
                Computer science student in Punjab, India. I work with TypeScript, Python and PostgreSQL.
              </p>
            )}
            <div>
              {(output === "whoami"
                ? ["projects", "about", "contact"]
                : commands.filter((c) => c !== "help")
              ).map((name) => (
                <button key={name} onClick={() => run(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <Terrain seed={seed} />
        )}
      </div>
      <form
        className={styles.prompt}
        onSubmit={(e) => {
          e.preventDefault();
          run(query);
        }}
      >
        <span aria-hidden="true">❯</span>
        <input
          id="command"
          aria-label="Portfolio command"
          autoCapitalize="off"
          spellCheck={false}
          autoComplete="off"
          maxLength={64}
          value={query}
          placeholder="Type a command…"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setQuery("");
              setOutput("");
              input.current?.blur();
            }
            if (e.key === "Tab" && !e.shiftKey && complete(query) !== query) {
              e.preventDefault();
              setQuery(complete(query));
            }
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              cursor.current = Math.max(
                0,
                Math.min(history.current.length, cursor.current + (e.key === "ArrowUp" ? -1 : 1)),
              );
              setQuery(history.current[cursor.current] ?? "");
            }
          }}
          ref={input}
        />
        <button type="submit" aria-label={query ? "Run command" : "Show commands"}>
          {query ? (
            <CornerDownLeft size={17} />
          ) : (
            <>
              help <CornerDownLeft size={13} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
