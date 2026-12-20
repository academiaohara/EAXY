import { describe, expect, it } from "vitest";
import { groupByLesson } from "@/components/learning/solved-exercises-section";
import { EXERCISE_INDEX } from "@/components/lesson/notebook/ejercicios/indice";
import { EXERCISE_SET_KEYS, exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { getPreviewCourseOutline } from "@/lib/content-preview/curriculum-queries";

/** Ejercicios de cuadernos compartidos cuya lección no existe en ese curso: van al repaso del tema. */
const SIN_LECCION_EN_EL_CURSO: Record<string, string[]> = {
  "matematicas-ccss-2-bachillerato/derivadas": ["Derivación logarítmica", "El teorema del valor medio"],
  "matematicas-ccss-2-bachillerato/integrales": ["Integral racional", "Volumen de revolución"],
  "matematicas-ccss-2-bachillerato/probabilidad": ["Siete parejas en una sala", "Un coeficiente del binomio"],
};

function groupsFor(key: string) {
  const [course, module] = key.split("/") as [string, string];
  const set = exerciseSetFor(course, module)!;
  const lessons = getPreviewCourseOutline(course)!.modules.find((m) => m.slug === module)!.lessons;
  return groupByLesson(EXERCISE_INDEX[set.id], lessons);
}

const SHARED = EXERCISE_SET_KEYS.filter((key) => {
  const [course, module] = key.split("/") as [string, string];
  return EXERCISE_INDEX[exerciseSetFor(course, module)!.id].some((e) => e.lessonKey);
});

describe("ejercicios resueltos agrupados por lección", () => {
  it("hay cuadernos compartidos entre cursos", () => {
    expect(SHARED.length).toBeGreaterThan(10);
  });

  it.each(SHARED)("%s: cada ejercicio con lección cae en una lección del curso, salvo las que el curso no da", (key) => {
    const repaso = groupsFor(key).find((g) => g.key === "repaso");
    const perdidos = (repaso?.items ?? []).filter(({ exercise }) => exercise.lesson).map(({ exercise }) => exercise.title);
    expect(perdidos).toEqual(SIN_LECCION_EN_EL_CURSO[key] ?? []);
  });

  it("en CCSS I, un problema de sistemas va a su lección aunque allí tenga otro número", () => {
    const own = groupsFor("matematicas-1-bachillerato/algebra").find((g) => g.items.some((i) => i.exercise.title === "Los partidos ganados"));
    const ccss = groupsFor("matematicas-ccss-1-bachillerato/algebra").find((g) => g.items.some((i) => i.exercise.title === "Los partidos ganados"));
    expect(own?.number).toBe(14);
    expect(ccss?.number).toBe(17);
    expect(ccss?.title).toBe(own?.title);
  });
});
