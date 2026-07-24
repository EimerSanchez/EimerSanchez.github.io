import React from 'react';
import { Mail, Linkedin, MapPin, MessageSquare, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <>
      <footer className="bg-white border-t border-[#bfc8c6] py-12 px-6 mt-16">
        <div className="max-w-[1120px] mx-auto flex flex-col items-center gap-6 text-center">
          {/* Brand */}
          <div className="flex items-center gap-2 text-[#10534e]">
            <Terminal className="w-5 h-5 text-[#10534e]" />
            <span className="font-bold text-base tracking-tight font-sans">
              {personalInfo.fullName}
            </span>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-mono-code text-[#555f70]">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#10534e] transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4 text-[#10534e]" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-[#10534e] transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-[#10534e]" />
              {personalInfo.email}
            </a>
            <span className="flex items-center gap-1.5 text-[#555f70]">
              <MapPin className="w-4 h-4 text-[#10534e]" />
              {personalInfo.location}
            </span>
          </div>

          {/* Copyright */}
          <p className="font-mono-code text-sm text-[#555f70]">
            © {new Date().getFullYear()} {personalInfo.fullName}. QA Engineer · Performance &amp; Test Automation.
          </p>
        </div>
      </footer>

      {/* Floating Action Button (FAB) for Quick Contact */}
      <button
        onClick={onOpenContact}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#10534e] text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer hover:scale-110 active:scale-90 transition-all z-40 group"
        aria-label="Abrir formulario de contacto"
        title="Enviar Mensaje Directo"
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>
    </>
  );
};
