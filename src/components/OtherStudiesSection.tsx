import React, { useState } from 'react';
import { ArrowRight, BarChart3, Globe, LineChart, CheckCircle2, TrendingUp, Layers, HelpCircle } from 'lucide-react';
import { OTHER_STUDIES } from '../data/portfolioData';

export const OtherStudiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'revamp' | 'data'>('revamp');

  return (
    <section id="studies" className="py-20 sm:py-28 bg-white border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2">
            <span className="inline-block w-8 h-[2px] bg-indigo-600" />
            <span>Additional Expertise &amp; Research</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-slate-950">
            SPECIAL STUDIES &amp; DATA
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl">
            프로젝트 기획을 뒷받침하는 브랜드 고도화 UI/UX 역량과
            빅데이터 공모전 기반의 정량적 시장 특성 분석 사례입니다.
          </p>
        </div>

        {/* 2-Column Side-by-Side Detailed Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Study 1: Website Revamp & Branding */}
          <div className="bg-[#FAFAFA] rounded-3xl p-7 sm:p-9 border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                  UI/UX &amp; Branding (100% 기여)
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  CTR +20% 개선
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                테이크솔루션 공식 홈페이지 고도화
              </h3>
              <p className="mt-1 text-xs text-slate-500 font-medium">
                스마트 물류 솔루션 DI/DX 전문 기업 브랜딩 및 인터랙션 전면 개편
              </p>

              {/* AS-IS vs TO-BE Comparison Box */}
              <div className="mt-6 space-y-3">
                <div className="bg-rose-50/70 border border-rose-200/70 rounded-2xl p-4">
                  <div className="text-[11px] font-bold text-rose-700 uppercase tracking-wider mb-1">
                    AS-IS (문제점)
                  </div>
                  <p className="text-xs text-rose-900 leading-relaxed">
                    산발적으로 나열된 콘텐츠 구조로 핵심 기술 경쟁력이 모호하며,
                    방문자가 서비스 가치를 인지하기 전 이탈하여 문의 전환율 저하.
                  </p>
                </div>

                <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-4">
                  <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
                    TO-BE (기획 솔루션 &amp; 성과)
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed font-medium">
                    스마트 물류 솔루션 DI/DX 전문 기업으로 포지셔닝 재정립,
                    메타데이터 체계화 및 B2B 쇼케이스 인터랙션 설계를 통해 <strong>CTR 20% 향상</strong> 달성.
                  </p>
                </div>
              </div>

              {/* Detail Points */}
              <ul className="mt-6 space-y-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>정보 구조도(IA) 전면 개편으로 솔루션 탐색 동선 30% 단축</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>검색 엔진 최적화(SEO) 및 기술 문의 폼 리드 전환율 최적화</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-900">루벤티스 / 테이크솔루션</span>
              <span className="text-blue-600 font-bold">기획 참여도 100%</span>
            </div>
          </div>

          {/* Study 2: Sejong Housing Market Big Data Analysis */}
          <div className="bg-[#FAFAFA] rounded-3xl p-7 sm:p-9 border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                  Big Data &amp; Forecasting
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  2021.03.01 ~ 2021.05.01
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                세종시 주택시장 특성분석 및 가격 예측
              </h3>
              <p className="mt-1 text-xs text-slate-500 font-medium">
                2021 세종시 주택시장 빅데이터 공모전 (전처리 30% · 분석 보고서 70%)
              </p>

              {/* Data Highlights Grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-1.5 text-indigo-600 font-bold text-[11px] mb-1">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>뉴스 크롤링 분석</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    워드클라우드로 부동산 유형별 대중 관심도(아파트 &gt; 주택 &gt; 토지) 도출.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="flex items-center gap-1.5 text-indigo-600 font-bold text-[11px] mb-1">
                    <LineChart className="w-3.5 h-3.5" />
                    <span>인구통계 복합 모델</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    유소년 인구 비중 및 상권 행정동 데이터를 결합한 신규 가격지수 지표 생성.
                  </p>
                </div>
              </div>

              {/* Analytical Insights & Limitations */}
              <div className="mt-4 bg-slate-100/80 rounded-2xl p-4 border border-slate-200/80">
                <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <HelpCircle className="w-3 h-3 text-slate-500" />
                  <span>분석 한계점 고찰 &amp; 기획적 시사점</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  실거래가 데이터의 한계와 정책 변수의 급변성을 객관적으로 분석하여,
                  단순 머신러닝 모델의 맹신을 경계하고 전국 단위 외부 데이터 결합을 통한 정교화 로드맵 제시.
                </p>
              </div>

              <ul className="mt-5 space-y-1.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>행정중심복합도시 기반 성장성과 정책 영향력 정량 입증</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>상권 데이터를 활용한 예비 창업자 맞춤형 업종 추천 인사이트 발굴</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-900">빅데이터 공모전 출품</span>
              <span className="text-indigo-600 font-bold">보고서 작성 70%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
