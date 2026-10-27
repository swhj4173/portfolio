import React from 'react';
import { Briefcase, GraduationCap, Award, Wrench, CheckCircle, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import { CAREER_HISTORY, EDUCATION_LIST, CERTIFICATIONS, CAPABILITIES, PERSONAL_INFO } from '../data/portfolioData';

export const CareerSection: React.FC = () => {
  return (
    <section id="career" className="py-20 sm:py-28 bg-[#FAFAFA] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="inline-block w-8 h-[2px] bg-blue-600" />
              <span>Career &amp; Qualifications</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-slate-950">
              EXPERIENCE &amp; PROFILE
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl">
              실무 4년 7개월 이상의 공공 AX 및 B2B SaaS 기획 경력과
              공인 데이터 분석 자격, 전공 배경입니다.
            </p>
          </div>

          {/* Quick Contact Badge Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs text-xs space-y-2">
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{PERSONAL_INFO.email}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{PERSONAL_INFO.phone}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Work Experience Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                경력 사항 <span className="text-sm font-semibold text-blue-600">(총 4년 7개월+)</span>
              </h3>
            </div>

            <div className="relative border-l-2 border-slate-200 pl-6 ml-4 space-y-8">
              {CAREER_HISTORY.map((item, idx) => (
                <div key={item.company} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-blue-600 group-hover:scale-125 transition-transform" />

                  <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-bold text-lg text-slate-900">
                        {item.company}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        {item.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 mb-4">
                      <span>{item.departmentRole}</span>
                      <span>·</span>
                      <span className="text-slate-400">{item.period}</span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-700">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education, Certs, Tools (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education & Certs */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">학력 사항</h4>
                </div>

                <div className="space-y-3 text-xs">
                  {EDUCATION_LIST.map((edu, idx) => (
                    <div key={idx} className="pb-3 border-b border-slate-100 last:border-none last:pb-0">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>{edu.school}</span>
                        <span className="text-slate-400 font-normal">{edu.period}</span>
                      </div>
                      <div className="text-slate-600 mt-0.5">{edu.major}</div>
                      {edu.note && (
                        <div className="text-[11px] text-blue-600 font-medium mt-0.5">
                          {edu.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">교육 및 공인 자격증</h4>
                </div>

                <div className="space-y-2.5 text-xs">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{cert.title}</div>
                        {cert.issuer && (
                          <div className="text-[11px] text-slate-500">{cert.issuer}</div>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Capability & Tool Matrix */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-white text-base">보유 역량 &amp; 툴스택</h4>
              </div>

              <div className="space-y-4">
                {CAPABILITIES.map((cap) => (
                  <div key={cap.title} className="text-xs">
                    <div className="font-bold text-white mb-1.5 flex items-center justify-between">
                      <span>{cap.title}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {cap.skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-slate-800 text-slate-200 px-2 py-0.5 rounded text-[11px] font-medium border border-slate-700/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
