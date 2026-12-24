import React from 'react';
import faqsData from '../data/faqs.json';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山天氣怎麼看？登山天氣預報不要只看降雨量：預報其實很準，是看解讀功力。最信風與濕度，風代表對流；下雨不是唯一考量，風速與溫度影響有時更嚴重。預報是資訊，現場是證據，判斷才是能力。這套登山氣象判讀，講的就是登山天氣判讀。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手第一階段先做：查中央氣象署山區預報、看風與濕度、確認午後雷雨、設定撤退條件。</li>
<li>預報是很多系統各自運算，有矛盾，要判斷可信度與優先順序。</li>
<li>也要看隊員耐受程度與日長時間，有人一滴雨都不能滴到。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">爬山天氣、Windy 怎麼看與登山下雨怎麼辦</h3>
<p className="text-sm text-slate-300 leading-relaxed mb-3">爬山天氣先查中央氣象署山區預報，再用 Windy 對照：Windy 怎麼看，重點是相對濕度、結冰高度、600hPa 風向、Airgram 與降雨，不要只看降雨量。登山下雨怎麼辦，先分清短暫陣雨還是系統性連續不佳：短暫陣雨穿雨衣、調整配速與衣物，防濕加風失溫；強風低溫、雷雨或隊員耐受不足，就迫降避風或撤退。</p>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：懂怎麼看，比一直看重要</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">天氣不用一直看</h4><p className="text-sm text-slate-300 leading-relaxed">天氣不用一直看，那只是數值模型的模擬，懂怎麼看比一直看還重要，日期越接近越準。一直刷預報不會讓判斷變好，解讀功力才會。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">現場一定最準</h4><p className="text-sm text-slate-300 leading-relaxed">現場天氣跟預報不一樣時，現場一定是最準的。預報是資訊，現場是證據，撤退時機看即時天候系統性的連續不佳。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">把整套解讀給隊員</h4><p className="text-sm text-slate-300 leading-relaxed">因天氣取消或延期隊員不服氣，我會把整套解讀分析給隊員看：風、濕度、溫度、降雨與隊員耐受一起講清楚，判斷有依據，隊伍才服氣。</p></div>
</div>
</div>
</section>);
type Faq={q:string;a:string;links?:{text:string;href:string}[]};
const FAQS:Faq[]=faqsData as Faq[];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山天氣判斷常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}{f.links&&<>延伸閱讀：{f.links.map((l,i)=>(<React.Fragment key={l.href}>{i>0&&'、'}<a className={linkCls} href={l.href}>{l.text}</a></React.Fragment>))}。</>}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括中央氣象署天氣預報、國家公園署入園規定、警政署入山申請與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月 24 日，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter02/">登山行前規劃</a>、<a className={linkCls} href="/chapter41/">Windy 圖層教學手冊</a>、<a className={linkCls} href="/tool39/">登山出團天氣確認清單</a>、<a className={linkCls} href="/chapter42/">失溫</a>、<a className={linkCls} href="/chapter43/">登山行程的安全餘裕</a>。</p>
</div>
</div>
</section>);
