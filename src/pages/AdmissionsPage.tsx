import { Kinetic } from '../components/fx';
import { useState, type FormEvent } from 'react';
import { ArrowRight, BrainCircuit, CheckCircle2 } from 'lucide-react';
import { DISCIPLINES, IMAGES } from '../data/mathesisData';
import type { AdvisorFormInput } from '../types/lms';
import { validateAdvisorForm } from '../utils/lmsLogic';
import { useI18n } from '../i18n';

interface AdmissionsPageProps {
  onOpenTutor: () => void;
  onNavigate: (path: string) => void;
}

export function AdmissionsPage({
  onOpenTutor,
  onNavigate,
}: AdmissionsPageProps) {
  const { t } = useI18n();
  const [form, setForm] = useState<AdvisorFormInput>({
    name: '',
    email: '',
    discipline: 'IT',
    goal: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof AdvisorFormInput, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateAdvisorForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F4F1EA] text-[#141414]">
      <section className="relative bg-[#0B171E] text-[#F4F1EA] pt-36 pb-20 px-6 md:px-12 overflow-hidden">
        <img
          src={IMAGES.studyStudents}
          alt={t('Diskusi dan rekap belajar tim di ruang kerja', 'Peserta berdiskusi dan meninjau materi di ruang belajar')}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B171E]/80 via-[#0B171E]/70 to-[#0B171E]" />

        <div className="relative z-10 max-w-[1320px] mx-auto">
          <p className="text-xs tracking-[0.22em] text-[#C7C3B8] uppercase mb-4">
            {t('Rekap Tim & Pendampingan Belajar', 'Rekap Tim & Pendampingan Belajar')}
          </p>
          <Kinetic as="h1" text="Susun alur belajar & *evaluasi terarah*" className="font-serif text-4xl sm:text-6xl font-normal leading-tight max-w-3xl text-balance" />
          <p className="mt-4 text-sm sm:text-base text-[#DEDAD0] max-w-xl leading-relaxed">
            {t(
              'Catat kebutuhan modul, target kompetensi tim, dan jadwal evaluasi agar progres pembelajaran berjalan terukur.',
              'Catat kebutuhan modul, target kompetensi tim, dan jadwal evaluasi agar progres pembelajaran berjalan terukur.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#EAE6DC] border border-black/10 p-7">
              <p className="text-xs tracking-[0.16em] uppercase text-[#6B6963]">
                {t('Panduan Cepat', 'Panduan Cepat')}
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#141414]">
                {t('Butuh arahan materi atau SOP sekarang?', 'Butuh arahan materi atau SOP sekarang?')}
              </h2>
              <p className="mt-2 text-sm text-[#57544E] leading-relaxed">
                {t(
                  'Gunakan Asisten Belajar untuk mengecek prasyarat materi, langkah SOP, atau latihan soal lintas jalur.',
                  'Gunakan Asisten Belajar untuk mengecek prasyarat materi, langkah SOP, atau latihan soal lintas jalur.'
                )}
              </p>
              <button
                type="button"
                onClick={onOpenTutor}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#F4F1EA] px-5 py-2.5 text-xs font-semibold hover:bg-[#2A2A2A] cursor-pointer"
              >
                <BrainCircuit className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('Buka Asisten Belajar', 'Buka Asisten Belajar')}</span>
              </button>
            </div>

            <div className="border-t border-black/12 pt-6 space-y-4 text-sm text-[#4A4842]">
              <div>
                <div className="font-serif text-lg text-[#141414]">
                  {t('Ritme Evaluasi', 'Cohort Cadence')}
                </div>
                <p className="mt-1">
                  {t(
                    'Review mingguan dan kuis KKM yang dipadukan dengan simulasi praktik langsung.',
                    'Weekly live faculty critiques paired with asynchronous visual derivations.'
                  )}
                </p>
              </div>
              <div>
                <div className="font-serif text-lg text-[#141414]">
                  {t('Akses Mandiri', 'Audit Access')}
                </div>
                <p className="mt-1">
                  {t(
                    'Seluruh modul dasar dapat dipelajari mandiri melalui katalog Modul Belajar.',
                    'All four foundational modules remain open for direct self-study inside our Courses catalog.'
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-black/10 p-8 md:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2
                  className="w-10 h-10 text-[#059669] mx-auto"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-3xl text-[#141414]">
                  {t('Pengajuan rekap tercatat', 'Consultation request recorded')}
                </h2>
                <p className="text-sm text-[#57544E] max-w-md mx-auto leading-relaxed">
                  {t('Terima kasih, ', 'Thank you, ')}
                  <strong>{form.name}</strong>.{' '}
                  {t('Rencana belajar untuk jalur ', 'An academic advisor in ')}
                  <strong>{form.discipline}</strong>{' '}
                  {t('telah disiapkan untuk ', 'will prepare a tailored syllabus outline for ')}
                  <strong>{form.email}</strong>.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-black/20 px-5 py-2.5 text-xs font-medium text-[#141414] cursor-pointer"
                  >
                    {t('Kirim pengajuan lain', 'Submit another inquiry')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#F4F1EA] px-6 py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <span>{t('Lihat modul belajar', 'Browse courses')}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#141414]">
                  {t('Form Rekap & Rencana Belajar', 'Academic Intake Form')}
                </h2>

                <div>
                  <label
                    htmlFor="adm-name"
                    className="block text-xs font-medium text-[#4A4842] mb-1.5"
                  >
                    {t('Nama Lengkap', 'Full Name')}
                  </label>
                  <input
                    id="adm-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#F4F1EA]/50 border border-black/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                    placeholder={t('Nama lengkap peserta atau PIC', 'Full name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adm-email"
                    className="block text-xs font-medium text-[#4A4842] mb-1.5"
                  >
                    {t('Alamat Email', 'Email Address')}
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F4F1EA]/50 border border-black/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                    placeholder="nama@instansi.id"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adm-disc"
                    className="block text-xs font-medium text-[#4A4842] mb-1.5"
                  >
                    {t('Jalur Modul Utama', 'Primary Discipline')}
                  </label>
                  <select
                    id="adm-disc"
                    value={form.discipline}
                    onChange={(e) =>
                      setForm({ ...form, discipline: e.target.value })
                    }
                    className="w-full bg-[#F4F1EA]/50 border border-black/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                  >
                    {DISCIPLINES.filter((d) => d !== 'All').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {errors.discipline && (
                    <p className="mt-1 text-xs text-[#DC2626]">
                      {errors.discipline}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adm-goal"
                    className="block text-xs font-medium text-[#4A4842] mb-1.5"
                  >
                    {t('Target Belajar / Kebutuhan Tim', 'Study Objective')}
                  </label>
                  <textarea
                    id="adm-goal"
                    rows={4}
                    value={form.goal}
                    onChange={(e) => setForm({ ...form, goal: e.target.value })}
                    className="w-full bg-[#F4F1EA]/50 border border-black/15 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#141414]"
                    placeholder={t(
                      'Tuliskan latar belakang, modul SOP atau materi yang ingin dikuasai, dan target waktu...',
                      'Share your background and what you hope to master over the next 8-12 weeks...'
                    )}
                  />
                  {errors.goal && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.goal}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#F4F1EA] px-7 py-3 text-xs font-semibold hover:bg-[#2A2A2A] cursor-pointer"
                >
                  <span>{t('Kirim Pengajuan Rekap', 'Submit consultation request')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
