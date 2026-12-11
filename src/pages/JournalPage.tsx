import { Kinetic } from '../components/fx';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/mathesisData';
import { useI18n } from '../i18n';
import { MathesisAmbientBackdrop } from '../components/MathesisAmbientBackdrop';

interface JournalPageProps {
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function JournalPage({ activeSlug, onNavigate }: JournalPageProps) {
  const { t } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Metode Belajar', 'Analisis & Data', 'Riset & SOP'];

  const categoryLabel = (cat: string) => {
    if (cat === 'All') return t('Semua', 'All');
    if (cat === 'Metode Belajar') return t('Metode Belajar', 'Study Methods');
    if (cat === 'Analisis & Data') return t('Analisis & Data', 'Analysis & Data');
    return t('Riset & SOP', 'Research & SOP');
  };

  const activeArticle = activeSlug
    ? JOURNAL_ARTICLES.find((a) => a.slug === activeSlug) ?? null
    : null;

  const filteredArticles =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  if (activeArticle) {
    const others = JOURNAL_ARTICLES.filter((a) => a.id !== activeArticle.id);
    return (
      <div className="bg-[#F4F1EA] text-[#141414]">
        <section className="relative bg-[#0B171E] text-[#F4F1EA] pt-36 pb-20 px-6 md:px-12 overflow-hidden">
          <img
            src={activeArticle.image}
            alt={activeArticle.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B171E]/85 via-[#0B171E]/75 to-[#0B171E]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <a
              href="/journal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/journal');
              }}
              className="inline-flex items-center gap-2 text-xs text-[#DEDAD0] hover:text-white mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('Semua panduan', 'Semua panduan')}</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-[#C7C3B8]">
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel(activeArticle.category)}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-tight text-balance">
              {activeArticle.title}
            </h1>
          </div>
        </section>

        <article className="max-w-3xl mx-auto px-6 py-16 md:py-20">
          <div className="aspect-[16/9] overflow-hidden bg-[#E5E0D5] mb-10">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6 text-base md:text-lg text-[#3D3B36] leading-relaxed">
            {activeArticle.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-black/12">
            <p className="text-xs tracking-[0.18em] uppercase text-[#6B6963] mb-6">
              {t('Bacaan Lanjutan', 'Further Reading')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {others.map((art) => (
                <a
                  key={art.id}
                  href={`/journal/${art.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/journal/${art.slug}`);
                  }}
                  className="group block bg-white border border-black/10 p-5"
                >
                  <div className="text-xs text-[#6B6963]">
                    {categoryLabel(art.category)} · {art.readTime}
                  </div>
                  <h2 className="mt-2 font-serif text-xl text-[#141414] group-hover:opacity-75">
                    {art.title}
                  </h2>
                </a>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="relative bg-[#09151C] text-[#F4F1EA] pt-36 pb-20 px-6 md:px-12 overflow-hidden">
        <MathesisAmbientBackdrop interactive={false} density="compact" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09151C]/55 via-[#09151C]/45 to-[#09151C]" />

        <div className="relative z-10 max-w-[1320px] mx-auto">
          <p className="text-xs tracking-[0.22em] text-[#C7C3B8] uppercase mb-4">
            {t('07 — Panduan & Catatan', '07 — Journal')}
          </p>
          <Kinetic as="h1" text="Panduan & *catatan belajar*" className="font-serif text-4xl sm:text-6xl font-normal leading-tight" />
          <p className="mt-4 text-sm sm:text-base text-[#DEDAD0] max-w-xl leading-relaxed">
            {t(
              'Catatan praktis mengenai penyusunan modul, kebiasaan belajar terfokus, dan evaluasi kompetensi.',
              'Essays on mathematical intuition, curriculum architecture, and deep study habits without digital noise.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-black/10">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141414] text-[#F4F1EA]'
                      : 'bg-[#EAE6DC] text-[#4A4842] hover:bg-[#DFDBD0]'
                  }`}
                >
                  {categoryLabel(cat)}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {filteredArticles.map((article) => (
              <a
                key={article.id}
                href={`/journal/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/journal/${article.slug}`);
                }}
                className="group block text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E5E0D5]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#6B6963]">
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{categoryLabel(article.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl text-[#141414] group-hover:opacity-75 transition-opacity">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm text-[#57544E] leading-relaxed">
                  {article.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#141414]">
                  <span>{t('Baca panduan', 'Read essay')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}