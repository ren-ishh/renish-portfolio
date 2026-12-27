import test from "node:test";
import assert from "node:assert/strict";
import { commandFor, complete, commands } from "../src/components/terminal/commands.ts";

test("terminal recognizes built-in commands, navigation and aliases", () => {
  for (const command of commands) assert.equal(commandFor(command), command);
  assert.equal(commandFor("  CD   Projects/  "), "projects");
  assert.equal(commandFor("ls"), "help");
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
