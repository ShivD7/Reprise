export const Button = {
  Left: 1 << 0,
  Right: 1 << 1,
  Up: 1 << 2,
  Down: 1 << 3,
} as const;

type Position = Readonly<{ x: number; y: number }>;

export type State = Readonly<{
  tick: number;
  p1: Position;
  p2: Position;
}>;

function move(position: Position, buttons: number): Position {
  const held = (flag: number) => Number((buttons & flag) !== 0);

  return {
    x: position.x + held(Button.Right) - held(Button.Left),
    y: position.y + held(Button.Down) - held(Button.Up),
  };
}

// Both players read the same snapshot. The caller owns the clock.
export function step(state: State, inputP1: number, inputP2: number): State {
  return {
    tick: state.tick + 1,
    p1: move(state.p1, inputP1),
    p2: move(state.p2, inputP2),
  };
}
