import React, { useState } from 'react';
import { ArrowDownRight, Layers, Sparkles, TrendingUp, Users, CheckCircle2, ShieldCheck, Database, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork, onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'metrics'>('architecture');

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Ethereal Ambient Gradient Backdrop */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-x-0 -top-20 -z-10 h-[700px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-tr from-blue-100/60 via-indigo-50/70 to-rose-50/50 blur-3xl opacity-75 transform-gpu" />
        <div className="absolute right-10 top-20 w-[400px] h-[400px] bg-sky-100/40 blur-2xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Kicker & Floating Rotating Badge Row */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for PM · AX Service Planning</span>
              <span className="text-slate-300">/</span>
              <span className="text-blue-600 font-bold">총 경력 4년 7개월+</span>
            </div>
            <p className="text-base sm:text-lg font-medium text-slate-700">
              {PERSONAL_INFO.catchphrase}
            </p>
          </div>

          {/* Signature Rotating Circular Sticker Badge */}
          <div className="absolute right-0 -top-12 sm:-top-8 hidden md:flex items-center justify-center">
            <div className="relative w-44 h-44 flex items-center justify-center group cursor-pointer">
              {/* Rotating SVG Curved Text */}
              <svg 
                className="w-full h-full animate-spin-slow select-none pointer-events-none" 
                viewBox="0 0 200 200"
              >
                <path
                  id="circlePath"
                  d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
                  fill="none"
                />
                <text className="text-[10px] uppercase font-bold tracking-[0.22em] fill-slate-800">
                  <textPath href="#circlePath" startOffset="0%">
                    • DATA-DRIVEN SERVICE PLANNER • KANG DA-YOUNG • PM &amp; UX STRATEGY
                  </textPath>
                </text>
              </svg>

              {/* Center Portrait / Avatar Graphic */}
              <div className="absolute inset-0 m-auto w-24 h-24 rounded-full bg-gradient-to-b from-blue-500 to-indigo-700 p-[2px] shadow-lg transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center overflow-hidden relative">
                  {/* Clean Vector Stylized Planner Avatar */}
                  <div className="relative flex flex-col items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-amber-100 border-2 border-slate-900 flex items-center justify-center relative overflow-hidden">
                      {/* Hair */}
                      <div className="absolute top-0 w-full h-4 bg-slate-900 rounded-b-md" />
                      {/* Face features */}
                      <div className="flex gap-2 z-10 mt-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                      </div>
                      <div className="w-2.5 h-1 bg-rose-400 rounded-full mt-1.5 z-10" />
                    </div>
                    {/* Torso with Smart Business Casual */}
                    <div className="w-14 h-8 bg-blue-600 rounded-t-xl mt-0.5 flex items-center justify-center text-[10px] text-white font-bold tracking-tighter">
                      PM
                    </div>
                  </div>
                  {/* Small Floating Badge */}
                  <span className="absolute bottom-1 bg-slate-900 text-[8px] font-bold text-white px-2 py-0.5 rounded-full">
                    강다영
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Giant Skewed Condensed Hero Headline */}
        <div className="mt-2 mb-10 select-none">
          <h1 className="font-display text-6xl sm:text-8xl lg:text-[7.25rem] font-black uppercase leading-[0.88] tracking-tight text-slate-950">
            <span className="block transform transition-transform duration-500 hover:translate-x-1">
              {PERSONAL_INFO.heroHeadline1}
            </span>
            <span className="block mt-2 sm:mt-3">
              <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">
                {PERSONAL_INFO.heroHeadline2}
              </span>{' '}
              <span className="text-slate-950">{PERSONAL_INFO.heroHeadline3}</span>
            </span>
          </h1>

          {/* Sub-tags and Core Domains */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold text-slate-600">
            {PERSONAL_INFO.workTypes.map((type, i) => (
              <React.Fragment key={type}>
                <span className="hover:text-blue-600 transition-colors">{type}</span>
                {i < PERSONAL_INFO.workTypes.length - 1 && (
                  <span className="text-slate-300 font-normal">/</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Hero 3-Card Signature Grid (Exact pattern from reference) */}
        <div id="services" className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4">
          {/* Card 1: 2-Column Wide Left Card (span 6 or 7) */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold text-blue-600 tracking-wider uppercase bg-blue-50 px-3 py-1 rounded-full">
                    Planning Philosophy
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <button 
                      onClick={() => setActiveTab('architecture')}
                      className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${activeTab === 'architecture' ? 'bg-slate-100 text-slate-900 font-bold' : 'hover:text-slate-600'}`}
                    >
                      설계 흐름
                    </button>
                    <span>·</span>
                    <button 
                      onClick={() => setActiveTab('metrics')}
                      className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${activeTab === 'metrics' ? 'bg-slate-100 text-slate-900 font-bold' : 'hover:text-slate-600'}`}
                    >
                      실행 지표
                    </button>
                  </div>
                </div>

                <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight">
                  배움의 <span className="text-blue-600">‘기회’</span>가 아닌 <span className="text-blue-600">‘방식’</span>을 혁신하고,
                  복잡한 비즈니스 로직을 누구나 쓰기 쉬운 <span className="underline decoration-sky-300 underline-offset-4">직관적 UX</span>로 전환합니다.
                </p>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  공공 AX 및 에듀테크 플랫폼부터 B2B 물류 WMS·RPA 자동화 SaaS까지,
                  사용자 리서치와 정량 데이터를 기반으로 기획 의도를 제품의 실질적 성과로 증명해왔습니다.
                </p>
              </div>

              {/* Dynamic Interactive Service Architecture Box */}
              <div className="mt-6 pt-5 border-t border-slate-100">
                {activeTab === 'architecture' ? (
                  <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200/80">
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                      <span>End-to-End Service Pipeline</span>
                      <span className="text-blue-600">Standard Framework</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                        <Database className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                        <div className="font-bold text-slate-900">1. Data Insight</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">정량 데이터·요구사항</div>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-blue-200 shadow-2xs relative">
                        <div className="absolute -left-2 top-1/2 -translate-y-1/2 text-slate-300 font-bold">→</div>
                        <Layers className="w-4 h-4 text-indigo-600 mx-auto mb-1" />
                        <div className="font-bold text-indigo-950">2. UX Logic & IA</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">온보딩·시나리오 정의</div>
                        <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-slate-300 font-bold">→</div>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                        <Sparkles className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                        <div className="font-bold text-slate-900">3. Product Impact</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">수주 및 전환율 극대화</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-100">
                      <div className="text-blue-900 font-bold text-sm">26.8억원+</div>
                      <div className="text-blue-700 text-[11px] mt-0.5">누적 기획·수행 예산 규모</div>
                    </div>
                    <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100">
                      <div className="text-emerald-900 font-bold text-sm">+150% 개선</div>
                      <div className="text-emerald-700 text-[11px] mt-0.5">온보딩 완료율 (30%→75%)</div>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between">
                  <button
                    onClick={onExploreWork}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer group/btn"
                  >
                    <span>수행 프로젝트 전체 보기</span>
                    <ArrowDownRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
                  </button>
                  <span className="text-[11px] text-slate-400">
                    양주시 · 경산시 · 광진구 · NIPA · 중기부
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Black Card - Service & UX Planning (span 3) */}
          <div className="lg:col-span-3 bg-[#0B1221] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-xl border border-slate-800/80 hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl uppercase tracking-tight text-white font-black">
                  Service &amp; UX
                </h3>
                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-6 font-medium">
                사용자 중심 End-to-End 인터랙션과 직관적 워크플로우 설계
              </p>

              {/* Distinctive checklist with sharp SVG icons */}
              <ul className="space-y-3.5 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">100% 맞춤형 UX 설계:</strong> 학습자·운영자 복합 여정 최적화
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">대형 공공 AX 제안:</strong> 총 26.8억 규모 사업 수주 및 기획 리딩
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">셀프 온보딩 단순화:</strong> 비개발자도 즉시 쓰는 직관적 인터랙션
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">오픈마켓형 LMS:</strong> 수준별 맞춤 콘텐츠와 멘토링 결합
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>기여도: 기획 90~100%</span>
              <span className="text-blue-400 font-semibold">Core Expertise</span>
            </div>
          </div>

          {/* Card 3: Black Card - Data & SaaS Strategy (span 3) */}
          <div className="lg:col-span-3 bg-[#0B1221] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-xl border border-slate-800/80 hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl uppercase tracking-tight text-white font-black">
                  Data &amp; SaaS
                </h3>
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-6 font-medium">
                정량 지표 기반 가치 입증 및 구독형 SaaS 비즈니스 구조화
              </p>

              {/* Distinctive checklist with sharp SVG icons */}
              <ul className="space-y-3.5 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">온보딩 완료율 +150%:</strong> UT 기반 30% → 75% 극대화
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">구독 SaaS 수익화:</strong> WMS 솔루션 도입 첫 해 7% 매출 발생
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">부동산 빅데이터 분석:</strong> 크롤링 및 인구통계 결합 가격 모델링
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">B2B 쇼핑몰 통합관리:</strong> 2억 원 신규 보급 매출 창출 기여
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>사회조사분석사 2급 보유</span>
              <span className="text-emerald-400 font-semibold">Quantitative</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
