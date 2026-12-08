import type { Metadata } from "next";
import { SubjectCards } from "@/components/learning/subject-cards";
import { PageHero } from "@/components/layout/page-hero";
import { getCourseCatalog } from "@/lib/curriculum/queries";

export const metadata: Metadata = { title: "Explorar" };

export default async function ExplorarPage() {
  const catalog = await getCourseCatalog();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-10 lg:px-10 lg:py-12">
      <PageHero
        breadcrumbs={[{ label: "Mi curso", href: "/aprender" }, { label: "Explorar" }]}
        eyebrow="Explorar"
        title="Todos los cursos"
        description="Abre cualquier asignatura y cualquier año: para repasar lo de cursos anteriores o adelantarte."
      />
      <SubjectCards courses={catalog} />
    </div>
  );
}
