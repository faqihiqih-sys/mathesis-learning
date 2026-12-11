import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { SandboxConfig, SandboxMode } from '../types/lms';

const W = 400;
const H = 200;
const INK = '#F4F1EA';
const DIM = 'rgba(244,241,234,0.22)';
const SIGNAL = '#D4FF3F';
const SKY = '#38BDF8';
const WARN = '#F87171';

const fmt = (n: number, d = 2) =>
  n.toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: 0 });

/** Waktu (detik) yang berjalan; berhenti saat dijeda atau reduced-motion. */
function useClock(running: boolean, resetKey: unknown) {
  const [t, setT] = useState(0);
  const base = useRef(0);
  useEffect(() => {
    base.current = 0;
    setT(0);
  }, [resetKey]);
  useEffect(() => {
    if (!running) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      base.current += (now - last) / 1000;
      last = now;
      setT(base.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running]);
  return [t, () => { base.current = 0; setT(0); }] as const;
}

interface Scene {
  svg: ReactNode;
  readouts: { k: string; v: string; hot?: boolean }[];
  caption: string;
  animated?: boolean;
}

function Axes({ x0 = 20, y0 = 180, x1 = 385, y1 = 14 }: { x0?: number; y0?: number; x1?: number; y1?: number }) {
  return (
    <>
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={DIM} />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={DIM} />
    </>
  );
}

function scene(mode: SandboxMode, v: number, t: number): Scene {
  switch (mode) {
    /* ───── IT ───── */
    case 'complexity': {
      const N = v;
      const maxY = N * N;
      const px = (n: number) => 28 + ((n - 1) / Math.max(1, N - 1)) * 350;
      const py = (y: number) => 180 - (y / maxY) * 160;
      const curve = (fn: (n: number) => number) =>
        Array.from({ length: 41 }, (_, i) => {
          const n = 1 + ((N - 1) * i) / 40;
          return `${px(n).toFixed(1)},${py(fn(n)).toFixed(1)}`;
        }).join(' ');
      const series = [
        { name: 'O(log n)', fn: (n: number) => Math.log2(n), c: SIGNAL },
        { name: 'O(n)', fn: (n: number) => n, c: SKY },
        { name: 'O(n log n)', fn: (n: number) => n * Math.log2(n), c: '#FFB347' },
        { name: 'O(n²)', fn: (n: number) => n * n, c: WARN },
      ];
      return {
        caption: 'Semakin besar n, selisih antar kelas kompleksitas makin tajam.',
        svg: (
          <>
            <Axes x0={28} />
            {series.map((s, i) => (
              <g key={s.name}>
                <polyline points={curve(s.fn)} fill="none" stroke={s.c} strokeWidth="2.2" />
                <text x={300} y={30 + i * 14} fill={s.c} fontSize="10" fontFamily="monospace">
                  ● {s.name}
                </text>
              </g>
            ))}
            <text x={30} y={196} fill={DIM} fontSize="9" fontFamily="monospace">n = 1 … {N}</text>
          </>
        ),
        readouts: [
          { k: 'log₂ n', v: fmt(Math.log2(N), 1) },
          { k: 'n', v: fmt(N) },
          { k: 'n log₂ n', v: fmt(N * Math.log2(N), 0) },
          { k: 'n²', v: fmt(N * N, 0), hot: true },
        ],
      };
    }
    case 'binary-search': {
      const n = v;
      const steps = Math.ceil(Math.log2(n));
      const cells = 32;
      const target = 21;
      // simulasi pencarian biner pada 32 sel
      let lo = 0;
      let hi = cells - 1;
      const trail: { lo: number; hi: number; mid: number }[] = [];
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        trail.push({ lo, hi, mid });
        if (mid === target) break;
        if (mid < target) lo = mid + 1;
        else hi = mid - 1;
      }
      const frame = Math.min(trail.length - 1, Math.floor(t * 1.1) % (trail.length + 2));
      const cur = trail[Math.max(0, frame)];
      const cw = 340 / cells;
      return {
        animated: true,
        caption: 'Tiap langkah membuang separuh ruang pencarian (animasi: mencari indeks 21 di 32 elemen).',
        svg: (
          <>
            {Array.from({ length: cells }, (_, i) => {
              const inRange = i >= cur.lo && i <= cur.hi;
              const isMid = i === cur.mid;
              return (
                <rect
                  key={i}
                  x={30 + i * cw}
                  y={40}
                  width={cw - 2}
                  height={36}
                  rx={2}
                  fill={isMid ? SIGNAL : inRange ? 'rgba(56,189,248,0.35)' : 'rgba(255,255,255,0.06)'}
                  stroke={i === target ? '#fff' : 'none'}
                  style={{ transition: 'fill .25s' }}
                />
              );
            })}
            <text x={30} y={30} fill={DIM} fontSize="9" fontFamily="monospace">
              lo={cur.lo} · mid={cur.mid} · hi={cur.hi}
            </text>
            <text x={30} y={112} fill={INK} fontSize="10" fontFamily="monospace">Linear: {fmt(n, 0)} langkah</text>
            <rect x={30} y={118} width={(n / 1024) * 340} height={10} rx={3} fill={WARN} />
            <text x={30} y={152} fill={INK} fontSize="10" fontFamily="monospace">Biner: {steps} langkah</text>
            <rect x={30} y={158} width={Math.max(4, (steps / 1024) * 340)} height={10} rx={3} fill={SIGNAL} />
          </>
        ),
        readouts: [
          { k: 'n elemen', v: fmt(n, 0) },
          { k: '⌈log₂ n⌉', v: String(steps), hot: true },
          { k: 'Hemat', v: `${fmt((1 - steps / n) * 100, 1)}%` },
        ],
      };
    }
    case 'gradient': {
      const eta = v;
      const factor = 1 - 2 * eta;
      const pts: { x: number; y: number }[] = [];
      let x = 2.5;
      for (let i = 0; i < 11; i++) {
        pts.push({ x, y: x * x });
        x = x * factor;
      }
      const toPx = (p: { x: number; y: number }) => ({
        px: 200 + Math.max(-3.2, Math.min(3.2, p.x)) * 56,
        py: 176 - Math.min(7.5, p.y) * 20,
      });
      const diverge = Math.abs(factor) > 1;
      const curve = Array.from({ length: 41 }, (_, i) => {
        const xx = -3.2 + (6.4 * i) / 40;
        return `${(200 + xx * 56).toFixed(1)},${(176 - xx * xx * 20).toFixed(1)}`;
      }).join(' ');
      const path = pts.map((p) => toPx(p)).map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
      return {
        caption: diverge
          ? 'η terlalu besar: langkah melompati lembah dan galat justru membesar (divergen).'
          : 'Langkah xₖ₊₁ = xₖ − η·f′(xₖ) menuju minimum di x = 0.',
        svg: (
          <>
            <Axes x0={20} x1={380} />
            <polyline points={curve} fill="none" stroke="rgba(244,241,234,0.4)" strokeWidth="2" />
            <polyline points={path} fill="none" stroke={diverge ? WARN : SIGNAL} strokeWidth="1.6" strokeDasharray="3 3" />
            {pts.map((p, i) => {
              const q = toPx(p);
              return <circle key={i} cx={q.px} cy={q.py} r={i === 0 ? 5 : 3.2} fill={diverge ? WARN : i === 0 ? SKY : SIGNAL} />;
            })}
          </>
        ),
        readouts: [
          { k: 'η', v: fmt(eta) },
          { k: 'Faktor (1−2η)', v: fmt(factor), hot: diverge },
          { k: 'x setelah 10 langkah', v: fmt(2.5 * Math.pow(factor, 10), 3) },
        ],
      };
    }

    /* ───── Fisika ───── */
    case 'projectile': {
      const g = 9.8;
      const v0 = 20;
      const th = (v / 180) * Math.PI;
      const T = (2 * v0 * Math.sin(th)) / g;
      const R = (v0 * v0 * Math.sin(2 * th)) / g;
      const Hm = Math.pow(v0 * Math.sin(th), 2) / (2 * g);
      const sx = 8.2;
      const sy = 8;
      const pos = (tt: number) => ({
        x: 26 + v0 * Math.cos(th) * tt * sx,
        y: 180 - (v0 * Math.sin(th) * tt - 0.5 * g * tt * tt) * sy,
      });
      const path = Array.from({ length: 41 }, (_, i) => {
        const p = pos((T * i) / 40);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      const ball = pos((t % (T + 0.6)) > T ? T : t % (T + 0.6));
      return {
        animated: true,
        caption: 'v₀ = 20 m/s, g = 9,8 m/s². Sudut 45° memberi jangkauan terjauh.',
        svg: (
          <>
            <Axes x0={26} />
            <polyline points={path} fill="none" stroke="rgba(244,241,234,0.35)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1={26} y1={180} x2={26 + 40 * Math.cos(th)} y2={180 - 40 * Math.sin(th)} stroke={SKY} strokeWidth="3" />
            <circle cx={ball.x} cy={ball.y} r="6" fill={SIGNAL} />
            <circle cx={26 + R * sx} cy={180} r="3" fill={SKY} />
          </>
        ),
        readouts: [
          { k: 'Jangkauan R', v: `${fmt(R, 1)} m`, hot: true },
          { k: 'Tinggi maks', v: `${fmt(Hm, 1)} m` },
          { k: 'Waktu terbang', v: `${fmt(T, 2)} s` },
        ],
      };
    }
    case 'newton': {
      const F = v;
      const m = 5;
      const a = F / m;
      const cycle = 3.2;
      const tt = t % cycle;
      const xm = 0.5 * a * tt * tt; // meter
      const bx = 30 + Math.min(300, xm * 6);
      return {
        animated: true,
        caption: 'Benda 5 kg di lantai licin: gaya lebih besar → percepatan lebih besar.',
        svg: (
          <>
            <line x1={10} y1={150} x2={390} y2={150} stroke={DIM} />
            <rect x={bx} y={110} width={52} height={40} rx={4} fill="rgba(56,189,248,0.25)" stroke={SKY} strokeWidth="2" />
            <text x={bx + 26} y={135} fill={INK} fontSize="11" textAnchor="middle" fontFamily="monospace">5 kg</text>
            <line x1={bx - 4 - F * 1.5} y1={130} x2={bx - 4} y2={130} stroke={SIGNAL} strokeWidth="3" />
            <polygon points={`${bx - 1},130 ${bx - 9},125 ${bx - 9},135`} fill={SIGNAL} />
            <text x={Math.max(14, bx - 4 - F * 1.5)} y={100} fill={SIGNAL} fontSize="10" fontFamily="monospace">F = {F} N</text>
            <text x={14} y={30} fill={INK} fontSize="11" fontFamily="monospace">v = {fmt(a * tt, 1)} m/s · s = {fmt(xm, 1)} m</text>
          </>
        ),
        readouts: [
          { k: 'Gaya F', v: `${F} N` },
          { k: 'Massa m', v: '5 kg' },
          { k: 'a = F/m', v: `${fmt(a, 2)} m/s²`, hot: true },
        ],
      };
    }
    case 'wave': {
      const f = v;
      const vel = 20;
      const lam = vel / f;
      const amp = 48;
      const phase = t * 1.4;
      const pts = Array.from({ length: 161 }, (_, i) => {
        const x = (i / 160) * 20; // 20 meter
        const y = 100 - amp * Math.sin(2 * Math.PI * (x / lam) - phase * f * 0.35);
        return `${(10 + (x / 20) * 380).toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      const lamPx = (lam / 20) * 380;
      return {
        animated: true,
        caption: 'Laju gelombang tetap 20 m/s: frekuensi naik → panjang gelombang mengecil.',
        svg: (
          <>
            <line x1={10} y1={100} x2={390} y2={100} stroke={DIM} />
            <polyline points={pts} fill="none" stroke={SKY} strokeWidth="2.6" />
            <line x1={10} y1={170} x2={Math.min(390, 10 + lamPx)} y2={170} stroke={SIGNAL} strokeWidth="2" />
            <line x1={10} y1={164} x2={10} y2={176} stroke={SIGNAL} />
            <line x1={Math.min(390, 10 + lamPx)} y1={164} x2={Math.min(390, 10 + lamPx)} y2={176} stroke={SIGNAL} />
            <text x={14} y={190} fill={SIGNAL} fontSize="10" fontFamily="monospace">λ = {fmt(lam, 2)} m</text>
          </>
        ),
        readouts: [
          { k: 'Frekuensi f', v: `${fmt(f, 1)} Hz` },
          { k: 'Periode T', v: `${fmt(1 / f, 3)} s` },
          { k: 'λ = v/f', v: `${fmt(lam, 2)} m`, hot: true },
        ],
      };
    }
    case 'spring': {
      const k = v;
      const m = 1;
      const omega = Math.sqrt(k / m);
      const T = (2 * Math.PI) / omega;
      const A = 36;
      const y = 110 + A * Math.cos(omega * t * 0.6);
      const coils = 12;
      const top = 20;
      const zig = Array.from({ length: coils * 2 + 1 }, (_, i) => {
        const yy = top + ((y - 16 - top) * i) / (coils * 2);
        const xx = 200 + (i === 0 || i === coils * 2 ? 0 : i % 2 ? -14 : 14);
        return `${xx},${yy.toFixed(1)}`;
      }).join(' ');
      return {
        animated: true,
        caption: 'Massa 1 kg: pegas lebih kaku (k besar) → osilasi lebih cepat (periode pendek).',
        svg: (
          <>
            <line x1={150} y1={top} x2={250} y2={top} stroke={INK} strokeWidth="4" />
            <polyline points={zig} fill="none" stroke={SIGNAL} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x={178} y={y - 16} width={44} height={32} rx={4} fill="rgba(56,189,248,0.3)" stroke={SKY} strokeWidth="2" />
            <line x1={150} y1={110} x2={250} y2={110} stroke={DIM} strokeDasharray="3 3" />
            <text x={260} y={114} fill={DIM} fontSize="9" fontFamily="monospace">kesetimbangan</text>
          </>
        ),
        readouts: [
          { k: 'k', v: `${k} N/m` },
          { k: 'ω = √(k/m)', v: `${fmt(omega, 2)} rad/s` },
          { k: 'T = 2π√(m/k)', v: `${fmt(T, 3)} s`, hot: true },
        ],
      };
    }

    /* ───── Kimia ───── */
    case 'mole': {
      const mass = v;
      const Mr = 18;
      const n = mass / Mr;
      const N = n * 6.022;
      const dots = Math.min(60, Math.round(n * 10));
      const seedRand = (i: number) => {
        const s = Math.sin(i * 91.7 + 13.3) * 10000;
        return s - Math.floor(s);
      };
      return {
        animated: true,
        caption: 'Zat dengan Mr = 18 (misalnya H₂O). Tiap titik mewakili ±0,1 mol partikel.',
        svg: (
          <>
            <path d="M 90 30 L 100 30 L 100 160 Q 100 172 112 172 L 228 172 Q 240 172 240 160 L 240 30 L 250 30" fill="none" stroke={INK} strokeWidth="2.5" opacity="0.7" />
            <rect x={101} y={172 - (n / 5.6) * 130} width={138} height={(n / 5.6) * 130} fill="rgba(56,189,248,0.18)" />
            {Array.from({ length: dots }, (_, i) => {
              const bx = 112 + seedRand(i) * 116;
              const by = 164 - seedRand(i + 40) * (Math.max(20, (n / 5.6) * 120));
              const wob = Math.sin(t * 2 + i) * 2.5;
              return <circle key={i} cx={bx + wob} cy={by + Math.cos(t * 2.3 + i) * 2.5} r="4" fill={i % 3 === 0 ? SIGNAL : SKY} opacity="0.9" />;
            })}
            <text x={270} y={80} fill={INK} fontSize="12" fontFamily="monospace">n = m / Mr</text>
            <text x={270} y={100} fill={SIGNAL} fontSize="12" fontFamily="monospace">{fmt(mass, 0)} / 18 = {fmt(n, 2)}</text>
          </>
        ),
        readouts: [
          { k: 'Massa', v: `${fmt(mass, 0)} g` },
          { k: 'Mol (n)', v: `${fmt(n, 2)} mol`, hot: true },
          { k: 'Partikel', v: `${fmt(N, 2)} × 10²³` },
        ],
      };
    }
    case 'ph': {
      const ph = v;
      const stops = ['#d7191c', '#e8481f', '#f58a1f', '#fdc02f', '#d9e84b', '#8fd14f', '#3fb55a', '#2fa6a0', '#2b83ba', '#3f65b8', '#5148a8', '#6a3fa0', '#7a3b98', '#8a2f8a', '#9b1d7a'];
      const col = stops[Math.max(0, Math.min(14, Math.round(ph)))];
      const label = ph < 6.95 ? 'Asam' : ph > 7.05 ? 'Basa' : 'Netral';
      return {
        caption: 'Tiap kenaikan 1 satuan pH, konsentrasi H⁺ turun 10 kali lipat.',
        svg: (
          <>
            {stops.map((c, i) => (
              <rect key={i} x={20 + i * 24.4} y={150} width={24.4} height={22} fill={c} opacity={Math.round(ph) === i ? 1 : 0.55} />
            ))}
            <polygon points={`${20 + (ph / 14) * 366 - 7},140 ${20 + (ph / 14) * 366 + 7},140 ${20 + (ph / 14) * 366},150`} fill={INK} />
            <rect x={170} y={26} width={60} height={96} rx={10} fill="rgba(255,255,255,0.07)" stroke={INK} strokeOpacity="0.5" strokeWidth="2" />
            <rect x={174} y={52} width={52} height={66} rx={7} fill={col} style={{ transition: 'fill .25s' }} />
            <text x={200} y={20} fill={INK} fontSize="12" textAnchor="middle" fontFamily="monospace">{label}</text>
            <text x={30} y={190} fill={DIM} fontSize="9" fontFamily="monospace">0 (sangat asam)</text>
            <text x={370} y={190} fill={DIM} fontSize="9" textAnchor="end" fontFamily="monospace">14 (sangat basa)</text>
          </>
        ),
        readouts: [
          { k: 'pH', v: fmt(ph, 1) },
          { k: '[H⁺]', v: `${(Math.pow(10, -ph)).toExponential(1).replace('e', ' × 10^')} M`, hot: true },
          { k: 'pOH', v: fmt(14 - ph, 1) },
        ],
      };
    }
    case 'rate': {
      const k = v;
      const tmax = 20;
      const px = (tt: number) => 30 + (tt / tmax) * 350;
      const py = (c: number) => 176 - c * 150;
      const curve = Array.from({ length: 61 }, (_, i) => {
        const tt = (tmax * i) / 60;
        return `${px(tt).toFixed(1)},${py(Math.exp(-k * tt)).toFixed(1)}`;
      }).join(' ');
      const half = Math.LN2 / k;
      const tt = t % (tmax + 2) > tmax ? tmax : t % (tmax + 2);
      const dotT = Math.min(tmax, tt * 3);
      return {
        animated: true,
        caption: 'Reaksi orde-1: [A] = [A]₀·e^(−kt). Konstanta k lebih besar → reaktan habis lebih cepat.',
        svg: (
          <>
            <Axes x0={30} />
            <polyline points={curve} fill="none" stroke={SKY} strokeWidth="2.6" />
            {half <= tmax && (
              <>
                <line x1={px(half)} y1={py(0.5)} x2={px(half)} y2={180} stroke={SIGNAL} strokeDasharray="3 3" />
                <line x1={30} y1={py(0.5)} x2={px(half)} y2={py(0.5)} stroke={SIGNAL} strokeDasharray="3 3" />
                <circle cx={px(half)} cy={py(0.5)} r="4.5" fill={SIGNAL} />
              </>
            )}
            <circle cx={px(dotT)} cy={py(Math.exp(-k * dotT))} r="5" fill="#fff" />
            <text x={36} y={22} fill={DIM} fontSize="9" fontFamily="monospace">[A] (M)</text>
            <text x={384} y={194} fill={DIM} fontSize="9" textAnchor="end" fontFamily="monospace">t (s)</text>
          </>
        ),
        readouts: [
          { k: 'k', v: `${fmt(k)} s⁻¹` },
          { k: 't½ = ln2/k', v: `${fmt(half, 2)} s`, hot: true },
          { k: '[A] pada t=10 s', v: `${fmt(Math.exp(-k * 10), 3)} M` },
        ],
      };
    }

    /* ───── Matematika ───── */
    case 'function': {
      const a = v;
      const sx = 38;
      const sy = 7;
      const px = (x: number) => 200 + x * sx;
      const py = (y: number) => 100 - y * sy;
      const mk = (c: number) =>
        Array.from({ length: 81 }, (_, i) => {
          const x = -5 + (10 * i) / 80;
          return `${px(x).toFixed(1)},${py(c * x * x).toFixed(1)}`;
        }).join(' ');
      return {
        caption: a === 0 ? 'a = 0 → grafik menjadi garis lurus y = 0.' : a > 0 ? 'a > 0: parabola terbuka ke atas; makin besar |a| makin sempit.' : 'a < 0: parabola terbuka ke bawah.',
        svg: (
          <>
            <clipPath id="fn-clip"><rect x={0} y={0} width={W} height={H} /></clipPath>
            <line x1={0} y1={100} x2={W} y2={100} stroke={DIM} />
            <line x1={200} y1={0} x2={200} y2={H} stroke={DIM} />
            <g clipPath="url(#fn-clip)">
              <polyline points={mk(1)} fill="none" stroke="rgba(244,241,234,0.3)" strokeDasharray="4 4" strokeWidth="1.5" />
              <polyline points={mk(a)} fill="none" stroke={SIGNAL} strokeWidth="2.8" />
            </g>
            <circle cx={200} cy={100} r="4.5" fill={SKY} />
            <text x={208} y={92} fill={SKY} fontSize="10" fontFamily="monospace">puncak (0, 0)</text>
          </>
        ),
        readouts: [
          { k: 'Fungsi', v: `y = ${fmt(a)}x²` },
          { k: 'Arah', v: a > 0 ? 'ke atas' : a < 0 ? 'ke bawah' : 'datar' },
          { k: 'y saat x = 2', v: fmt(a * 4), hot: true },
        ],
      };
    }
    case 'derivative': {
      const x0 = v;
      const sx = 40;
      const sy = 20;
      const px = (x: number) => 200 + x * sx;
      const py = (y: number) => 150 - y * sy;
      const f = (x: number) => (x * x) / 2;
      const curve = Array.from({ length: 81 }, (_, i) => {
        const x = -4.4 + (8.8 * i) / 80;
        return `${px(x).toFixed(1)},${py(f(x)).toFixed(1)}`;
      }).join(' ');
      const slope = x0;
      const tan = (x: number) => f(x0) + slope * (x - x0);
      return {
        caption: 'Garis singgung di titik P menunjukkan laju perubahan sesaat: f′(x) = x.',
        svg: (
          <>
            <clipPath id="d-clip"><rect x={0} y={0} width={W} height={H} /></clipPath>
            <line x1={0} y1={150} x2={W} y2={150} stroke={DIM} />
            <line x1={200} y1={0} x2={200} y2={H} stroke={DIM} />
            <g clipPath="url(#d-clip)">
              <polyline points={curve} fill="none" stroke="rgba(244,241,234,0.55)" strokeWidth="2.2" />
              <line x1={px(-4.4)} y1={py(tan(-4.4))} x2={px(4.4)} y2={py(tan(4.4))} stroke={SIGNAL} strokeWidth="2.4" />
            </g>
            <circle cx={px(x0)} cy={py(f(x0))} r="6" fill={SKY} />
          </>
        ),
        readouts: [
          { k: 'x', v: fmt(x0) },
          { k: 'f(x) = x²/2', v: fmt(f(x0), 3) },
          { k: 'f′(x) = kemiringan', v: fmt(slope), hot: true },
        ],
      };
    }
    case 'matrix': {
      const th = (v / 180) * Math.PI;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const S = 62;
      const cx = 200;
      const cy = 105;
      const P = (x: number, y: number) => `${(cx + x * S).toFixed(1)},${(cy - y * S).toFixed(1)}`;
      const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
      const rot = sq.map(([x, y]) => [c * x - s * y, s * x + c * y]);
      return {
        caption: 'Matriks rotasi memutar bidang tanpa mengubah luas (determinan = 1).',
        svg: (
          <>
            <line x1={20} y1={cy} x2={380} y2={cy} stroke={DIM} />
            <line x1={cx} y1={10} x2={cx} y2={195} stroke={DIM} />
            <polygon points={sq.map(([x, y]) => P(x, y)).join(' ')} fill="none" stroke="rgba(244,241,234,0.35)" strokeDasharray="4 4" />
            <polygon points={rot.map(([x, y]) => P(x, y)).join(' ')} fill="rgba(212,255,63,0.18)" stroke={SIGNAL} strokeWidth="2.2" />
            <line x1={cx} y1={cy} x2={cx + c * S} y2={cy - s * S} stroke={SKY} strokeWidth="3" />
            <line x1={cx} y1={cy} x2={cx - s * S} y2={cy - c * S} stroke="#FFB347" strokeWidth="3" />
            <text x={20} y={22} fill={INK} fontSize="11" fontFamily="monospace">[{fmt(c, 2)}  {fmt(-s, 2)}]</text>
            <text x={20} y={38} fill={INK} fontSize="11" fontFamily="monospace">[{fmt(s, 2)}  {fmt(c, 2)}]</text>
          </>
        ),
        readouts: [
          { k: 'θ', v: `${v}°` },
          { k: 'cos θ', v: fmt(c, 3) },
          { k: 'det', v: fmt(c * c + s * s, 2), hot: true },
        ],
      };
    }
    case 'eigen': {
      const lam = v;
      const S = 52;
      const cx = 200;
      const cy = 100;
      const P = (x: number, y: number) => [cx + x * S, cy - y * S] as const;
      const [ex, ey] = P(lam, 0);
      const [vx, vy] = P(lam, 1); // (1,1) setelah A=[[λ,0],[0,1]]
      const [ox, oy] = P(1, 1);
      const ell = Array.from({ length: 49 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        const [x, y] = P(lam * Math.cos(a), Math.sin(a));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      return {
        caption: 'A = [[λ, 0],[0, 1]]. Vektor sumbu-x hanya diskalakan (vektor eigen); vektor (1,1) berubah arah.',
        svg: (
          <>
            <line x1={10} y1={cy} x2={390} y2={cy} stroke={DIM} />
            <line x1={cx} y1={5} x2={cx} y2={195} stroke={DIM} />
            <circle cx={cx} cy={cy} r={S} fill="none" stroke="rgba(244,241,234,0.3)" strokeDasharray="4 4" />
            <polyline points={ell} fill="rgba(56,189,248,0.1)" stroke={SKY} strokeWidth="1.8" />
            <line x1={cx} y1={cy} x2={ox} y2={oy} stroke="rgba(244,241,234,0.35)" strokeWidth="2" strokeDasharray="4 3" />
            <line x1={cx} y1={cy} x2={vx} y2={vy} stroke="#FFB347" strokeWidth="2.4" />
            <line x1={cx} y1={cy} x2={cx + S} y2={cy} stroke="rgba(244,241,234,0.4)" strokeWidth="2.4" />
            <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={SIGNAL} strokeWidth="3.4" />
            <circle cx={ex} cy={ey} r="5" fill={SIGNAL} />
          </>
        ),
        readouts: [
          { k: 'λ', v: fmt(lam, 1) },
          { k: 'Av = λv (sumbu-x)', v: `${fmt(lam, 1)}·(1,0)`, hot: true },
          { k: 'det A', v: fmt(lam, 1) },
        ],
      };
    }

    /* ───── Mode lama (kompatibilitas) ───── */
    case 'golden': {
      return {
        caption: 'Pertumbuhan geometri: tiap persegi panjang diskalakan dengan rasio r.',
        svg: (
          <>
            <Axes />
            {[0, 1, 2, 3, 4].map((i) => {
              const w = 18 * Math.pow(v, i * 0.65);
              return (
                <rect key={i} x={30 + i * 70} y={180 - Math.min(150, w)} width={Math.min(56, w * 0.75)} height={Math.min(150, w)} fill="none" stroke={i === 4 ? SIGNAL : INK} strokeWidth="1.6" opacity={0.45 + i * 0.13} />
              );
            })}
          </>
        ),
        readouts: [{ k: 'Rasio r', v: fmt(v) }],
      };
    }
    case 'harmonic':
    default: {
      const n = Math.round(v);
      return {
        caption: 'Rantai langkah proses berurutan.',
        svg: (
          <>
            {Array.from({ length: n }, (_, i) => (
              <g key={i}>
                {i > 0 && <line x1={56 + (i - 1) * 40} y1={100} x2={56 + i * 40} y2={100} stroke={DIM} strokeWidth="1.5" />}
                <circle cx={56 + i * 40} cy={100} r="12" fill="#1E3A46" stroke={INK} />
                <text x={56 + i * 40} y={104} fill={INK} fontSize="10" textAnchor="middle" fontFamily="monospace">P{i + 1}</text>
              </g>
            ))}
          </>
        ),
        readouts: [{ k: 'Langkah', v: String(n) }],
      };
    }
  }
}

export function LessonSandbox({ config }: { config: SandboxConfig }) {
  const [value, setValue] = useState<number>(config.defaultValue);
  const [running, setRunning] = useState(true);
  const probe = scene(config.mode, value, 0);
  const [t, resetClock] = useClock(running && !!probe.animated, config.mode);
  const sc = scene(config.mode, value, t);
  const decimals = config.step < 1 ? (config.step < 0.1 ? 2 : 1) : 0;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-black/10 bg-[#0E1316] text-[#F4F1EA] shadow-[0_18px_50px_-24px_rgba(0,0,0,0.6)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4FF3F]">Laboratorium Interaktif</p>
          <p className="mt-0.5 font-mono text-xs text-[#C7C3B8]">{config.formulaLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          {probe.animated && (
            <>
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                aria-label={running ? 'Jeda animasi' : 'Putar animasi'}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={resetClock}
                aria-label="Ulang animasi"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="bg-grid relative px-3 py-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mx-auto block h-auto w-full max-w-xl"
          role="img"
          aria-label={`Simulasi interaktif: ${config.label} = ${fmt(value)} ${config.unit}`}
        >
          {sc.svg}
        </svg>
      </div>

      <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 text-center">
        {sc.readouts.slice(0, 3).map((r) => (
          <div key={r.k} className="px-2 py-3">
            <div className="text-[10px] uppercase tracking-wider text-[#9E9B92]">{r.k}</div>
            <div className={`mt-0.5 font-mono text-sm tabular-nums sm:text-base ${r.hot ? 'text-[#D4FF3F]' : ''}`}>{r.v}</div>
          </div>
        ))}
      </div>

      <div className="px-5 pb-5 pt-4">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <label htmlFor={`sb-${config.mode}`} className="text-xs text-[#C7C3B8]">
            {config.label}
          </label>
          <span className="font-mono text-sm tabular-nums text-[#D4FF3F]">
            {value.toFixed(decimals)} {config.unit}
          </span>
        </div>
        <input
          id={`sb-${config.mode}`}
          type="range"
          min={config.min}
          max={config.max}
          step={config.step}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-[#D4FF3F]"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] tabular-nums text-[#9E9B92]">
          <span>{config.min} {config.unit}</span>
          <span>{config.max} {config.unit}</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#C7C3B8]">{sc.caption}</p>
      </div>
    </div>
  );
}
