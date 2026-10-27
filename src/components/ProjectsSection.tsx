import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Eye, ShieldAlert, Sparkles, Check, Database, Bot, Box, School, Layers, ShoppingBag } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: '전체 프로젝트 (6)' },
    { id: 'public-ax', label: '공공 AX · 에듀테크 (3)' },
    { id: 'saas-rnd', label: 'B2B SaaS · R&D (2)' },
    { id: 'commerce', label: 'B2B 커머스 (1)' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  // Helper to render customized UI vector mockups per project
  const renderProjectVisual = (p: Project) => {
    switch (p.number) {
      case 1:
        // Yangju AI Classroom
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <School className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold tracking-tight">양주시 꿈자람센터 LMS</span>
              </div>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-400/30">
                AI 추천 맞춤학습
              </span>
            </div>
            <div className="space-y-2 my-2">
              <div className="bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold text-white">디지털 기초 &amp; AI 코딩</div>
                  <div className="text-[9px] text-slate-400">초·중등 맞춤형 진도율 92%</div>
                </div>
                <div className="w-7 h-7 rounded-full bg-blue-600/30 border border-blue-400 flex items-center justify-center text-[10px] font-bold">
                  92%
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                  <span className="text-slate-400 block text-[9px]">지역 참여 학습자</span>
                  <span className="font-bold text-blue-300">1,240명+</span>
                </div>
                <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                  <span className="text-slate-400 block text-[9px]">기획 기여도</span>
                  <span className="font-bold text-emerald-400">90%</span>
                </div>
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>LMS 아키텍처 · 지자체 연계</span>
              <span className="text-blue-400 font-semibold">Budget 4.3억</span>
            </div>
          </div>
        );
      case 2:
        // Gyeongsan Smart Learning
        return (
          <div className="w-full h-full bg-gradient-to-br from-teal-950 via-slate-900 to-emerald-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-400" />
                <span className="text-xs font-bold tracking-tight">경산시 스마트학습지원</span>
              </div>
              <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-400/30">
                오픈마켓형 UX
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-2 text-center text-[10px]">
              <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                <div className="font-bold text-teal-300">학습</div>
                <div className="text-[9px] text-slate-400">맞춤 진단</div>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                <div className="font-bold text-amber-300">독서</div>
                <div className="text-[9px] text-slate-400">자기주도</div>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                <div className="font-bold text-sky-300">멘토링</div>
                <div className="text-[9px] text-slate-400">진로 연계</div>
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>지역아동센터 분산망 통합</span>
              <span className="text-teal-400 font-semibold">기획 100% · Budget 5.7억</span>
            </div>
          </div>
        );
      case 3:
        // Gwangjin Future Tech
        return (
          <div className="w-full h-full bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-bold tracking-tight">광진미래기술체험관</span>
              </div>
              <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-400/30">
                End-to-End 플랫폼
              </span>
            </div>
            <div className="my-2 bg-white/5 border border-white/10 rounded-xl p-2.5">
              <div className="flex items-center justify-between text-[10px] mb-1.5">
                <span className="text-purple-300 font-bold">광진구민 원스톱 신청 여정</span>
                <span className="text-emerald-400">수료율 96%</span>
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-400 border-t border-white/10 pt-1.5">
                <span>구민인증 API</span>
                <span>→</span>
                <span>대기열 신청</span>
                <span>→</span>
                <span>이력관리</span>
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>0에서 신규 구축 완료</span>
              <span className="text-purple-400 font-semibold">Budget 7.0억</span>
            </div>
          </div>
        );
      case 4:
        // Stockflow WMS SaaS
        return (
          <div className="w-full h-full bg-gradient-to-br from-orange-950 via-slate-900 to-amber-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-bold tracking-tight">Stockflow WMS SaaS</span>
              </div>
              <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full border border-orange-400/30">
                NIPA 유망 SaaS
              </span>
            </div>
            <div className="my-2 bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-white">On-demand 물류 관리 UX</div>
                <div className="text-[9px] text-slate-400">비전문가도 3분 내 입·출고 처리</div>
              </div>
              <div className="bg-orange-500/30 text-orange-300 border border-orange-400/40 px-2 py-1 rounded text-[10px] font-bold">
                7% 신규 매출
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>구독형 SaaS 아키텍처</span>
              <span className="text-orange-400 font-semibold">기여도 100% · Budget 4.64억</span>
            </div>
          </div>
        );
      case 5:
        // BizAutomate RPA SaaS
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold tracking-tight">BizAutomate RPA SaaS</span>
              </div>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-400/30">
                중기부 기술혁신
              </span>
            </div>
            <div className="my-2 bg-white/5 border border-white/10 rounded-xl p-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                <span>셀프 온보딩 완료율 극대화</span>
                <span className="text-cyan-300 font-mono">30% → 75%</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-1 flex">
                <div className="bg-slate-500 h-full w-[30%]" />
                <div className="bg-cyan-400 h-full w-[45%]" />
              </div>
              <div className="text-[9px] text-slate-400 mt-1 flex justify-between">
                <span>초기 테스트 (30%)</span>
                <span className="text-cyan-300 font-bold">개선 후 75% 달성 (+150%)</span>
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>만족도 4.5/5점 달성</span>
              <span className="text-cyan-400 font-semibold">Budget 5.0억</span>
            </div>
          </div>
        );
      case 6:
      default:
        // Shopping Mall Integration
        return (
          <div className="w-full h-full bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 p-5 flex flex-col justify-between text-white relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold tracking-tight">쇼핑몰 다채널 통합관리</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-400/30">
                혁신 바우처
              </span>
            </div>
            <div className="my-2 bg-white/5 border border-white/10 rounded-xl p-2.5 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-white">소상공인 맞춤 간편 백오피스</div>
                <div className="text-[9px] text-slate-400">원클릭 상품 등록 및 재고 동기화</div>
              </div>
              <div className="bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 px-2 py-1 rounded text-[10px] font-bold">
                2억 매출 창출
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
              <span>User-friendly 웹 UX</span>
              <span className="text-emerald-400 font-semibold">Budget 5천만원</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="work" className="py-20 sm:py-28 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header: Skewed Giant Title like reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="inline-block w-8 h-[2px] bg-blue-600" />
              <span>Planning Portfolio Case Studies</span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight text-slate-950">
              SELECTED WORK
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl">
              제안서 기획부터 UI/UX 상세 설계, 사용자 테스트, 비즈니스 성과 창출까지
              직접 주도한 6개 핵심 프로젝트입니다.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-slate-950 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid (2-column layout matching reference) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              {/* Visual Card Canvas Top */}
              <div 
                onClick={() => setActiveProject(project)}
                className="relative h-64 sm:h-72 w-full cursor-pointer overflow-hidden group-hover:scale-[1.01] transition-transform duration-300"
              >
                {renderProjectVisual(project)}

                {/* Hover Quick Action Badge */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <span className="bg-white text-slate-950 text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Eye className="w-3.5 h-3.5 text-blue-600" />
                    <span>상세 기획서 열기</span>
                  </span>
                </div>

                {/* Status Tag Overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 pointer-events-none">
                  <span className="bg-white/95 backdrop-blur-md text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                    0{project.number} // {project.categoryLabel}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs ${
                    project.status === '진행중' 
                      ? 'bg-amber-400 text-slate-950' 
                      : 'bg-emerald-500 text-white'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span className="font-semibold text-blue-600">{project.budget}</span>
                    <span>기획 기여도 {project.contributionPlanning}%</span>
                  </div>

                  {/* Project Title */}
                  <h3 
                    onClick={() => setActiveProject(project)}
                    className="text-xl sm:text-2xl font-bold text-slate-950 hover:text-blue-600 transition-colors cursor-pointer leading-snug tracking-tight"
                  >
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Bottom Actions Row */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    <span>자세히 보기</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.isUrlPublic && project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200/80"
                      title="실제 서비스 바로가기"
                    >
                      <span>웹사이트 방문</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 text-slate-400" />
                      <span>보안 자료 (비공개)</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
