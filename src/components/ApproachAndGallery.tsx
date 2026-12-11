import { Kinetic } from './fx';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/mathesisData';

interface ApproachAndGalleryProps {
  onOpenGallery: () => void;
}

const PRINCIPLES = [
  {
    num: '01',
    title: 'Terstruktur',
    desc: 'Setiap materi, langkah penurunan, dan latihan disusun agar jelas tanpa ambigu sejak awal.',
  },
  {
    num: '02',
    title: 'Terukur',
    desc: 'Silabus terukur dan simulasi visual interaktif hingga ke aturan intinya.',
  },
  {
    num: '03',
    title: 'Berkelanjutan',
    desc: 'Membimbing setiap peserta dengan runtut agar pemahaman bertahan lama, bukan sekadar cepat selesai.',
  },
];

export function ApproachAndGallery({ onOpenGallery }: ApproachAndGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress: rawGalleryProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  });

  const scrollYProgress = useSpring(rawGalleryProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.25,
  });

  // Exact Fugazi 7-card asymmetrical mosaic expansion:
  // Center Hero starts at exact collage bounds (left: 37.5vw, top: 44vh, width: 24.8vw, height: 23vh, radius: 10px)
  // and expands smoothly to full viewport (0vw, 0vh, 100vw, 100vh, radius: 0px) while pushing the 6 surrounding
  // cards radially outward in exact lockstep with its expanding edges.
  const centerLeft = useTransform(scrollYProgress, [0, 0.62], [isMobile ? '34vw' : '37.5vw', '0vw']);
  const centerTop = useTransform(scrollYProgress, [0, 0.62], [isMobile ? '39vh' : '44vh', '0vh']);
  const centerWidth = useTransform(scrollYProgress, [0, 0.62], [isMobile ? '32vw' : '24.8vw', '100vw']);
  const centerHeight = useTransform(scrollYProgress, [0, 0.62], [isMobile ? '15vh' : '23vh', '100vh']);
  const centerRadius = useTransform(scrollYProgress, [0, 0.62], [isMobile ? 6 : 10, 0]);

  const pushLeftX = useTransform(scrollYProgress, [0, 0.62], ['0vw', isMobile ? '-34vw' : '-37.5vw']);
  const pushRightX = useTransform(scrollYProgress, [0, 0.62], ['0vw', isMobile ? '34vw' : '37.7vw']);
  const pushTopY = useTransform(scrollYProgress, [0, 0.62], ['0vh', isMobile ? '-39vh' : '-44vh']);
  const pushBottomY = useTransform(scrollYProgress, [0, 0.62], ['0vh', isMobile ? '46vh' : '33vh']);

  const scrimOpacity = useTransform(scrollYProgress, [0.56, 0.72], [0, 0.36]);
  const overlayOpacity = useTransform(scrollYProgress, [0.62, 0.78], [0, 1]);
  const overlayY = useTransform(scrollYProgress, [0.62, 0.78], [18, 0]);

  return (
    <>
      {/* Section 6: Sticky Split Approach (03 — METODOLOGI BELAJAR) */}
      <section
        id="our-approach"
        className="bg-[#F4F1EA] text-[#141414] py-24 md:py-36 px-6 md:px-12"
      >
        <div className="max-w-[1340px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky left library architecture photo */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="aspect-[700/825] w-full max-w-[660px] overflow-hidden bg-[#E5E0D5]">
              <img
                src={IMAGES.brickLibrary}
                alt="Ruang perpustakaan kampus saat senja dengan pencahayaan hangat"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right editorial principles */}
          <div className="lg:col-span-6 lg:pt-6">
            <p className="text-xs tracking-[0.2em] text-[#6B6963] uppercase mb-5">
              03 — METODOLOGI BELAJAR
            </p>
            <Kinetic as="h2" text="Bukan sekadar materi, *melainkan pemahaman nyata.*" className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.12] text-[#141414] text-balance" />

            <div className="mt-14 divide-y divide-black/12 border-t border-b border-black/12">
              {PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-xs text-[#6B6963] tabular-nums">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#141414]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm md:text-base text-[#57544E] leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Fugazi 7-Layer Asymmetrical Gallery Collage & Fullscreen Zoom (04 — RUANG BELAJAR) */}
      <section
        ref={galleryRef}
        className="relative bg-[#F4F1EA] text-[#141414] h-[210vh]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Surrounding 6 asymmetrical mosaic cards with exact Fugazi proportions & clean gutters */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* 1. Top-Center wide architectural card */}
            <motion.div
              style={{ y: pushTopY }}
              className="absolute left-[34vw] top-[22vh] w-[44vw] h-[15vh] rounded-[6px] md:left-[37.5vw] md:top-[14vh] md:w-[34.5vw] md:h-[27vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.historicLongRoom}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 2. Left-Middle tall portrait card */}
            <motion.div
              style={{ x: pushLeftX }}
              className="absolute left-[4vw] top-[29vh] w-[27.5vw] h-[25vh] rounded-[6px] md:left-[14.8vw] md:top-[26vh] md:w-[19.8vw] md:h-[41vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.courseLogic}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 3. Right-Middle landscape card */}
            <motion.div
              style={{ x: pushRightX }}
              className="absolute left-[68.5vw] top-[39vh] w-[27.5vw] h-[15vh] rounded-[6px] md:left-[64.3vw] md:top-[44vh] md:w-[24.8vw] md:h-[23vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.studyStudents}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 4. Bottom-Left wide landscape card */}
            <motion.div
              style={{ x: pushLeftX, y: pushBottomY }}
              className="absolute left-[4vw] top-[56vh] w-[36vw] h-[15vh] rounded-[6px] md:left-[12.8vw] md:top-[70.5vh] md:w-[29.8vw] md:h-[24vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.courtyardCampus}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 5. Bottom-Center landscape card */}
            <motion.div
              style={{ y: pushBottomY }}
              className="absolute left-[42.5vw] top-[56vh] w-[28vw] h-[15vh] rounded-[6px] md:left-[44.6vw] md:top-[70.5vh] md:w-[20.8vw] md:h-[24vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.collabLibrary}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 6. Bottom-Right compact landscape card */}
            <motion.div
              style={{ x: pushRightX, y: pushBottomY }}
              className="absolute left-[73vw] top-[56vh] w-[23vw] h-[10.5vh] rounded-[6px] md:left-[67.4vw] md:top-[70.5vh] md:w-[14.8vw] md:h-[14vh] md:rounded-[10px] overflow-hidden bg-[#E5E0D5] will-change-transform"
            >
              <img
                src={IMAGES.nightArchive}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* 7. Center Hero Layer expanding directly from its collage slot to 100vw × 100vh */}
          <motion.div
            style={{
              left: centerLeft,
              top: centerTop,
              width: centerWidth,
              height: centerHeight,
              borderRadius: centerRadius,
            }}
            className="absolute overflow-hidden bg-[#141414] will-change-transform"
          >
            <img
              src={IMAGES.learningSpaces}
              alt="Ruang belajar modern MATHESIS"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <motion.div
              style={{ opacity: scrimOpacity }}
              className="absolute inset-0 bg-black"
            />
          </motion.div>

          {/* Centered Editorial Overlay revealed once center image fills the viewport */}
          <motion.div
            style={{ opacity: overlayOpacity, y: overlayY }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 text-white pointer-events-auto"
          >
            <p className="text-xs tracking-[0.26em] uppercase text-white/85 mb-4">
              04 — RUANG BELAJAR
            </p>
            <Kinetic as="h2" text="Materi terstruktur, dalam *fokus terbaik*" className="font-serif text-4xl sm:text-6xl md:text-[4.5rem] font-normal max-w-4xl leading-[1.08] tracking-tight text-balance drop-shadow-sm" />
            <div className="mt-8">
              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenGallery();
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F4F1EA]/88 backdrop-blur-md text-[#1C1B18] px-7 py-3.5 text-xs sm:text-sm font-medium hover:bg-white transition-colors shadow-lg"
              >
                <span>Buka ruang belajar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}