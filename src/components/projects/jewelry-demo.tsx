import { useState } from "react";

const root = "/assets/games/billionaire/sticker/";
const deck = [0, 5, 4, 2, 3, 1, 0, 2, 3, 1, 0, 0];
function fresh() {
  return { hand: deck.slice(0,4), draw: deck.slice(4), discard: [] as number[], slots: [] as number[], hp: 80, spent: 0, round: 1, redraw: true, penalty: false, result: "" };
}
type Game = ReturnType<typeof fresh>;

function draw(g: Game, count: number) {
  while (count-- && g.hand.length < 8) {
    if (!g.draw.length) {
      g.draw = g.discard.splice(0);
      for (let i = g.draw.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [g.draw[i],g.draw[j]] = [g.draw[j],g.draw[i]];
      }
    }
    const id = g.draw.shift();
    if (id === undefined) break;
    g.hand.push(id);
  }
}

export function JewelryDemo({zh}:{zh:boolean}) {
  const [game,set] = useState(fresh);
  const t = (a:string,b:string)=>zh?a:b;
  const names = zh ? ["奶茶自由","盲盒十连","名牌包","刷短视频","狠狠种草","信用卡"] :
    ["Tea","Blind box","Handbag","Video","Wishlist","Credit"];
  const amounts = ["30,000","60–90k","120,000","+15 HP","+20 HP ×1.3","×2"];
  const won = game.spent >= 500000;
  const done = won || game.hp <= 0;
  const big = game.round % 3 === 0;
  function act(action:"hand"|"slots"|"redraw"|"pay", index=0) {
    if(done)return;
    const g = structuredClone(game);
    if(action==="pay"){
      let credit=g.slots.includes(5), boost=false, sum=0;
      for(const id of g.slots){
        if(id===5)continue;
        if(id>=3){g.hp=Math.min(150,g.hp+(id===4?20:15));if(id===4)boost=true;continue;}
        const base=[30000,Math.random()<.5?60000:90000,120000][id];
        sum+=Math.round(base*1.3*(credit?2:1)*(boost?1.3:1)*(g.hp>50?1:g.hp>25 ? .7:.5)*(g.penalty ? .8:1));
        credit=boost=false;
      }
      g.spent+=sum;
      g.discard.push(...g.slots.splice(0));
      g.result="+"+sum.toLocaleString("en-US");
      if(g.spent<500000){
        g.hp=Math.max(0,g.hp-(big?25:12));
        g.penalty=big;
        if(g.hp){g.round++;draw(g,2);}
      }
    }else if(action==="redraw"){
      const old=g.hand.splice(0);
      draw(g,old.length);
      g.discard.push(...old);
      draw(g,old.length-g.hand.length);
      g.redraw=false;
    }else{
      const [id]=g[action].splice(index,1);
      if(action==="hand") g.slots.push(id); else g.hand.push(id);
    }
    set(g);
    const sound=new Audio(root+(action==="pay"?"Coin":"Card")+".wav");
    sound.volume=.3;
    void sound.play().catch(()=>{});
  }
  function card(id:number,i:number,zone:"hand"|"slots"){
    const full=zone==="hand" && id!==5 && game.slots.filter(x=>x!==5).length===3;
    return <button key={i} disabled={full} onClick={()=>act(zone,i)}
      className="w-[22%] max-w-[116px] rounded-xl border-4 border-white bg-[#ffcf54] p-1 text-[11px] font-bold transition hover:-translate-y-1 disabled:opacity-50 sm:text-sm"
      style={{backgroundColor:id>=3?"#93d4ff":"#ffcf54"}}>
      <span className="block aspect-square" style={{backgroundImage:"url("+root+"StarterIcons.png)",backgroundSize:"300% 200%",backgroundPosition:(id%3)*50+"% "+Math.floor(id/3)*100+"%"}}/>
      {names[id]}<span className="block rounded-full bg-white text-[10px] sm:text-xs">{amounts[id]}</span>
    </button>;
  }
  const btn="rounded-full bg-[#ffca29] px-4 py-3 font-bold shadow-[0_4px_0_#ed6415] disabled:opacity-50";
  return <section className="mx-auto my-12 max-w-4xl px-3 text-center text-[#32190d]">
    <h2 className="text-2xl font-bold">{t("珠宝店 · 网页试玩","Jewelry shop · Browser preview")}</h2>
    <p className="my-4 text-sm">{t("单店简化版，非完整 Unity 版。点击选牌，再点退回。三张行动牌按顺序结算，信用卡额外占一格，翻倍首张消费牌。","One-shop adaptation, not the full Unity build. Tap to play or return cards. Three actions resolve in order. Credit doubles the first purchase in a separate slot.")}</p>
    <div className="overflow-hidden rounded-2xl bg-[#ffe9cc] pb-6">
      <div className="aspect-[5/1] bg-cover" style={{backgroundImage:"url("+root+"combo.png)",backgroundPosition:"center 27%"}}/>
      <div className="mx-auto my-3 w-11/12 overflow-hidden rounded-full bg-white text-sm font-bold" aria-live="polite"
        style={{backgroundImage:"linear-gradient(to right,#ff9857 "+Math.min(100,game.spent/5000)+"%,transparent 0)"}}>
        {game.spent.toLocaleString("en-US")} / 500,000　{game.result}
      </div>
      <b>HP {game.hp}/150　{t("回合","Turn")} {game.round}</b>
      {done?<div className="p-8"><h3 className="mb-6 text-2xl font-bold">{won?t("珠宝店挑战成功！","Shop cleared!"):t("消费力耗尽","Out of energy")}</h3><button className={btn} onClick={()=>set(fresh())}>{t("再来一局","Play again")}</button></div>:<>
        <p className="my-2 text-sm">{big?t("下招 −25 HP，下回合消费 −20%","Next: −25 HP, then −20% spending"):t("下招 −12 HP","Next: −12 HP")} {game.penalty?" · ×0.8":""}</p>
        <div className="flex min-h-28 items-center justify-center gap-1 bg-[#eac49c] py-2 sm:min-h-48">
          {game.slots.map((id,i)=>card(id,i,"slots"))}
          {!game.slots.length && <b>{t("从下方选牌，累计消费 50 万获胜","Choose cards below. Spend 500,000 to win.")}</b>}
        </div>
        <div className="my-4 flex justify-center gap-3 text-sm">
          <button className={btn} disabled={!game.slots.length} onClick={()=>act("pay")}>{t("开始消费","Spend")}</button>
          <button className={btn+" bg-sky-300"} disabled={!game.redraw||!game.hand.length} onClick={()=>act("redraw")}>{t("重抽","Redraw")} ×{Number(game.redraw)}</button>
        </div>
        <div className="flex flex-wrap justify-center gap-1">{game.hand.map((id,i)=>card(id,i,"hand"))}</div>
        <p className="mt-4 px-3 text-xs">{t("店铺倍率 ×1.3 · 狠狠种草强化下一笔消费 · 消费力不超过 50 时倍率降低","Shop ×1.3 · Wishlist boosts the next purchase · Spending drops at 50 HP or less")}</p>
      </>}
    </div>
  </section>;
}
