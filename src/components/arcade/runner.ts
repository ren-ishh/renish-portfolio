export type Phase = "ready" | "running" | "paused" | "over";

export type GameMode = "run" | "glide";
export class Runner {
  mode: GameMode;
  gate = 31;
  constructor(mode:GameMode = "run") {
    this.mode = mode;
    if(mode==="glide") this.height = 29;
  }
  phase: Phase = "ready";
  distance = 0;
  height = 0;
  velocity = 0;
  rock = 172;
  score = 0;

  jump() {
    if (this.phase === "over") Object.assign(this, new Runner(this.mode));
    if (this.phase === "paused") {
      this.phase = "running";
      return;
    }
    this.phase = "running";
    if (this.mode === "glide") this.velocity = 62;
    else if (!this.height) this.velocity = 121;
  }

  pause() {
    if (this.phase === "running") this.phase = "paused";
    else if (this.phase === "paused") this.phase = "running";
  }

  tick(seconds: number) {
    if (this.phase !== "running") return;
    if(this.mode==="glide"){
      const step=Math.min(94,56+this.score*2)*seconds;
      this.distance+=step;
      this.rock-=step;
      this.velocity-=159*seconds;
      this.height+=this.velocity*seconds;
      if (this.height > 57) {this.height=57; this.velocity=0;}
      const passingGate=this.rock<34 && this.rock+7>23;
      if(this.height<=0 || (passingGate && Math.abs(this.height-this.gate)>13)){
        this.phase="over";
      }else if(this.rock<=16 && this.rock+step>16){
        this.score++;
      }
      if(this.rock < -10) {
        this.rock=168;
        this.gate=19+Math.floor(Math.random()*23);
      }
      return;
    }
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
