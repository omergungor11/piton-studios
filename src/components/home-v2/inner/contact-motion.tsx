'use client';

import { useEffect } from 'react';
import { arrive } from './arrival';

/** Açılışta sırayla gelen öğeler: giriş cümlesi, kanallar, sosyal bağlantılar, form başlığı, alanlar, gönder satırı. */
const ARRIVE = [
  '.inner-pages-head__lead',
  '.inner-pages-channels > li',
  '.inner-pages-socials',
  '.inner-pages-form__title',
  '.inner-pages-form .inner-pages-field',
  '.inner-pages-form__foot',
].join(', ');

/**
 * İletişim sayfasının hareket katmanı. Başlığı motor getirir (kapak maskesi); geri kalan ilk ekran sayfa açıldıktan sonra,
 * ekrandaki yerine göre yukarıdan aşağı gelir. Odak çizgisi ve gönderim durumu CSS'te (pages.css, İletişim: hareket).
 */
export default function ContactMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hv2');
    const container = document.querySelector<HTMLElement>('[data-barba="container"][data-barba-namespace="contact"]');
    if (!root || !container) return;
    return arrive(root, container, [...container.querySelectorAll<HTMLElement>(ARRIVE)]);
  }, []);

  return null;
}
