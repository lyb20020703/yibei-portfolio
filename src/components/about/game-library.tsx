"use client";

import { useState } from "react";
import { useLanguage } from "@/context/language-context";

const games = [
  {
    zh: "星露谷", en: "Stardew Valley", genre: "simulation", app: 413150,
    description: { zh: "一款在耕种、探索与小镇生活中经营农场的模拟游戏。", en: "A farming sim about growing crops, exploring, and finding your place in a small town." }
  },
  {
    zh: "胡闹厨房", en: "Overcooked!", genre: "coop", app: 448510,
    description: { zh: "一款在手忙脚乱的厨房里协作烹饪的多人游戏。", en: "A co-op cooking game about teamwork in wonderfully chaotic kitchens." }
  },
  {
    zh: "泰拉瑞亚", en: "Terraria", genre: "sandbox", app: 105600,
    description: { zh: "一款自由挖掘、建造与战斗的 2D 沙盒冒险游戏。", en: "A 2D sandbox adventure about digging, building, and battling at your own pace." }
  },
  {
    zh: "文明 VI", en: "Civilization VI", genre: "strategy", app: 289070,
    description: { zh: "一款带领文明从远古走向未来的回合制策略游戏。", en: "A turn-based strategy game about guiding a civilization from antiquity into the future." }
  },
  {
    zh: "王者荣耀", en: "Honor of Kings", genre: "competitive", app: null, cover: "/assets/profile/games/honor-poster.jpg",
    description: { zh: "一款以英雄操作与团队配合为核心的 5V5 竞技游戏。", en: "A 5v5 competitive game built around hero mastery and team coordination." }
  },
  {
    zh: "和平精英", en: "Game for Peace", genre: "competitive", app: null, cover: "/assets/profile/games/peace-poster-v2.jpg",
    description: { zh: "一款在搜集物资与战术协作中争取生存的射击游戏。", en: "A tactical shooter about scavenging supplies, coordinating with teammates, and surviving." }
  },
  {
    zh: "代号鸢", en: "Ashes of the Kingdom", genre: "narrative", app: null, cover: "/assets/profile/games/kite-poster.png",
    description: { zh: "一款在乱世中展开情报探索与人物羁绊的剧情卡牌游戏。", en: "A story-driven card game about gathering intelligence and forging bonds in a turbulent era." }
  },
  {
    zh: "桃源深处有人家", en: "Return to the Countryside", genre: "simulation", app: null, cover: "/assets/profile/games/taoyuan-poster.jpg",
    description: { zh: "一款在青绿山水间耕种、营造与生活的田园经营游戏。", en: "A pastoral management game about farming, building, and living among misty green mountains." }
  },
  {
    zh: "Spiritfarer", en: "Spiritfarer", genre: "simulation", app: 972660,
    description: { zh: "一款关于死亡的休闲管理游戏。", en: "A cozy management game about dying." }
  }
];

const genres = [
  { id: "all", zh: "全部", en: "All" },
  { id: "simulation", zh: "模拟经营", en: "Simulation" },
  { id: "coop", zh: "合作", en: "Co-op" },
  { id: "sandbox", zh: "沙盒", en: "Sandbox" },
  { id: "strategy", zh: "策略", en: "Strategy" },
  { id: "competitive", zh: "竞技", en: "Competitive" },
  { id: "narrative", zh: "剧情", en: "Narrative" }
];

export function GameLibrary() {
  const { locale } = useLanguage();
  const [genre, setGenre] = useState("all");
  const [cardSize, setCardSize] = useState(210);
  const [failed, setFailed] = useState<string[]>([]);
  const visible = games.filter((game) => genre === "all" || game.genre === genre);

  return (
    <section id="game-library" className="mt-28 scroll-mt-32" aria-labelledby="game-library-title">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2 id="game-library-title" className="text-2xl font-medium text-white sm:text-3xl">
          {locale === "zh" ? "游戏库" : "Game Library"}
          <span className="ml-3 text-base font-normal tabular-nums text-white/40">{games.length}</span>
        </h2>
        <label className="ml-auto flex min-h-10 items-center gap-3 text-xs text-white/45">
          <span>{locale === "zh" ? "卡片大小" : "Card size"}</span>
          <span aria-hidden="true">−</span>
          <input type="range" min="130" max="300" step="10" value={cardSize}
            onChange={(event) => setCardSize(Number(event.target.value))}
            aria-label={locale === "zh" ? "游戏卡片大小" : "Game card size"}
            className="game-card-size h-6 w-36 cursor-pointer" />
          <span aria-hidden="true">+</span>
        </label>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" aria-label={locale === "zh" ? "游戏类型" : "Game genres"}>
        {genres.map((entry) => (
          <button key={entry.id} type="button" aria-pressed={genre === entry.id} onClick={() => setGenre(entry.id)}
            className={`focus-ring rounded-lg border px-3 py-2 text-xs transition-colors ${genre === entry.id ? "border-glow/50 bg-glow/10 text-white" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"}`}>
            {entry[locale]}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-x-5 gap-y-8"
        style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${cardSize}px), 1fr))` }}>
        {visible.map((game) => (
          <li key={game.en} className="group min-w-0">
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:-translate-y-1">
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="text-xs uppercase text-glow/70">{genres.find((entry) => entry.id === game.genre)?.[locale]}</span>
                <span className="mt-3 text-xl font-medium leading-relaxed text-white">{game[locale]}</span>
              </div>
              {(game.cover || game.app) && !failed.includes(game.en) && (
                // Store artwork is decorative; the game name is available below.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={game.cover ?? `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.app}/library_600x900.jpg`}
                  alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover"
                  onError={() => setFailed((current) => [...current, game.en])} />
              )}
            </div>
            <h3 className="mt-3 text-sm font-medium text-white/85">{game[locale]}</h3>
            {game.description && <p className="mt-1 text-xs leading-6 text-white/45">{game.description[locale]}</p>}
          </li>
        ))}
      </ul>
      {!visible.length && <p role="status" className="py-16 text-center text-sm text-white/50">{locale === "zh" ? "没有找到相关游戏" : "No games found"}</p>}
    </section>
  );
}
