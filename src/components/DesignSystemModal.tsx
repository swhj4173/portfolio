import React from 'react';
import { X, Layers, Compass, Palette, Type, MousePointer, Monitor } from 'lucide-react';

interface DesignSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignSystemModal: React.FC<DesignSystemModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-950 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">
            <Layers className="w-4 h-4" />
            <span>Design System &amp; Architecture Audit</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            설계 시스템 요약표 &amp; 원본 대비 변경점
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            참고 사이트(Webflix Freelancer)의 레이아웃 구조, 간격 시스템, 인터랙션을 추출하여 기획자 강다영 포트폴리오로 재설계한 스펙 명세서입니다.
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto text-slate-800">
          {/* 1. One-line change summary (산출물 3번) */}
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-5">
            <div className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-blue-600" />
              <span>원본 대비 변경점 (한 줄 요약)</span>
            </div>
            <p className="text-sm font-semibold text-blue-950 leading-relaxed">
              “원본(Webflow 프리랜스 개발자)의 원색 블루·보라 캐주얼 톤을 공공 AX·B2B SaaS에 적합한 신뢰감 있는 코발트 블루(#2563EB) 및 미드나잇 슬레이트(#0B1221)로 교체하고, 망고그로테스크 헤드라인은 Anton+Pretendard 볼드 시스템으로 전환하여 26.8억 예산과 실무 4년 7개월의 데이터 기반 기획 역량을 직관적인 인터랙션 카드로 전면 매핑함.”
            </p>
          </div>

          {/* 2. Design System Table (산출물 2번) */}
          <div>
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>참고한 설계 시스템 요약표</span>
            </h3>

            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                    <th className="p-3.5">구분</th>
                    <th className="p-3.5">스펙 / 스케일 정의</th>
                    <th className="p-3.5">적용 규칙 및 의도</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-blue-600" /> 간격 스케일 (Spacing)
                    </td>
                    <td className="p-3.5 font-mono text-slate-700">
                      p-3.5 (14px), p-6 (24px), p-8 (32px), py-20~28 (80~112px), gap-4~8 (16~32px)
                    </td>
                    <td className="p-3.5 text-slate-600">
                      섹션 간 대형 호흡(80~112px), 카드 내부 24~32px 패딩 유지, outer padding ≥ inner padding 원칙 준수
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5 text-indigo-600" /> 타이포 스케일 (Typography)
                    </td>
                    <td className="p-3.5 font-mono text-slate-700">
                      Headline: 5rem~7.25rem (leading-none, condensed) <br />
                      Section Title: 2.5rem~4.5rem <br />
                      H3/H4: 1.25rem~1.75rem, Body: 0.875rem~1rem
                    </td>
                    <td className="p-3.5 text-slate-600">
                      Mangogrotesque 계열의 웅장한 대문자 응축 타이포(Anton)와 한글 본문(Pretendard)의 시각적 계층화(Contrast Ratio 4.5:1 이상)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-emerald-600" /> 색상 팔레트 (Palette)
                    </td>
                    <td className="p-3.5 text-slate-700 font-mono">
                      Bg: #FAFAFA / #FFFFFF <br />
                      Dark Surface: #0B1120 / #0F172A <br />
                      Primary: #2563EB (Accent: #0D9488, #7C3AED)
                    </td>
                    <td className="p-3.5 text-slate-600">
                      아이덴티티 고유의 신뢰감 있는 코발트 블루와 차콜 다크 카드의 강렬한 듀얼 톤 대비 구현
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                      <MousePointer className="w-3.5 h-3.5 text-amber-600" /> 인터랙션 스펙 (Interactions)
                    </td>
                    <td className="p-3.5 text-slate-700">
                      - 회전 배지: 24s linear 무한 회전 (호버 시 일시 정지) <br />
                      - 카드 호버: scale(1.01) + shadow-xl (transition 300ms) <br />
                      - 모달 &amp; 아코디언: ease-out 200ms 트랜지션
                    </td>
                    <td className="p-3.5 text-slate-600">
                      원형 텍스트 패스 회전 애니메이션, 클릭 가능한 다이얼로그 모달, 필터링 반응형 인터랙션
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-rose-600" /> 반응형 브레이크포인트 (Responsive)
                    </td>
                    <td className="p-3.5 font-mono text-slate-700">
                      sm: 640px, md: 768px, lg: 1024px, xl: 1280px <br />
                      Max container: 1280px (max-w-7xl)
                    </td>
                    <td className="p-3.5 text-slate-600">
                      데스크톱(3열 카드 및 2열 프로젝트), 태블릿/모바일(1열 카드 전환 및 원형 배지 위치 자동 조정)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Content Mapping Breakdown */}
          <div>
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider mb-3">
              포트폴리오 콘텐츠 매핑 상세
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">참고 사이트 컴포넌트</span>
                <p className="text-slate-600">Hero Avatar + Circular Text</p>
                <p className="text-slate-600">Hero 3-Card Grid (Web design / Development)</p>
                <p className="text-slate-600">Selected Work 6 Projects</p>
                <p className="text-slate-600">About Me / Testimonials</p>
                <p className="text-slate-600">Contact Form &amp; Budget options</p>
              </div>
              <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-200">
                <span className="font-bold text-blue-900 block mb-1">강다영 포트폴리오 적용 매핑</span>
                <p className="text-blue-950 font-medium">기획자 PM 아바타 + 회전 원형 텍스트 패스</p>
                <p className="text-blue-950 font-medium">Service &amp; UX (26.8억 제안) + Data &amp; SaaS (온보딩 75%)</p>
                <p className="text-blue-950 font-medium">양주시·경산시·광진구 공공 AX + Stockflow·RPA·쇼핑몰</p>
                <p className="text-blue-950 font-medium">회사 홈피 고도화(CTR +20%) + 세종시 주택 빅데이터 분석</p>
                <p className="text-blue-950 font-medium">공공 AX/SaaS 맞춤 폼 + 다이렉트 이메일·전화 원클릭 복사</p>
              </div>
            </div>
          </div>

          <div className="text-right pt-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors cursor-pointer"
            >
              확인 완료
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
