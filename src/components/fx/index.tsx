import {
  createElement,
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  animate,
} from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ───────────────────────── Kinetic typography ───────────────────────── */

interface Token {
  text: string;
  em: boolean;
}

/** Memecah "Kata *miring* biasa" menjadi token kata dengan penanda miring. */
function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const parts = text.split('*');
  parts.forEach((part, i) => {
    const em = i % 2 === 1;
    part
      .split(/(\s+)/)
      .filter((w) => w.length > 0)
      .forEach((w) => {
        if (/^\s+$/.test(w)) {
          out.push({ text: ' ', em });
        } else {
          out.push({ text: w, em });
        }
      });
  });
  return out;
}

interface KineticProps {
  text: string;
  as?: ElementType;
  className?: string;
  by?: 'word' | 'char';
  delay?: number;
  stagger?: number;
  /** Tampilkan langsung (tanpa menunggu scroll) */
  immediate?: boolean;
  emClassName?: string;
}

/**
 * Judul kinetik: tiap kata/huruf terangkat dari balik masker, dengan sedikit
 * rotasi & blur. Gunakan *tanda bintang* untuk kata miring beraksen.
 */
export function Kinetic({
  text,
  as = 'h2',
  className = '',
  by = 'word',
  delay = 0,
  stagger,
  immediate = false,
  emClassName = 'italic font-normal',
}: KineticProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const reduce = useReducedMotion();
  const show = immediate || inView;
  const tokens = useMemo(() => tokenize(text), [text]);
  const step = stagger ?? (by === 'char' ? 0.026 : 0.07);
  const plain = text.replace(/\*/g, '');

  let counter = 0;
  const children = tokens.map((tk, i) => {
    if (tk.text === ' ') return <Fragment key={i}> </Fragment>;
    const units = by === 'char' ? Array.from(tk.text) : [tk.text];
    return (
      <span
        key={i}
        aria-hidden="true"
        className={`inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] ${
          tk.em ? emClassName : ''
        }`}
      >
        {units.map((u, j) => {
          const d = delay + counter++ * step;
          return (
            <motion.span
              key={j}
              className="inline-block will-change-transform"
              initial={
                reduce
                  ? { opacity: 0 }
                  : { y: '110%', rotate: 5, opacity: 0, filter: 'blur(6px)' }
              }
              animate={
                show
                  ? { y: '0%', rotate: 0, opacity: 1, filter: 'blur(0px)' }
                  : undefined
              }
              transition={{ duration: 0.85, delay: d, ease: EASE }}
            >
              {u}
            </motion.span>
          );
        })}
      </span>
    );
  });

  return createElement(
    as,
    { ref, className, 'aria-label': plain },
    children
  );
}

/** Teks yang menyala per kata mengikuti progres scroll (scrub). */
export function ScrollScrubText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.35'],
  });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <ScrubWord key={i} progress={scrollYProgress} range={[start, end]} word={w} />;
      })}
    </p>
  );
}

function ScrubWord({
  progress,
  range,
  word,
}: {
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
  word: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span aria-hidden="true" style={{ opacity, y }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';

/** Efek "decode": huruf acak berganti menjadi teks asli. */
export function Scramble({
  text,
  className = '',
  trigger = 'view',
  duration = 900,
}: {
  text: string;
  className?: string;
  trigger?: 'view' | 'hover';
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = () => {
    if (reduce) return;
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const reveal = Math.floor(p * text.length);
      setOut(
        text
          .split('')
          .map((c, i) =>
            c === ' ' || i < reveal
              ? c
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (trigger === 'view' && inView) run();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text]);

  return (
    <span
      ref={ref}
      aria-label={text}
      className={className}
      onPointerEnter={trigger === 'hover' ? run : undefined}
    >
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/** Huruf menebal & terangkat saat kursor mendekat (variable-weight wave). */
export function WeightWave({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const onMove = (e: ReactPointerEvent) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = Math.hypot(e.clientX - cx, e.clientY - cy);
      const k = Math.max(0, 1 - d / 150);
      el.style.fontWeight = String(Math.round(400 + k * 200));
      el.style.transform = `translateY(${(-k * 10).toFixed(1)}px) scale(${(1 + k * 0.12).toFixed(3)})`;
      el.style.color = k > 0.55 ? '#d4ff3f' : '';
    });
  };
  const onLeave = () => {
    refs.current.forEach((el) => {
      if (!el) return;
      el.style.fontWeight = '';
      el.style.transform = '';
      el.style.color = '';
    });
  };
  return (
    <span
      className={className}
      aria-label={text}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="inline-block transition-[transform,font-weight,color] duration-200 ease-out"
        >
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  );
}

/** Mesin ketik dengan kursor berkedip. */
export function Typewriter({
  phrases,
  className = '',
}: {
  phrases: string[];
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const cur = phrases[i % phrases.length];
    const t = window.setTimeout(
      () => {
        if (!del && n < cur.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI(i + 1);
        }
      },
      !del && n === cur.length ? 1600 : del ? 28 : 62
    );
    return () => window.clearTimeout(t);
  }, [n, del, i, phrases, reduce]);
  const cur = phrases[i % phrases.length];
  return (
    <span className={`caret ${className}`} aria-label={phrases.join(', ')}>
      {reduce ? cur : cur.slice(0, n)}
    </span>
  );
}

/* ───────────────────────── Marquee dengan kecepatan scroll ───────────────────────── */

export function VelocityMarquee({
  items,
  base = 1.2,
  className = '',
  itemClassName = '',
}: {
  items: string[];
  base?: number;
  className?: string;
  itemClassName?: string;
}) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-2000, 0, 2000], [-4, 1, 4], { clamp: false });
  const dir = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * base * (delta / 16);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    let nx = x.get() - move * 0.6;
    if (nx <= -50) nx += 50;
    if (nx > 0) nx -= 50;
    x.set(nx);
  });

  const tx = useTransform(x, (v) => `${v}%`);
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <motion.div style={{ x: tx }} className="flex w-max gap-10 will-change-transform">
        {row.map((t, i) => (
          <span key={i} className={`flex items-center gap-10 ${itemClassName}`}>
            {t}
            <span className="inline-block w-2 h-2 rotate-45 bg-[#d4ff3f]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ───────────────────────── Interaksi ───────────────────────── */

/** Tombol / elemen "magnetik" yang tertarik ke kursor. */
export function Magnetic({
  children,
  strength = 0.3,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 15, mass: 0.4 });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch') return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Kartu dengan sorotan cahaya mengikuti kursor + tilt halus. */
export function SpotlightCard({
  children,
  className = '',
  spot = 'rgba(212,255,63,0.16)',
  tilt = false,
  as: Tag = 'div',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  spot?: string;
  tilt?: boolean;
  as?: ElementType;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: ReactPointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);
    if (tilt && e.pointerType !== 'touch') {
      const rx = ((py / r.height) - 0.5) * -6;
      const ry = ((px / r.width) - 0.5) * 8;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  };
  const onLeave = () => {
    if (ref.current && tilt) ref.current.style.transform = '';
  };
  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ '--spot': spot, transition: 'transform .25s ease-out' } as CSSProperties}
      className={`spot ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Bilah progres scroll di tepi atas halaman. */
export function ScrollProgress({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] bg-gradient-to-r from-[#d4ff3f] via-[#38bdf8] to-[#d4ff3f] ${className}`}
    />
  );
}

/** Cahaya lembut yang mengikuti kursor di seluruh situs. */
export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 22 });
  const sy = useSpring(y, { stiffness: 120, damping: 22 });
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[5] w-[400px] h-[400px] rounded-full mix-blend-screen opacity-60"
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212,255,63,0.10) 0%, rgba(56,189,248,0.06) 40%, transparent 70%)',
        }}
      />
    </motion.div>
  );
}

/** Latar aurora bergerak (3 blob blur). */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute -top-1/3 -left-1/4 w-[70%] h-[90%] rounded-full bg-[#d4ff3f]/20 blur-[120px] animate-aurora" />
      <div
        className="absolute top-1/4 -right-1/4 w-[60%] h-[80%] rounded-full bg-[#38bdf8]/20 blur-[130px] animate-aurora"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="absolute -bottom-1/3 left-1/4 w-[50%] h-[70%] rounded-full bg-[#7c5cff]/15 blur-[120px] animate-aurora"
        style={{ animationDelay: '-11s' }}
      />
    </div>
  );
}

/* ───────────────────────── Angka & indikator ───────────────────────── */

export function CountUp({
  to,
  suffix = '',
  duration = 1.6,
  className = '',
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (n) => setV(Math.round(n)),
    });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {v.toLocaleString('id-ID')}
      {suffix}
    </span>
  );
}

export function ProgressRing({
  value,
  size = 64,
  stroke = 6,
  trackClass = 'stroke-white/15',
  barClass = 'stroke-[#d4ff3f]',
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  trackClass?: string;
  barClass?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className={trackClass} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className={barClass}
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - clamped / 100) }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
}

/** Hujan konfeti ringan untuk perayaan. */
export function Confetti({ count = 70 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        dur: 2.4 + Math.random() * 2,
        dx: (Math.random() - 0.5) * 220,
        rot: 360 + Math.random() * 720,
        color: ['#d4ff3f', '#38bdf8', '#f4f1ea', '#ff6b6b', '#ffb347', '#7c5cff'][i % 6],
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 10,
      })),
    [count]
  );
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: p.w,
              height: p.h,
              background: p.color,
              animation: `confettiFall ${p.dur}s ${p.delay}s cubic-bezier(.2,.7,.3,1) forwards`,
              '--dx': `${p.dx}px`,
              '--rot': `${p.rot}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Reveal sederhana saat masuk viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
