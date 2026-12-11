import { COURSES } from '../data/mathesisData';
import { Classroom } from '../classroom/Classroom';
import { CourseLanding } from '../classroom/CourseLanding';

interface CourseDetailPageProps {
  slug: string;
  learn?: boolean;
  item?: string;
  onNavigate: (path: string) => void;
  onOpenTutorWithContext: (ctx: {
    courseTitle: string;
    lessonTitle: string;
    lessonSummary: string;
  }) => void;
  onOpenPalette: () => void;
}

export function CourseDetailPage({
  slug,
  learn,
  item,
  onNavigate,
  onOpenTutorWithContext,
  onOpenPalette,
}: CourseDetailPageProps) {
  const course = COURSES.find((c) => c.slug === slug) ?? COURSES[0];
  if (learn) {
    return (
      <Classroom
        key={course.id}
        course={course}
        itemId={item}
        onNavigate={onNavigate}
        onOpenTutor={onOpenTutorWithContext}
        onOpenPalette={onOpenPalette}
      />
    );
  }
  return <CourseLanding course={course} onNavigate={onNavigate} />;
}
