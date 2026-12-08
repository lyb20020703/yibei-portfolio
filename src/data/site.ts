export type Locale = "zh" | "en";

export type LocalizedText = Record<Locale, string>;

// Portfolio page sections, in display order.
export type SectionKey = "ai-product" | "aigc" | "product-design" | "games" | "visual" | "archive";

// Top-level pages in the nav.
export type CategoryKey = "home" | "portfolio" | "about";

// Asset folder under public/assets. Kept separate from `section` so moving
// a project between sections never breaks its image paths.
export type AssetFolder = "games" | "uiux" | "visual" | "ai-films";

export type Project = {
  slug: string;
  category: AssetFolder;
  section: SectionKey;
  hidden?: boolean;
  // Case study not written yet: card shows "整理中" and has no detail page.
  placeholder?: boolean;
  repository?: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  date: string;
  tags: Record<Locale, string[]>;
  excerpt: LocalizedText;
  cover: {
    tone: "cyan" | "green" | "amber" | "violet";
    label: string;
  };
  assets: ProjectAssets;
  meta?: {
    year?: string;
    role?: LocalizedText;
    format?: LocalizedText;
  };
  media?: ProjectMedia;
  playableDemo?: {
    title: LocalizedText;
    subtitle?: LocalizedText;
    url: string;
    actionLabel?: LocalizedText;
    note: LocalizedText;
  };
  theme?: {
    background: string;
    text: string;
    underline?: string;
  };
  detailMode?: "default" | "gallery-only";
  introCue?: { headline: LocalizedText; keywords?: LocalizedText };
  bannerLayout?: "full-image";
  galleryTabs?: {
    showcaseLabel: LocalizedText;
    // Text color of the selected tab; defaults to black on the accent fill.
    activeTextColor?: string;
    researchLabel: LocalizedText;
    researchItems: Array<{
      src: string;
      description?: LocalizedText;
    }>;
  };
  gallery?: Array<{
    title?: LocalizedText;
    cues?: Array<{ headline: LocalizedText; keywords?: LocalizedText }>;
    src?: string;
    images?: string[];
    video?: { src: string; poster: string };
    animatedOverlays?: Array<{ src: string; left: number; top: number; width: number; height: number }>;
    layout?: "stack" | "grid";
    columns?: 2 | 3 | 4;
  }>;
  levelFlow?: {
    title: LocalizedText;
    chapters: Array<{
      title: LocalizedText;
      image: string;
    }>;
    sections: Array<{
      title: LocalizedText;
      mapImage: string;
      nodes: LocalizedText[];
      cards: Array<{
        nodeIndex: number;
        title: LocalizedText;
        description: LocalizedText;
        image: string;
      }>;
    }>;
  };
  details?: {
    intro: LocalizedText;
    sections: Array<{
      title: LocalizedText;
      body: LocalizedText;
      flow?: LocalizedText[];
      streetscape?: { src: string; label: LocalizedText }[];
    }>;
  };
};

export type ProjectAssets = {
  basePath: string;
  cover: string;
  coverImage?: string;
  banner: string;
  bannerImage?: string;
  thumbnails: string;
  gallery: string;
  videos: string;
  gifs: string;
};

export type ProjectMedia = {
  videoEmbed?: {
    provider: "youtube";
    url: string;
    title: LocalizedText;
    aspect?: "wide" | "short";
  };
};

function projectAssets(category: Project["category"], slug: string): ProjectAssets {
  const basePath = `/assets/${category}/${slug}`;

  return {
    basePath,
    cover: `${basePath}/cover`,
    banner: `${basePath}/cover/banner`,
    thumbnails: `${basePath}/thumbnails`,
    gallery: `${basePath}/gallery`,
    videos: `${basePath}/videos`,
    gifs: `${basePath}/videos`
  };
}

function withProjectMedia(assets: ProjectAssets, media: Partial<ProjectAssets>): ProjectAssets {
  return {
    ...assets,
    ...media
  };
}

export type Category = {
  key: CategoryKey;
  label: LocalizedText;
  href: string;
};

export const categories: Category[] = [
  { key: "home", label: { zh: "首页", en: "Home" }, href: "/" },
  { key: "portfolio", label: { zh: "作品集", en: "Portfolio" }, href: "/portfolio" },
  { key: "about", label: { zh: "关于我", en: "About" }, href: "/about" }
];

export type PortfolioSection = {
  key: SectionKey;
  label: LocalizedText;
  // What kind of work sits here, shown under the section title.
  scope: LocalizedText;
  // Secondary sections render as a compact list instead of cards.
  compact?: boolean;
};

export const portfolioSections: PortfolioSection[] = [
  {
    key: "ai-product",
    label: { zh: "AI 产品", en: "AI Product" },
    scope: { zh: "Agent 交互、能力接入、模型平台", en: "Agent interaction, capability onboarding, model platforms" }
  },
  {
    key: "aigc",
    label: { zh: "AIGC 视频", en: "AIGC Video" },
    scope: { zh: "多模型协同的动画短片制作", en: "Animated shorts made with multiple models" }
  },
  {
    key: "product-design",
    label: { zh: "产品与体验设计", en: "Product & Experience Design" },
    scope: { zh: "移动端产品、XR 空间体验、服务设计", en: "Mobile products, XR experiences, service design" }
  },
  {
    key: "games",
    label: { zh: "游戏设计", en: "Game Design" },
    scope: { zh: "叙事与机制", en: "Narrative and mechanics" }
  },
  {
    key: "visual",
    label: { zh: "视觉与品牌", en: "Visual & Brand" },
    scope: { zh: "营销视觉、概念设计、品牌影像", en: "Campaign visuals, concept art, brand film" }
  },
  {
    key: "archive",
    label: { zh: "往期项目", en: "Earlier Work" },
    scope: { zh: "前 AI 时代的项目", en: "Pre-AI projects" },
    compact: true
  }
];

export const siteCopy = {
  nav: {
    language: { zh: "语言", en: "Language" },
    openMenu: { zh: "打开项目目录", en: "Open project menu" }
  },
  hero: {
    kicker: { zh: "AIGC Product Manager", en: "AIGC Product Manager" },
    title: {
      zh: "Hi, I'm Yibei",
      en: "Hi, I'm Yibei"
    },
    statement: {
      zh: "欢迎来到我的作品集网站。",
      en: "Welcome to my portfolio."
    }
  },
  project: {
    placeholder: { zh: "整理中", en: "In progress" },
    projects: { zh: "个项目", en: "projects" },
    overseasNote: {
      zh: "视频托管于海外平台，若加载缓慢，请尝试科学上网。",
      en: "This video is hosted overseas. If it loads slowly, try a network with international access."
    }
  },
  about: {
    email: "lyb20020703@sjtu.edu.cn"
  }
};

const modelhubPages = (...pages: number[]) =>
  pages.map((page) => `/assets/uiux/modelhub/pages/page-${String(page).padStart(2, "0")}.jpg`);

const gamepilotPages = (...pages: number[]) =>
  pages.map((page) => `/assets/uiux/gamepilot/pages/page-${String(page).padStart(2, "0")}.jpg`);

export const projects: Project[] = [
  {
    slug: "gamepilot",
    category: "uiux",
    section: "ai-product",
    title: { zh: "GamePilot", en: "GamePilot" },
    date: "2026.10",
    tags: {
      zh: ["腾讯实习", "Chat Agent", "Model Hub"],
      en: ["Tencent internship", "Chat Agent", "Model Hub"]
    },
    excerpt: {
      zh: "AI 游戏资产生成平台的 Chat Agent 改版。用右侧资产抽屉替代预览弹窗，让用户边看图边提需求；用 Outputs 和行内标签找回、引用旧版本；把 AI 修图改成在画面上打点评论。",
      en: "A Chat Agent redesign for an AI game-asset platform. A right-side asset drawer replaces the preview modal so users can keep talking while they look; Outputs and inline tags bring back earlier versions; AI retouch becomes point comments placed on the image."
    },
    cover: { tone: "violet", label: "GamePilot" },
    assets: withProjectMedia(projectAssets("uiux", "gamepilot"), {
      coverImage: "/assets/uiux/gamepilot/cover/gamepilot-card.jpg",
      bannerImage: "/assets/uiux/gamepilot/cover/gamepilot-card.jpg"
    }),
    meta: {
      role: { zh: "AI 产品经理实习生，独立负责本次改版", en: "AI Product Manager Intern, sole owner of this redesign" }
    },
    bannerLayout: "full-image",
    theme: { background: "#F7F7FC", text: "#000000", underline: "#7A69EE" },
    detailMode: "gallery-only",
    galleryTabs: {
      showcaseLabel: { zh: "Chat Agent 改版", en: "Chat Agent Redesign" },
      activeTextColor: "#FFFFFF",
      researchLabel: { zh: "Model Hub 模型广场", en: "Model Hub" },
      researchItems: ["/assets/uiux/modelhub/cover/modelhub-card.jpg", ...modelhubPages(1, 2, 3, 4, 5, 6)].map((src) => ({ src }))
    },
    gallery: [
      { title: { zh: "项目背景", en: "Background" }, images: gamepilotPages(1, 2) },
      { title: { zh: "竞品参考", en: "References" }, images: gamepilotPages(3) },
      { title: { zh: "方案总览与工作区设计", en: "Overview & Workspace" }, images: gamepilotPages(4, 5, 6) },
      { title: { zh: "资产找回与引用", en: "Finding & Reusing Assets" }, images: gamepilotPages(7, 8) },
      { title: { zh: "图片编辑设计", en: "Image Editing" }, images: gamepilotPages(9, 10, 11, 12) },
      { title: { zh: "结果与收尾", en: "Delivery" }, images: gamepilotPages(13) }
    ],
    // The pages above are images, so this text is what the Yibei Agent reads about the project.
    details: {
      intro: {
        zh: "GamePilot 是面向游戏工作室的 AI 资产生成平台。我在腾讯实习期间独立负责 Chat Agent 改版，完成 PRD 与交互方案，协同研发和测试完成评审、验收、走查并推动上线。",
        en: "GamePilot is an AI asset generation platform for game studios. During my Tencent internship I owned the Chat Agent redesign, wrote the PRD and interaction spec, and worked with engineering and QA through review, acceptance, design QA, and launch."
      },
      sections: [
        {
          title: { zh: "原有问题", en: "The problem" },
          body: {
            zh: "改版前点击对话内资产会打开预览弹窗，弹窗遮挡对话，用户在查看资产、补充提示词、引用旧资产和继续编辑之间要反复开关。本质是对话与资产被设计成了互斥状态。",
            en: "Opening an asset used to launch a preview modal that covered the chat, so users kept opening and closing it to view assets, add prompts, reuse assets, and keep editing. Conversation and assets had been designed as mutually exclusive states."
          }
        },
        {
          title: { zh: "竞品参考", en: "References" },
          body: {
            zh: "主要参考 Codex 的工作区交互，包括对话与右侧面板并行、在产物上直接评论、面板标签与收起；同时参考 WorkBuddy 的 Agent 工作台形式和豆包的图片编辑操作。",
            en: "The main reference was the Codex workspace: chat beside a right panel, inline comments on artifacts, and panel tabs with collapse. WorkBuddy informed the agent workbench form, and Doubao informed the image editing interactions."
          }
        },
        {
          title: { zh: "三栏工作区", en: "Three-column workspace" },
          body: {
            zh: "用右侧资产抽屉替代弹窗。左侧历史栏默认 256px、最大 384px；中间对话栏最小 384px 并始终常驻；右侧抽屉默认占屏宽 35%，展示资产时最小 448px。空间优先级是对话栏、资产抽屉、历史栏：空间不足时先收起历史栏，仍不足时抽屉转为覆盖式。",
            en: "A right-side drawer replaces the modal. The history column defaults to 256px and reaches 384px, the chat column keeps at least 384px and is always present, and the drawer defaults to 35% of the screen with a 448px minimum when showing an asset. Space priority is chat, then drawer, then history: history collapses first, then the drawer becomes an overlay."
          }
        },
        {
          title: { zh: "资产找回与引用", en: "Finding and reusing assets" },
          body: {
            zh: "Outputs 只收录本次会话生成的结果。用户常见的场景是一张角色图改了四五轮，想找回第一版接着改；把其他工具带入的素材和上传的参考图也放进来，反而增加回找成本。找到旧版本后可以「添加至对话」，以行内标签放进输入框，标签放在句子哪里就表达它和文字的关系。",
            en: "Outputs lists only what this conversation generated. A typical case is a character image revised four or five times when the user wants the first version back; mixing in uploads and assets from other tools would make that harder. An old version can be added to the chat as an inline tag, and where the tag sits in the sentence says how it relates to the text."
          }
        },
        {
          title: { zh: "图片编辑", en: "Image editing" },
          body: {
            zh: "参考平台单点工具的使用数据，首期把能接上“选中一张图，带着要求改出下一版”的修图、擦除、扩图放到图旁边，去背景和分层未进首期。AI 修图改成打点评论：每个评论点的坐标和修改意见成对传给 AI，评论像参考图一样以标签进入输入框，整张图的要求可以在对话框补充。擦除和扩图基本沿用原有交互。这套“先指出改哪里，再说清怎么改”的逻辑以后也能扩到文档等资产。",
            en: "Based on usage of the platform's single-purpose tools, phase one put retouch, erase, and expand next to the image, since each continues the flow of selecting an image and producing the next version; background removal and layering were left out. AI retouch became point comments: each point's coordinates and its instruction go to the model as a pair, comments enter the prompt as tags, and whole-image requests can be added in the chat. Erase and expand mostly keep their original interactions. The same point-then-instruct logic can later extend to documents."
          }
        },
        {
          title: { zh: "Model Hub 模型广场", en: "Model Hub" },
          body: {
            zh: "同一段实习里，我还负责了 GamePilot 模型广场 Model Hub 从 0 到 1 的 UI/UX 设计。平台接入了 100+ 模型和 API，但没有统一的展示入口，目标是展示模型的多样性和平台能提供的服务。",
            en: "In the same internship I owned the zero-to-one UI/UX design of Model Hub, GamePilot's model marketplace. The platform connected 100+ models and APIs with no place to show them; the goal was to show the range of models and services on offer."
          }
        },
        {
          title: { zh: "Model Hub：首页入口与广场页", en: "Model Hub: home entry and marketplace" },
          body: {
            zh: "平台首页放 Model Hub 模块：一句话说明可以通过 API 接入前沿模型，列出带 New 标签的新模型，并用 Explore Model Hub 进入广场。广场页顶部是 What's New 轮播和搜索，左侧按 Model Type 和 Provider 筛选，右侧是模型卡片网格和分页。",
            en: "The platform home gets a Model Hub module that states the value in one line, lists new models with a New tag, and links into the marketplace. The marketplace has a What's New carousel and search on top, Model Type and Provider filters on the left, and a card grid with pagination."
          }
        },
        {
          title: { zh: "Model Hub：筛选、详情与权限", en: "Model Hub: filters, details, and permissions" },
          body: {
            zh: "同一筛选组内多选取并集，不同组之间取交集。悬停卡片会浮起，点击弹出覆盖在列表上的详情抽屉，包含试用入口、Overview 与 API Docs、定价、能力和参数。没有权限时信息照常展示，只把 Try now 置灰，悬停提示联系管理员申请权限。",
            en: "Options within one filter group combine with OR and groups combine with AND. Cards lift on hover, and a click opens a detail drawer over the list with a try-it entry, Overview and API Docs tabs, pricing, capabilities, and parameters. Without permission the information still shows; only Try now is disabled, with a hover hint to ask an administrator."
          }
        },
        {
          title: { zh: "Model Hub：适配规范", en: "Model Hub: responsive rules" },
          body: {
            zh: "卡片网格随容器宽度自动增列，Banner 作为网格项占满整行并随宽度铺开；Banner 大标题最多 2 行、小标题最多 1 行，底部加遮罩保证文字可读。",
            en: "The card grid adds columns as the container widens, and the banner spans a full row and stretches with it. Banner titles are capped at two lines and subtitles at one, with a bottom mask to keep text readable."
          }
        }
      ]
    }
  },
  {
    slug: "tiryth",
    category: "uiux",
    section: "ai-product",
    title: { zh: "灵魂旅迹 · TIRYTH", en: "TIRYTH" },
    date: "2025.12",
    tags: {
      zh: ["项目制实习", "AI 玄学", "微信小程序"],
      en: ["Project-based Internship", "AI Divination", "WeChat Mini Program"]
    },
    excerpt: {
      zh: "以东方命理画像、西方塔罗与情绪日记为入口的 AI 自我探索小程序。我负责画像 Tab 的完整产品定义，将一次生成的长期画像与每日更新的灵魂地图分开，并定义首页状态、信息采集流程和报告交付规则。",
      en: "An AI self-exploration mini program built around Eastern astrology, tarot, and emotional journaling. I owned the Portrait tab's product definition, separating the one-time portrait from the daily Soul Map and specifying homepage states, onboarding, and report rules."
    },
    cover: { tone: "violet", label: "TIRYTH" },
    assets: withProjectMedia(projectAssets("uiux", "tiryth"), {
      coverImage: "/assets/uiux/tiryth/cover/tiryth-showcase.jpg",
      bannerImage: "/assets/uiux/tiryth/cover/tiryth-showcase.jpg"
    }),
    meta: {
      role: { zh: "产品经理 / 产品设计，负责画像 Tab", en: "Product Manager / Product Designer, Portrait tab" },
      format: { zh: "项目制实习 · 团队合作", en: "Project-based internship · Team project" }
    },
    bannerLayout: "full-image",
    theme: { background: "#0d0e10", text: "#ffffff", underline: "#85a7c7" },
    detailMode: "gallery-only",
    gallery: [
      { src: "/assets/uiux/tiryth/pages/page-01.png" },
      { title: { zh: "产品定位与模块分工", en: "Product Positioning & Module Roles" }, src: "/assets/uiux/tiryth/pages/page-02.png" },
      { title: { zh: "我的职责：画像 Tab 产品定义", en: "My Role: Defining the Portrait Tab" }, src: "/assets/uiux/tiryth/pages/page-03.png" },
      { title: { zh: "画像首页：建立前与建立后", en: "Portrait Home: Before & After Creation" }, src: "/assets/uiux/tiryth/pages/page-04.png" },
      { title: { zh: "自我认知工坊与每日内容", en: "Self-Discovery Workshop & Daily Content" }, src: "/assets/uiux/tiryth/pages/page-05.png" },
      { title: { zh: "首次建立画像的信息采集流程", en: "Onboarding for the First Portrait" }, src: "/assets/uiux/tiryth/pages/page-06.png" },
      { title: { zh: "灵魂画像：固定框架，个性化内容", en: "Soul Portrait: Shared Structure, Personal Content" }, src: "/assets/uiux/tiryth/pages/page-07.png" },
      { title: { zh: "灵魂地图：每日更新的短报告", en: "Soul Map: A Short Daily Report" }, src: "/assets/uiux/tiryth/pages/page-08.png" }
    ],
    details: {
      intro: {
        zh: "灵魂旅迹是一个团队合作的 AI 自我探索小程序。我负责画像 Tab 的产品定义与关键界面设计。",
        en: "TIRYTH is a team-built AI self-exploration mini program. I defined the Portrait tab and designed its key interfaces."
      },
      sections: [
        {
          title: { zh: "长短报告分工", en: "Long-form and daily reports" },
          body: {
            zh: "灵魂画像基于生辰信息与 MBTI 生成，供用户长期回看；自我认知工坊中的灵魂地图每日更新，提供更轻量的当日解读。",
            en: "The Soul Portrait uses birth details and MBTI to create a report users can revisit. In the Self-Discovery Workshop, the Soul Map refreshes daily with a shorter reading."
          }
        },
        {
          title: { zh: "从产品定义到研发交付", en: "From product definition to engineering handoff" },
          body: {
            zh: "我定义了画像生成前后的首页状态、分步信息采集，以及报告的内容模块、阅读顺序和视觉基调。研发沿用统一报告框架呈现因用户而异的内容。",
            en: "I specified home states before and after portrait generation, step-by-step data collection, and the report's sections, reading order, and visual direction. Engineering uses the shared framework to present personalized content."
          }
        }
      ]
    }
  },
  {
    slug: "mulan",
    category: "games",
    section: "games",
    title: { zh: "木兰之外", en: "Beyond Mulan" },
    date: "2026.06",
    tags: {
      zh: ["vibe coding", "叙事游戏", "剧情解谜"],
      en: ["Vibe coding", "Narrative game", "Story puzzle"]
    },
    excerpt: {
      zh: "一款以经典乐府诗《木兰辞》为原型的 2D 横版叙事解谜游戏。玩家将扮演现代高中生“许笛”，意外穿越至北魏时期，逐步发现自己正置身于“木兰”的人生轨迹之中。",
      en: "Beyond Mulan is a 2D side-scrolling narrative puzzle game inspired by the classic Yuefu poem The Ballad of Mulan. Players take on the role of Xu Di, a modern high school student who unexpectedly travels back to the Northern Wei dynasty and gradually realizes she has stepped into the life path of Mulan."
    },
    cover: { tone: "cyan", label: "G01" },
    assets: withProjectMedia(projectAssets("games", "mulan"), {
      coverImage: "/assets/games/mulan/cover/banner/mulan-cover.png?v=20260622-2",
      bannerImage: "/assets/games/mulan/cover/banner/mulan-cover.png?v=20260622-2"
    }),
    meta: {
      role: { zh: "叙事 / 游戏系统 / 原型", en: "Narrative / Game system / Prototype" },
      format: { zh: "文字游戏", en: "Text game" }
    },
    levelFlow: {
      title: { zh: "关卡流程设计", en: "Level Flow Design" },
      chapters: [
        { title: { zh: "第一章：织声", en: "Chapter 1: Weaving Voices" }, image: "/assets/games/mulan/gallery/织声.png" },
        { title: { zh: "第二章：辞行", en: "Chapter 2: Departure" }, image: "/assets/games/mulan/gallery/辞行.png" },
        { title: { zh: "第三章：征战", en: "Chapter 3: Campaign" }, image: "/assets/games/mulan/gallery/征战.png" },
        { title: { zh: "第四章：红妆", en: "Chapter 4: Red Attire" }, image: "/assets/games/mulan/gallery/红妆.png" },
        { title: { zh: "第五章：传唱", en: "Chapter 5: Ballad" }, image: "/assets/games/mulan/gallery/传唱.png" }
      ],
      sections: [
        {
          title: { zh: "第一章 织声", en: "Chapter 1: Weaving Voices" },
          mapImage: "/assets/games/mulan/gallery/横向长条场景地图1.png",
          nodes: [
            { zh: "家中", en: "Home" },
            { zh: "布告", en: "Notice" },
            { zh: "土地庙", en: "Earth Temple" },
            { zh: "草料堆", en: "Fodder Stack" },
            { zh: "马市", en: "Horse Market" },
            { zh: "鞍铺", en: "Saddle Shop" }
          ],
          cards: [
            {
              nodeIndex: 0,
              title: { zh: "唧唧复唧唧", en: "Click, Click Again" },
              description: { zh: "初入世界，与 NPC 对话推动剧情发展", en: "Enter the world and advance the story through NPC dialogue." },
              image: "/assets/games/mulan/gallery/唧唧复唧唧.png"
            },
            {
              nodeIndex: 1,
              title: { zh: "木兰当户织", en: "Mulan Weaves at the Door" },
              description: { zh: "通过织布玩法了解古代织布知识", en: "Learn ancient weaving knowledge through an interactive weaving mechanic." },
              image: "/assets/games/mulan/gallery/木兰当户织.png"
            },
            {
              nodeIndex: 3,
              title: { zh: "昨夜见军帖", en: "Last Night, the Draft Notice" },
              description: { zh: "完成解谜关卡，收集破碎军帖", en: "Complete a puzzle stage and collect fragments of the military notice." },
              image: "/assets/games/mulan/gallery/昨夜见军帖.png"
            },
            {
              nodeIndex: 4,
              title: { zh: "东市买骏马", en: "Buying a Steed in the East Market" },
              description: { zh: "购买马匹过程中学习古代装备含义", en: "Learn the meaning of ancient gear while purchasing a horse." },
              image: "/assets/games/mulan/gallery/东市买骏马.png"
            }
          ]
        },
        {
          title: { zh: "第二章 辞行", en: "Chapter 2: Departure" },
          mapImage: "/assets/games/mulan/gallery/横向长条场景地图2.png",
          nodes: [
            { zh: "黄河边", en: "Yellow River Bank" },
            { zh: "马车", en: "Carriage" },
            { zh: "军粮", en: "Rations" },
            { zh: "营帐", en: "Camp Tent" },
            { zh: "中军帐", en: "Command Tent" },
            { zh: "军籍登记区", en: "Military Registry" }
          ],
          cards: [
            {
              nodeIndex: 0,
              title: { zh: "营地生活", en: "Camp Life" },
              description: { zh: "感受古代军营生活", en: "Experience daily life inside an ancient military camp." },
              image: "/assets/games/mulan/gallery/感受古代军营生活.png"
            },
            {
              nodeIndex: 1,
              title: { zh: "马具知识", en: "Horse Gear Knowledge" },
              description: { zh: "解锁成就，了解马匹、马具等知识", en: "Unlock achievements while learning about horses and riding equipment." },
              image: "/assets/games/mulan/gallery/解锁成就，了解马匹、马具等知识.png"
            },
            {
              nodeIndex: 3,
              title: { zh: "沉浸式对话", en: "Immersive Dialogue" },
              description: { zh: "沉浸式对话与选择", en: "Make choices through immersive dialogue scenes." },
              image: "/assets/games/mulan/gallery/沉浸式对话与选择.png"
            },
            {
              nodeIndex: 5,
              title: { zh: "兵器招式", en: "Weapon Forms" },
              description: { zh: "通过解谜，了解古代战场冷兵器招式", en: "Learn ancient battlefield weapon forms through puzzle solving." },
              image: "/assets/games/mulan/gallery/通过解谜，了解古代战场冷兵器招式.png"
            }
          ]
        }
      ]
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/SiH0cR64w2o",
        title: { zh: "项目视频", en: "Project Video" },
        aspect: "wide"
      }
    },
    playableDemo: {
      title: { zh: "试玩 Demo", en: "Playable Demo" },
      subtitle: { zh: "体验《木兰之外》WebGL 试玩版本", en: "Experience the WebGL demo version of Beyond Mulan" },
      url: "https://yibeilou.itch.io/mulan",
      actionLabel: { zh: "立即试玩", en: "Play Now" },
      note: { zh: "建议使用电脑端体验完整内容。", en: "Desktop is recommended for the full experience." }
    },
    galleryTabs: {
      showcaseLabel: { zh: "作品展示", en: "Project Showcase" },
      researchLabel: { zh: "设计过程", en: "Design Process" },
      researchItems: [
        { src: "/assets/games/mulan/gallery/process/mulan1.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan2.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan3.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan4.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan5.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan6.jpg" },
        { src: "/assets/games/mulan/gallery/process/mulan7.jpg" }
      ]
    }
  },
  {
    slug: "billionaire",
    category: "games",
    section: "games",
    repository: "https://github.com/lyb20020703/Billionaire",
    title: { zh: "谁能成为亿万负喵", en: "Billionaire" },
    date: "",
    tags: {
      zh: ["Unity", "肉鸽卡牌", "开发中"],
      en: ["Unity", "Roguelike Deckbuilder", "In Development"]
    },
    excerpt: {
      zh: "一款 2D 肉鸽卡牌游戏 Demo。在七天内花光一亿元，通过商业街探索、卡牌战斗与构筑成长，挑战更高的负债评级。",
      en: "A 2D roguelike card game demo. Spend one hundred million in seven days through shopping-street exploration, card battles, and deckbuilding to earn a higher debt rating."
    },
    cover: { tone: "green", label: "Billionaire" },
    assets: withProjectMedia(projectAssets("games", "billionaire"), {
      coverImage: "/assets/games/billionaire/cover/billionaire-card.jpg",
      bannerImage: "/assets/games/billionaire/gallery/prize.png"
    }),
    bannerLayout: "full-image",
    theme: { background: "#050505", text: "#ffffff", underline: "#A8CFB9" },
    gallery: [
      { title: { zh: "游戏主视觉", en: "Game Key Visual" }, src: "/assets/games/billionaire/gallery/portfolio/key-visual.jpg" },
      { title: { zh: "店铺界面", en: "Shop Interface" }, src: "/assets/games/billionaire/gallery/portfolio/shop.jpg" },
      { title: { zh: "卡牌设计", en: "Card Design" }, src: "/assets/games/billionaire/gallery/portfolio/cards.jpg" }
    ],
    details: {
      intro: {
        zh: "白泡泡获得一亿元奖金，却必须在七天内花光。当前为持续开发中的 Unity 2D 肉鸽卡牌 MVP。",
        en: "Baipaopao wins one hundred million, but must spend it in seven days. A Unity 2D roguelike card MVP in active development."
      },
      sections: [
        {
          title: { zh: "探索商业街", en: "Explore the Shopping Street" },
          streetscape: [
            { src: "/assets/games/billionaire/gallery/portfolio/tea-shop.png", label: { zh: "奶茶店", en: "Bubble tea shop" } },
            { src: "/assets/games/billionaire/gallery/portfolio/map-shop.png", label: { zh: "珠宝店", en: "Jewelry shop" } },
            { src: "/assets/games/billionaire/gallery/portfolio/lottery-shop.png", label: { zh: "彩票店", en: "Lottery shop" } },
            { src: "/assets/games/billionaire/gallery/portfolio/car-shop.png", label: { zh: "豪车店", en: "Luxury car dealership" } },
            { src: "/assets/games/billionaire/gallery/portfolio/yacht-shop.png", label: { zh: "游艇店", en: "Yacht shop" } },
            { src: "/assets/games/billionaire/gallery/portfolio/rocket-shop.png", label: { zh: "火箭公司", en: "Rocket company" } }
          ],
          flow: [
            { zh: "停止骰子转盘", en: "Stop the dice spinner" },
            { zh: "按点数移动", en: "Move by the result" },
            { zh: "触发店铺或事件", en: "Trigger a shop or event" }
          ],
          body: { zh: "点击骰子转盘暂停指针，决定前进步数。沿途触发店铺、随机事件、休息和奖励；每天默认四次骰子行动，在有限回合里规划消费路线。", en: "Stop the dice spinner to decide how far to move. Encounter shops, random events, rest stops, and rewards, planning your spending route around four default dice actions each day." }
        },
        {
          title: { zh: "用卡牌完成消费", en: "Spend Through Card Battles" },
          flow: [
            { zh: "拖入 3 个共用行动槽", en: "Fill three shared action slots" },
            { zh: "道具独立，依序结算", en: "Use a separate item slot and resolve in order" },
            { zh: "达成店铺消费目标", en: "Meet the shop spending target" }
          ],
          body: { zh: "消费卡与消费力卡共用三个行动槽，道具卡拥有独立槽位。拖拽摆牌、依次结算，累计消费达到店铺目标即可获胜；消费力跨战斗保留，耗尽则失败。", en: "Spending and spending-power cards share three action slots, with a separate slot for items. Drag cards into place and resolve them in order to meet each shop's spending target. Spending power persists between battles; running out ends the run." }
        },
        {
          title: { zh: "构筑成长与七天挑战", en: "Deckbuilding & the Seven-Day Challenge" },
          flow: [
            { zh: "用欠条买牌或删牌", en: "Spend IOUs to buy or remove cards" },
            { zh: "选择增益，日终结算", en: "Choose buffs and settle each day" },
            { zh: "第七天：负债评级与结局", en: "Day seven: debt rating and ending" }
          ],
          body: { zh: "用欠条购买新卡或删除基础牌，战斗胜利后选择永久 Buff。未使用的欠条在日终自动抵扣资产，七天后根据消费与负债解锁不同结局：花得越多、负债越深，最终评级越高。", en: "Use IOUs to buy cards or remove starter cards, and choose permanent buffs after victories. Unused IOUs offset assets at the end of each day. After seven days, spending and debt determine your ending: spend more and go deeper into debt for a higher rating." }
        }
      ]
    }
  },
  {
    slug: "let-her-talk",
    category: "games",
    section: "archive",
    title: { zh: "Let Her Talk", en: "Let Her Talk" },
    date: "2024.12",
    tags: { zh: ["桌游", "体验设计", "思辨设计", "AR"], en: ["Board game", "Experience design", "Speculative Design", "AR"] },
    excerpt: {
      zh: "一款以语言为核心机制的互动桌游。玩家通过完成语言与表达相关的挑战，争夺“发声权”。",
      en: "An interactive board game built around language as its core mechanic. Players complete challenges related to language and expression to compete for the right to speak."
    },
    cover: { tone: "green", label: "G02" },
    assets: withProjectMedia(projectAssets("games", "let-her-talk"), {
      coverImage: "/assets/games/let-her-talk/cover/banner/lht-cover.png",
      bannerImage: "/assets/games/let-her-talk/cover/banner/lht-cover.png"
    }),
    meta: {
      role: { zh: "机制设计 / 体验设计", en: "Mechanics / Experience design" },
      format: { zh: "桌游 + AR", en: "Board game + AR" }
    },
    theme: {
      background: "#EBCD96",
      text: "#000000",
      underline: "#561134"
    },
    detailMode: "gallery-only",
    gallery: [
      {
        title: { zh: "设计灵感", en: "Inspiration" },
        src: "/assets/games/let-her-talk/gallery/inspiration.png"
      },
      {
        title: { zh: "设计调研", en: "Research" },
        src: "/assets/games/let-her-talk/gallery/research.png"
      },
      {
        title: { zh: "视觉设计", en: "Visual Design" },
        src: "/assets/games/let-her-talk/gallery/visual%20design.png"
      },
      {
        title: { zh: "AR交互", en: "AR Interaction" },
        src: "/assets/games/let-her-talk/gallery/ar%20interaction.png"
      },
      {
        title: { zh: "设计成果", en: "Outcome" },
        src: "/assets/games/let-her-talk/gallery/outcome.png"
      }
    ]
  },
  {
    slug: "character-design-collection",
    category: "games",
    section: "visual",
    hidden: true,
    title: { zh: "角色原画合集", en: "Character Design Collection" },
    date: "2026.04",
    tags: {
      zh: ["原画", "立绘", "角色设计"],
      en: ["Concept Art", "Character Illustration", "Character Design"]
    },
    excerpt: {
      zh: "游戏角色服装设计立绘作品。",
      en: "Character illustration and costume design works for game characters."
    },
    cover: { tone: "violet", label: "G03" },
    assets: withProjectMedia(projectAssets("games", "character-design-collection"), {
      coverImage: "/assets/games/character-design-collection/cover/banner/原画-cover.png",
      bannerImage: "/assets/games/character-design-collection/cover/banner/原画-cover.png"
    }),
    meta: {
      role: { zh: "角色设计 / 服装设计", en: "Character design / Costume design" },
      format: { zh: "角色原画合集", en: "Character art collection" }
    },
    detailMode: "gallery-only",
    gallery: [
      {
        images: [
          "/assets/games/character-design-collection/gallery/0.jpg?v=20260611",
          "/assets/games/character-design-collection/gallery/1.jpg?v=20260611",
          "/assets/games/character-design-collection/gallery/2.jpg?v=20260611",
          "/assets/games/character-design-collection/gallery/3.jpg?v=20260611",
          "/assets/games/character-design-collection/gallery/4.jpg?v=20260611",
          "/assets/games/character-design-collection/gallery/5.jpg?v=20260622"
        ]
      }
    ]
  },
  {
    slug: "moodium",
    category: "uiux",
    section: "product-design",
    title: { zh: "Moodium", en: "Moodium" },
    date: "2026.11",
    tags: {
      zh: ["Vision Pro", "混合现实", "多感官交互"],
      en: ["Vision Pro", "Mixed Reality", "Multisensory Interaction"]
    },
    excerpt: {
      zh: "一款混合现实情绪舒缓应用。挤捏实体感官袋，进入会回应触摸的数字世界。荣获 2026 中国高校计算机大赛移动应用创新赛国家二等奖。",
      en: "A mixed reality app for relaxation. Squeeze a physical sensory pouch to enter a digital world that responds to touch. Awarded the National Second Prize in the Mobile Application Innovation Contest of the 2026 China Collegiate Computing Contest."
    },
    cover: { tone: "violet", label: "Moodium" },
    assets: withProjectMedia(projectAssets("uiux", "moodium"), {
      coverImage: "/assets/uiux/moodium/cover/moodium-card.jpg",
      bannerImage: "/assets/uiux/moodium/cover/moodium-card.jpg"
    }),
    bannerLayout: "full-image",
    theme: { background: "#F7F3FC", text: "#000000", underline: "#9365D9" },
    detailMode: "gallery-only",
    introCue: {
      headline: { zh: "我的职责：我是 Moodium 的项目负责人，也负责应用的全栈开发。", en: "My role: I led Moodium and handled full-stack development." },
      keywords: { zh: "Vision Pro + Unity 开发", en: "Developed with Vision Pro + Unity" }
    },
    gallery: [
      {
        title: { zh: "实机演示", en: "Product Demo" },
        video: {
          src: "/assets/uiux/moodium/videos/demo-exhibition.mp4",
          poster: "/assets/uiux/moodium/gallery/slide-04.jpg"
        }
      },
      {
        title: { zh: "问题与目标用户", en: "Problem & Audience" },
        cues: [{ headline: { zh: "捏捏玩具有真实触感，ASMR 有丰富的视听氛围；我想把这两种体验接起来。", en: "Squishy toys offer real tactile feedback, while ASMR creates rich audiovisual atmospheres. I wanted to bring the two together." } }],
        src: "/assets/uiux/moodium/gallery/slide-02.jpg"
      },
      {
        title: { zh: "产品概念", en: "Product Concept" },
        cues: [
          { headline: { zh: "如果保留真实触感，同时让每一次拍捏改变用户看到和听到的世界，会是什么体验？", en: "What if every tap and squeeze changed what users saw and heard, without losing the real sensation of touch?" } },
          {
            headline: { zh: "我们统一了感官袋的外壳，但把选择触感的权利留给用户。", en: "We kept the pouch design consistent and let users choose how it feels." },
            keywords: { zh: "「万物皆是解压玩具」｜可更换填充物｜软硬、回弹、声音", en: "Anything can be a fidget toy · Replaceable fillings · Firmness, rebound, sound" }
          },
          {
            headline: { zh: "材料建议不是标准答案，而是让手上的触感和数字世界的氛围一致。", en: "Material suggestions help the real sensation match the mood of the digital world." },
            keywords: { zh: "按主题推荐材料｜画面与声音延续同一种感受", en: "Theme-based materials · Visuals and sound reinforce the same feeling" }
          },
          {
            headline: { zh: "“把 Moodi 救出来”给了用户一个自然伸手的理由，反馈也从袋子一步步扩展到整个房间。", en: "Rescuing Moodi gives users a reason to reach out, as feedback grows from the pouch to the whole room." },
            keywords: { zh: "选主题、磁吸识别贴纸 → Moodi 逐次上浮、粒子迸出 → 糖纸 Shader、糖果屋", en: "Choose a theme and attach its magnetic marker → Moodi rises and particles burst → Candy-wrapper shader and candy house" }
          }
        ],
        images: [
          "/assets/uiux/moodium/gallery/slide-03.jpg",
          "/assets/uiux/moodium/gallery/customizable-touch.png",
          "/assets/uiux/moodium/gallery/slide-07.jpg",
          "/assets/uiux/moodium/gallery/touch-response.png"
        ]
      },
      {
        title: { zh: "多感官交互", en: "Multisensory Interaction" },
        cues: [{
          headline: { zh: "我先验证最短链路：拍一下袋子，头显能不能在正确的位置给出视听回应？", en: "I tested the shortest loop first: can one tap trigger a response you can see and hear in the right place?" },
          keywords: { zh: "ARKit 定位袋子 → XR Hands 将关节转为世界坐标、检测新的有效接触 → Unity 粒子与空间音频", en: "ARKit tracks the pouch → XR Hands joints move to world space to detect new contact → Unity particles and spatial audio" }
        }],
        src: "/assets/uiux/moodium/gallery/slide-05-background.jpg",
        animatedOverlays: [
          { src: "/assets/uiux/moodium/gallery/interaction.gif", left: 51.55, top: 2.9, width: 43.5, height: 46.8 }
        ]
      },
      {
        title: { zh: "点云世界", en: "Point Cloud Worlds" },
        cues: [{
          headline: { zh: "除了通过拍捏释放压力，我还做了一个可以自己走进去、慢下来待一会儿的世界。", en: "Beyond tapping and squeezing, I built a place users can walk into and spend a quiet moment." },
          keywords: { zh: "门外先看 → 自己迈步跨过边界 → 进去后自由停留和转头｜高斯点云：轮廓可辨，边缘颗粒化", en: "Preview from outside → Step through → Pause and look around freely · Gaussian point clouds: recognizable shapes, grainy edges" }
        }],
        src: "/assets/uiux/moodium/gallery/slide-06-background.jpg",
        animatedOverlays: [
          { src: "/assets/uiux/moodium/gallery/portal.gif", left: 53.4, top: 5.55, width: 45, height: 42.7 },
          { src: "/assets/uiux/moodium/gallery/world.gif", left: 53.4, top: 54.4, width: 45, height: 42.7 }
        ]
      },
      {
        title: { zh: "手机端推广适配", en: "Mobile Adaptation & Outreach" },
        cues: [{
          headline: { zh: "没有头显，也能把手机吸在感官袋上，边捏边看反馈。", en: "Without a headset, users can attach a phone to the pouch and see feedback as they squeeze." },
          keywords: { zh: "磁吸固定｜更轻的体验入口｜头显端：全房间反馈与主动走入空间", en: "Magnetic mount · Easier entry · Headset: room-scale feedback and walking into a world" }
        }],
        src: "/assets/uiux/moodium/gallery/mobile-adaptation.png"
      },
      {
        src: "/assets/uiux/moodium/gallery/slide-10.jpg"
      }
    ]
  },
  {
    slug: "vyoga",
    category: "uiux",
    section: "product-design",
    title: { zh: "Vyoga", en: "Vyoga" },
    date: "2025.12",
    tags: { zh: ["UI/UX设计", "品牌形象设计", "小组合作项目"], en: ["UI/UX design", "Brand identity", "Team Project"] },
    excerpt: { zh: "面向 Z 世代的轻瑜伽学习产品。", en: "A lightweight yoga learning product for Gen Z." },
    cover: { tone: "violet", label: "U01" },
    assets: withProjectMedia(projectAssets("uiux", "vyoga"), {
      coverImage: "/assets/uiux/vyoga/cover/banner/vyoga-cover.png",
      bannerImage: "/assets/uiux/vyoga/cover/banner/vyoga-cover.png"
    }),
    theme: {
      background: "#050505",
      text: "#FFFFFF",
      underline: "#5CF5F8"
    },
    detailMode: "gallery-only",
    galleryTabs: {
      showcaseLabel: { zh: "作品展示", en: "Project Showcase" },
      researchLabel: { zh: "产品调研", en: "Product Research" },
      researchItems: [
        {
          src: "/assets/uiux/vyoga/gallery/research0.png"
        },
        {
          src: "/assets/uiux/vyoga/gallery/research1.png",
          description: {
            zh: "做瑜伽的成本太高了！需要在一个祥和的午后、一个宽敞的房间、一套专业的装备、一种预备好的心情里",
            en: "做瑜伽的成本太高了！需要在一个祥和的午后、一个宽敞的房间、一套专业的装备、一种预备好的心情里"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research2.png",
          description: {
            zh: "作为一个大学生，我的时间被课程、小组作业、临时会议切割，我的责任增加，我必须优先考虑学业职业发展，当时间精力有限时，运动就会被排在末尾；当我刚有经济能力时，会对价格十分敏感。",
            en: "作为一个大学生，我的时间被课程、小组作业、临时会议切割，我的责任增加，我必须优先考虑学业职业发展，当时间精力有限时，运动就会被排在末尾；当我刚有经济能力时，会对价格十分敏感。"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research3.png",
          description: {
            zh: "大学生认可运动的核心价值，但是实际行动却明显跟不上——72%的人希望规律运动，但只有28%的人能每周运动三次以上。",
            en: "大学生认可运动的核心价值，但是实际行动却明显跟不上——72%的人希望规律运动，但只有28%的人能每周运动三次以上。"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research4.png",
          description: {
            zh: "从高压的中学进入自由的大学，时间却更加碎片化，经济更加敏感，对自主安排更加渴望。",
            en: "从高压的中学进入自由的大学，时间却更加碎片化，经济更加敏感，对自主安排更加渴望。"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research5.png",
          description: { zh: "定性定量研究", en: "定性定量研究" }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research6.png",
          description: { zh: "用户洞察", en: "用户洞察" }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research7.png"
        },
        {
          src: "/assets/uiux/vyoga/gallery/research8.png",
          description: {
            zh: "再回到刚才的问题上，运动为什么离我们越来越远，我给出的答案是因为运动成本不断上升。",
            en: "再回到刚才的问题上，运动为什么离我们越来越远，我给出的答案是因为运动成本不断上升。"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research9.png"
        },
        {
          src: "/assets/uiux/vyoga/gallery/research10.png",
          description: {
            zh: "所以，我们项目的全部努力，就是为了降低瑜伽的启动成本，一种能塞进课间十分钟、在宿舍一隅就能发生、无需昂贵装备、更没有心理负担，只要一个念头就能轻松开始的，身心游戏。",
            en: "所以，我们项目的全部努力，就是为了降低瑜伽的启动成本，一种能塞进课间十分钟、在宿舍一隅就能发生、无需昂贵装备、更没有心理负担，只要一个念头就能轻松开始的，身心游戏。"
          }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research11.png",
          description: { zh: "竞品分析", en: "竞品分析" }
        },
        {
          src: "/assets/uiux/vyoga/gallery/research12.jpg",
          description: { zh: "产品定位", en: "产品定位" }
        }
      ]
    },
    gallery: [
      {
        title: { zh: "品牌形象", en: "Brand Identity" },
        src: "/assets/uiux/vyoga/gallery/1-brand.png"
      },
      {
        title: { zh: "软件功能", en: "Software Features" },
        src: "/assets/uiux/vyoga/gallery/2-app.png"
      },
      {
        title: { zh: "页面展示", en: "Interface Showcase" },
        src: "/assets/uiux/vyoga/gallery/3-interface.png"
      },
      {
        images: [
          "/assets/uiux/vyoga/gallery/gif/0.gif",
          "/assets/uiux/vyoga/gallery/gif/1.gif",
          "/assets/uiux/vyoga/gallery/gif/2.gif",
          "/assets/uiux/vyoga/gallery/gif/3.gif"
        ],
        layout: "grid",
        columns: 4
      },
      {
        title: { zh: "硬件产品", en: "Hardware Product" },
        src: "/assets/uiux/vyoga/gallery/4-hardware.png"
      },
      {
        title: { zh: "展览视觉", en: "Exhibition Visuals" },
        src: "/assets/uiux/vyoga/gallery/5-visual.png"
      },
      {
        title: { zh: "展览落地", en: "Exhibition Launch" },
        src: "/assets/uiux/vyoga/gallery/6-exhibition.png"
      }
    ],
    meta: {
      role: { zh: "产品设计 / 品牌", en: "Product design / Branding" },
      format: { zh: "移动端产品", en: "Mobile product" }
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/dhnlAxl2xIY",
        title: { zh: "Vyoga 项目视频", en: "Vyoga project video" }
      }
    },
    details: {
      intro: {
        zh: "Vyoga 是一款面向 Z 世代的轻瑜伽学习产品，结合轻量课程、视觉品牌与移动端体验，帮助用户以更低压力进入日常练习。",
        en: "Vyoga is a lightweight yoga learning product for Gen Z, combining approachable courses, visual identity, and mobile experience design."
      },
      sections: [
        {
          title: { zh: "项目介绍", en: "Project Introduction" },
          body: {
            zh: "此处预留项目背景、目标用户、产品定位与设计挑战，后续可继续扩展为完整 case study。",
            en: "Reserved for project context, target users, product positioning, and design challenges for a fuller case study."
          }
        },
        {
          title: { zh: "品牌与 UI 系统", en: "Brand and UI System" },
          body: {
            zh: "此处预留品牌关键词、色彩、字体、组件、页面视觉与移动端界面展示。",
            en: "Reserved for brand keywords, colors, typography, components, screen visuals, and mobile UI presentation."
          }
        },
        {
          title: { zh: "用户流程与动效", en: "User Flow and Motion" },
          body: {
            zh: "此处预留用户旅程、核心流程图、动效视频、GIF 与交互原型展示。",
            en: "Reserved for user journeys, key flows, motion videos, GIFs, and interactive prototypes."
          }
        }
      ]
    }
  },
  {
    slug: "space-time-overlap",
    category: "uiux",
    section: "product-design",
    title: { zh: "时空叠影", en: "Space-Time Overlap" },
    date: "2025.05",
    tags: { zh: ["Vision Pro", "体验流程设计"], en: ["Vision Pro", "Experience flow"] },
    excerpt: {
      zh: "基于 Apple Vision Pro 的 XR 大空间沉浸式交大校史体验设计。",
      en: "An immersive XR campus-history experience for Apple Vision Pro."
    },
    cover: { tone: "cyan", label: "U02" },
    assets: withProjectMedia(projectAssets("uiux", "space-time-overlap"), {
      coverImage: "/assets/uiux/space-time-overlap/cover/banner/skdy-cover.png?v=20260528-2",
      bannerImage: "/assets/uiux/space-time-overlap/cover/banner/skdy-cover.png?v=20260528-2"
    }),
    meta: {
      role: { zh: "XR 流程 / 空间体验", en: "XR flow / Spatial experience" },
      format: { zh: "Vision Pro 概念", en: "Vision Pro concept" }
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/E-edpWtn3Bg",
        title: { zh: "时空叠影项目视频", en: "Space-Time Overlap project video" },
        aspect: "wide"
      }
    },
    gallery: [
      {
        title: { zh: "设计过程", en: "Design Process" },
        src: "/assets/uiux/space-time-overlap/gallery/时空叠影.png"
      }
    ]
  },
  {
    slug: "adapt-u",
    category: "uiux",
    section: "archive",
    title: { zh: "adapt-U", en: "adapt-U" },
    date: "2024.07",
    tags: { zh: ["服务设计"], en: ["Service design"] },
    excerpt: {
      zh: "帮助来自欠发达地区的“小镇做题家”更好地适应名校的大学生活。",
      en: "A service design project helping students from underdeveloped regions adapt to elite university life."
    },
    cover: { tone: "amber", label: "U03" },
    assets: withProjectMedia(projectAssets("uiux", "adapt-u"), {
      coverImage: "/assets/uiux/adapt-u/cover/banner/adaptu-cover.png",
      bannerImage: "/assets/uiux/adapt-u/cover/banner/adaptu-cover.png"
    }),
    theme: {
      background: "#FFFFFF",
      text: "#000000",
      underline: "#56537D"
    },
    detailMode: "gallery-only",
    gallery: [
      {
        title: { zh: "设计灵感", en: "Inspiration" },
        src: "/assets/uiux/adapt-u/gallery/1-inspiration.png"
      },
      {
        title: { zh: "设计调研", en: "Research" },
        src: "/assets/uiux/adapt-u/gallery/2-research.png"
      },
      {
        title: { zh: "低保真设计", en: "Low-Fidelity Design" },
        src: "/assets/uiux/adapt-u/gallery/3-sketch.png"
      },
      {
        title: { zh: "页面展示", en: "Interface Showcase" },
        src: "/assets/uiux/adapt-u/gallery/4-interface.png"
      },
      {
        title: { zh: "使用场景", en: "Usage Scenario" },
        src: "/assets/uiux/adapt-u/gallery/5-outcome.png"
      }
    ],
    meta: {
      role: { zh: "服务设计 / 用户研究", en: "Service design / User research" },
      format: { zh: "服务系统", en: "Service system" }
    }
  },
  {
    slug: "campaign-pages",
    category: "visual",
    section: "visual",
    title: { zh: "营销页作品", en: "Campaign Pages" },
    date: "2026.04",
    tags: { zh: ["互联网设计"], en: ["Internet design"] },
    excerpt: { zh: "节日营销活动页面设计。", en: "Seasonal campaign landing page design." },
    cover: { tone: "amber", label: "V02" },
    assets: withProjectMedia(projectAssets("visual", "campaign-pages"), {
      coverImage: "/assets/visual/campaign-pages/cover/campaign-card-v5.jpg",
      bannerImage: "/assets/visual/campaign-pages/cover/banner/yxy-cover.png?v=20260601"
    }),
    theme: {
      background: "#E0EEF8",
      text: "#000000",
      underline: "#5A3638"
    },
    detailMode: "gallery-only",
    gallery: [
      {
        layout: "grid",
        images: [
          "/assets/visual/campaign-pages/gallery/content1.jpg",
          "/assets/visual/campaign-pages/gallery/content2.jpg",
          "/assets/visual/campaign-pages/gallery/content3.png",
          "/assets/visual/campaign-pages/gallery/content4.jpg",
          "/assets/visual/campaign-pages/gallery/content5.png",
          "/assets/visual/campaign-pages/gallery/content6.png"
        ]
      }
    ],
    meta: {
      role: { zh: "视觉设计 / 页面设计", en: "Visual design / Page design" },
      format: { zh: "营销页面", en: "Campaign pages" }
    }
  },
  {
    slug: "auralis",
    category: "visual",
    section: "visual",
    title: { zh: "风起之城", en: "Auralis" },
    date: "2025.11",
    tags: { zh: ["迪士尼挑战赛", "角色原画", "小组合作项目"], en: ["Disney challenge", "Character concept", "Team Project"] },
    excerpt: { zh: "从无声的荒原，到星球的和鸣。", en: "From a silent wasteland to the harmony of a planet." },
    cover: { tone: "green", label: "V01" },
    assets: withProjectMedia(projectAssets("visual", "auralis"), {
      coverImage: "/assets/visual/auralis/cover/banner/auralis-cover.png",
      bannerImage: "/assets/visual/auralis/cover/banner/auralis-cover.png"
    }),
    theme: {
      background: "#F3ECED",
      text: "#000000",
      underline: "#5A3638"
    },
    detailMode: "gallery-only",
    gallery: [
      {
        title: { zh: "世界观设计", en: "Worldbuilding Design" },
        images: ["/assets/visual/auralis/gallery/1.png", "/assets/visual/auralis/gallery/2.png"]
      },
      {
        title: { zh: "体验设计", en: "Experience Design" },
        images: [
          "/assets/visual/auralis/gallery/3.png",
          "/assets/visual/auralis/gallery/4.png",
          "/assets/visual/auralis/gallery/5.png",
          "/assets/visual/auralis/gallery/6.png"
        ]
      }
    ],
    meta: {
      role: { zh: "概念视觉 / 角色原画", en: "Concept visual / Character art" },
      format: { zh: "世界观视觉", en: "Worldbuilding visual" }
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/EptzH53731A",
        title: { zh: "概念视频", en: "Concept Video" },
        aspect: "wide"
      }
    }
  },
  {
    slug: "metamorphosis",
    category: "ai-films",
    section: "aigc",
    title: { zh: "变形记", en: "Metamorphosis" },
    date: "2025.04",
    tags: { zh: ["公益广告", "AI短片"], en: ["Public service ad", "AI short film"] },
    excerpt: {
      zh: "上海精神卫生中心-心理热线宣传短片",
      en: "A mental health hotline promotional short film for the Shanghai Mental Health Center."
    },
    cover: { tone: "violet", label: "A01" },
    assets: withProjectMedia(projectAssets("ai-films", "metamorphosis"), {
      coverImage: "/assets/ai-films/metamorphosis/cover/bxj.png",
      bannerImage: "/assets/ai-films/metamorphosis/cover/bxj.png"
    }),
    meta: {
      role: { zh: "AI 视频 / 短片", en: "AI video / Short film" },
      format: { zh: "公益广告", en: "Public service ad" }
    },
    theme: {
      background: "#E5F9F9",
      text: "#000000",
      underline: "#62BEC6"
    },
    detailMode: "gallery-only",
    gallery: [
      {
        title: { zh: "设计策略", en: "Design Strategy" },
        src: "/assets/ai-films/metamorphosis/gallery/1.png"
      },
      {
        title: { zh: "角色设计", en: "Character Design" },
        src: "/assets/ai-films/metamorphosis/gallery/2.png"
      },
      {
        title: { zh: "分镜脚本", en: "Storyboard" },
        src: "/assets/ai-films/metamorphosis/gallery/3.png"
      },
      {
        title: { zh: "流程总结", en: "Process Summary" },
        src: "/assets/ai-films/metamorphosis/gallery/4.png"
      }
    ]
  },
  {
    slug: "one-bar-courage",
    category: "ai-films",
    section: "aigc",
    title: { zh: "一格电的勇气", en: "One Bar of Courage" },
    date: "2025.04",
    tags: { zh: ["公益广告", "AI短片"], en: ["Public service ad", "AI short film"] },
    excerpt: {
      zh: "上海精神卫生中心-心理热线宣传短片",
      en: "A mental health hotline promotional short film for the Shanghai Mental Health Center."
    },
    cover: { tone: "cyan", label: "A02" },
    assets: withProjectMedia(projectAssets("ai-films", "one-bar-courage"), {
      coverImage: "/assets/ai-films/one-bar-courage/cover/banner/fj-cover.png",
      bannerImage: "/assets/ai-films/one-bar-courage/cover/banner/fj-cover.png"
    }),
    meta: {
      role: { zh: "AI 视频 / 短片", en: "AI video / Short film" },
      format: { zh: "公益广告", en: "Public service ad" }
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/oSuA-SYnlEg",
        title: { zh: "一格电的勇气项目视频", en: "One Bar of Courage project video" },
        aspect: "short"
      }
    }
  },
  {
    slug: "auralis-film",
    category: "ai-films",
    section: "archive",
    title: { zh: "百分之思", en: "Percent Thought" },
    date: "2024.11",
    tags: { zh: ["广告", "微电影", "导演"], en: ["Advertising", "Microfilm", "Director"] },
    excerpt: { zh: "百分之思矿泉水品牌广告宣传片。", en: "A brand promotional microfilm for Percent Thought mineral water." },
    cover: { tone: "green", label: "A03" },
    assets: withProjectMedia(projectAssets("ai-films", "auralis-film"), {
      coverImage: "/assets/ai-films/auralis-film/cover/banner/bfzs-cover.png",
      bannerImage: "/assets/ai-films/auralis-film/cover/banner/bfzs-cover.png"
    }),
    meta: {
      role: { zh: "导演 / 广告短片", en: "Director / Advertising short" },
      format: { zh: "品牌微电影", en: "Brand microfilm" }
    },
    media: {
      videoEmbed: {
        provider: "youtube",
        url: "https://www.youtube.com/embed/loLpJL4yKBc",
        title: { zh: "百分之思项目视频", en: "Percent Thought project video" },
        aspect: "wide"
      }
    },
    gallery: [
      { images: [
        "/assets/ai-films/auralis-film/gallery/03-1.png",
        "/assets/ai-films/auralis-film/gallery/03-2.png",
        "/assets/ai-films/auralis-film/gallery/03-3.png",
        "/assets/ai-films/auralis-film/gallery/03-4.png",
        "/assets/ai-films/auralis-film/gallery/03-5.png"
      ] }
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBySection(section: SectionKey) {
  return projects.filter((project) => project.section === section && !project.hidden);
}

export function getSection(key: SectionKey) {
  return portfolioSections.find((section) => section.key === key);
}
