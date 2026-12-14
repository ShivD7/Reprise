import assert from "node:assert/strict";
import test from "node:test";
import { Button, step } from "../src/sim/step.ts";

const start = Object.freeze({
  tick: 7,
  p1: Object.freeze({ x: -3, y: 0 }),
  p2: Object.freeze({ x: 3, y: 0 }),
});

test("idle input advances the tick without moving either player", () => {
  assert.deepEqual(step(start, 0, 0), { ...start, tick: 8 });
});

test("both players move independently from the same frozen snapshot", () => {
  const next = step(start, Button.Right | Button.Up, Button.Left | Button.Down);
  assert.deepEqual(next, {
    tick: 8,
    p1: { x: -2, y: -1 },
    p2: { x: 2, y: 1 },
  });
});

test("opposite directions cancel only on their own axis", () => {
  const next = step(
    start,
    Button.Left | Button.Right | Button.Down,
    Button.Up | Button.Down | Button.Left,
  );
  assert.deepEqual(next.p1, { x: -3, y: 1 });
  assert.deepEqual(next.p2, { x: 2, y: 0 });
});
