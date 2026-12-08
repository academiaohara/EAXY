import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { TutorDoubts } from "@/components/tutor/tutor-doubts";
import { TUTOR_NICKNAME } from "@/lib/tutor/identity";

export const metadata: Metadata = {
  title: `Pregunta a ${TUTOR_NICKNAME}`,
  description: `Pregunta a ${TUTOR_NICKNAME}, el tutor de illi school, por qué se hace cada paso y míralo explicado en la pizarra.`,
};

export default function TutorPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <TutorDoubts />
    </div>
  );
}
