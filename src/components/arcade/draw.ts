import type { Runner } from "./runner";

// Five rows of three pixels for each letter on the LCD.
const letters: Record<string, string> = {
  A: "25755",
  B: "65656",
  C: "34443",
  D: "65556",
  E: "74647",
  F: "74644",
  G: "34553",
  H: "55755",
  I: "72227",
  J: "11152",
  K: "55655",
  L: "44447",
  M: "57755",
  N: "57775",
  O: "25552",
  P: "65644",
  R: "65655",
  S: "34216",
  T: "72222",
  U: "55557",
  V: "55552",
  W: "55775",
  Y: "55222",
  "0": "75557",
  "1": "26227",
  "2": "71747",
  "3": "71717",
  "4": "55711",
  "5": "74717",
  "6": "74757",
  "7": "71111",
  "8": "75757",
  "9": "75717",
};

const hiker = [
  "   rrrr    ",
  "  rrrrrr   ",
  "  nnnnnnn  ",
  "  nwwwnw   ",
  "  nwwwww   ",
  "ooorrrr    ",
  "oooorrww   ",
  "oonrrrnn   ",
  "oonnnnn    ",
  "  nnnnn    ",
];

export function draw(
  ctx: CanvasRenderingContext2D,
  game: Runner,
  dark: boolean,
  time: number,
  best: number,
) {
  function rect(x: number, y: number, w: number, h: number, color: string) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  const ink = "#102445",
    snow = "#fffefa";
  function text(line: string, y: number, size: number, color: string) {
    const x = 80 - Math.floor(((line.length * 4 - 1) * size) / 2);
    [...line].forEach((ch, i) => {
      [...(letters[ch] ?? "")].forEach((bits, row) => {
        for (let j = 0; j < 3; j++)
          if (Number(bits) & (4 >> j)) rect(x + (i * 4 + j) * size, y + row * size, size, size, color);
      });
    });
  }
  const horizon = dark ? "#8d85c8" : "#bce8ff";
  const sky = ctx.createLinearGradient(0, 0, 0, 56);
  sky.addColorStop(0, dark ? "#0b1945" : "#409bef");
  sky.addColorStop(1, horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 160, 80);
  if (dark) {
    for (let i = 0; i < 35; i++) rect((i * 127) % 160, (i * 29) % 40, 1, 1, "#e3edff");
    rect(135, 9, 8, 12, snow);
    rect(133, 11, 12, 8, snow);
    rect(138, 9, 7, 9, "#31356a");
  }
  for (let i = 0; i < 5; i++) {
    const x = 160 - ((i * 57 + time * 2 + game.distance * 0.06) % 196);
    const y = 8 + ((i * 27) % 31);
    const color = dark ? "#8585bd" : "#ecf8ff";
    rect(x, y, 24, 3, color);
    rect(x + 5, y - 3, 13, 4, color);
    rect(x + 9, y - 5, 5, 4, color);
  }

  // The distant ridge, tree line and ground move at different speeds.
  for (let x = 0; x < 160; x++) {
    const u = Math.floor(x + game.distance * 0.17);
    const a = Math.abs(((u + 11) % 72) - 36),
      b = Math.abs(((u + 21) % 48) - 24);
    const y = 27 + Math.min(a, b + 12) + Math.round(1.5 * Math.sin(u * 0.8));
    const shadow = (u + 11) % 72 > 36;
    rect(x, y, 1, 47, shadow ? (dark ? "#303665" : "#4982ba") : dark ? "#51558e" : "#7ab6df");
    const cap = Math.max(0, Math.floor(14 - a * 0.75 + 3 * Math.sin(u * 0.42)));
    rect(x, y, 1, cap, shadow ? "#bcd7f2" : snow);
  }
  for (let i = 0; i < 2; i++) {
    const offset = Math.floor(game.distance * (i ? 0.53 : 0.34));
    const color = i ? (dark ? "#0b1c39" : "#154775") : dark ? "#262b57" : "#2977a0";
    for (let n = 0; n < 18; n++) {
      const x = ((n * 11 + 198 - (offset % 198)) % 198) - 12;
      const y = 40 + i * 8 + Math.round(5 * Math.sin(n * 12.3 + i * 2));
      rect(x, y, 1, 28, color);
      for (let j = 0; j < 7; j++) rect(x - j, y + j * 2, 1 + j * 2, 3, color);
    }
    rect(0, 58 + i * 4, 160, 11, color);
  }
  rect(0, 66, 160, 14, ink);
  rect(0, 66, 160, 3, snow);
  rect(0, 69, 160, 2, "#94c6ec");
  for (let i = 0; i < 20; i++) rect(i * 9 - Math.floor(game.distance % 9), 71, 4, 2, "#426c9f");
  if(game.mode==="glide"){
    const y=62-Math.round(game.height);
    const gate=62-game.gate;
    // The orange pennants mark the safe gap above the snow.
    for(const sign of [-1,1]){
      const edge=gate+sign*17;
      rect(game.rock+2,sign<0 ? 0 : edge,3,sign<0 ? edge : 66-edge,ink);
      rect(game.rock,edge-1,7,3,"#ff7036");
      rect(game.rock+1,edge,5,1,snow);
    }
    rect(20,y,15,2,ink);
    for(let i=0;i<7;i++){
      rect(20+i*2,y-3+Math.floor(i/2),3,2,snow);
      rect(20+i*2,y+2-Math.floor(i/2),3,2,"#ff7036");
    }
    rect(24,y,11,1,"#ff9e3b");
    rect(21,y-1,4,2,ink);
  } else {
  const palette: Record<string, string> = { r: "#ff522b", o: "#f2a235", n: "#101b32", w: snow };
  const top = 54 - Math.round(game.height);
  hiker.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== " ") rect(23 + x, top + y, 1, 1, palette[c]);
    }),
  );
  // The scarf and snow use distance, so they freeze along with a paused run.
  const flutter = Math.round(Math.sin(game.distance / 4 + time * 2));
  rect(21, top + 5, 5, 2, palette.r);
  rect(18, top + 5 + flutter, 4, 2, palette.r);
  if (game.velocity > 0) {
    const t = (121 - game.velocity) / 330;
    for (let i = 0; i < 6; i++) {
      const y = 65 - (28 + i * 8) * t + 180 * t * t;
      if (y < 66) rect(27 - (24 + i * 12) * t, y, (i % 2) + 1, 1, snow);
    }
  }
  const stride = game.height || Math.floor(game.distance / 6) % 2 ? 2 : 0;
  rect(25 - stride, top + 10, 4, 2, ink);
  rect(30 + stride, top + 10, 4, 2, ink);
  rect(game.rock, 60, 11, 6, ink);
  rect(game.rock + 2, 57, 7, 5, ink);
  rect(game.rock + 2, 57, 7, 2, "#ff743d");
  rect(game.rock, 60, 2, 3, "#ff743d");

  }
  if (game.phase === "running") {
    rect(59, 4, 42, 10, ink);
    text("SCORE " + game.score, 6, 1, snow);
    return;
  }
  const title =
    game.phase === "ready" ? (game.mode==="glide"?"GLIDE":"PEAK RUN") : game.phase === "paused" ? "PAUSED" : "SCORE " + game.score;
  text(title, 14, 3, ink);
  text(title, 12, 3, snow);
  const prompt =
    game.phase === "ready"
      ? "TAP TO PLAY"
      : game.phase === "paused"
        ? "RESUME"
        : "BEST " + best + "  RETRY";
  rect(48, 33, 64, 11, ink);
  text(prompt, 36, 1, snow);
}
