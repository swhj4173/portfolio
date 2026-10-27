import React from 'react';
import { X, ExternalLink, ShieldAlert, CheckCircle, Calendar, DollarSign, UserCheck, Briefcase } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Banner */}
        <div className="bg-slate-950 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded-full">
              Project 0{project.number}
            </span>
            <span className="text-xs font-medium text-slate-300">
              {project.categoryLabel}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
              project.status === '진행중' 
                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' 
                : 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
            }`}>
              ● {project.status}
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-black tracking-tight leading-snug">
            {project.title}
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-slate-300">
            {project.organization}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Key Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase">
                <DollarSign className="w-3.5 h-3.5 text-blue-600" />
                <span>사업 예산</span>
              </div>
              <div className="mt-1 font-bold text-sm text-slate-900">{project.budget}</div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                <span>수행 기간</span>
              </div>
              <div className="mt-1 font-bold text-xs sm:text-sm text-slate-900">{project.period}</div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase">
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>기획 참여도</span>
              </div>
              <div className="mt-1 font-bold text-sm text-emerald-600">
                UI/UX {project.contributionPlanning}%
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 uppercase">
                <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                <span>운영 참여도</span>
              </div>
              <div className="mt-1 font-bold text-sm text-slate-900">
                운영 {project.contributionOperation}%
              </div>
            </div>
          </div>

          {/* Project Summary */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
              프로젝트 개요 및 기획 배경
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed bg-blue-50/50 p-4 rounded-2xl border border-blue-100/80">
              {project.summary}
            </p>
          </div>

          {/* Core Deliverables & Planning Highlights */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              핵심 기획 성과 및 수행 내역
            </h3>
            <ul className="space-y-2.5">
              {project.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantitative Metrics if present */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="pt-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                정량적 핵심 성과
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="bg-slate-900 text-white p-3.5 rounded-xl text-center">
                    <div className="text-base sm:text-xl font-black text-blue-400 font-display">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* URL & Action Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            {project.isUrlPublic && project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
              >
                <span>공식 서비스/웹사이트 방문</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <div className="w-full sm:w-auto flex items-center gap-2 text-xs text-amber-700 bg-amber-50 px-3.5 py-2 rounded-xl border border-amber-200">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>내부 운영 및 고객사 비공개 자료 (포트폴리오 미팅 시 상세 화면 공유 가능)</span>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
