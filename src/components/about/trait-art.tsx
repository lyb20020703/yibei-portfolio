"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

// Line illustrations for the About traits. Every shape draws itself in
// when the row scrolls into view; a few small parts keep moving after.

export type TraitArtKind = "creator" | "ai" | "games" | "internet" | "design";

const GLOW = "#82d9ff";
const PEACH = "#ffb899";
const LINE = "rgba(255,255,255,0.72)";
const FAINT = "rgba(255,255,255,0.28)";

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay: 0.1 + i * 0.12, duration: 1.1, ease: [0.65, 0, 0.35, 1] },
      opacity: { delay: 0.1 + i * 0.12, duration: 0.2 }
    }
  })
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.5 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }
  })
};

type Stroke = { stroke?: string; fill?: string; w?: number; i?: number };

function P({ d, stroke = LINE, fill = "none", w = 1.6, i = 0 }: Stroke & { d: string }) {
  return (
    <motion.path
      d={d}
      variants={draw}
      custom={i}
      stroke={stroke}
      fill={fill}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function R({
  x, y, width, height, rx = 8, stroke = LINE, fill = "none", w = 1.6, i = 0, transform
}: Stroke & { x: number; y: number; width: number; height: number; rx?: number; transform?: string }) {
  return (
    <motion.rect
      x={x} y={y} width={width} height={height} rx={rx}
      transform={transform}
      variants={draw}
      custom={i}
      stroke={stroke}
      fill={fill}
      strokeWidth={w}
    />
  );
}

function Dot({ cx, cy, r = 3, fill = GLOW, i = 0 }: { cx: number; cy: number; r?: number; fill?: string; i?: number }) {
  return (
    <motion.circle
      cx={cx} cy={cy} r={r} fill={fill}
      variants={pop}
      custom={i}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    />
  );
}

function Ring({ cx, cy, r, stroke = LINE, fill = "none", w = 1.6, i = 0 }: Stroke & { cx: number; cy: number; r: number }) {
  return (
    <motion.circle
      cx={cx} cy={cy} r={r} variants={draw} custom={i}
      stroke={stroke} fill={fill} strokeWidth={w}
    />
  );
}

const sparkle = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`;

function Sparkle({ cx, cy, r, color = GLOW, delay = 0 }: { cx: number; cy: number; r: number; color?: string; delay?: number }) {
  return (
    <motion.g variants={pop} custom={4} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <path
        d={sparkle(cx, cy, r)}
        fill={color}
        fillOpacity={0.9}
        className="art-twinkle"
        style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${delay}s` }}
      />
    </motion.g>
  );
}

function Float({ children, y = 5, duration = 4, delay = 0 }: { children: ReactNode; y?: number; duration?: number; delay?: number }) {
  return (
    <g
      className="art-float"
      style={{ ["--art-y" as string]: `${-y}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </g>
  );
}

function Creator() {
  return (
    <>
      {/* phone */}
      <R x={110} y={22} width={108} height={198} rx={20} i={0} fill="rgba(255,255,255,0.02)" />
      <P d="M152 36 L176 36" w={3} stroke={FAINT} i={1} />
      {/* note cover */}
      <R x={122} y={50} width={84} height={96} rx={10} stroke={GLOW} fill="rgba(130,217,255,0.06)" i={1} />
      <Ring cx={186} cy={72} r={8} stroke={PEACH} fill="rgba(255,184,153,0.18)" i={2} />
      <P d="M130 136 L152 108 L166 124 L180 112 L198 136" stroke={GLOW} i={2} />
      <P d="M124 162 L200 162" stroke={FAINT} i={3} />
      <P d="M124 174 L172 174" stroke={FAINT} i={3} />
      {/* like + play row */}
      <P d="M131 204 C125 200 123 196 125 193 C127 190 130 191 131 193 C132 191 135 190 137 193 C139 196 137 200 131 204 Z" stroke={PEACH} w={1.3} i={4} />
      <P d="M176 192 L176 204 L186 198 Z" stroke={GLOW} w={1.3} i={4} />
      {/* growth chart */}
      <Float y={4} duration={4.6}>
        <R x={26} y={124} width={72} height={60} rx={12} fill="rgba(255,255,255,0.03)" i={2} />
        <P d="M40 172 L40 164 M54 172 L54 156 M68 172 L68 148 M82 172 L82 138" stroke={GLOW} w={5} i={3} />
        <P d="M38 150 L56 140 L66 144 L84 128 M76 128 L84 128 L84 136" stroke={PEACH} w={1.4} i={4} />
      </Float>
      {/* floating heart */}
      <Float y={7} duration={3.4} delay={0.4}>
        <P
          d="M256 98 C234 84 228 70 236 62 C242 56 251 58 256 67 C261 58 270 56 276 62 C284 70 278 84 256 98 Z"
          stroke={PEACH}
          fill="rgba(255,184,153,0.14)"
          i={3}
        />
      </Float>
      <Sparkle cx={262} cy={156} r={10} />
      <Sparkle cx={62} cy={66} r={7} color={PEACH} delay={1.1} />
    </>
  );
}

function Ai() {
  return (
    <>
      {/* terminal */}
      <R x={28} y={38} width={176} height={124} rx={14} fill="rgba(255,255,255,0.025)" i={0} />
      <P d="M28 62 L204 62" stroke={FAINT} i={1} />
      <Dot cx={44} cy={50} r={3} fill="rgba(255,255,255,0.35)" i={0} />
      <Dot cx={56} cy={50} r={3} fill="rgba(255,255,255,0.35)" i={1} />
      <Dot cx={68} cy={50} r={3} fill="rgba(255,255,255,0.35)" i={2} />
      <P d="M44 80 L52 86 L44 92" stroke={GLOW} w={1.8} i={1} />
      <P d="M62 86 L136 86" i={2} />
      <P d="M44 106 L156 106" stroke={FAINT} i={2} />
      <P d="M44 120 L120 120" stroke={FAINT} i={3} />
      <P d="M44 134 L140 134" stroke={FAINT} i={3} />
      <motion.rect
        x={44} y={142} width={8} height={12} rx={1.5} fill={GLOW}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
      />
      {/* node graph */}
      <R x={216} y={104} width={68} height={44} rx={10} fill="rgba(130,217,255,0.06)" stroke={GLOW} i={2} />
      <P d="M226 118 L262 118" stroke={GLOW} i={3} />
      <P d="M226 130 L248 130" stroke={FAINT} i={3} />
      <R x={232} y={180} width={68} height={44} rx={10} fill="rgba(255,255,255,0.025)" i={3} />
      <P d="M242 194 L278 194" stroke={PEACH} i={4} />
      <P d="M242 206 L266 206" stroke={FAINT} i={4} />
      <R x={110} y={180} width={68} height={44} rx={10} fill="rgba(255,255,255,0.025)" i={3} />
      <P d="M120 194 L156 194" i={4} />
      <P d="M120 206 L142 206" stroke={FAINT} i={4} />
      <P d="M178 202 C206 202 206 202 232 202" stroke={GLOW} w={1.4} i={5} />
      <P d="M284 126 C306 126 306 166 284 180" stroke={GLOW} w={1.4} i={5} />
      <Dot cx={178} cy={202} r={3.5} i={5} />
      <Dot cx={232} cy={202} r={3.5} i={5} />
      <Dot cx={284} cy={126} r={3.5} i={5} />
      <Dot cx={284} cy={180} r={3.5} fill={PEACH} i={5} />
      <Sparkle cx={262} cy={56} r={18} />
      <Sparkle cx={292} cy={86} r={7} color={PEACH} delay={0.8} />
    </>
  );
}

function Games() {
  return (
    <>
      {/* cards */}
      <Float y={5} duration={4.2} delay={0.3}>
        <R x={226} y={34} width={46} height={64} rx={7} transform="rotate(-6 249 66)" fill="rgba(255,255,255,0.025)" stroke={FAINT} i={0} />
        <R x={240} y={38} width={46} height={64} rx={7} transform="rotate(12 263 70)" fill="rgba(255,184,153,0.08)" stroke={PEACH} i={1} />
        <P d="M262 58 L270 70 L262 82 L254 70 Z" stroke={PEACH} w={1.4} i={2} />
      </Float>
      {/* gamepad */}
      <P
        d="M98 108 C98 94 110 86 126 86 L194 86 C210 86 222 94 222 108 L236 158 C241 177 222 189 207 177 L191 160 L129 160 L113 177 C98 189 79 177 84 158 Z"
        fill="rgba(255,255,255,0.03)"
        i={0}
      />
      <P d="M121 103 h10 v10 h10 v10 h-10 v10 h-10 v-10 h-10 v-10 h10 z" stroke={GLOW} w={1.4} i={1} />
      <Dot cx={192} cy={106} r={5} i={2} />
      <Dot cx={205} cy={119} r={5} fill={PEACH} i={3} />
      <Dot cx={179} cy={119} r={5} fill="rgba(255,255,255,0.5)" i={3} />
      <Dot cx={192} cy={132} r={5} fill="rgba(255,255,255,0.5)" i={4} />
      <P d="M150 128 L160 128 M150 136 L160 136" stroke={FAINT} i={2} />
      {/* die */}
      <Float y={4} duration={3.6}>
        <R x={26} y={164} width={46} height={46} rx={9} transform="rotate(-12 49 187)" fill="rgba(130,217,255,0.06)" stroke={GLOW} i={2} />
        <g transform="rotate(-12 49 187)">
          <Dot cx={38} cy={176} r={3} fill={GLOW} i={3} />
          <Dot cx={49} cy={187} r={3} fill={GLOW} i={4} />
          <Dot cx={60} cy={198} r={3} fill={GLOW} i={5} />
        </g>
      </Float>
      {/* meeple */}
      <P
        d="M262 214 L250 214 C248 206 252 196 258 192 C250 190 242 186 244 180 C246 174 256 176 262 178 C260 172 262 162 270 162 C278 162 280 172 278 178 C284 176 294 174 296 180 C298 186 290 190 282 192 C288 196 292 206 290 214 L278 214 L270 202 Z"
        stroke={PEACH}
        fill="rgba(255,184,153,0.1)"
        i={3}
      />
      <Sparkle cx={66} cy={64} r={10} />
      <Sparkle cx={160} cy={54} r={6} color={PEACH} delay={0.9} />
    </>
  );
}

function Internet() {
  return (
    <>
      {/* browser */}
      <R x={40} y={34} width={200} height={144} rx={14} fill="rgba(255,255,255,0.025)" i={0} />
      <P d="M40 58 L240 58" stroke={FAINT} i={1} />
      <Dot cx={54} cy={46} r={3} fill="rgba(255,255,255,0.35)" i={0} />
      <Dot cx={66} cy={46} r={3} fill="rgba(255,255,255,0.35)" i={1} />
      <R x={84} y={41} width={120} height={10} rx={5} stroke={FAINT} w={1.2} i={1} />
      <R x={56} y={72} width={74} height={56} rx={8} stroke={GLOW} fill="rgba(130,217,255,0.06)" i={2} />
      <Ring cx={78} cy={92} r={7} stroke={GLOW} i={3} />
      <P d="M62 120 L84 104 L98 114 L124 96" stroke={GLOW} w={1.4} i={3} />
      <P d="M142 78 L222 78" i={2} />
      <P d="M142 92 L206 92" stroke={FAINT} i={3} />
      <P d="M142 106 L214 106" stroke={FAINT} i={3} />
      <P d="M56 146 L120 146 M56 160 L96 160" stroke={FAINT} i={4} />
      {/* globe */}
      <Float y={4} duration={5} delay={0.5}>
        <Ring cx={276} cy={50} r={20} stroke={GLOW} fill="rgba(130,217,255,0.06)" i={2} />
        <P d="M256 50 L296 50 M276 30 C266 40 266 60 276 70 M276 30 C286 40 286 60 276 70" stroke={GLOW} w={1.2} i={3} />
      </Float>
      {/* chat bubbles */}
      <Float y={6} duration={3.8}>
        <P
          d="M214 120 L276 120 C286 120 292 126 292 136 C292 146 286 152 276 152 L232 152 L218 162 L220 151 C210 149 204 144 204 136 C204 126 208 120 214 120 Z"
          stroke={PEACH}
          fill="rgba(255,184,153,0.1)"
          i={3}
        />
        <Dot cx={234} cy={136} r={3} fill={PEACH} i={4} />
        <Dot cx={248} cy={136} r={3} fill={PEACH} i={5} />
        <Dot cx={262} cy={136} r={3} fill={PEACH} i={6} />
      </Float>
      <Float y={5} duration={4.4} delay={0.8}>
        <P
          d="M38 196 L84 196 C92 196 98 202 98 210 C98 218 92 224 84 224 L50 224 L36 232 L38 222 C30 220 26 216 26 210 C26 202 30 196 38 196 Z"
          fill="rgba(255,255,255,0.03)"
          i={4}
        />
        <P d="M62 216 C56 212 54 209 56 206 C58 203 61 204 62 206 C63 204 66 203 68 206 C70 209 68 212 62 216 Z" stroke={PEACH} w={1.3} i={5} />
      </Float>
      {/* cursor */}
      <P d="M168 150 L168 182 L176 174 L182 188 L188 185 L182 172 L193 171 Z" fill="rgba(5,5,5,0.9)" stroke="white" w={1.4} i={5} />
      <Sparkle cx={140} cy={210} r={7} />
    </>
  );
}

function Design() {
  return (
    <>
      {/* bezier with handles */}
      <P d="M40 176 L92 64" stroke={FAINT} w={1.2} i={1} />
      <P d="M260 148 L204 60" stroke={FAINT} w={1.2} i={1} />
      <P d="M40 176 C92 64 204 60 260 148" stroke={GLOW} w={2.2} i={0} />
      <Dot cx={92} cy={64} r={4.5} fill={GLOW} i={2} />
      <Dot cx={204} cy={60} r={4.5} fill={GLOW} i={2} />
      <R x={35} y={171} width={10} height={10} rx={2} stroke="white" fill="#050505" w={1.4} i={2} />
      <R x={255} y={143} width={10} height={10} rx={2} stroke="white" fill="#050505" w={1.4} i={2} />
      {/* pen tool */}
      <Float y={3} duration={3.2}>
        <g transform="translate(218 93) rotate(-35)">
          <P d="M0 40 L-14 6 L-10 -10 L10 -10 L14 6 Z" fill="rgba(5,5,5,0.92)" stroke="white" w={1.4} i={2} />
          <P d="M0 40 L0 14" stroke="white" w={1.2} i={3} />
          <Ring cx={0} cy={10} r={3} stroke="white" w={1.2} i={3} />
          <R x={-12} y={-26} width={24} height={14} rx={3} stroke={PEACH} fill="rgba(255,184,153,0.12)" w={1.4} i={3} />
        </g>
      </Float>
      {/* cube */}
      <P
        d="M120 168 L146 181 L146 209 L120 222 L94 209 L94 181 Z M94 181 L120 194 L146 181 M120 194 L120 222"
        fill="rgba(255,255,255,0.025)"
        i={3}
      />
      <P d="M120 168 L146 181 L120 194 L94 181 Z" stroke={PEACH} fill="rgba(255,184,153,0.1)" w={1.4} i={4} />
      {/* swatches */}
      <Ring cx={228} cy={200} r={13} stroke={GLOW} fill="rgba(130,217,255,0.22)" i={4} />
      <Ring cx={248} cy={200} r={13} stroke={PEACH} fill="rgba(255,184,153,0.22)" i={5} />
      <Ring cx={268} cy={200} r={13} stroke={LINE} fill="rgba(255,255,255,0.08)" i={6} />
      <Sparkle cx={60} cy={60} r={9} color={PEACH} />
      <Sparkle cx={290} cy={96} r={6} delay={1} />
    </>
  );
}

const arts: Record<TraitArtKind, () => JSX.Element> = {
  creator: Creator,
  ai: Ai,
  games: Games,
  internet: Internet,
  design: Design
};

export function TraitArt({ kind, className }: { kind: TraitArtKind; className?: string }) {
  const Art = arts[kind];
  return (
    <motion.svg
      viewBox="0 0 320 240"
      className={className}
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <Art />
    </motion.svg>
  );
}
