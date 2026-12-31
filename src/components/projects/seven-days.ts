export const stores = [
  3, 7, 11, 15, 19, 24, 29, 34, 39, 45, 52, 59, 66, 74, 84, 96, 108, 120, 132,
  144,
];
const types = [0, 0, 1, 0, 1, 2, 1, 2, 3, 3, 2, 4, 3, 4, 5, 5, 4, 5, 4, 5];
const targets = [150000, 500000, 1200000, 3000000, 7500000, 14000000];
const rewards = [100000, 300000, 800000, 1800000, 3000000, 5000000];
export const rates = [1, 1.3, 1.8, 2.5, 3.6, 5];
export const base = [30000, 60000, 120000, 15, 20, 0, 200000, 500000, 800000];
export const tile = (p: number) =>
  stores.includes(p)
    ? types[stores.indexOf(p)]
    : p % 7 === 0
      ? 6
      : p % 5 === 0
        ? 7
        : p % 4 === 0
          ? 8
          : 9;
export function fresh() {
  return {
    day: 1,
    energy: 100,
    rolls: 4,
    pos: 0,
    cash: 100000000,
    iou: 0,
    wins: 0,
    miss: 0,
    upgradeDay: 0,
    deck: [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 5],
    buffs: [] as number[],
    screen: "map",
    bonus: 1,
    spent: 0,
    target: 0,
    round: 1,
    hand: [] as number[],
    pile: [] as number[],
    discard: [] as number[],
    slots: [] as number[],
    redraw: true,
    penalty: 1,
    won: false,
    gift: 0,
    paid: 0,
  };
}
export type Run = ReturnType<typeof fresh>;
function draw(g: Run, n: number) {
  while (n-- && g.hand.length < 8) {
    if (!g.pile.length) g.pile = g.discard.splice(0);
    if (!g.pile.length) break;
    g.hand.push(...g.pile.splice(Math.floor(Math.random() * g.pile.length), 1));
  }
}
function leave(g: Run) {
  g.screen = "map";
  if (g.rolls === 0) {
    g.paid = g.iou;
    g.cash -= g.iou;
    g.iou = 0;
    g.screen = g.day === 7 ? "ending" : "night";
  }
}
function heal(g: Run, n: number) {
  g.energy = Math.min(150, g.energy + n);
}
function deal(g: Run) {
  draw(g, g.buffs.includes(1) ? 3 : 2);
}
export function hit(g: Run) {
  const i = tile(g.pos);
  return Math.floor(
    (g.round % 3 === 0 ? [15, 25, 30, 25, 35, 50] : [8, 12, 10, 18, 22, 30])[
      i
    ] * (g.slots.includes(13) ? 0.5 : 1),
  );
}
function pay(g: Run) {
  let credit = g.slots.includes(5),
    tea = false,
    boost = false;
  const i = tile(g.pos),
    damage = hit(g);
  for (const id of g.slots) {
    const k = id % 10;
    if (k === 5) continue;
    if (k === 3 || k === 4) {
      heal(g, base[k]);
      if (k === 4) boost = true;
      continue;
    }
    const amount =
      k === 8
        ? Math.floor(Math.random() * 800001)
        : base[k] + (k === 1 && Math.random() < 0.5 ? 30000 : 0);
    g.spent += Math.round(
      amount *
        rates[i] *
        g.bonus *
        g.penalty *
        (credit ? 2 : 1) *
        (tea ? 1.5 : 1) *
        (boost ? 1.3 : 1) *
        (id === 12 && g.energy >= 100 ? 2 : 1) *
        (g.buffs.includes(0) ? 1.2 : 1) *
        (g.energy > 50 ? 1 : g.energy > 25 ? 0.7 : 0.5),
    );
    tea = id === 10;
    credit = boost = false;
  }
  g.discard.push(...g.slots.splice(0));
  g.won = g.spent >= g.target;
  if (!g.won) g.energy = Math.max(0, g.energy - damage);
  if (g.won || !g.energy) {
    g.cash -= g.spent;
    if (g.won) {
      g.wins++;
      g.iou += rewards[i] * g.bonus;
    }
    g.screen = "result";
    return;
  }
  const big = g.round % 3 === 0;
  g.penalty = big && i === 1 ? 0.8 : big && i === 3 ? 1.5 : 1;
  if ((i === 2 && !big) || (i === 4 && big))
    g.discard.push(...g.hand.splice(0, i === 2 ? 1 : 2));
  g.round++;
  deal(g);
}
export type Action =
  | "stop"
  | "next"
  | "buy"
  | "upgrade"
  | "perk"
  | "slot"
  | "undo"
  | "redraw"
  | "pay"
  | "event";
export function play(state: Run, a: Action, x = 0) {
  const g = structuredClone(state);
  switch (g.screen) {
    case "map": {
      if (a !== "stop" || x < 1 || x > 6) return state;
      g.pos += x;
      g.rolls--;
      g.won = false;
      const i = tile(g.pos);
      if (i < 6) {
        if (!g.energy) {
          g.screen = "blocked";
          break;
        }
        g.bonus = g.miss >= 4 ? 2 : 1;
        g.miss = 0;
        g.target = targets[i] * g.bonus;
        g.screen = "battle";
        g.hand = [];
        g.pile = [...g.deck];
        g.discard = [];
        g.slots = [];
        g.round = 1;
        g.spent = 0;
        g.redraw = true;
        g.penalty = 1;
        if (g.buffs.includes(2)) heal(g, 20);
        deal(g);
      } else {
        g.miss++;
        if (i === 6) g.screen = "shop";
        if (i === 7) {
          heal(g, 30);
          g.screen = "rest";
        }
        if (i === 8) {
          g.gift = 6 + Math.floor(Math.random() * 3);
          g.deck.push(g.gift);
          g.screen = "gift";
        }
        if (i === 9) g.screen = "event";
      }
      break;
    }
    case "battle": {
      if (
        a === "slot" &&
        g.hand[x] != null &&
        (g.hand[x] === 5
          ? !g.slots.includes(5)
          : g.slots.filter((id) => id !== 5).length < 3)
      )
        g.slots.push(...g.hand.splice(x, 1));
      if (a === "undo") g.hand.push(...g.slots.splice(x, 1));
      if (a === "redraw" && g.redraw && g.hand.length) {
        const old = g.hand.splice(0);
        draw(g, old.length);
        g.discard.push(...old);
        draw(g, old.length - g.hand.length);
        g.redraw = false;
      }
      if (a === "pay" && g.slots.length) pay(g);
      break;
    }
    case "shop":
      if (a === "buy" && g.iou >= 200000) {
        g.iou -= 200000;
        g.deck.push(6 + Math.floor(Math.random() * 3));
      }
      if (
        a === "upgrade" &&
        g.day !== g.upgradeDay &&
        g.iou >= 100000 &&
        g.deck.includes(x) &&
        [0, 2, 3].includes(x)
      ) {
        g.upgradeDay = g.day;
        g.iou -= 100000;
        g.deck[g.deck.indexOf(x)] += 10;
      }
      if (a === "next") {
        if (g.won && g.buffs.length < 4) g.screen = "perk";
        else leave(g);
      }
      break;
    case "perk":
      if (a === "perk" && !g.buffs.includes(x)) {
        g.buffs.push(x);
        leave(g);
      }
      break;
    case "night":
      if (a === "next") {
        g.day++;
        g.rolls = g.buffs.includes(3) ? 5 : 4;
        g.screen = "map";
      }
      break;
    case "event":
      if (a === "event") {
        if (x) heal(g, 30);
        else g.deck.push(6 + Math.floor(Math.random() * 3));
        leave(g);
      }
      break;
    case "ending":
      return state;
    default:
      if (a === "next") {
        if (g.screen === "result" && g.won) g.screen = "shop";
        else leave(g);
      }
  }
  return g;
}
