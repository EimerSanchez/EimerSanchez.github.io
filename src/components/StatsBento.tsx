import React, { useState } from 'react';
import { statsMetrics } from '../data/portfolioData';
import { Activity, ShieldCheck, Cpu, Zap, Info } from 'lucide-react';

export const StatsBento: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<number | null>(null);

  const getMetricIcon = (index: number) => {
    switch (index) {
      case 0: return <Zap className="w-5 h-5 text-[#10534e]" />;
      case 1: return <Activity className="w-5 h-5 text-[#10534e]" />;
      case 2: return <Cpu className="w-5 h-5 text-[#10534e]" />;
      case 3: return <ShieldCheck className="w-5 h-5 text-[#10534e]" />;
      default: return <Activity className="w-5 h-5 text-[#10534e]" />;
    }
  };

  return (
    <section id="stats" className="py-8 px-6 max-w-[1120px] mx-auto scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Large featured bento card */}
        <div 
          onClick={() => setSelectedMetric(selectedMetric === 0 ? null : 0)}
          className={`md:col-span-3 bg-white border border-[#bfc8c6] p-6 rounded-xl shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer relative overflow-hidden ${
            selectedMetric === 0 ? 'ring-2 ring-[#10534e]' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-[#10534e]/10">
                  {getMetricIcon(0)}
                </span>
                <span className="font-mono-code text-xs font-semibold text-[#10534e] uppercase tracking-wider">
                  Trayectoria Comprobada
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#10534e] tracking-tight font-sans mt-2">
                {statsMetrics[0].value} <span className="text-xl sm:text-2xl font-bold text-[#3f4947]">en Calidad de Software &amp; Testing</span>
              </h2>
            </div>

            <div className="flex items-center gap-1.5 text-sm font-mono-code text-[#555f70] bg-[#f2f4f2] px-3 py-1.5 rounded-md border border-[#bfc8c6]/50">
              <Info className="w-3.5 h-3.5 text-[#10534e]" />
              <span>Click para más detalles</span>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#3f4947] leading-relaxed">
            {statsMetrics[0].description}
          </p>

          {selectedMetric === 0 && (
            <div className="mt-4 pt-4 border-t border-[#bfc8c6]/40 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in duration-200">
              <div className="bg-[#f8faf8] p-3 rounded-lg border border-[#bfc8c6]/30">
                <span className="block font-mono-code text-xs text-[#555f70]">Fintech &amp; Banking</span>
                <span className="text-sm font-semibold text-[#10534e]">Transacciones Masivas</span>
              </div>
              <div className="bg-[#f8faf8] p-3 rounded-lg border border-[#bfc8c6]/30">
                <span className="block font-mono-code text-xs text-[#555f70]">Infraestructura</span>
                <span className="text-sm font-semibold text-[#10534e]">GCP, AWS &amp; Docker</span>
              </div>
              <div className="bg-[#f8faf8] p-3 rounded-lg border border-[#bfc8c6]/30">
                <span className="block font-mono-code text-xs text-[#555f70]">Metodología</span>
                <span className="text-sm font-semibold text-[#10534e]">Agile QA &amp; Shift-Left</span>
              </div>
            </div>
          )}
        </div>

        {/* 3 Grid items below */}
        {statsMetrics.slice(1).map((metric, idx) => {
          const actualIdx = idx + 1;
          const isSelected = selectedMetric === actualIdx;
          return (
            <div
              key={idx}
              onClick={() => setSelectedMetric(isSelected ? null : actualIdx)}
              className={`bg-white border border-[#bfc8c6] p-6 rounded-xl shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                isSelected ? 'ring-2 ring-[#10534e]' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-lg bg-[#10534e]/10">
                  {getMetricIcon(actualIdx)}
                </div>
                <span className="font-mono-code text-xs text-[#555f70] bg-[#f2f4f2] px-2 py-0.5 rounded">
                  {metric.label}
                </span>
              </div>

              <div className="text-3xl font-bold text-[#10534e] tracking-tight font-sans mb-1">
                {metric.value}
              </div>

              <div className="font-mono-code text-sm text-[#3f4947] font-semibold mb-2">
                {metric.title}
              </div>

              <p className="text-sm text-[#555f70] leading-relaxed">
                {metric.description}
              </p>

              {isSelected && (
                <div className="mt-3 pt-3 border-t border-[#bfc8c6]/40 text-sm text-[#10534e] font-mono-code animate-in fade-in duration-200">
                  ✓ Verificado en proyectos reales con métricas APM en Datadog y Grafana.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
