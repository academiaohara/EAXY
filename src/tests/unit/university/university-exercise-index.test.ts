import { describe, expect, it } from "vitest";
import { EXERCISES as T1 } from "@/components/lesson/notebook/ejercicios/uni-me/TransformadoresEjercicios";
import { EXERCISES as T2 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIEjercicios";
import { EXERCISES as T3 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";
import { EXERCISES as T4 } from "@/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIEjercicios";
import { EXERCISES as T5 } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIIEjercicios";
import { universitySubject } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";

const BOOKS = { "tema-1": T1, "tema-2": T2, "tema-3": T3, "tema-4": T4, "tema-5": T5 };

describe("índice de ejercicios de illi university", () => {
  it.each(Object.entries(BOOKS))("%s coincide con su cuaderno y con el catálogo", (tema, book) => {
    const index = UNIVERSITY_EXERCISE_INDEX[`maquinas-electricas/${tema}`];
    expect(index).toEqual(book.map((e) => ({ title: e.title, level: e.level, ...(e.lesson ? { lesson: e.lesson } : {}) })));
    const topic = universitySubject("maquinas-electricas")!.topics.find((t) => t.slug === tema)!;
    expect(topic.exercises).toBe(index.length);
    for (const entry of index) {
      if (entry.lesson) expect(entry.lesson).toBeLessThanOrEqual(topic.lessons.length);
    }
  });
});
