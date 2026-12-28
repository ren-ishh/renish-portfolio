import test from "node:test";
import assert from "node:assert/strict";
import { parseCommand, matchingProjects, complete, commands } from "../src/components/terminal/commands.ts";

const commandFor = text => parseCommand(text)?.name ?? null;

test("terminal recognizes built-in commands, navigation and aliases", () => {
  for (const command of commands) assert.equal(commandFor(command), command);
  assert.equal(commandFor("  CD   Projects/  "), "projects");
  assert.equal(commandFor("ls"), "ls");
  assert.equal(commandFor("?"), "help");
  assert.equal(commandFor("HOME"), "clear");
});

test("terminal rejects anything outside the page's command list", () => {
  for (const input of ["", "go", "cd ../", "whoami && theme", "constructor", "projects/extra"]) {
    assert.equal(commandFor(input), null);
  }
});

test("tab completion leaves ambiguous and unrecognized prefixes alone", () => {
  assert.equal(complete("pro"), "projects");
  assert.equal(complete(" EdU"), "education");
  for (const input of ["a", "c", "", "other"]) assert.equal(complete(input), input);
});

test("projects resolve against the feed and complete by slug", () => {
  const projects = [{slug: "TerraVise", title: "TerraVise", tech: ["FastAPI"]}];
  assert.equal(complete("open te", projects), "open TerraVise");
  assert.equal(complete("git log te", projects), "git log TerraVise");
  assert.deepEqual(matchingProjects(projects, "FASTapi"), projects);
  assert.deepEqual(matchingProjects(projects, "../"), []);
  assert.deepEqual(parseCommand("Git log TerraVise"), { name: "git log", argument: "terravise" });
  assert.equal(commandFor("game glide"), "glide");
  assert.equal(commandFor("cd lab"), "lab");
});
