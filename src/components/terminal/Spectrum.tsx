import { useEffect, useRef, useState } from "react";
import { FolderOpen } from "lucide-react";
import styles from "./terminal.module.css";

// Files stay in this tab. The idle pattern is silent and never requests microphone access.
export default function Spectrum() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<HTMLAudioElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const engine = useRef<{ context: AudioContext; analyser: AnalyserNode } | null>(null);
  const wave = useRef(false);
  const [waveform, setWaveform] = useState(false);
  const [label, setLabel] = useState("");
  const [fault, setFault] = useState(false);

  useEffect(() => {
    const audio = player.current!;
    const display = canvas.current;
    const ctx = display?.getContext("2d");
    if (!ctx || !display) return;
    const bins = new Uint8Array(512);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -100;
    let visible = true;
    function paint(time: number) {
      const analyser = engine.current?.analyser;
      if (time - last > (reduced.matches ? 180 : 32)) {
        last = time;
        const t = reduced.matches ? 0 : time / 1000;
        ctx!.clearRect(0, 0, 600, 210);
        if (wave.current) {
          analyser?.getByteTimeDomainData(bins);
          ctx!.lineWidth = 2.5;
          ctx!.strokeStyle = "#a2f2dd";
          ctx!.beginPath();
          for (let i = 0; i < bins.length; i++) {
            const level = analyser ? (bins[i] - 128) / 128 :
              Math.sin(i * .09 + t * 3) * Math.cos(i * .017 - t * 2) * .82;
            ctx!.lineTo(i * 600 / (bins.length - 1), 105 + level * 100);
          }
          ctx!.stroke();
        } else {
          analyser?.getByteFrequencyData(bins);
          for (let i = 0; i < 75; i++) {
            const k = Math.round(Math.pow(510, i / 75));
            const amplitude = analyser ? bins[k] / 255 :
              Math.abs(Math.sin(.16 * i + t) * Math.cos(.07 * i - t * 1.6)) * .76;
            const height = Math.max(3, amplitude * 184);
            ctx!.fillStyle = i % 6 === 0 ? "#eaeff9" : "#83dcc8";
            ctx!.fillRect(2 + i * 8, 104 - height / 2, 5, height);
          }
        }
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) audio.pause();
      else frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(display);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      observer.disconnect();
      cancelAnimationFrame(frame);
      audio.pause();
      if (audio.src) URL.revokeObjectURL(audio.src);
      void engine.current?.context.close();
      engine.current = null;
    };
  }, []);

  async function select(track: File) {
    const audio = player.current!;
    setFault(false);
    try {
      if (!engine.current) {
        const context = new AudioContext();
        const analyser = context.createAnalyser();
        analyser.fftSize = 1024;
        context.createMediaElementSource(audio).connect(analyser).connect(context.destination);
        engine.current = { context, analyser };
      }
      if (audio.src) URL.revokeObjectURL(audio.src);
      audio.src = URL.createObjectURL(track);
      setLabel(track.name);
      await engine.current.context.resume();
      if (player.current === audio) await audio.play();
    } catch {
      setFault(true);
    }
  }
  return (
    <div className={styles.instrument}>
      <div className={styles.displays}>
        {["Spectrum", "Waveform"].map((name, index) =>
          <button key={name} aria-pressed={waveform === (index === 1)}
            onClick={() => { wave.current = index === 1; setWaveform(index === 1); }}>{name}</button>)}
      </div>
      <canvas width={600} height={210} ref={canvas}
        aria-label={waveform ? "Audio waveform" : "Audio frequency spectrum"} />
      <div className={styles.file}>
        <input ref={file} type="file" accept="audio/*" aria-label="Local audio file" hidden
          onChange={e => { const chosen = e.target.files?.[0]; if (chosen) void select(chosen); e.target.value=""; }} />
        <button onClick={() => file.current?.click()}><FolderOpen size={15}/> Choose audio</button>
        <span role="status">{fault ? "Try a different audio file" : label || "Silent demo · Local files only"}</span>
      </div>
      <audio hidden={!label} ref={player} controls aria-label="Local audio playback" onError={()=>setFault(true)} />
    </div>
  );
}
