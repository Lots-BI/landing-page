import React, { useRef, useState } from 'react';
import { PopupModal } from 'react-calendly';
import { Input } from '@/components/ui/input.jsx';
import { saveLandingLead } from '@/lib/landingLeads.js';
import { trackLeadFormSubmit } from '@/lib/analytics.js';

const FORM_ID = 'cta-lead-form';
const FORM_NAME = 'Landing tráfego pago';

export function SalesLeadForm() {
  const [form, setForm] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    objetivo: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const externalIdRef = useRef('');

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const validate = () => {
    const nome = form.nome.trim();
    const empresa = form.empresa.trim();
    const email = form.email.trim();
    const telefone = form.telefone.trim();

    if (!nome) return 'Informe seu nome';
    if (!empresa) return 'Informe o nome da empresa';
    if (!email && !telefone) return 'Informe e-mail ou telefone';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Informe um e-mail válido';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    setError('');

    try {
      if (!externalIdRef.current) {
        externalIdRef.current =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? `landing-${crypto.randomUUID()}`
            : `landing-${Date.now()}`;
      }
      await saveLandingLead({
        nome: form.nome.trim(),
        email: form.email.trim() || undefined,
        telefone: form.telefone.trim() || undefined,
        mensagem: `Empresa: ${form.empresa.trim()}\nPrincipal objetivo: ${form.objetivo.trim() || 'Não informado'}`,
        external_id: externalIdRef.current,
      });
      trackLeadFormSubmit({ formId: FORM_ID, formName: FORM_NAME });
      setCalendarOpen(true);
    } catch (err) {
      setError(err?.message || 'Não foi possível enviar. Tente novamente.');
      setSubmitting(false);
    }
    setSubmitting(false);
  };

  if (done) {
    return (
      <div className="space-y-3 py-6 text-center" role="status">
        <p className="font-display text-2xl font-bold text-foreground">Recebemos seu contato.</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Seu agendamento foi confirmado pelo Calendly.
        </p>
      </div>
    );
  }

  return (
    <form id={FORM_ID} onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="lead-nome" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground">
          Nome
        </label>
        <Input
          id="lead-nome"
          name="nome"
          type="text"
          autoComplete="name"
          value={form.nome}
          onChange={(event) => setField('nome', event.target.value)}
          className="h-12 rounded-xl border-border bg-background"
        />
      </div>
      <div>
        <label htmlFor="lead-email" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground">
          E-mail
        </label>
        <Input
          id="lead-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={form.email}
          onChange={(event) => setField('email', event.target.value)}
          className="h-12 rounded-xl border-border bg-background"
        />
      </div>
      <div>
        <label htmlFor="lead-empresa" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground">
          Empresa
        </label>
        <Input
          id="lead-empresa"
          name="empresa"
          type="text"
          autoComplete="organization"
          value={form.empresa}
          onChange={(event) => setField('empresa', event.target.value)}
          className="h-12 rounded-xl border-border bg-background"
        />
      </div>
      <div>
        <label htmlFor="lead-telefone" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground">
          WhatsApp ou telefone
        </label>
        <Input
          id="lead-telefone"
          name="telefone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={form.telefone}
          onChange={(event) => setField('telefone', event.target.value)}
          className="h-12 rounded-xl border-border bg-background"
        />
      </div>
      <div>
        <label htmlFor="lead-objetivo" className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground">
          Principal objetivo ou necessidade
        </label>
        <textarea
          id="lead-objetivo"
          name="objetivo"
          rows={3}
          value={form.objetivo}
          onChange={(event) => setField('objetivo', event.target.value)}
          className="min-h-[96px] w-full resize-y rounded-xl border border-border bg-background px-3 py-3 text-base text-foreground md:text-sm"
        />
      </div>
      {error ? (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        id="cta-whatsapp-footer"
        disabled={submitting}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-brand-gradient px-6 text-base font-bold text-white shadow-md disabled:opacity-70"
      >
        {submitting ? 'Enviando…' : 'Registrar e abrir calendário'}
      </button>
      {typeof document !== 'undefined' ? (
        <PopupModal
          url="https://calendly.com/leandromajr/30min"
          rootElement={document.getElementById('root')}
          open={calendarOpen}
          onModalClose={() => setCalendarOpen(false)}
          onEventScheduled={() => {
            setCalendarOpen(false);
            setDone(true);
          }}
          prefill={{
            name: form.nome,
            email: form.email,
          }}
        />
      ) : null}
    </form>
  );
}
