// Sample a height field once per landscape. Each moving row is drawn over the
// one behind it, so a nearer ridge naturally hides the far side of the mesh.
const width = 560;
const height = 204;
const columns = 92;
const rows = 35;

function landscape(seed: number) {
  const phase = seed * 3.71;
  return Array.from({ length: rows }, (_, row) => {
    const z = row / (rows - 1);
    const ridge = (x: number, center: number, depth: number, size: number) =>
      size * Math.exp(-Math.hypot((x - center) * 7, (z - depth) * 6));
    return Array.from({ length: columns + 1 }, (_, column) => {
      const x = column / columns;
      const h =
        ridge(x, 0.43 + 0.14 * Math.sin(phase), 0.24, 120) +
        ridge(x, 0.25 + 0.05 * Math.cos(phase), 0.43, 70) +
        ridge(x, 0.83 + 0.075 * Math.sin(phase), 0.46, 89) +
        ridge(x, 0.05, 0.76, 52) +
        ridge(x, 0.69, 0.84, 37);
      const noise =
        Math.sin(phase + x * 22 + z * 9) * 0.11 +
        Math.cos(phase + x * 54 - z * 17) * 0.08 +
        Math.sin(x * 96 + z * 35) * 0.047 +
        Math.cos(x * 152 - z * 36) * 0.035;
      return (
        Math.min(102, h * (1 + noise) * 0.88) +
        4 * Math.sin(phase + x * 24 + z * 15) +
        3 * Math.cos(x * 18 - z * 13)
      );
    });
  });
}

export function mountTerrain(canvas: HTMLCanvasElement, seed: number, elevation = 1, speed = 1) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const mesh = landscape(seed);
  const root = document.documentElement;
  let night = root.dataset.theme === "dark";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let frame = 0;
  let last = 0;
  let time = 0;
  let target = 0;
  let pan = 0;
  const sunX = 395 + 58 * Math.sin(seed * 5);
  const sky = ctx.createLinearGradient(0, 0, 0, 158);
  sky.addColorStop(0, "#101c3b");
  sky.addColorStop(0.58, "#284780");
  sky.addColorStop(1, "#669df5");
  const halo = ctx.createRadialGradient(sunX, 67, 10, sunX, 67, 114);
  halo.addColorStop(0, "#ffbb9cc9");
  halo.addColorStop(0.4, "#ffa27440");
  halo.addColorStop(1, "#ffa98700");
  const sun = ctx.createLinearGradient(0, 40, 0, 94);
  sun.addColorStop(0, "#fffce4");
  sun.addColorStop(1, "#ffac82");
  const line = ctx.createLinearGradient(0, 25, 0, height);
  line.addColorStop(0, "#e0fbff");
  line.addColorStop(0.52, "#75dcff");
  line.addColorStop(1, "#3063d4");
  const fill = ctx.createLinearGradient(0, 40, 0, height);
  fill.addColorStop(0, "#357ed3");
  fill.addColorStop(0.6, "#103a8d");
  fill.addColorStop(1, "#0a1939");
  const fade = ctx.createLinearGradient(0, 163, 0, height);
  fade.addColorStop(0, "#0d1c3800");
  fade.addColorStop(1, "#0d1c38");
  const previous = new Float32Array(columns + 1);
  const points = new Float32Array(columns + 1);

  function render(c: CanvasRenderingContext2D) {
    if (night) c.clearRect(0, 0, width, height);
    else {
      c.fillStyle = sky;
      c.fillRect(0, 0, width, height);
    }
    c.fillStyle = "#fff";
    for (let i = 1; i < 96; i++) {
      c.globalAlpha = 0.52 + 0.35 * Math.sin(i * 40 + time * 1.4);
      const x = (i * 167) % width;
      const y = (i * i * 47) % 101;
      c.fillRect(x, y, 1.3, 1.3);
      if (i % 19 === 0) {
        c.fillRect(x - 2, y, 5.5, 1);
        c.fillRect(x, y - 2, 1, 5.5);
      }
    }
    c.globalAlpha = 1;
    if (!night) {
      c.fillStyle = halo;
      c.fillRect(0, 0, width, height);
    }
    c.fillStyle = night ? "#fffcec" : sun;
    c.beginPath();
    c.arc(sunX, 67, 25, 0, Math.PI * 2);
    c.fill();
    if (night) {
      c.globalCompositeOperation = "destination-out";
      c.beginPath();
      c.arc(sunX + 10, 59, 23, 0, Math.PI * 2);
      c.fill();
      c.globalCompositeOperation = "source-over";
    }

    let lastX = 0;
    let lastStep = 0;
    for (let j = 0; j < rows; j++) {
      const z = j / (rows - 1);
      const step = (width + 85 + z * 155) / columns;
      const start = (width - step * columns) * 0.5 + (pan * 42 + 9 * Math.sin(time * 0.35)) * (z - 0.24);
      for (let i = 0; i <= columns; i++) {
        points[i] = 117 + z * 100 - mesh[j][i] * elevation + 3 * Math.sin(i * 0.21 + z * 14 + time) * z;
      }
      c.beginPath();
      c.moveTo(start, height + 50);
      for (let i = 0; i <= columns; i++) c.lineTo(start + i * step, points[i]);
      c.lineTo(start + columns * step, height + 50);
      c.fillStyle = night ? "#11161a" : fill;
      c.fill();
      c.strokeStyle = night ? `rgba(195,226,242,${1 - z * 0.73})` : line;
      c.lineWidth = j % 4 === 0 ? 1.1 : 0.7;
      c.stroke();
      // Connect adjacent profiles with finer lines along the slope.
      if (j) {
        c.beginPath();
        for (let i = 0; i <= columns; i++) {
          if (previous[i] >= points[i]) continue;
          c.moveTo(lastX + i * lastStep, previous[i]);
          c.lineTo(start + i * step, points[i]);
        }
        c.globalAlpha = 0.48;
        c.lineWidth = 0.65;
        c.stroke();
        c.globalAlpha = 1;
      }
      previous.set(points);
      lastX = start;
      lastStep = step;
    }
    if (night) return;
    c.fillStyle = fade;
    c.fillRect(0, 163, width, height - 163);
  }

  // The logical dimensions stay constant at every screen size.
  ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  function animate(now: number) {
    if (now - last >= 15) {
      const dt = Math.min((now - last) / 1000, 0.06);
      time += dt * speed;
      last = now;
      pan += (target - pan) * (1 - Math.exp(-4 * dt));
      render(ctx!);
    }
    frame = requestAnimationFrame(animate);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    render(ctx!);
    if (visible && speed > 0 && !reduced.matches && !document.hidden) frame = requestAnimationFrame(animate);
  }
  const theme = new MutationObserver(() => {
    night = root.dataset.theme === "dark";
    refresh();
  });
  theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer.observe(canvas);
  const move = (event: PointerEvent) => {
    target = event.offsetX / canvas.clientWidth - 0.5;
  };
  const reset = () => {
    target = 0;
  };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  refresh();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    theme.disconnect();
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", reset);
    document.removeEventListener("visibilitychange", refresh);
    reduced.removeEventListener("change", refresh);
  };
}
