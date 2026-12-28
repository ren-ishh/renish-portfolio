import test from "node:test";
import assert from "node:assert/strict";
import { Runner } from "../src/components/arcade/runner.ts";

function advance(game, frames) {
  for (let i = 0; i < frames; i++) game.tick(1 / 60);
}

test("the game waits for input and pauses without advancing", () => {
  const game = new Runner();
  advance(game, 60);
  assert.equal(game.distance, 0);
  game.jump();
  advance(game, 10);
  game.pause();
  const position = game.distance;
  advance(game, 80);
  assert.equal(game.distance, position);
  game.jump();
  advance(game, 1);
  assert.ok(game.distance > position);
});

test("clearing a rock scores once, missing ends the run and retry resets the score", () => {
  const game = new Runner();
  game.jump();
  advance(game, 90);
  game.jump();
  advance(game, 40);
  assert.equal(game.score, 1);
  assert.equal(game.phase, "running");
  advance(game, 220);
  assert.equal(game.phase, "over");
  assert.equal(game.score, 1);
  game.jump();
  assert.equal(game.score, 0);
  assert.equal(game.phase, "running");
});

test("glide scores a cleared gate once, detects collisions and retries in glide mode", () => {
  const game = new Runner("glide");
  game.jump();
  game.height=game.gate;
  game.rock=16.5;
  advance(game,2);
  assert.equal(game.score,1);
  game.rock=30;
  game.height=5;
  advance(game,1);
  assert.equal(game.phase,"over");
  game.jump();
  assert.equal(game.mode,"glide");
  assert.equal(game.score,0);
  advance(game,100);
  assert.equal(game.phase,"over");
});
