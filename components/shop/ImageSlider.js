'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';

// Slider beranda (setara modul ps_imageslider PrestaShop).
export default function ImageSlider({ slides, interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(t);
  }, [paused, count, interval]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Promosi"
      className="relative overflow-hidden rounded-lg border border-gray-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((s, i) => (
          <div key={s.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} dari ${count}`} aria-hidden={i !== index} className="w-full flex-none">
            <Link href={s.href} tabIndex={i === index ? 0 : -1}>
              <Image src={s.src} alt={s.alt} width={2220} height={680} priority={i === 0} sizes="(min-width:1320px) 1272px, 100vw" className="h-auto w-full" />
            </Link>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button type="button" onClick={() => go(index - 1)} aria-label="Slide sebelumnya" className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-gray-800 shadow hover:bg-white">
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Slide berikutnya" className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-gray-800 shadow hover:bg-white">
            <ChevronRightIcon className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Pilih slide">
            {slides.map((s, i) => (
              <button key={s.src} type="button" role="tab" aria-selected={i === index} aria-label={`Slide ${i + 1}`} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/80'}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
