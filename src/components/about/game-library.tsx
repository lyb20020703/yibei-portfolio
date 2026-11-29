"use client";

import { useState } from "react";
import { useLanguage } from "@/context/language-context";

const games = [
  {
    zh: "星露谷", en: "Stardew Valley", genre: "simulation", app: 413150,
    description: { zh: "季节循环与多线成长构成扎实的经营节奏，村民关系让农场之外的日常也有了情感重量。", en: "Seasonal cycles and parallel progression create a satisfying management rhythm, while relationships give everyday life beyond the farm emotional weight." }
  },
  {
    zh: "胡闹厨房", en: "Overcooked!", genre: "coop", app: 448510,
    description: { zh: "用极简操作与不断变化的空间制造协作压力，分工、沟通与失误共同构成核心乐趣。", en: "Simple controls and shifting spaces create pressure to cooperate; dividing tasks, communicating, and making mistakes become the heart of the fun." }
  },
  {
    zh: "泰拉瑞亚", en: "Terraria", genre: "sandbox", app: 105600,
    description: { zh: "探索、装备构筑与 Boss 挑战形成层层递进的成长循环，兼具沙盒自由度与明确的冒险目标。", en: "Exploration, equipment builds, and boss encounters form a layered progression loop, balancing sandbox freedom with clear adventure goals." }
  },
  {
    zh: "文明 VI", en: "Civilization VI", genre: "strategy", app: 289070,
    description: { zh: "区域规划将地理条件转化为长期策略，多种胜利路径让每一次资源取舍都牵动全局。", en: "District planning turns geography into long-term strategy, while multiple victory paths make each resource trade-off matter across the empire." }
  },
  {
    zh: "王者荣耀", en: "Honor of Kings", genre: "competitive", app: null, cover: "/assets/profile/games/honor-poster.jpg",
    description: { zh: "英雄分工、技能反馈与地图资源形成紧凑的竞技节奏，个人操作与团队决策相互制约。", en: "Hero roles, ability feedback, and map resources create a tight competitive rhythm where individual execution and team decisions depend on one another." }
  },
  {
    zh: "和平精英", en: "Game for Peace", genre: "competitive", app: null, cover: "/assets/profile/games/peace-poster-v2.jpg",
    description: { zh: "缩圈机制持续压缩决策空间，信息判断、路线选择与队伍协作共同塑造对局的紧张感。", en: "The shrinking play zone steadily compresses decision space, building tension through reading information, choosing routes, and coordinating a squad." }
  },
  {
    zh: "代号鸢", en: "Ashes of the Kingdom", genre: "narrative", app: null, cover: "/assets/profile/games/kite-poster.png",
    description: { zh: "以人物塑造与 Live2D 演出建立情感连接，将乱世叙事、角色关系与卡牌养成结合。", en: "Character writing and Live2D performances build emotional connections, bringing together historical drama, relationships, and card progression." }
  },
  {
    zh: "桃源深处有人家", en: "Return to the Countryside", genre: "simulation", app: null, cover: "/assets/profile/games/taoyuan-poster.jpg",
    description: { zh: "青绿山水美术与低压经营节奏相互呼应，通过生产、营造与人物故事构建田园生活感。", en: "Blue-green landscape art complements a low-pressure management rhythm, with production, building, and character stories creating a sense of pastoral life." }
  },
  {
    zh: "Spiritfarer", en: "Spiritfarer", genre: "simulation", app: 972660,
    description: { zh: "将照料与告别融入经营循环，让资源管理承载情感叙事；手绘美术与细腻动作赋予角色温度。", en: "Care and farewell are woven into the management loop, making resource management carry emotional storytelling; hand-drawn art and expressive animation give the characters warmth." }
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
          <li key={game.en} className="about-game group min-w-0">
            <div className="about-game-cover relative aspect-[2/3] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:-translate-y-1">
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
