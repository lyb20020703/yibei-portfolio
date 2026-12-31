// node tests/seven-days.mjs (Node 24+)
import { fresh, play, tile } from "../src/components/projects/seven-days.ts";
import assert from "node:assert/strict";
let seed = 1984;
Math.random = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
let cleared = 0;
const seen = new Set();
for (let i = 0; i < 500; i++) {
  let g = fresh(),
    steps = 0,
    nights = 0;
  const go = (a, x) => {
    g = play(g, a, x);
    assert(g.energy >= 0 && g.energy <= 150 && g.iou >= 0 && g.rolls >= 0);
  };
  while (g.screen !== "ending") {
    assert(++steps < 2000, g.screen);
    seen.add(g.screen);
    switch (g.screen) {
      case "map": {
        const route = [6, 5, 4, 3, 2, 1];
        go(
          "stop",
          Math.random() < i / 500
            ? route.find((n) => tile(g.pos + n) < 6) || 6
            : 1 + Math.floor(Math.random() * 6),
        );
        break;
      }
      case "battle":
        if (g.redraw && !g.hand.some((c) => ![3, 4, 5].includes(c % 10)))
          go("redraw");
        if (g.hand.includes(5)) go("slot", g.hand.indexOf(5));
        for (let j = 0; j < 3 && g.hand.length; j++) go("slot", 0);
        assert(g.slots.length > 0);
        go("pay");
        break;
      case "perk":
        go(
          "perk",
          [0, 1, 2, 3].find((k) => !g.buffs.includes(k)),
        );
        break;
      case "event":
        go("event", g.energy < 75 ? 1 : 0);
        break;
      case "shop":
        go("buy");
        go("upgrade", 2);
        go("next");
        break;
      case "night":
        assert.equal(g.iou, 0);
        nights++;
        go("next");
        break;
      default:
        go("next");
    }
  }
  assert.equal(g.day, 7);
  assert.equal(nights, 6);
  assert.equal(g.iou, 0);
  assert.equal(g.rolls, 0);
  if (g.cash <= 0) cleared++;
}
console.log({ cleared, seen });
