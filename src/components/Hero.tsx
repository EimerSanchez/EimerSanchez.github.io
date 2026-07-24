import React from 'react';
import { ArrowDown, Linkedin, Mail, MapPin, CheckCircle2, FileText, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenContact: () => void;
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onOpenCv }) => {
  const scrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-28 pb-12 px-6 max-w-[1120px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left main text content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#10534e]/10 border border-[#10534e]/20 px-3 py-1 rounded-full text-xs font-mono-code font-semibold text-[#10534e]">
            <span className="w-2 h-2 rounded-full bg-[#10534e] animate-pulse"></span>
            SENIOR QA ENGINEER
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#10534e] leading-[1.15] tracking-tight font-sans">
            Optimizing Performance &amp; Automation Resilience
          </h1>

          <p className="text-base sm:text-lg text-[#3f4947] max-w-2xl leading-relaxed font-sans">
            {personalInfo.bio}
          </p>

          {/* Quick specs / Meta tags */}
          <div className="flex flex-wrap items-center gap-4 text-sm font-mono-code text-[#555f70] pt-1">
            <span className="flex items-center gap-1.5 bg-[#ffffff] border border-[#bfc8c6]/60 px-2.5 py-1 rounded-md shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#10534e]" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1.5 bg-[#ffffff] border border-[#bfc8c6]/60 px-2.5 py-1 rounded-md shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10534e]" />
              {personalInfo.availability}
            </span>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={scrollToExperience}
              className="bg-[#10534e] hover:brightness-110 text-white font-semibold px-6 py-3.5 rounded-lg text-sm transition-all shadow-sm active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              Ver Experiencia
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#555f70] text-[#555f70] hover:bg-[#555f70]/5 font-semibold px-5 py-3.5 rounded-lg text-sm transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
              <ExternalLink className="w-3 h-3 text-[#555f70]/60" />
            </a>

            <button
              onClick={onOpenCv}
              className="border border-[#10534e]/40 text-[#10534e] hover:bg-[#10534e]/5 font-semibold px-5 py-3.5 rounded-lg text-sm transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Ver CV
            </button>

            <button
              onClick={onOpenContact}
              className="bg-[#2f6b66] hover:bg-[#10534e] text-white font-semibold px-5 py-3.5 rounded-lg text-sm transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Mensaje
            </button>
          </div>
        </div>

        {/* Right profile headshot card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative group w-64 sm:w-72 lg:w-full max-w-[300px]">
            {/* Subtle background glow element */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#10534e] to-[#2f6b66] rounded-2xl blur-xs opacity-30 group-hover:opacity-50 transition duration-300"></div>

            <div className="relative bg-white border border-[#bfc8c6] rounded-2xl p-4 shadow-md flex flex-col items-center text-center">
              <div className="relative w-48 h-48 rounded-xl overflow-hidden mb-4 border border-[#bfc8c6]/50 shadow-inner bg-[#f2f4f2]">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-[#bfc8c6] flex items-center gap-1 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-xs font-mono-code font-bold text-[#10534e]">QA Lead</span>
                </div>
              </div>

              <h3 className="font-bold text-base text-[#191c1c]">
                {personalInfo.fullName}
              </h3>
              <p className="text-sm text-[#555f70] font-mono-code mt-0.5">
                Senior QA &amp; Performance
              </p>

              <div className="w-full mt-4 pt-3 border-t border-[#bfc8c6]/40 grid grid-cols-2 gap-2 text-left">
                <div className="bg-[#f2f4f2] p-2 rounded-md">
                  <span className="block text-xs text-[#555f70] font-mono-code uppercase">Especialidad</span>
                  <span className="font-bold text-sm text-[#10534e]">Carga &amp; K6</span>
                </div>
                <div className="bg-[#f2f4f2] p-2 rounded-md">
                  <span className="block text-xs text-[#555f70] font-mono-code uppercase">Enfoque</span>
                  <span className="font-bold text-sm text-[#10534e]">CI/CD &amp; APM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
