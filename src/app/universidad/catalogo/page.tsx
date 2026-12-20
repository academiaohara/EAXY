import type { Metadata } from "next";
import { UniversityCatalog, type UniversityTestCounts } from "@/components/university/university-catalog";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { universitySubjectTest, universityTopicTest } from "@/content/university/tests";

export const metadata: Metadata = {
  title: { absolute: "Catálogo — illi university" },
  description:
    "Catálogo de asignaturas de illi university: libretas animadas, ejercicios resueltos y, en las asignaturas que se examinan con test, test por tema y simulacros.",
};

export default function UniversityCatalogPage() {
  const tests: UniversityTestCounts = Object.fromEntries(
    UNIVERSITY_SUBJECTS.map((subject) => [
      subject.slug,
      {
        total: universitySubjectTest(subject.slug).length,
        topics: Object.fromEntries(
          subject.topics.map((topic) => [topic.slug, universityTopicTest(subject.slug, topic.slug).length]),
        ),
      },
    ]),
  );

  return <UniversityCatalog tests={tests} />;
}
