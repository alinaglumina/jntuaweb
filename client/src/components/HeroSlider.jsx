import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
// Reusable auto-advancing hero carousel with a rotating 3D CUBE transition.
// slides: [{ image?, title }]. Each change turns the cube 90° to bring the next slide's face to the front.
// Falls back to a flat, fading slider on phones and when the visitor prefers reduced motion.
const DURATION = 900; // ms for one cube turn

function Face({ s }) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#0b2a4a,#1c4a7a)' }} />
      {s.image && <img src={s.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" draggable={false} />}
      {s.image && <img src={s.image} alt={s.title || ''} className="relative h-full w-full object-contain"
        style={{ filter: 'brightness(1.1) contrast(1.08) saturate(1.15)' }} draggable={false} />}
    </>
  );
}

export default function HeroSlider({ slides = [], interval = 6000, height = 'min-h-[624px]' }) {
  const items = slides.length ? slides : [{ _id: 'd', title: 'Welcome to JNTUA' }];
  const n = items.length;
  const [i, setI] = useState(0);          // slide on the front face
  const [target, setTarget] = useState(0); // slide on the incoming face
  const [dir, setDir] = useState(0);       // 1 = next (turn left), -1 = previous, 0 = idle
  const [turn, setTurn] = useState(false); // true while the cube is rotating
  const [paused, setPaused] = useState(false);
  const [flat, setFlat] = useState(false);
  const [w, setW] = useState(900);
  const stageRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)');
    const upd = () => setFlat(mq.matches);
    upd(); mq.addEventListener('change', upd);
    return () => mq.removeEventListener('change', upd);
  }, []);

  useEffect(() => {
    const el = stageRef.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setW(Math.min(el.clientWidth * 0.86, 1100)));
    ro.observe(el); return () => ro.disconnect();
  }, [flat]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const goTo = useCallback((k, d) => {
    if (n < 2 || dir !== 0 || k === i) return;
    if (flat) { setI(k); return; }
    setTarget(k); setDir(d);
    // two frames so the incoming face is painted before the turn starts
    requestAnimationFrame(() => requestAnimationFrame(() => setTurn(true)));
    timers.current.push(setTimeout(() => { setI(k); setTurn(false); setDir(0); }, DURATION + 60));
  }, [n, dir, i, flat]);

  const go = useCallback((d) => goTo((i + d + n) % n, d), [goTo, i, n]);

  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [go, interval, n, paused]);

  const cur = items[i % n];
  const half = w / 2;

  return (
    <section className={`relative overflow-hidden bg-white text-navy ${height}`}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={stageRef} className="absolute inset-x-0 top-0 bottom-11" style={{ perspective: '1600px' }}>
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
          <div className="absolute bottom-6 top-6" style={{
            left: '50%', width: w, marginLeft: -half, transformStyle: 'preserve-3d',
            transform: `translateZ(${-half}px) rotateY(${turn ? -dir * 90 : 0}deg)`,
            transition: turn ? `transform ${DURATION}ms cubic-bezier(.55,.05,.25,1)` : 'none',
          }}>
            <div className="absolute inset-0 overflow-hidden rounded-xl shadow-2xl"
              style={{ transform: `translateZ(${half}px)`, backfaceVisibility: 'hidden' }}>
              <Face s={cur} />
            </div>
            {dir !== 0 && (
              <div className="absolute inset-0 overflow-hidden rounded-xl shadow-2xl"
                style={{ transform: `rotateY(${dir * 90}deg) translateZ(${half}px)`, backfaceVisibility: 'hidden' }}>
                <Face s={items[target % n]} />
              </div>
            )}
          </div>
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
              {items.map((_, k) => <button key={k} onClick={() => goTo(k, k > i ? 1 : -1)} aria-label={`Slide ${k + 1}`} className={`h-2 w-2 rounded-full ${k === i % n ? 'bg-gold' : 'bg-navy/20'}`} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
