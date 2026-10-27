import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenDesignSystem: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenDesignSystem }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const navLinks = [
    { label: '핵심 역량', href: '#services' },
    { label: '프로젝트', href: '#work' },
    { label: '기타 연구', href: '#studies' },
    { label: '경력·이력', href: '#career' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAFAFA]/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-slate-950 text-white flex items-center justify-center font-bold text-sm tracking-tight transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-600">
            KD
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
              {PERSONAL_INFO.name}
              <span className="text-xs font-medium text-slate-400">/</span>
              <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">
                {PERSONAL_INFO.roleTitle}
              </span>
            </span>
            <span className="text-[11px] text-slate-500 hidden sm:inline-block">
              데이터로 증명하는 서비스 기획자
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onOpenDesignSystem}
            className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="참고한 설계 시스템 요약 보기"
          >
            설계 시스템 스펙
          </button>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick email copy button */}
          <button
            onClick={handleCopyEmail}
            className="text-xs text-slate-600 hover:text-slate-900 bg-white border border-slate-200/90 rounded-full px-3 py-1.5 flex items-center gap-1.5 transition-all hover:border-slate-300 shadow-2xs cursor-pointer"
            title="이메일 주소 복사"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-medium">이메일 복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>{PERSONAL_INFO.email}</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-600 rounded-full transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer group"
          >
            <span>프로젝트 문의</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-6 py-6 shadow-xl transition-all">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 hover:text-blue-600 py-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDesignSystem();
                }}
                className="text-left text-sm font-medium text-slate-600 hover:text-slate-900 py-1"
              >
                📐 설계 시스템 요약 스펙 보기
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
              >
                프로젝트 제안 및 연락하기
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
