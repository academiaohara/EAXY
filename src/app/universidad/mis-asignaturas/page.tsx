import type { Metadata } from "next";
import { UniversityMySubjects } from "@/components/university/university-my-subjects";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { universitySubjectTest } from "@/content/university/tests";

export const metadata: Metadata = {
  title: { absolute: "Mis asignaturas — illi university" },
  description:
    "Tus asignaturas en illi university: retoma tu última lección y consulta el avance de cada asignatura.",
};

export default function UniversityMySubjectsPage() {
  const examSlugs = UNIVERSITY_SUBJECTS.filter((s) => universitySubjectTest(s.slug).length > 0).map((s) => s.slug);
  return <UniversityMySubjects examSlugs={examSlugs} />;
}
