import React from 'react';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山天氣判斷不要只看降雨量：預報其實很準，是看解讀功力。最信風與濕度，風代表對流；下雨不是唯一考量，風速與溫度影響有時更嚴重。預報是資訊，現場是證據，判斷才是能力。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手第一階段先做：查氣象署山區預報、看風與濕度、確認午後雷雨、設定撤退條件。</li>
<li>預報是很多系統各自運算，有矛盾，要判斷可信度與優先順序。</li>
<li>也要看隊員耐受程度與日長時間，有人一滴雨都不能滴到。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：懂怎麼看，比一直看重要</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">天氣不用一直看</h4><p className="text-sm text-slate-300 leading-relaxed">天氣不用一直看，那只是數值模型的模擬，懂怎麼看比一直看還重要，日期越接近越準。一直刷預報不會讓判斷變好，解讀功力才會。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">現場一定最準</h4><p className="text-sm text-slate-300 leading-relaxed">現場天氣跟預報不一樣時，現場一定是最準的。預報是資訊，現場是證據，撤退時機看即時天候系統性的連續不佳。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">把整套解讀給隊員</h4><p className="text-sm text-slate-300 leading-relaxed">因天氣取消或延期隊員不服氣，我會把整套解讀分析給隊員看：風、濕度、溫度、降雨與隊員耐受一起講清楚，判斷有依據，隊伍才服氣。</p></div>
</div>
</div>
</section>);
const FAQS:{q:string;a:React.ReactNode}[]=[
{q:'天氣預報說會下雨，還可以出發嗎？',a:<>不只看會不會下雨，要看雨量、風、濕度、溫度、隊員耐受與日長。預報通常偏悲觀，解讀功力決定判斷；系統性連續不佳就取消或撤退。</>},
{q:'降雨機率 30% 代表安全嗎？',a:<>不代表。降雨機率是機率不是雨量，山區午後對流與地形降雨變化快，要一起看濕度、風與雷雨條件。</>},
{q:'怎麼用 Windy 或氣象署資料判斷山區天氣？',a:<>氣象署看山區預報，Windy 看相對濕度、結冰高度、600hPa 風向、Airgram 與大尺度小尺度降雨，不要只看降雨量。延伸閱讀：<a className={linkCls} href="/chapter41/">Windy 圖層教學手冊</a>、<a className={linkCls} href="/tool39/">登山出團氣象確認清單</a>。</>},
{q:'午後雷雨怎麼預防？',a:<>早出發、避開午後稜線與山頂、聽雷聲就下撤到安全位置，不要在空曠高處停留。時間規劃預留餘裕，不要摸晚黑趕路。</>},
{q:'什麼情況一定要取消或撤退？',a:<>即時天候系統性的連續不佳、強風低溫造成失溫風險、隊員耐受不足，就取消或撤退。安全撤退也是成功登山。</>},
{q:'平地天氣跟山頂差多少？',a:<>海拔越高溫度越低，山頂風更強、濕度更高。冬天有太陽輻射熱不見得冷，冷的是夜間與凌晨，最冷時相對濕度最高，可能要刷濕的植被。</>},
{q:'預報不準嗎？',a:<>預報其實很準，是看解讀的功力。預報是很多系統各自運算，有矛盾，要懂得判斷可信度與優先順序；現場一定是最準的。</>},
];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山天氣判斷常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括中央氣象署氣象預報、國家公園署入園規定、警政署入山申請與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter02/">登山行前規劃</a>、<a className={linkCls} href="/chapter41/">Windy 圖層教學手冊</a>、<a className={linkCls} href="/tool39/">登山出團氣象確認清單</a>、<a className={linkCls} href="/chapter42/">失溫</a>、<a className={linkCls} href="/chapter43/">登山行程的安全餘裕</a>。</p>
</div>
</div>
</section>);
