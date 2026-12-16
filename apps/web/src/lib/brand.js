/** Lots BI / Agência Lots — identidade alinhada ao supabase-magic-portal. */

export const BRAND_NAME = 'Agência Lots';
export const BRAND_PRODUCT = 'Lots BI';
export const BRAND_TAGLINE = 'Gestão de tráfego pago';
export const BRAND_DESCRIPTION =
  'Operação completa de aquisição com estratégia, mídia paga, rastreamento, CRM, dados e otimização.';

export const BRAND_COLORS = {
  purple: '#A855F7',
  blue: '#60A5FA',
  lotsText: '#2C2E3B',
  lotsTextDark: '#E4E0EC',
  slate: '#334155',
  background: '#000000',
};

export const BRAND_ASSETS = {
  logoFull: '/brand/lockup.png',
  icon: '/brand/petala-120.webp',
  iconLarge: '/brand/petala-320.webp',
  logoBi: '/brand/bi.webp',
  logoLots: '/brand/lots.png',
  favicon: '/favicon.png',
  ogImage: 'https://leandromajr.com/og-image.png',
};

export function brandTitle(section) {
  return `${section} · ${BRAND_NAME}`;
}
