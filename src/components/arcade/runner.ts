export type Phase = "ready" | "running" | "paused" | "over";

export class Runner {
  phase: Phase = "ready";
  distance = 0;
  height = 0;
  velocity = 0;
  rock = 172;
  score = 0;

  jump() {
    if (this.phase === "over") Object.assign(this, new Runner());
    if (this.phase === "paused") {
      this.phase = "running";
      return;
    }
    this.phase = "running";
    if (!this.height) this.velocity = 121;
  }

  pause() {
    if (this.phase === "running") this.phase = "paused";
    else if (this.phase === "paused") this.phase = "running";
  }

  tick(seconds: number) {
    if (this.phase !== "running") return;
    const speed = Math.min(120, 78 + 3 * this.score);
    this.velocity -= 330 * seconds;
    this.height = Math.max(0, this.height + this.velocity * seconds);
    if (!this.height) this.velocity = 0;
    const step = speed * seconds;
    this.distance += step;
    this.rock -= step;
    // The runner's boots span x=25..33. Leave a pixel of grace on both sides.
    if (this.rock < 32 && this.rock + 10 > 26 && this.height < 8) {
      this.phase = "over";
    } else if (this.rock <= 16 && this.rock + step > 16) {
      this.score++;
    }
    if (this.rock < -12) this.rock = 169 + Math.random() * 45;
  }
}
