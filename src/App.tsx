import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsBento } from './components/StatsBento';
import { Competencies } from './components/Competencies';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { CvModal } from './components/CvModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8faf8] text-[#191c1c] font-sans antialiased selection:bg-[#10534e] selection:text-white">
      {/* Header */}
      <Header
        onOpenContact={() => setIsContactOpen(true)}
        onOpenCv={() => setIsCvOpen(true)}
      />

      {/* Main Content */}
      <main className="space-y-4">
        <Hero
          onOpenContact={() => setIsContactOpen(true)}
          onOpenCv={() => setIsCvOpen(true)}
        />
        <StatsBento />
        <Competencies />
        <ExperienceTimeline />
      </main>

      {/* Footer & FAB */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <CvModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
      />
    </div>
  );
}
