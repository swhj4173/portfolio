import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsBanner } from './components/StatsBanner';
import { ProjectsSection } from './components/ProjectsSection';
import { OtherStudiesSection } from './components/OtherStudiesSection';
import { CareerSection } from './components/CareerSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { DesignSystemModal } from './components/DesignSystemModal';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [designSystemOpen, setDesignSystemOpen] = useState(false);

  const handleOpenContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreWork = () => {
    const workElem = document.getElementById('work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Top Sticky Navbar */}
      <Navbar
        onOpenContact={handleOpenContact}
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
      />

      {/* Main Single Page Sections */}
      <main className="flex-1">
        {/* 1. Hero Section with Rotating Circular Badge & 3-Card Signature Layout */}
        <HeroSection
          onExploreWork={handleExploreWork}
          onOpenContact={handleOpenContact}
        />

        {/* 2. Philosophy Quote & 4 Quantitative Metrics Banner */}
        <StatsBanner />

        {/* 3. Selected Work Case Studies Grid (Projects 1 to 6) */}
        <ProjectsSection />

        {/* 4. Special Studies (Company Revamp & Sejong Housing Market Big Data Analysis) */}
        <OtherStudiesSection />

        {/* 5. Experience Timeline, Education, Certifications & Capabilities */}
        <CareerSection />

        {/* 6. Planning & UX FAQs Accordion */}
        <FaqSection />

        {/* 7. Working Interactive Contact Section & Footer */}
        <ContactSection />
      </main>

      {/* Design System & Specifications Modal */}
      <DesignSystemModal
        isOpen={designSystemOpen}
        onClose={() => setDesignSystemOpen(false)}
      />

      {/* Floating Design System Inspection Pill */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setDesignSystemOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/90 hover:bg-blue-600 text-white text-xs font-bold shadow-xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer border border-white/20"
          title="설계 시스템 스펙 및 변경점 요약표 보기"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>설계 시스템 요약표</span>
        </button>
      </div>
    </div>
  );
}
