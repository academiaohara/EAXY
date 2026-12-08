export type LessonKind = "exercises" | "interactive";

export type CourseSummary = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  orderIndex?: number;
};

export type CourseCatalogEntry = CourseSummary & {
  orderIndex: number;
  moduleCount: number;
  lessonCount: number;
};

export type TopicExerciseSummary = {
  id: string;
  title: string;
  statement: string;
  solutionText?: string;
  solutionImageUrl?: string;
  solutionVideoUrl?: string;
};

export type ModuleSummary = {
  id: string;
  slug: string;
  title: string;
  orderIndex: number;
  lessons: LessonSummary[];
  topicExercises: TopicExerciseSummary[];
  /** Ejercicios sacados de las lecciones del tema (Dibujo), agrupados por lección; cada uno se abre por su cuenta. */
  topicPractices?: TopicPracticeGroupSummary[];
};

export type TopicPracticeGroupSummary = {
  title: string;
  /** Lección donde se explica la teoría del grupo. */
  lessonSlug?: string;
  items: { id: string; title: string }[];
};

export type LessonSummary = {
  id: string;
  title: string;
  orderIndex: number;
  videoUrl: string | null;
  exerciseCount: number;
  pathStatus: "not_started" | "started" | "incomplete" | "completed";
  conceptIds: string[];
  kind: LessonKind;
  interactiveSlug?: string;
  stepCount?: number;
};

export type LessonDetail = LessonSummary & {
  courseId: string;
  courseSlug: string;
  moduleId: string;
  moduleSlug: string;
  moduleTitle: string;
  courseTitle: string;
  exercises: ExerciseSummary[];
  concepts: ConceptSummary[];
};

export type ExerciseSummary = {
  id: string;
  type: string;
  difficulty: number;
  conceptId: string;
  questionPreview: string;
  attemptCount: number;
  hasCorrectAttempt: boolean;
};

export type ConceptSummary = {
  id: string;
  slug: string;
  title: string;
  mastery: number;
  attemptCount: number;
};

export type CourseOutline = {
  course: CourseSummary;
  modules: ModuleSummary[];
};
