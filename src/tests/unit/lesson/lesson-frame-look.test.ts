import { describe, expect, it } from "vitest";
import { getLessonFrameLook, lessonCourseUsesNotebookFrame } from "@/lib/lesson/frame-look";

describe("marco de las lecciones", () => {
  it("activa la libreta de Matemáticas para los cursos de Física", () => {
    expect(lessonCourseUsesNotebookFrame("fisica-4-eso")).toBe(true);
    expect(getLessonFrameLook({ courseSlug: "fisica-4-eso", lessonSlug: "plano-inclinado-fq4" })).toBe("libreta");
    expect(getLessonFrameLook({ courseSlug: "fisica-1-bachillerato", lessonSlug: "plano-inclinado-fb1" })).toBe("libreta");
  });

  it("conserva la libreta de Dibujo Técnico y la pizarra de las demás asignaturas", () => {
    expect(lessonCourseUsesNotebookFrame("dibujo-tecnico-i")).toBe(true);
    expect(getLessonFrameLook({ courseSlug: "matematicas-2-eso", lessonSlug: "ecuaciones" })).toBe("board");
  });
});
