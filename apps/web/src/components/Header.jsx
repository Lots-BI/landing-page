import React, { useEffect, useState } from 'react';
import { LotsBIWordmark } from './LotsBIWordmark.jsx';
import { cn } from '@/lib/utils';
export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHero = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const scrollToForm = () => {
    document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full border-b transition-all duration-300',
        scrolled
          ? 'border-white/10 bg-background/80 py-2 shadow-lg backdrop-blur-xl md:py-4'
          : 'border-transparent bg-transparent py-3 md:py-6',
      )}
    >
      <div className="container mx-auto flex min-h-[56px] items-center justify-between px-4 md:min-h-[64px] md:px-6">
        <div
          className="touch-target flex cursor-pointer items-center"
          onClick={scrollToHero}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              scrollToHero();
            }
          }}
        >
          <LotsBIWordmark size="xl" />
        </div>

        <button
          id="header-whatsapp"
          type="button"
          onClick={scrollToForm}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-gradient px-4 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-[filter] hover:brightness-110"
        >
          Agendar diagnóstico
        </button>
      </div>
    </header>
  );
}
