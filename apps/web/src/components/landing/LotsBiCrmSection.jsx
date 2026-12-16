import React from 'react';
import { AnimatedSection } from '@/components/AnimatedSection.jsx';
import { FlowCtaButton } from '@/components/FlowCtaButton.jsx';

export function LotsBiSection() {
  return (
    <section className="theme-light relative z-10 bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <AnimatedSection>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#7E22CE]">
              Lots BI
            </p>
            <h2 className="font-display text-3xl font-black text-[#2C2E3B] text-balance md:text-5xl">
              Dados organizados para orientar decisões.
            </h2>
            <p className="mt-5 leading-relaxed text-[#334155]/80">
              A plataforma apoia o acompanhamento da operação, reunindo indicadores disponíveis e
              organizando a leitura de desempenho por cliente e período.
            </p>
            <ul className="mt-7 grid gap-3 text-sm text-[#2C2E3B] sm:grid-cols-2">
              {[
                'Dashboards de desempenho',
                'Investimento e resultados',
                'Comparação de períodos',
                'Relatórios por cliente',
                'Evolução das campanhas',
                'Planejamento estratégico',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <FlowCtaButton id="cta-lots-bi">Ver como acompanhamos</FlowCtaButton>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="relative">
            <div className="overflow-hidden rounded-2xl border border-[#334155]/10 bg-[#F8FAFC] shadow-[0_24px_70px_rgba(44,46,59,0.14)]">
              <img
                src="/lots-bi/hero-dashboards.webp"
                srcSet="/lots-bi/hero-dashboards-640.webp 640w, /lots-bi/hero-dashboards-960.webp 960w, /lots-bi/hero-dashboards-1280.webp 1280w, /lots-bi/hero-dashboards.webp 1920w"
                sizes="(min-width: 1024px) 58vw, 100vw"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
                alt="Interface real do Lots BI com acesso aos dashboards de mídia"
                className="h-auto w-full"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

export function CrmLeadsSection() {
  const items = [
    ['Origem', 'Landing pages e formulários instantâneos, conforme integração.'],
    ['Rastreio', 'Campanhas e parâmetros UTM associados aos contatos.'],
    ['Interações', 'Histórico disponível de comentários e mensagens integradas.'],
    ['Estágios', 'Organização visual por etapas de acompanhamento.'],
  ];

  return (
    <section className="theme-light relative z-10 bg-[#F4F1F6] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <AnimatedSection>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#7E22CE]">
              CRM Lots
            </p>
            <h2 className="max-w-xl font-display text-3xl font-black text-[#2C2E3B] text-balance md:text-5xl">
              Não basta gerar contatos. É preciso acompanhar o caminho deles.
            </h2>
          </AnimatedSection>

          <div className="grid gap-3 sm:grid-cols-2">
            {items.map(([title, text], index) => (
              <AnimatedSection
                key={title}
                delay={index * 0.05}
                className="min-h-[160px] rounded-2xl border border-[#334155]/10 bg-white p-5"
              >
                <span className="font-mono text-xs text-[#7E22CE]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-7 font-display text-xl font-bold text-[#2C2E3B]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]/75">{text}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
