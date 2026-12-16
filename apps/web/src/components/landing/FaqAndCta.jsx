import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion.jsx';
import { AnimatedSection } from '@/components/AnimatedSection.jsx';
import { FlowCtaButton } from '@/components/FlowCtaButton.jsx';

const FAQ_ITEMS = [
  ['Quanto tempo leva para começar?', 'O início depende da contratação, dos acessos e da estrutura necessária. O diagnóstico define os próximos passos antes da execução.'],
  ['A Lots gerencia todo o processo?', 'A operação pode incluir estratégia, mídia, landing page, rastreamento, integração de leads e acompanhamento. O escopo é definido para cada projeto.'],
  ['Quais segmentos são atendidos?', 'A operação pode atender empresas e profissionais com oferta clara e processo comercial mensurável. Segmentos específicos são avaliados no diagnóstico.'],
  ['O investimento em anúncios está incluso na mensalidade?', 'Não. O investimento de mídia é pago diretamente nas plataformas. Os serviços operacionais da Lots são definidos no projeto contratado.'],
  ['A empresa precisa fornecer acessos?', 'Acessos às contas e ferramentas necessárias são organizados após o fechamento, conforme o escopo e as permissões disponíveis.'],
  ['Quais plataformas podem ser integradas?', 'Meta Ads e Google Ads são plataformas principais da operação. Outras integrações dependem das conexões disponíveis para cada cliente.'],
  ['Como os resultados são acompanhados?', 'Os dados disponíveis são organizados no Lots BI em dashboards e relatórios. A leitura considera o período, as campanhas e os indicadores configurados.'],
  ['Como funciona a automatização do atendimento?', 'A automação é estruturada conforme o atendimento, as ferramentas e as integrações disponíveis para o cliente.'],
  ['Como funciona o primeiro diagnóstico?', 'Realizamos uma reunião para compreender o momento da empresa, os objetivos, os canais, o funil e os gargalos que precisam ser organizados.'],
];

export function FaqSection() {
  return (
    <section id="faq" className="theme-light relative z-10 bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#7E22CE]">
            Perguntas frequentes
          </p>
          <h2 className="font-display text-3xl font-black text-[#2C2E3B] text-balance md:text-5xl">
            Antes do primeiro diagnóstico
          </h2>
        </AnimatedSection>

        <Accordion type="single" collapsible className="mx-auto max-w-3xl border-t border-[#334155]/10">
          {FAQ_ITEMS.map(([question, answer], index) => (
            <AccordionItem key={question} value={`faq-${index}`} className="border-b border-[#334155]/10">
              <AccordionTrigger className="py-5 text-left font-display text-base font-bold text-[#2C2E3B] hover:no-underline md:text-lg">
                {question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-relaxed text-[#334155]/75 md:text-base">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative z-10 overflow-hidden bg-[#050507] py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(168,85,247,0.20),transparent_32%),radial-gradient(circle_at_80%_40%,rgba(96,165,250,0.12),transparent_30%)]" aria-hidden="true" />
      <div className="container relative mx-auto px-4 text-center md:px-6">
        <AnimatedSection className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#A855F7]">
            Próximo passo
          </p>
          <h2 className="font-display text-4xl font-black text-white text-balance md:text-6xl">
            Vamos estruturar sua aquisição de clientes?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            Comece pela reunião de diagnóstico. Vamos compreender o momento da operação e os próximos passos.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <FlowCtaButton id="cta-final-agendar">Agendar diagnóstico estratégico</FlowCtaButton>
            <a
              id="cta-final-whatsapp"
              href="https://wa.me/5511973290438"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-[#A855F7]"
            >
              Conversar pelo WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
