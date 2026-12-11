import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroAndShowcase } from './components/HeroAndShowcase';
import { ManifestoAndPillars } from './components/ManifestoAndPillars';
import { ApproachAndGallery } from './components/ApproachAndGallery';
import { StoriesFaqJournal } from './components/StoriesFaqJournal';
import { PreFooterAndFooter } from './components/PreFooterAndFooter';
import { TutorDrawer } from './components/TutorDrawer';
import { CommandPalette } from './components/CommandPalette';
import { CursorGlow, ScrollProgress } from './components/fx';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { JournalPage } from './pages/JournalPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import type { AppRoute, CourseDiscipline } from './types/lms';
import { parseRoute } from './utils/lmsLogic';

interface TutorContext {
  courseTitle: string;
  lessonTitle: string;
  lessonSummary: string;
}

function scrollToTopInstant() {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname, window.location.search)
      : { page: 'home' }
  );
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorContext, setTutorContext] = useState<TutorContext | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
      scrollToTopInstant();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Ctrl/⌘ + K membuka pencarian cepat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((path: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(path, window.location.origin);
    if (url.pathname !== window.location.pathname || url.search !== window.location.search) {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
    scrollToTopInstant();
    setRoute(parseRoute(url.pathname, url.search));
  }, []);

  const navigateToDiscipline = useCallback(
    (discipline: CourseDiscipline) => {
      navigate(discipline === 'All' ? '/courses' : `/courses?discipline=${encodeURIComponent(discipline)}`);
    },
    [navigate]
  );

  const openTutor = (ctx: TutorContext | null = null) => {
    setTutorContext(ctx);
    setTutorOpen(true);
  };

  const inClassroom = route.page === 'course-detail' && !!route.learn;

  // Kelas (learn) memakai transisi per item sendiri; jangan remount saat pindah item.
  const routeKey =
    route.page === 'course-detail'
      ? `course-${route.slug}-${route.learn ? 'learn' : 'overview'}`
      : route.page === 'journal'
      ? `journal-${route.slug ?? 'index'}`
      : route.page === 'courses'
      ? `courses-${route.discipline ?? 'all'}`
      : route.page;

  // Pastikan setiap halaman baru selalu mulai dari paling atas sebelum browser menggambar frame
  useLayoutEffect(() => {
    scrollToTopInstant();
  }, [routeKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0D0E] text-[#F4F1EA]">
        <ScrollProgress />
        {!inClassroom && <CursorGlow />}
        {!inClassroom && (
          <Navbar currentRoute={route} onNavigate={navigate} onOpenTutor={() => openTutor()} onOpenPalette={() => setPaletteOpen(true)} />
        )}

        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              {route.page === 'home' && (
                <>
                  <HeroAndShowcase onNavigate={navigate} onExploreAll={() => navigate('/courses')} />
                  <ManifestoAndPillars
                    onSelectDiscipline={navigateToDiscipline}
                    onOpenTutor={() => openTutor()}
                    onNavigateAbout={() => navigate('/about')}
                    onNavigate={navigate}
                  />
                  <ApproachAndGallery onOpenGallery={() => navigate('/gallery')} />
                  <StoriesFaqJournal onOpenTutor={() => openTutor()} onNavigateJournal={(slug) => navigate(slug ? `/journal/${slug}` : '/journal')} />
                  <PreFooterAndFooter showPreFooter={true} onNavigate={navigate} />
                </>
              )}

              {route.page === 'courses' && (
                <>
                  <CoursesPage initialDiscipline={route.discipline ?? 'All'} onSelectCourse={(slug) => navigate(`/courses/${slug}`)} onOpenTutor={() => openTutor()} />
                  <PreFooterAndFooter showPreFooter={false} onNavigate={navigate} />
                </>
              )}

              {route.page === 'course-detail' && (
                <>
                  <CourseDetailPage
                    slug={route.slug}
                    learn={route.learn}
                    item={route.item}
                    onNavigate={navigate}
                    onOpenTutorWithContext={(ctx) => openTutor(ctx)}
                    onOpenPalette={() => setPaletteOpen(true)}
                  />
                  {!inClassroom && <PreFooterAndFooter showPreFooter={false} onNavigate={navigate} />}
                </>
              )}

              {route.page === 'dashboard' && (
                <>
                  <DashboardPage onNavigate={navigate} />
                  <PreFooterAndFooter showPreFooter={false} onNavigate={navigate} />
                </>
              )}

              {route.page === 'about' && (
                <>
                  <AboutPage onNavigate={navigate} onOpenTutor={() => openTutor()} />
                  <PreFooterAndFooter showPreFooter={true} onNavigate={navigate} />
                </>
              )}

              {route.page === 'gallery' && (
                <>
                  <GalleryPage onNavigate={navigate} />
                  <PreFooterAndFooter showPreFooter={true} onNavigate={navigate} />
                </>
              )}

              {route.page === 'journal' && (
                <>
                  <JournalPage activeSlug={route.slug} onNavigate={navigate} />
                  <PreFooterAndFooter showPreFooter={true} onNavigate={navigate} />
                </>
              )}

              {route.page === 'admissions' && (
                <>
                  <AdmissionsPage onOpenTutor={() => openTutor()} onNavigate={navigate} />
                  <PreFooterAndFooter showPreFooter={false} onNavigate={navigate} />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <TutorDrawer open={tutorOpen} onClose={() => setTutorOpen(false)} context={tutorContext} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}