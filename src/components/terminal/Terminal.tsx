"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CornerDownLeft, Download, Maximize2, Shuffle, SquareTerminal, X } from "lucide-react";
import { FaPython, FaReact } from "react-icons/fa6";
import { mountTerrain } from "./terrain";
import { parseCommand, complete, sections, modes, type Mode } from "./commands";
import Output, { type TerminalData } from "./Output";
import styles from "./terminal.module.css";

export type { TerminalData };
const Arcade = dynamic(() => import("../arcade/Arcade"));
const Spectrum = dynamic(() => import("./Spectrum"));

function Terrain({ seed, edit }: { seed: number; edit: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [height, setHeight] = useState(100);
  const [speed, setSpeed] = useState(100);
  useEffect(() => mountTerrain(canvas.current!, seed, height / 100, speed / 100), [seed, height, speed]);
  function saveTerrain() {
    const source = canvas.current!;
    const frame = document.createElement("canvas");
    frame.width = source.width;
    frame.height = source.height;
    const ctx = frame.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#11161a";
    ctx.fillRect(0, 0, frame.width, frame.height);
    ctx.drawImage(source, 0, 0);
    const link = document.createElement("a");
    link.download = "terrain-" + seed + ".png";
    link.href = frame.toDataURL("image/png");
    link.click();
  }

  return <>
    <div className={styles.stage}>
      <canvas ref={canvas} width={1120} height={408} aria-label="Animated wireframe mountains" role="img" />
      {edit && <button className={styles.save} title="Save terrain as PNG" aria-label="Save terrain as PNG"
        onClick={saveTerrain}><Download size={16}/></button>}
    </div>
    {edit && <div className={styles.sliders}>
      <label>Height <input type="range" min="25" max="118" value={height}
        onChange={e => setHeight(Number(e.target.value))}/></label>
      <label>Speed <input type="range" min="0" max="250" value={speed}
        onChange={e => setSpeed(Number(e.target.value))}/></label>
    </div>}
  </>;
}

export default function Terminal(data: TerminalData) {
  const [seed, setSeed] = useState(0);
  const [mode, setMode] = useState<Mode | null>(null);
  const [output, setOutput] = useState("");
  const [query, setQuery] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const host = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const consoleInput = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const playing = mode === "game" || mode === "glide";

  function switchMode(next: Mode | null) {
    dialog.current?.close();
    setOutput("");
    setQuery("");
    setMode(next);
    requestAnimationFrame(() => {
      const target = next
        ? host.current?.querySelector<HTMLElement>('[role="group"] [tabindex="-1"]') ?? host.current
        : input.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "center" });
    });
  }

  useEffect(() => {
    function focus(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" &&
        !document.querySelector("dialog[open]")) {
        event.preventDefault();
        switchMode(null);
      }
    }
    function launch(event: Event) {
      const selected = (event as CustomEvent).detail;
      if (selected === null || modes.includes(selected)) switchMode(selected);
    }
    document.addEventListener("keydown", focus);
    window.addEventListener("portfolio:launch", launch);
    return () => {
      document.removeEventListener("keydown", focus);
      window.removeEventListener("portfolio:launch", launch);
    };
  }, []);

  function run(value: string) {
    const text = value.trim() || "help";
    history.current = [...history.current.slice(-29), text];
    cursor.current = history.current.length;
    setQuery("");
    const cmd = parseCommand(text)?.name ?? "";
    const experiment = modes.find(m => m === cmd);
    if (experiment) {
      switchMode(experiment);
      return;
    }
    if (sections.includes(cmd)) {
      dialog.current?.close();
      input.current?.blur();
      if (cmd === "education") document.getElementById("education-tab")?.click();
      const section = document.getElementById(cmd);
      section?.setAttribute("tabindex", "-1");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: "start" });
      return;
    }
    if (cmd === "theme" || cmd === "shuffle" || cmd === "clear") {
      dialog.current?.close();
      if (cmd === "theme") document.querySelector<HTMLButtonElement>(".theme")?.click();
      if (cmd === "shuffle") setSeed(s => s + 1);
      if (cmd === "clear") setOutput("");
      return;
    }
    setOutput(text);
    if (!dialog.current?.open) dialog.current?.showModal();
    if (!matchMedia("(pointer: coarse)").matches) consoleInput.current?.focus();
  }

  function prompt(expanded: boolean) {
    return (
      <form className={styles.prompt} onSubmit={e => { e.preventDefault(); run(query); }}>
        <span aria-hidden="true">❯</span>
        <input
          ref={expanded ? consoleInput : input}
          id={expanded ? "terminal-command" : "command"}
          aria-label={expanded ? "Console command" : "Portfolio command"}
          autoCapitalize="off" spellCheck={false} autoComplete="off"
          maxLength={120} value={query}
          placeholder={expanded ? "Enter a command…" : "Try ls or game"}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Escape" && !expanded) {
              setQuery("");
              input.current?.blur();
            }
            if (e.key === "Tab" && !e.shiftKey) {
              const match = complete(query, data.projects);
              if (match !== query) { e.preventDefault(); setQuery(match); }
            }
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              cursor.current = Math.max(0, Math.min(history.current.length,
                cursor.current + (e.key === "ArrowUp" ? -1 : 1)));
              setQuery(history.current[cursor.current] ?? "");
            }
          }}
        />
        <button type="submit" aria-label={query ? "Run command" : "Show commands"}>
          {!query && "help"} <CornerDownLeft size={14}/>
        </button>
      </form>
    );
  }

  const lights = <span className={styles.lights} aria-hidden="true"><i/><i/><i/></span>;
  const back = <button className={styles.back} onClick={() => switchMode(null)} aria-label="Back to terminal">
    <SquareTerminal size={15}/> Terminal
  </button>;

  return <>
    <div ref={host} className={styles.mount} tabIndex={-1} role="region" aria-label="Portfolio terminal"
      onKeyDown={e => { if (mode && e.key === "Escape") switchMode(null); }}>
      {playing ? (
        <div className={styles.play}>
          <Arcade key={mode} mode={mode === "glide" ? "glide" : "run"} />
          <div className={styles.controls}>
            {back}
            <button aria-pressed={mode === "game"} onClick={() => switchMode("game")}>Peak Run</button>
            <button aria-pressed={mode === "glide"} onClick={() => switchMode("glide")}>Glide</button>
          </div>
        </div>
      ) : (
        <div key={mode ?? "start"} className={styles.shell}>
          {!mode && <>
            <div className={styles.badge} aria-hidden="true"><FaPython/></div>
            <div className={styles.badge} aria-hidden="true"><FaReact/></div>
          </>}
          <div className={styles.bar}>
            {mode ? back : lights}
            <span>{mode ? (mode === "terrain" ? "Terrain" : "Spectrum") :
              <><SquareTerminal size={15}/> renish@portfolio <b>~</b></>}</span>
            <div>
              {mode !== "audio" && <button aria-label="Generate new terrain" title="New terrain"
                onClick={() => setSeed(s => s + 1)}><Shuffle size={15}/></button>}
              {!mode && <button aria-label="Expand terminal" title="Expand terminal" onClick={() => run("help")}>
                <Maximize2 size={15}/>
              </button>}
            </div>
          </div>
          {mode === "audio" ? <Spectrum/> : <Terrain seed={seed} edit={mode === "terrain"}/>}
          {!mode && prompt(false)}
        </div>
      )}
    </div>
    <dialog className={styles.console} ref={dialog} aria-label="Expanded portfolio terminal"
      onClose={() => { setOutput(""); setQuery(""); }}
      onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}>
      <div className={styles.panel}>
        <div className={styles.bar}>
          {lights}
          <span><SquareTerminal size={15}/> renish@portfolio <b>~</b></span>
          <button onClick={() => dialog.current?.close()} aria-label="Close terminal"><X size={17}/></button>
        </div>
        <div className={styles.tabs}>
          {["help","ls","git log","stats","game"].map(name =>
            <button key={name} aria-pressed={name === parseCommand(output)?.name} onClick={() => run(name)}>
              {name}
            </button>)}
        </div>
        <div className={styles.output} key={output}>
          <div role="status" className={styles.command}>❯ {output}</div>
          {output && <Output {...data} command={output} run={run}/>}
        </div>
        {prompt(true)}
      </div>
    </dialog>
  </>;
}
