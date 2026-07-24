import React, { useState } from 'react';
import { Terminal, Menu, X, Mail, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: () => void;
  onOpenCv: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact, onOpenCv }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f8faf8]/90 backdrop-blur-md border-b border-[#bfc8c6]/40 transition-all">
      <div className="flex justify-between items-center h-16 px-4 md:px-8 max-w-[1120px] mx-auto">
        {/* Brand */}
        <a 
          href="#" 
          className="flex items-center gap-2.5 text-[#10534e] hover:opacity-90 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-[#10534e]/10 flex items-center justify-center text-[#10534e]">
            <Terminal className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight font-sans text-[#10534e]">
            {personalInfo.displayName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => scrollTo('stats')} 
            className="text-sm font-medium text-[#555f70] hover:text-[#10534e] transition-colors cursor-pointer"
          >
            Métricas
          </button>
          <button 
            onClick={() => scrollTo('competencies')} 
            className="text-sm font-medium text-[#555f70] hover:text-[#10534e] transition-colors cursor-pointer"
          >
            Competencias
          </button>
          <button 
            onClick={() => scrollTo('experience')} 
            className="text-sm font-medium text-[#555f70] hover:text-[#10534e] transition-colors cursor-pointer"
          >
            Experiencia
          </button>

          <button
            onClick={onOpenCv}
            className="flex items-center gap-1.5 border border-[#555f70]/30 text-[#555f70] hover:bg-[#10534e]/5 px-3 py-1.5 rounded-md text-xs font-mono-code font-semibold transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#10534e]" />
            CV
          </button>

          <button
            onClick={onOpenContact}
            className="bg-[#10534e] hover:brightness-110 text-white px-4 py-2 rounded-lg font-mono-code text-xs uppercase tracking-wider font-semibold active:scale-95 transition-all shadow-xs cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenContact}
            className="bg-[#10534e] text-white px-3 py-1.5 rounded-lg font-mono-code text-xs font-semibold"
          >
            Contact
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#555f70] hover:text-[#10534e]"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f8faf8] border-b border-[#bfc8c6] px-6 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <button 
            onClick={() => scrollTo('stats')} 
            className="block w-full text-left py-2 text-sm font-medium text-[#3f4947] hover:text-[#10534e]"
          >
            Métricas
          </button>
          <button 
            onClick={() => scrollTo('competencies')} 
            className="block w-full text-left py-2 text-sm font-medium text-[#3f4947] hover:text-[#10534e]"
          >
            Competencias
          </button>
          <button 
            onClick={() => scrollTo('experience')} 
            className="block w-full text-left py-2 text-sm font-medium text-[#3f4947] hover:text-[#10534e]"
          >
            Experiencia
          </button>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenCv(); }}
              className="flex items-center justify-center gap-2 border border-[#555f70] text-[#555f70] py-2 rounded-lg text-xs font-mono-code font-semibold"
            >
              <FileText className="w-4 h-4" />
              Ver Curriculum Vitae
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="flex items-center justify-center gap-2 bg-[#10534e] text-white py-2.5 rounded-lg text-xs font-mono-code uppercase font-bold"
            >
              <Mail className="w-4 h-4" />
              Enviar Mensaje
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
