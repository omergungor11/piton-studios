/**
 * Fiyat bantlari guncellendiginde bu tarihi de guncelleyin.
 * Fiyat sayfasinin WebPage.dateModified alani ve sitemap'teki lastmod buradan okunur.
 */
export const PRICING_UPDATED = '2026-09-20';

export const PACKAGES = ['template', 'corporate', 'ecommerce', 'webapp', 'mobile'] as const;
export type PackageKey = (typeof PACKAGES)[number];

export type Factor = 'scope' | 'design' | 'content' | 'languages' | 'integrations';

/** Fiyat sayfasındaki seçicinin her pakette sorduğu sorular. Şablon sitede tasarım ve bağlantı sorulmaz (tema hazır). */
export const PACKAGE_FACTORS: Record<PackageKey, Factor[]> = {
  template: ['scope', 'content', 'languages'],
  corporate: ['scope', 'design', 'content', 'languages', 'integrations'],
  ecommerce: ['scope', 'design', 'content', 'languages', 'integrations'],
  webapp: ['scope', 'design', 'languages', 'integrations'],
  mobile: ['scope', 'design', 'languages', 'integrations'],
};

/** Seçimin fiyata etkisi (TASLAK): kapsam en çok belirleyen kalem, diğerleri eşit. */
const WEIGHT: Record<Factor, number> = { scope: 2, design: 1, content: 1, languages: 1, integrations: 1 };
/** Gösterilen aralık bandın bu kadarını kaplar. */
const SPAN = 0.34;

export type Answers = Record<Factor, number>;
export interface Band {
  min: number;
  /** Yoksa üst sınırı açık bant ("150.000 ₺+"). */
  max?: number;
}

/** Bant metnindeki ("35.000–120.000 ₺", "€3,350+") sayılar. */
export function parseBand(price: string): Band {
  const [min, max] = (price.match(/\d[\d.,]*/g) ?? []).map((n) => Number(n.replace(/\D/g, '')));
  return { min, max };
}

/** Fiyatlar metinlerdeki bantlarla aynı yazılır: 35.000 ₺, €2,650. */
export const formatMoney = (value: number, currency: 'TRY' | 'EUR') =>
  currency === 'TRY' ? `${new Intl.NumberFormat('tr').format(value)} ₺` : `€${new Intl.NumberFormat('en').format(value)}`;

/** Seçimlere göre bandın içindeki aralık; açık bantta null (üst sınır yok). `start` / `end`: bandın 0–1 konumu. */
export function estimate({ min, max }: Band, factors: Factor[], answers: Answers) {
  if (!max) return null;
  const total = factors.reduce((sum, f) => sum + WEIGHT[f] * 2, 0);
  const start = (factors.reduce((sum, f) => sum + WEIGHT[f] * answers[f], 0) / total) * (1 - SPAN);
  const digit = Math.pow(10, Math.floor(Math.log10(max)) - 1);
  const unit = max / digit < 30 ? digit / 2 : digit;
  const at = (share: number) => Math.round((min + share * (max - min)) / unit) * unit;
  return { start, end: start + SPAN, from: Math.max(min, at(start)), to: Math.min(max, at(start + SPAN)) };
}
