import { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface MathesisAmbientBackdropProps {
  interactive?: boolean;
  density?: 'full' | 'compact';
}

interface AbstractToken {
  id: string;
  text: string;
  className: string;
  driftY: number;
  driftX: number;
  duration: number;
  delay: number;
  depth: 'near' | 'far';
}

const ABSTRACT_TOKENS: AbstractToken[] = [
  {
    id: 'tok-1',
    text: 'O(log n)',
    className:
      'top-[12%] left-[6%] sm:left-[9%] text-sm sm:text-base md:text-lg text-[#D4FF3F]/45',
    driftY: -14,
    driftX: 6,
    duration: 9.5,
    delay: 0,
    depth: 'near',
  },
  {
    id: 'tok-2',
    text: '∫ f(x) dx',
    className:
      'top-[13%] right-[6%] sm:right-[10%] text-sm sm:text-base md:text-lg text-[#C4A7FF]/45',
    driftY: 13,
    driftX: -7,
    duration: 10.2,
    delay: 0.8,
    depth: 'near',
  },
  {
    id: 'tok-3',
    text: 'ΣF = m · a',
    className:
      'bottom-[22%] left-[6%] sm:left-[9%] text-xs sm:text-sm md:text-base text-[#FFB347]/42',
    driftY: 14,
    driftX: 5,
    duration: 10.8,
    delay: 0.4,
    depth: 'near',
  },
  {
    id: 'tok-4',
    text: 'n = m / Mr',
    className:
      'bottom-[22%] right-[6%] sm:right-[9%] text-xs sm:text-sm md:text-base text-[#6EE7B7]/42',
    driftY: -13,
    driftX: -6,
    duration: 9.8,
    delay: 1.1,
    depth: 'near',
  },
  {
    id: 'tok-5',
    text: 'async () => await',
    className:
      'top-[24%] left-[14%] sm:left-[20%] text-[11px] sm:text-xs text-[#38BDF8]/32 blur-[0.3px]',
    driftY: -10,
    driftX: -5,
    duration: 11.5,
    delay: 0.3,
    depth: 'far',
  },
  {
    id: 'tok-6',
    text: 'det(A) = ad − bc',
    className:
      'top-[25%] right-[14%] sm:right-[19%] text-[11px] sm:text-xs text-[#F4F1EA]/28 blur-[0.3px]',
    driftY: 11,
    driftX: 5,
    duration: 12.0,
    delay: 1.4,
    depth: 'far',
  },
  {
    id: 'tok-7',
    text: 'v = λ · f',
    className:
      'hidden md:block top-[47%] left-[5%] text-xs sm:text-sm text-[#F4F1EA]/30',
    driftY: -12,
    driftX: 4,
    duration: 11.0,
    delay: 0.6,
    depth: 'far',
  },
  {
    id: 'tok-8',
    text: 'lim Δy/Δx',
    className:
      'hidden md:block top-[48%] right-[5.5%] text-xs sm:text-sm text-[#D4FF3F]/30',
    driftY: 12,
    driftX: -4,
    duration: 11.6,
    delay: 0.9,
    depth: 'far',
  },
  {
    id: 'tok-9',
    text: '{ ...state }',
    className:
      'bottom-[14%] left-[15%] sm:left-[22%] text-[11px] sm:text-xs text-[#38BDF8]/28 blur-[0.4px]',
    driftY: 9,
    driftX: -6,
    duration: 12.4,
    delay: 1.2,
    depth: 'far',
  },
  {
    id: 'tok-10',
    text: 'M₁V₁ = M₂V₂',
    className:
      'bottom-[14%] right-[15%] sm:right-[22%] text-[11px] sm:text-xs text-[#6EE7B7]/28 blur-[0.4px]',
    driftY: -9,
    driftX: 6,
    duration: 11.8,
    delay: 0.5,
    depth: 'far',
  },
];

export function MathesisAmbientBackdrop({
  interactive = true,
  density = 'full',
}: MathesisAmbientBackdropProps) {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  const farX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const farY = useTransform(smoothY, [-0.5, 0.5], [-9, 9]);
  const nearX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const nearY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  useEffect(() => {
    if (!interactive || reduceMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [interactive, reduceMotion, mouseX, mouseY]);

  const visibleTokens =
    density === 'compact' ? ABSTRACT_TOKENS.slice(0, 6) : ABSTRACT_TOKENS;

  const farTokens = visibleTokens.filter((tok) => tok.depth === 'far');
  const nearTokens = visibleTokens.filter((tok) => tok.depth === 'near');

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[#09151C] select-none pointer-events-none"
    >
      {/* 1. Ambient Dark Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 22%, rgba(56, 189, 248, 0.13), transparent 45%), radial-gradient(circle at 80% 76%, rgba(212, 255, 63, 0.11), transparent 46%), radial-gradient(circle at 50% 48%, #0F222E 0%, #09151C 68%, #060E13 100%)',
        }}
      />

      {/* 2. Minimal Abstract Grid, Orbit Arcs & Sine Waves */}
      <motion.div
        style={
          interactive && !reduceMotion ? { x: farX, y: farY } : undefined
        }
        className="absolute -inset-6 will-change-transform"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <pattern
              id="mathesis-subtle-grid"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                stroke="rgba(244, 241, 234, 0.05)"
                strokeWidth="1"
              />
              <circle
                cx="0"
                cy="0"
                r="1.2"
                fill="rgba(212, 255, 63, 0.2)"
              />
            </pattern>

            <linearGradient id="mathesis-wave-lime" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4FF3F" stopOpacity="0" />
              <stop offset="30%" stopColor="#D4FF3F" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="mathesis-wave-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#C4A7FF" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#mathesis-subtle-grid)" />

          {/* Subtle Concentric Orbit Arcs */}
          <circle
            cx="720"
            cy="450"
            r="260"
            stroke="rgba(244, 241, 234, 0.06)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle
            cx="720"
            cy="450"
            r="395"
            stroke="rgba(212, 255, 63, 0.07)"
            strokeWidth="1"
          />

          {/* Abstract Minimalist Node & Curve Accents */}
          <g opacity="0.45">
            <path
              d="M 1080 280 Q 1190 135 1300 265"
              stroke="#C4A7FF"
              strokeWidth="1.3"
              fill="none"
            />
            <circle cx="1190" cy="198" r="3" fill="#D4FF3F" />
          </g>

          <g stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1">
            <line x1="140" y1="230" x2="245" y2="185" />
            <line x1="245" y1="185" x2="320" y2="265" />
            <circle cx="140" cy="230" r="3" fill="#38BDF8" fillOpacity="0.6" />
            <circle cx="245" cy="185" r="3.5" fill="#38BDF8" fillOpacity="0.6" />
            <circle cx="320" cy="265" r="3" fill="#38BDF8" fillOpacity="0.6" />
          </g>

          {/* Smooth Flowing Harmonic Waveforms */}
          <motion.path
            d="M -120 695 Q 60 630 240 695 T 600 695 T 960 695 T 1320 695 T 1680 695"
            stroke="url(#mathesis-wave-lime)"
            strokeWidth="1.6"
            fill="none"
            animate={reduceMotion ? undefined : { x: [0, -360] }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          <motion.path
            d="M -120 720 Q 60 775 240 720 T 600 720 T 960 720 T 1320 720 T 1680 720"
            stroke="url(#mathesis-wave-cyan)"
            strokeWidth="1.2"
            fill="none"
            animate={reduceMotion ? undefined : { x: [-360, 0] }}
            transition={{
              duration: 21,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      </motion.div>

      {/* 3. Far Layer: Borderless Floating Formulas & Code Tokens */}
      <motion.div
        style={
          interactive && !reduceMotion ? { x: farX, y: farY } : undefined
        }
        className="absolute inset-0 will-change-transform"
      >
        {farTokens.map((token) => (
          <motion.span
            key={token.id}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, token.driftY, 0],
                    x: [0, token.driftX, 0],
                    opacity: [0.65, 1, 0.65],
                  }
            }
            transition={{
              duration: token.duration,
              delay: token.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute font-mono tracking-wide whitespace-nowrap ${token.className}`}
          >
            {token.text}
          </motion.span>
        ))}
      </motion.div>

      {/* 4. Near Layer: Borderless Floating Formulas & Code Tokens */}
      <motion.div
        style={
          interactive && !reduceMotion ? { x: nearX, y: nearY } : undefined
        }
        className="absolute inset-0 will-change-transform"
      >
        {nearTokens.map((token) => (
          <motion.span
            key={token.id}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, token.driftY, 0],
                    x: [0, token.driftX, 0],
                    opacity: [0.75, 1, 0.75],
                  }
            }
            transition={{
              duration: token.duration,
              delay: token.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute font-mono font-normal tracking-wider whitespace-nowrap ${token.className}`}
          >
            {token.text}
          </motion.span>
        ))}
      </motion.div>

      {/* 5. Soft Center Vignette so Main Title & Buttons Stay Ultra-Clean */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 42% at 50% 47%, rgba(9, 21, 28, 0.72) 0%, rgba(9, 21, 28, 0.2) 66%, rgba(6, 14, 19, 0.45) 100%)',
        }}
      />
    </div>
  );
}