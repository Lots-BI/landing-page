import React from 'react';
import { AnimatedSection } from '@/components/AnimatedSection.jsx';
import { FlowCtaButton } from '@/components/FlowCtaButton.jsx';

const PROBLEMS = [
  'Investimento sem clareza dos dados.',
  'Gargalos fora da conta de anúncios.',
  'Leads sem organização.',
  'Marketing desconectado do atendimento.',
  'Decisões sem acompanhamento consistente.',
];

const OPERATION = [
  { label: 'Estratégia', detail: 'Objetivos e prioridades' },
  { label: 'Mídia paga', detail: 'Meta Ads e Google Ads' },
  { label: 'Conversão', detail: 'Landing pages e criativos' },
  { label: 'Rastreamento', detail: 'Pixels e tags' },
  { label: 'Dados', detail: 'Indicadores e relatórios' },
  { label: 'CRM', detail: 'Contatos e interações' },
  { label: 'Otimização', detail: 'Decisões contínuas' },
  { label: 'Atendimento', detail: 'Fluxos e integrações' },
];

const CAO = [
  {
    number: '01',
    title: 'Coleta',
    text: 'Reunimos dados de campanhas, conversões, leads e interações disponíveis.',
  },
  {
    number: '02',
    title: 'Análise',
    text: 'Interpretamos o desempenho, identificamos gargalos e encontramos oportunidades.',
  },
  {
    number: '03',
    title: 'Otimização',
    text: 'Aplicamos os aprendizados em ajustes e melhorias contínuas na operação.',
  },
];

export function ProblemSection() {
  return (
    <section className="theme-light relative z-10 bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#7E22CE]">
            Diagnóstico da operação
          </p>
          <h2 className="font-display text-3xl font-black tracking-tight text-[#2C2E3B] text-balance md:text-5xl">
            Campanhas não falham apenas por falta de investimento.
          </h2>
        </AnimatedSection>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#334155]/10 bg-[#334155]/10 md:grid-cols-2 lg:grid-cols-5">
          {PROBLEMS.map((problem, index) => (
            <AnimatedSection
              key={problem}
              delay={index * 0.05}
              className="min-h-[150px] bg-white p-5 md:min-h-[190px]"
            >
              <span className="mb-8 block font-mono text-xs text-[#7E22CE]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="font-display text-lg font-bold leading-snug text-[#2C2E3B]">
                {problem}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OperationSection() {
  return (
    <section className="relative z-10 bg-[#050507] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#60A5FA]">
            Operação integrada
          </p>
          <h2 className="font-display text-3xl font-black text-white text-balance md:text-5xl">
            Toda a operação de aquisição conectada.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">
            Cada elemento sustenta o próximo. Estratégia e acompanhamento ficam conectados à execução.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mx-auto mt-12 grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] md:grid-cols-4">
          {OPERATION.map((item, index) => (
            <div
              key={item.label}
              className="relative min-h-[145px] border-b border-r border-white/10 p-5 last:border-r-0 md:min-h-[170px] md:p-6"
            >
              <span className="font-mono text-[10px] text-[#A855F7]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 font-display text-lg font-bold text-white">{item.label}</h3>
              <p className="mt-2 text-sm text-white/55">{item.detail}</p>
            </div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}

export function CaoSection() {
  return (
    <section className="theme-light relative z-10 bg-[#E2EEEB] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#334155]">
            Método Lots
          </p>
          <h2 className="font-display text-3xl font-black text-[#2C2E3B] text-balance md:text-5xl">
            Coleta, Análise e Otimização.
          </h2>
        </AnimatedSection>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CAO.map((step, index) => (
            <AnimatedSection
              key={step.title}
              delay={index * 0.07}
              className="relative rounded-2xl border border-[#334155]/10 bg-white p-6 shadow-[0_12px_40px_rgba(44,46,59,0.06)] md:p-8"
            >
              {index < CAO.length - 1 ? (
                <span
                  className="absolute right-[-34px] top-1/2 z-10 hidden h-px w-[68px] bg-gradient-to-r from-[#A855F7] to-[#60A5FA] md:block"
                  aria-hidden="true"
                />
              ) : null}
              <span className="font-mono text-xs font-bold text-[#7E22CE]">{step.number}</span>
              <h3 className="mt-8 font-display text-2xl font-black text-[#2C2E3B]">{step.title}</h3>
              <p className="mt-4 leading-relaxed text-[#334155]/75">{step.text}</p>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-10 flex justify-center">
          <FlowCtaButton id="cta-cao">Conhecer nossa operação</FlowCtaButton>
        </AnimatedSection>
      </div>
    </section>
  );
}
