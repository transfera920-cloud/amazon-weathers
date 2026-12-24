import React from 'react';
import { Clock, BookMarked, Smartphone, ShieldCheck, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero-section"
      className="relative pt-16 pb-12 sm:pt-20 sm:pb-16 bg-gradient-to-b from-[#0b1015] via-slate-950 to-[#0b1015] text-stone-100 border-b border-slate-900 overflow-hidden"
      aria-labelledby="main-heading"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Brand Link */}
        <div className="mb-4">
          <a
            href="https://amazon-hike.com/"
            className="inline-flex items-center text-sm sm:text-base font-medium text-stone-300 hover:text-emerald-400 transition-colors"
          >
            亞馬遜國家山岳協會
          </a>
        </div>

        {/* Chapter Number Eyebrow Badge */}
        <div className="mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-900/90 text-stone-400 border border-slate-800 tracking-wider">
            第四章
          </span>
        </div>

        {/* The ONLY H1 of the Document */}
        <h1
          id="main-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight"
        >
          登山天氣判讀｜天氣預報解讀與撤退判斷
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-stone-300 max-w-3xl leading-relaxed mb-6">
          登山天氣怎麼看？理解山岳天氣變化，學習解讀登山天氣預報與 Windy，做出安全登山決策。
        </p>

        {/* Reading Meta Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-stone-400 mb-8 pb-4 border-b border-slate-800/80">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>閱讀時間 · 約 18 分鐘</span>
          </div>
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <BookMarked className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span>9 節內容 · 完整架構</span>
          </div>
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <Smartphone className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>手機優先閱讀 (Mobile-First)</span>
          </div>
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
            <span>AMNA 登山安全標準</span>
          </div>
        </div>

        {/* Quick Jump CTA */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            建議依序循序研讀，或使用下方章節目錄跳轉至特定單元。
          </p>
          <a
            href="#core-concept"
            className="inline-flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            <span>開始研讀</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
