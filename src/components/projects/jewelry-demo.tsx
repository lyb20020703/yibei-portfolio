import { useState, useEffect, useRef } from "react";
import { fresh, play, tile, hit, rates, base, type Action } from "./seven-days";

const root = "/assets/games/billionaire/sticker/";
const money = (n: number) => n.toLocaleString("en-US");
const btn =
  "rounded-full bg-[#ffca29] px-5 py-3 font-bold shadow-[0_4px_0_#ed6415] transition hover:-translate-y-0.5 disabled:opacity-50";

function Spinner({ stop, zh }: { stop: (n: number) => void; zh: boolean }) {
  const pointer = useRef<HTMLSpanElement>(null);
  const current = useRef(1);
  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    function swing(time: number) {
      const pos = 1 - Math.abs((((time - start) / 1350) % 2) - 1);
      current.current = Math.min(6, 1 + Math.floor(pos * 6));
      if (pointer.current) pointer.current.style.left = pos * 100 + "%";
      frame = requestAnimationFrame(swing);
    }
    frame = requestAnimationFrame(swing);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <button
      className="relative mt-6 w-full max-w-lg rounded-2xl bg-white pt-3 pb-2 font-bold shadow-md"
      onClick={() => stop(current.current)}
    >
      <span
        ref={pointer}
        className="absolute -top-5 -translate-x-1/2 text-3xl text-red-600"
      >
        ▼
      </span>
      <span className="grid grid-cols-6 text-xl">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
      <span className="text-sm">{zh ? "停针出发" : "Stop to move"}</span>
    </button>
  );
}

export function JewelryDemo({ zh }: { zh: boolean }) {
  const [g, set] = useState(fresh);
  const t = (a: string, b: string) => (zh ? a : b);
  const names = zh
    ? [
        "奶茶",
        "盲盒",
        "名牌包",
        "短视频",
        "种草",
        "信用卡",
        "腕表",
        "超跑",
        "彩票",
      ]
    : [
        "Tea",
        "Box",
        "Bag",
        "Video",
        "Wishlist",
        "Credit",
        "Watch",
        "Car",
        "Lottery",
      ];
  const tiles = zh
    ? [
        "奶茶店",
        "珠宝店",
        "彩票店",
        "豪车店",
        "游艇店",
        "火箭公司",
        "欠条商店",
        "休息",
        "奖励",
        "事件",
      ]
    : [
        "Tea",
        "Jewelry",
        "Lottery",
        "Cars",
        "Yachts",
        "Rockets",
        "Shop",
        "Rest",
        "Gift",
        "Event",
      ];
  const perks = zh
    ? ["消费 +20%", "每回合多抽一张", "进店 +20 HP", "每日多走一次"]
    : ["Spend +20%", "Draw one more", "Enter +20 HP", "Extra daily move"];
  const end = zh
    ? ["理性消费者", "普通败家人", "负债新秀", "败家大师", "亿万负喵"]
    : [
        "Rational shopper",
        "Spender",
        "Debt rookie",
        "Master spender",
        "Billionaire debtor",
      ];
  const s = g.screen,
    shop = tile(g.pos),
    battle = s === "battle";
  const step = (a: Action, n = 0) => {
    set((previous) => (previous === g ? play(g, a, n) : previous));
    const sound = new Audio(
      root + (a === "pay" || a === "buy" ? "Coin" : "Card") + ".wav",
    );
    sound.volume = 0.25;
    void sound.play().catch(() => {});
  };
  const command = (a: Action, title: string, n = 0, disabled = false) => (
    <button
      key={a + n}
      disabled={disabled}
      className={btn}
      onClick={() => step(a, n)}
    >
      {title}
    </button>
  );
  function card(id: number, i: number, placed = false) {
    const k = id % 10,
      extra = k >= 6,
      icon = extra ? k - 3 : k,
      cols = extra ? 4 : 3;
    const amount =
      k === 5
        ? "×2"
        : k === 3 || k === 4
          ? "+" + base[k] + " HP"
          : k === 8
            ? "0–800k"
            : k === 1
              ? "60–90k"
              : money(base[k]);
    return (
      <button
        key={i}
        disabled={
          !placed && id !== 5 && g.slots.filter((x) => x !== 5).length >= 3
        }
        onClick={() => step(placed ? "undo" : "slot", i)}
        className="w-[22%] max-w-[104px] rounded-xl border-4 border-white p-1 text-[11px] font-bold transition hover:-translate-y-1 disabled:opacity-50 sm:text-sm"
        style={{ backgroundColor: k >= 3 && k <= 5 ? "#93d4ff" : "#ffcf54" }}
      >
        <span
          className="block aspect-square"
          style={{
            backgroundImage:
              "url(" + root + (extra ? "Extras" : "StarterIcons") + ".png)",
            backgroundSize: extra ? "400% 400%" : "300% 200%",
            backgroundPosition:
              ((icon % cols) * 100) / (cols - 1) +
              "% " +
              (Math.floor(icon / cols) * 100) / (extra ? 3 : 1) +
              "%",
          }}
        />
        {names[k]}
        {id >= 10 ? "+" : ""}
        <span className="block rounded-full bg-white text-[10px] sm:text-xs">
          {amount}
        </span>
      </button>
    );
  }
  const balance = t("余额", "Balance") + " ¥" + money(g.cash);
  const next = t("继续", "Continue");
  return (
    <section className="mx-auto my-12 max-w-4xl px-3 text-center text-[#32190d]">
      <h2 className="text-2xl font-bold">
        {t("七天花光一亿 · 网页试玩", "Spend ¥100 million in seven days")}
      </h2>
      <p className="my-4 text-sm">
        {t(
          "七天网页版，精简卡池和事件。点击停针，走到店铺消费。日末未用欠条自动抵扣余额，负债越多越好。",
          "Seven-day web adaptation with fewer cards and events. Stop the pointer to visit shops. Unused IOUs reduce your balance each night. More debt wins.",
        )}
      </p>
      <div className="overflow-hidden rounded-2xl bg-[#ffe9cc] pb-6">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 bg-[#ffca29] p-3 text-sm font-bold">
          <span>DAY {g.day}/7</span>
          <span>{balance}</span>
          <span>HP {g.energy}/150</span>
          <span>
            {t("欠条", "IOUs")} {money(g.iou)}
          </span>
        </div>
        <div
          className="aspect-[5/1] bg-cover"
          style={{
            backgroundImage:
              "url(" +
              root +
              (battle ? "sticker-venue" + shop : "map") +
              ".png)",
            backgroundPosition: battle ? "center 24%" : "center 37%",
          }}
        />
        <div className="space-y-4 px-3 pt-4" aria-live="polite">
          {s === "map" && (
            <>
              <b>
                {t("位置", "Position")} {g.pos} · {t("剩余行动", "Moves left")}{" "}
                {g.rolls}
              </b>
              <p>
                {!g.energy
                  ? t(
                      "先去休息或事件恢复消费力",
                      "Recover at rest or event tiles",
                    )
                  : g.miss >= 4
                    ? t("下一店双倍订单！", "Double order next shop!")
                    : t("未来六格", "Next six stops")}
              </p>
              <div className="mx-auto grid max-w-lg grid-cols-6 gap-1">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className={
                      "rounded-lg py-3 text-xs font-bold " +
                      (tile(g.pos + n) < 6 ? "bg-[#ffcb32]" : "bg-white")
                    }
                  >
                    +{n}
                    <br />
                    {tiles[tile(g.pos + n)]}
                  </div>
                ))}
              </div>
              <Spinner zh={zh} stop={(n) => step("stop", n)} />
            </>
          )}
          {battle && (
            <>
              <b>
                {tiles[shop]} ×{rates[shop] * g.bonus} · {t("回合", "Turn")}{" "}
                {g.round} ·{" "}
                {g.round % 3 === 0 ? t("大招", "Special") : t("下招", "Next")} −
                {hit(g)} HP
              </b>
              <div
                className="rounded-full py-1 font-bold"
                style={{
                  backgroundImage:
                    "linear-gradient(to right,#ff9857 " +
                    Math.min(100, (g.spent / g.target) * 100) +
                    "%,white 0)",
                }}
              >
                {money(g.spent)} / {money(g.target)}
              </div>
              <p className="text-sm">
                {t(
                  "点击选牌，再点退回。三张行动牌依次结算，信用卡另占一格，翻倍首笔。种草让下一笔 ×1.3。",
                  "Tap to play or return up to three actions. Credit doubles the first purchase. Wishlist boosts the next by 30%.",
                )}
              </p>
              <div className="flex min-h-20 items-center justify-center gap-1 rounded-xl bg-[#ebc399] py-2">
                {g.slots.map((id, i) => card(id, i, true))}
                {!g.slots.length && t("从下方选牌", "Choose cards below")}
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {command("pay", t("开始消费", "Spend"), 0, !g.slots.length)}
                {command(
                  "redraw",
                  t("重抽", "Redraw"),
                  0,
                  !g.redraw || !g.hand.length,
                )}
              </div>
              <div className="flex flex-wrap justify-center gap-1">
                {g.hand.map((id, i) => card(id, i))}
              </div>
            </>
          )}
          {s === "shop" && (
            <>
              <b>
                {tiles[6]} · {t("牌组", "Deck")} {g.deck.length}
              </b>
              <p>
                {t(
                  "20万随机获得腕表、超跑或彩票。每天可花10万改造一张牌。",
                  "Buy a random watch, car or lottery ticket for 200k. Upgrade one card per day for 100k.",
                )}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {command("buy", t("买牌", "Buy"), 0, g.iou < 200000)}
                {[0, 3, 2].map((id, i) =>
                  command(
                    "upgrade",
                    names[id] +
                      "+ · " +
                      [
                        t("下笔 ×1.5", "Next ×1.5"),
                        t("减伤一半", "Half damage"),
                        "HP ≥100 ×2",
                      ][i],
                    id,
                    g.iou < 100000 ||
                      g.day === g.upgradeDay ||
                      !g.deck.includes(id),
                  ),
                )}
              </div>
              {command("next", t("离开商店", "Leave"))}
            </>
          )}
          {s === "perk" && (
            <>
              <b>{t("选择一项本局加成", "Pick a perk")}</b>
              <div className="flex flex-wrap justify-center gap-3">
                {perks.map((p, i) =>
                  g.buffs.includes(i) ? null : command("perk", p, i),
                )}
              </div>
            </>
          )}
          {s === "event" && (
            <div className="flex flex-wrap justify-center gap-3">
              {command("event", t("获得高级卡", "Premium card"))}
              {command("event", "+30 HP", 1)}
            </div>
          )}
          {s === "ending" ? (
            <>
              <h3 className="text-2xl font-bold">
                {
                  end[
                    g.cash > 5e7
                      ? 0
                      : g.cash > 0
                        ? 1
                        : g.cash > -1e7
                          ? 2
                          : g.cash > -5e7
                            ? 3
                            : 4
                  ]
                }
              </h3>
              <p>
                {balance} · {t("胜场", "Wins")} {g.wins} ·{" "}
                {t("今日抵扣", "IOUs settled")} {money(g.paid)}
              </p>
              <button className={btn} onClick={() => set(fresh())}>
                {t("再来一局", "Restart")}
              </button>
            </>
          ) : (
            ["result", "night", "blocked", "rest", "gift"].includes(s) && (
              <>
                <p className="font-bold">
                  {s === "result"
                    ? (g.won
                        ? t("挑战成功", "Cleared")
                        : t("消费力耗尽", "Out of energy")) +
                      " · ¥" +
                      money(g.spent)
                    : s === "night"
                      ? t("日结抵扣", "IOUs settled") + " ¥" + money(g.paid)
                      : s === "gift"
                        ? "+ " + names[g.gift]
                        : s === "rest"
                          ? t("休息恢复消费力", "Rested")
                          : t("消费力不足，无法进店", "No energy to enter")}
                </p>
                {command("next", next)}
              </>
            )
          )}
          {!!g.buffs.length && (
            <p className="text-sm">
              {g.buffs.map((i) => perks[i]).join(" · ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
