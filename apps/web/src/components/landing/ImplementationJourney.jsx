import React from 'react';
import { AnimatedSection } from '@/components/AnimatedSection.jsx';

const STEPS = [
  'Reunião de fechamento.',
  'Produção do contrato + diretrizes da marca.',
  'Planilha organizacional.',
  'Criação/obtenção dos acessos.',
  'Integração com Lots BI.',
  'Reunião de alinhamento para estratégia de mídia.',
  'Produção de landing page e Pixels / Tags + criativos para campanhas.',
  'Integração com CRM Lots.',
  'Campanhas de tráfego.',
  'Automatização do atendimento.',
];

export function ImplementationJourney() {
  return (
    <section className="relative z-10 bg-[#050507] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#60A5FA]">
            Jornada de implementação
          </p>
          <h2 className="font-display text-3xl font-black text-white text-balance md:text-5xl">
            Uma operação estruturada do início à execução.
          </h2>
        </AnimatedSection>

        <ol className="mt-12 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <li
              key={step}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:min-h-[190px]"
            >
              <span className="font-mono text-xs font-bold text-[#A855F7]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-7 font-display text-base font-bold leading-snug text-white md:text-lg">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
