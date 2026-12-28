"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Runner, type Phase, type GameMode } from "./runner";
import { draw } from "./draw";
import styles from "./arcade.module.css";

export default function Arcade({ mode }: { mode: GameMode }) {
  const flying = mode === "glide";
  const recordName = flying ? "peak-glide" : "peak-run";
  const screen = useRef<HTMLCanvasElement>(null);
  const jumpButton = useRef<HTMLButtonElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const [game] = useState(() => new Runner(mode));
  const record = useRef(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [best, setBest] = useState(0);
  const [score, setScore] = useState(0);
  const active = phase === "running";

  useEffect(() => {
    device.current?.focus({ preventScroll: true });
  }, []);

  function play() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      jumpButton.current?.animate(
        [{ translate: "0 0" }, { translate: "0 0.75cqw", offset: 0.32 }, { translate: "0 0" }],
        { duration: 155, easing: "ease-out" },
      );
    }
    game.jump();
    setPhase(game.phase);
  }
  function pause() {
    game.pause();
    setPhase(game.phase);
  }

  useEffect(() => {
    const ctx = screen.current?.getContext("2d");
    const el = device.current;
    if (!ctx || !el) return;

    try {
      record.current = Number(localStorage.getItem(recordName)) || record.current;
    } catch {}
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let frame = 0;
    let clouds = 0;
    let previous = 0;
    let idleTime = 0;
    function paint() {
      draw(ctx!, game, document.documentElement.dataset.theme === "dark", idleTime, record.current);
    }
    function run(now: number) {
      const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0;
      game.tick(dt);
      idleTime += dt;
      previous = now;
      if (game.phase === "over") {
        record.current = Math.max(record.current, game.score);
        try {
          localStorage.setItem(recordName, String(record.current));
        } catch {}
        setScore(game.score);
        setBest(record.current);
        setPhase("over");
      }
      paint();
      if (game.phase === "running") frame = requestAnimationFrame(run);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      window.clearInterval(clouds);
      if ((!inView || document.hidden) && game.phase === "running") {
        game.pause();
        setPhase(game.phase);
      }
      previous = 0;
      paint();
      if (!inView || document.hidden) return;
      if (game.phase === "running") frame = requestAnimationFrame(run);
      else if (game.phase === "ready" && !reduce.matches) {
        // Idle clouds move by just two pixels a second.
        clouds = window.setInterval(() => {
          idleTime += 0.5;
          paint();
        }, 500);
      }
    }
    const watcher = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    });
    watcher.observe(el);
    const theme = new MutationObserver(paint);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    reduce.addEventListener("change", visibility);
    document.addEventListener("visibilitychange", visibility);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(clouds);
      watcher.disconnect();
      theme.disconnect();
      reduce.removeEventListener("change", visibility);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [game, phase, recordName]);

  const action = active
    ? flying ? "Climb" : "Jump"
    : phase === "over"
      ? "Play again"
      : phase === "paused"
        ? "Resume"
        : flying ? "Play Glide" : "Play Peak Run";

  return (
    <div
      className={styles.arcade}
      role="group"
      aria-label={flying ? "Glide through the gates" : "Peak Run, a mountain jumping game"}
      onKeyDown={(event) => {
        if ((event.key === "Escape" && active) || event.key.toLowerCase() === "p") {
          event.preventDefault();
          event.stopPropagation();
          if (!event.repeat) pause();
        }
        if (event.key === "ArrowUp" || event.key.toLowerCase() === "a" ||
            (event.code === "Space" && event.target === device.current)) {
          event.preventDefault();
          if (!event.repeat) play();
        }
      }}
    >
      <div
        ref={device}
        tabIndex={-1}
        className={styles.device}
        data-running={active}
        onPointerMove={(e) => {
          if (
            active ||
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const box = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width;
          e.currentTarget.style.setProperty("--glint", (x - 0.5) * 64 + "%");
          e.currentTarget.style.setProperty(
            "--pitch",
            (0.5 - (e.clientY - box.top) / box.height) * 16 + "deg",
          );
          e.currentTarget.style.setProperty("--yaw", (x - 0.5) * 18 + "deg");
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--yaw");
          e.currentTarget.style.removeProperty("--pitch");
          e.currentTarget.style.removeProperty("--glint");
        }}
      >
        <button className={styles.pad} onClick={play} aria-label={action + " with D-pad"}>
          <span />
        </button>
        <button
          className={styles.display}
          onClick={play}
          aria-label={action}
          aria-describedby="instructions"
        >
          <canvas ref={screen} width="160" height="80" />
        </button>
        <button ref={jumpButton} className={styles.jump} onClick={play} aria-label={action + " with A"}>
          A
        </button>
        <button
          className={styles.pause}
          disabled={phase === "ready" || phase === "over"}
          onClick={pause}
          aria-label={phase === "paused" ? "Resume game" : "Pause game"}
        >
          {phase === "paused" ? <Play /> : <Pause />}
        </button>
        <span className={styles.brand} aria-hidden="true">
          RENISH <i>/</i> {flying ? "02" : "01"}
        </span>
        <span className={styles.speaker} aria-hidden="true" />
      </div>
      <span id="instructions" className={styles.hint} role="status">
        {phase === "over" ? "Score " + score + " · Best " + best + " · Tap to retry"
          : phase === "paused" ? "Paused · Tap to resume"
          : flying ? "Tap or press ↑ to fly through the gates"
          : "Tap or press ↑ to jump over rocks"}
      </span>
    </div>
  );
}
