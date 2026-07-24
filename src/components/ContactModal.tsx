import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building, Mail, User, MessageSquare } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Pruebas de Carga & Rendimiento',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: 'Pruebas de Carga & Rendimiento',
      message: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-[#bfc8c6] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#555f70] hover:text-[#10534e] rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <span className="font-mono-code text-xs font-semibold text-[#10534e] uppercase tracking-wider">
                Contacto Directo
              </span>
              <h3 className="text-2xl font-bold text-[#191c1c] font-sans">
                Enviar Mensaje a {personalInfo.displayName}
              </h3>
              <p className="text-sm text-[#555f70] leading-relaxed">
                Completa el formulario para discutir requerimientos de QA, auditorías o consultoría técnica.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-sm font-mono-code font-semibold text-[#3f4947] mb-1">
                  Nombre Completo *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#707977]" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej. Carlos Mendoza"
                    className="pl-9 pr-4 py-2.5 bg-[#f8faf8] border border-[#bfc8c6] rounded-lg text-sm font-sans w-full focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-mono-code font-semibold text-[#3f4947] mb-1">
                    Email Corporativo *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#707977]" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="carlos@empresa.com"
                      className="pl-9 pr-4 py-2.5 bg-[#f8faf8] border border-[#bfc8c6] rounded-lg text-sm font-sans w-full focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-mono-code font-semibold text-[#3f4947] mb-1">
                    Empresa / Proyecto
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#707977]" />
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Ej. TechCorp"
                      className="pl-9 pr-4 py-2.5 bg-[#f8faf8] border border-[#bfc8c6] rounded-lg text-sm font-sans w-full focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-mono-code font-semibold text-[#3f4947] mb-1">
                  Tipo de Proyecto
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="px-3 py-2.5 bg-[#f8faf8] border border-[#bfc8c6] rounded-lg text-sm font-sans w-full focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e]"
                >
                  <option>Pruebas de Carga &amp; Rendimiento (K6 / JMeter)</option>
                  <option>Automatización E2E (Playwright / Pytest)</option>
                  <option>Estrategia QA &amp; Integración CI/CD</option>
                  <option>Observabilidad APM (Datadog / Grafana)</option>
                  <option>Consultoría QA Integral</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-mono-code font-semibold text-[#3f4947] mb-1">
                  Detalles del Requerimiento *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe brevemente tus objetivos de rendimiento, volumen de usuarios o stack actual..."
                  className="p-3 bg-[#f8faf8] border border-[#bfc8c6] rounded-lg text-sm font-sans w-full focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e]"
                ></textarea>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3 border-t border-[#bfc8c6]/40">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-mono-code text-[#555f70] hover:bg-[#f2f4f2] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#10534e] hover:brightness-110 text-white font-mono-code font-bold px-6 py-2.5 rounded-lg text-sm flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar Mensaje
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-[#10534e]/10 text-[#10534e] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-[#10534e]" />
            </div>

            <h3 className="text-2xl font-bold text-[#10534e] font-sans">
              ¡Mensaje Recibido!
            </h3>

            <p className="text-sm text-[#3f4947] max-w-sm mx-auto leading-relaxed">
              Gracias, <strong>{formData.name}</strong>. Tu consulta sobre <strong>{formData.projectType}</strong> ha sido enviada correctamente. Eimer responderá a <strong>{formData.email}</strong> a la brevedad.
            </p>

            <button
              onClick={handleReset}
              className="bg-[#10534e] text-white font-mono-code font-bold px-6 py-2.5 rounded-lg text-sm cursor-pointer"
            >
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
