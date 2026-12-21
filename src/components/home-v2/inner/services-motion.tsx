'use client';

import { useEffect } from 'react';
import { arrive } from './arrival';

/**
 * Hizmetler sayfasının açılışı: cümle ve ipucu sayfa açıldıktan sonra sırayla gelir (arrival.ts).
 * Hareketi azalt açıkken ve JS gelmeden önce her şey yerinde durur.
 */
export default function ServicesMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.hv2');
    const container = document.querySelector<HTMLElement>('[data-barba="container"][data-barba-namespace="services"]');
    if (!root || !container) return;
    return arrive(root, container, [...container.querySelectorAll<HTMLElement>('[data-arrive]')]);
  }, []);

  return null;
}
