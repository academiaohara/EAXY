import { StudyBackground } from "@/components/study/study-background";
import type { Metadata } from "next";
import { SubjectCards } from "@/components/learning/subject-cards";
import { PageHero } from "@/components/layout/page-hero";
import { getCourseCatalog } from "@/lib/curriculum/queries";

export const metadata: Metadata = { title: "Explorar" };

export default async function ExplorarPage() {
  const catalog = await getCourseCatalog();

  return (
    <StudyBackground>
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-7 px-6 py-8 lg:px-10 lg:py-10">
        <PageHero
          breadcrumbs={[{ label: "Mi curso", href: "/aprender" }, { label: "Explorar" }]}
          className="border-0 pb-0"
          title="Todos los cursos"
          description="Elige una casilla para abrir el curso o pulsa el nombre de una asignatura para ver todos sus niveles."
        />
        <SubjectCards courses={catalog} />
      </div>
    </StudyBackground>
  );
}
