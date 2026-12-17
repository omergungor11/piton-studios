'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { REDUCED_MOTION, clamp01, easeInOut, onScrollFrame } from './scroll-frame';

export interface DeviceMorphProps {
  /** Masaüstü ekran görüntüsü (16:9, previews.desktop). */
  desktop: string;
  /** Telefon ekran görüntüsü (430×928, previews.mobile). */
  mobile: string;
  /** Proje adı; görsellerin alt metni bundan kurulur. */
  name: string;
  /** Sol üstte kısa metin (başlık + bir cümle). */
  children?: ReactNode;
  className?: string;
}

const PHONE_RATIO = 430 / 928;
const BEZEL = 8;

/**
 * "Tek site, her ekran": sabitlenen bölümde kaydırdıkça aynı site masaüstünden telefona daralır, genişlik canlı
 * sayılır (1440 → 390 px). Pencere clip-path ile daralır, görseller yalnız transform/opacity ile değişir; değerler
 * karede bir doğrudan DOM'a yazılır. Hareket azaltmada sabitleme yok: iki ekran yan yana durur.
 */
export default function DeviceMorph({ desktop, mobile, name, children, className }: DeviceMorphProps) {
  const t = useTranslations('v2.kit');
  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bezelRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLImageElement>(null);
  const phoneRef = useRef<HTMLImageElement>(null);
  const pxRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const area = areaRef.current;
    const stage = stageRef.current;
    const bezel = bezelRef.current;
    const screen = screenRef.current;
    const desk = deskRef.current;
    const phone = phoneRef.current;
    const px = pxRef.current;
    if (!root || !area || !stage || !bezel || !screen || !desk || !phone || !px) return;
    const reduce = window.matchMedia(REDUCED_MOTION);

    // Sahne: genişlik = masaüstü penceresi, yükseklik = telefon penceresi; ikisi de ortalı.
    let W = 0;
    let H = 0;
    let dh = 0;
    let pw = 0;
    let lastW = -1;
    let lastH = -1;
    const measure = () => {
      const aw = area.clientWidth;
      const ah = area.clientHeight;
      if (aw === lastW && ah === lastH) return;
      lastW = aw;
      lastH = ah;
      H = Math.round(Math.min(ah * 0.9, 760));
      pw = H * PHONE_RATIO;
      W = Math.round(Math.min(aw, 1180, (H * 0.86 * 16) / 9));
      dh = (W * 9) / 16;
      stage.style.width = `${W}px`;
      stage.style.height = `${H}px`;
      desk.style.width = `${W}px`;
      desk.style.height = `${dh}px`;
      desk.style.top = `${(H - dh) / 2}px`;
      phone.style.width = `${pw}px`;
      phone.style.height = `${H}px`;
      phone.style.left = `${(W - pw) / 2}px`;
    };

    let last = -1;
    const update = () => {
      if (reduce.matches) {
        for (const el of [stage, bezel, screen, desk, phone]) el.removeAttribute('style');
        px.textContent = '1440 / 390 px';
        last = -1;
        lastW = -1;
        return;
      }
      measure();
      const r = root.getBoundingClientRect();
      const range = Math.max(1, r.height - window.innerHeight);
      const p = clamp01(-r.top / range);
      const e = easeInOut(clamp01((p - 0.12) / 0.7));
      if (Math.abs(e - last) < 0.0005) return;
      last = e;

      const w = W + (pw - W) * e;
      const h = dh + (H - dh) * e;
      const x = (W - w) / 2;
      const y = (H - h) / 2;
      const radius = 10 + 26 * e;
      screen.style.clipPath = `inset(${y.toFixed(1)}px ${x.toFixed(1)}px ${y.toFixed(1)}px ${x.toFixed(1)}px round ${radius.toFixed(1)}px)`;
      // Çerçeve kutusu CSS'te her yandan BEZEL kadar taşar; aynı inset değeri ekranın BEZEL px dışını kırpar.
      bezel.style.clipPath = `inset(${y.toFixed(1)}px ${x.toFixed(1)}px ${y.toFixed(1)}px ${x.toFixed(1)}px round ${(radius + BEZEL).toFixed(1)}px)`;
      // Masaüstü görüntüsü pencerenin yüksekliğine göre büyür (kırpılır), telefon görüntüsü sona doğru kısa bir geçişle belirir (uzun bindirme iki ekranı üst üste gösteriyordu).
      desk.style.transform = `scale(${(h / dh).toFixed(4)})`;
      const fade = clamp01((e - 0.7) / 0.14);
      phone.style.opacity = fade.toFixed(3);
      desk.style.opacity = (1 - clamp01((e - 0.78) / 0.12)).toFixed(3);
      px.textContent = `${Math.round(1440 + (390 - 1440) * e)} px`;
    };

    const stop = onScrollFrame(update);
    reduce.addEventListener('change', update);
    return () => {
      stop();
      reduce.removeEventListener('change', update);
    };
  }, []);

  return (
    <div ref={rootRef} className={`v2-morph ${className ?? ''}`.trim()}>
      <div className="v2-morph__pin">
        <div className="v2-morph__aside">
          {children ? <div className="v2-morph__copy">{children}</div> : null}
          <p className="v2-morph__px">
            <span className="v2-label v2-muted">{t('width')}</span>
            <span ref={pxRef} className="v2-morph__value" aria-hidden="true">
              1440 px
            </span>
          </p>
        </div>
        <div ref={areaRef} className="v2-morph__area">
          <div ref={stageRef} className="v2-morph__stage">
            <div ref={bezelRef} className="v2-morph__bezel" aria-hidden="true" />
            <div ref={screenRef} className="v2-morph__screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={deskRef} className="v2-morph__desk" src={desktop} alt={`${name}: ${t('desktop')}`} loading="lazy" decoding="async" />
              {/* Tembel değil: hızlı kaydırmada geç inerse çerçeve siyah kalıyor (dosya ~35 KB). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={phoneRef} className="v2-morph__phone" src={mobile} alt={`${name}: ${t('phone')}`} fetchPriority="low" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
