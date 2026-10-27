import React from 'react';
import { BookOpen, Sparkles, TrendingUp, Compass, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const StatsBanner: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white border-y border-slate-200/80 relative overflow-hidden">
      {/* Background Accent Grids */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60" 
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Core Philosophy Block */}
        <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-6">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Planning Creed &amp; Vision</span>
          </div>

          <blockquote className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 tracking-tight leading-snug sm:leading-tight">
            “<span className="text-blue-600">책</span>처럼 사람의 마음을 끌어당기는 콘텐츠를 기획하여 귀사의 비전을 현실로 만듭니다.”
          </blockquote>

          <p className="mt-4 text-sm sm:text-base text-slate-500 font-medium italic">
            {PERSONAL_INFO.subQuote}
          </p>

          <p className="mt-6 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            성공적인 기획은 일방적인 주장이 아닌 철저한 현장 관찰과 정량 데이터에서 출발합니다.
            지자체 공공 AX 사업의 복잡한 절차부터 B2B SaaS의 온보딩 허들까지,
            사용자가 스스로 몰입할 수 있는 정교한 인터랙션과 직관적인 여정을 만듭니다.
          </p>
        </div>

        {/* 4 Quantitative Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-[#FAFAFA] rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  0{idx + 1} // Metric
                </span>
                {idx === 0 && <Award className="w-4 h-4 text-blue-600" />}
                {idx === 1 && <Compass className="w-4 h-4 text-indigo-600" />}
                {idx === 2 && <TrendingUp className="w-4 h-4 text-emerald-600" />}
                {idx === 3 && <Sparkles className="w-4 h-4 text-amber-500" />}
              </div>

              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight group-hover:text-blue-600 transition-colors">
                {stat.value}
              </div>

              <div className="mt-2 text-xs sm:text-sm font-bold text-slate-900">
                {stat.label}
              </div>

              <div className="mt-1 text-[11px] sm:text-xs text-slate-500">
                {stat.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
