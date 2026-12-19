# Reprise

Reprise is a two-player arena game in development. The goal is to dash into your opponent and knock them out of the ring. The engineering question is how to make that dash feel immediate when the other player's input arrives late.

**Current status** — The TypeScript simulation advances two players by one tick. It runs headlessly. The arena, dashes, rendering and networking are still ahead.

## Run the tests

From the repository root with Node.js 24, run

```sh
node --test tests/step.test.ts
```

No package installation is required. The tests cover idle ticks, simultaneous movement from a frozen state and opposing directions.

## One tick

[The simulation](src/sim/step.ts) takes the current state and one button mask per player. Each direction has its own bit, so a player can hold two directions at once.

```ts
import { Button, step } from "./src/sim/step.ts";

const start = { tick: 7, p1: { x: -3, y: 0 }, p2: { x: 3, y: 0 } };
const next = step(start, Button.Right | Button.Up, Button.Left);
// tick 8 — P1 is at (-2, -1) and P2 is at (2, 0)
```

Each active axis moves one integer unit per tick. Up decreases y. Opposite buttons cancel. Both players read the same starting state and the function returns a new state, leaving the original available for replay.

## Why keep old states?

Imagine that at tick 100 the other player's input is missing. Your client predicts they kept moving right. Four ticks later you learn they actually moved left. With rollback, the client restores the state from just before tick 100 and runs ticks 100–103 again with the corrected input. The result should match a game where the input arrived on time.

## Roadmap

1. Finish the local simulation with dashes, collisions and scoring. Replay a recorded match twice and compare states after every tick.
2. Save snapshots and track local, predicted and confirmed inputs. Test corrections under simulated delay and jitter.
3. Connect two Canvas clients through a Go WebSocket relay. Compare rollback and input delay using the same recorded match and network conditions.

## Learning guide

Trace a two-player tick and learn how to check a corrected replay against an on-time match. See [AGENTS.md](AGENTS.md) for guided exercises and debugging tips.
