import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
// Reusable auto-advancing hero carousel with a 3D "coverflow" look.
// slides: [{ image?, title }]. The centre slide faces forward; neighbours tilt back
// and shrink to either side. Click a side slide to bring it forward.
// Falls back to a flat, fading slider on phones and when the visitor prefers reduced motion.
export default function HeroSlider({ slides = [], interval = 6000, height = 'min-h-[624px]' }) {
  const items = slides.length ? slides : [{ _id: 'd', title: 'Welcome to JNTUA' }];
  const n = items.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)');
    const upd = () => setFlat(mq.matches);
    upd(); mq.addEventListener('change', upd);
    return () => mq.removeEventListener('change', upd);
  }, []);

  const go = useCallback((d) => setI((p) => (p + d + n) % n), [n]);
  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [go, interval, n, paused]);

  const cur = items[i % n];
  const half = Math.floor(n / 2);
  const offsetOf = (idx) => ((idx - i + n + half) % n) - half; // circular distance from centre

  return (
    <section className={`relative overflow-hidden bg-white text-navy ${height}`}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Stage */}
      <div className="absolute inset-x-0 top-0 bottom-11" style={{ perspective: '1400px' }}>
        {flat ? (
          <AnimatePresence mode="sync">
            {cur.image && (
              <motion.img key={cur._id || i} src={cur.image} alt=""
                initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                style={{ filter: 'brightness(1.1) contrast(1.08) saturate(1.15)' }}
                className="absolute inset-0 h-full w-full object-cover" />
            )}
          </AnimatePresence>
        ) : (
          items.map((s, idx) => {
            const d = offsetOf(idx);
            const a = Math.abs(d);
            const visible = a <= 2;
            return (
              <div key={s._id || idx}
                onClick={() => d !== 0 && setI(idx)}
                aria-hidden={d !== 0}
                className="absolute bottom-6 top-6 overflow-hidden rounded-xl shadow-2xl"
                style={{
                  left: '50%', width: 'min(66%, 1040px)',
                  transform: `translateX(calc(-50% + ${d * 60}%)) translateZ(${-a * 240}px) rotateY(${-d * 38}deg) scale(${1 - a * 0.07})`,
                  transition: 'transform 0.8s cubic-bezier(.22,.8,.3,1), opacity 0.8s ease',
                  opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none',
                  zIndex: 10 - a, cursor: d !== 0 ? 'pointer' : 'default',
                  background: 'linear-gradient(135deg,#0b2a4a,#1c4a7a)',
                }}>
                {s.image && <img src={s.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" draggable={false} />}
                {s.image && <img src={s.image} alt={s.title || ''} className="relative h-full w-full object-contain"
                  style={{ filter: 'brightness(1.1) contrast(1.08) saturate(1.15)' }} draggable={false} />}
                <div className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-700"
                  style={{ opacity: d === 0 ? 0 : 0.35 }} />
              </div>
            );
          })
        )}
      </div>

      {n > 1 && (
        <>
          <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 text-navy shadow-md transition hover:bg-white">‹</button>
          <button onClick={() => go(1)} aria-label="Next" className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 text-navy shadow-md transition hover:bg-white">›</button>
        </>
      )}

      {/* Full-width heading bar flush at the bottom, matching the top ribbon's style */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t-2 border-gold bg-white text-navy">
        <div className="container relative flex items-center justify-center py-2.5">
          <AnimatePresence mode="wait">
            <motion.h2 key={cur._id || i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="text-center font-display text-sm font-semibold text-navy md:text-base">
              {cur.title}
            </motion.h2>
          </AnimatePresence>
          {n > 1 && (
            <div className="absolute right-0 flex shrink-0 gap-2">
              {items.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-2 w-2 rounded-full ${k === i % n ? 'bg-gold' : 'bg-navy/20'}`} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
