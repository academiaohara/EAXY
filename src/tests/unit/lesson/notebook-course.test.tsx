import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Notebook } from "@/components/lesson/notebook/notebook";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { readLocalProgress } from "@/lib/local-progress/storage";

const LESSON_ID = "leccion-de-prueba";

function Lesson({ done }: { done: boolean }) {
  return (
    <NotebookCourseProvider
      value={{
        backHref: "/aprender/curso/c/tema/t",
        backLabel: "Derivadas",
        kicker: "Matemáticas 1.º Bachillerato",
        curriculumLessonId: LESSON_ID,
      }}
    >
      <Notebook
        lessonId="curso"
        title="Prueba"
        level="Bach"
        pages={["Explora", { title: "Reto", done }]}
        onReset={() => {}}
      >
        {(page) => <h2>{page === 0 ? "Explora" : "Reto"}</h2>}
      </Notebook>
    </NotebookCourseProvider>
  );
}

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("cuaderno dentro del curso", () => {
  it("vuelve al tema y marca la lección empezada y, con el reto conseguido, completada", async () => {
    const view = render(<Lesson done={false} />);
    // La hoja «Explora» (un solo paso) cuenta como vista entera tras un momento abierta.
    await act(() => new Promise((resolve) => setTimeout(resolve, 400)));
    expect(screen.getByRole("link", { name: /Derivadas/ })).toHaveAttribute(
      "href",
      "/aprender/curso/c/tema/t",
    );
    expect(readLocalProgress().lessons[LESSON_ID]).toBe("started");
    fireEvent.click(screen.getByRole("button", { name: /^Hoja 2:/ }));
    expect(readLocalProgress().lessons[LESSON_ID]).toBe("started");
    view.rerender(<Lesson done />);
    expect(readLocalProgress().lessons[LESSON_ID]).toBe("completed");
  });

  it("asocia las lecciones migradas a su cuaderno", () => {
    expect(notebookTopicForLesson("derivada-punto-1bach")).toBe("d1b-02");
    expect(notebookTopicForLesson("derivada-definicion-2bach")).toBe("d1b-02");
    expect(notebookTopicForLesson("teorema-pitagoras-2eso")).toBe("n2e-41");
    expect(notebookTopicForLesson("optimizacion-1bach")).toBe("d1b-15");
    expect(notebookTopicForLesson("experimentos-sucesos-1bach")).toBe("n1b-91");
    // Física y Química pasa a la libreta desde el 01-12-2026.
    expect(notebookTopicForLesson("carbono-cadenas-fb1")).toBe("fq1b-31");
    // Dibujo Técnico no cambia de formato.
    expect(notebookTopicForLesson("punto-diedrico-cuadrantes-dt1")).toBeNull();
  });
});
