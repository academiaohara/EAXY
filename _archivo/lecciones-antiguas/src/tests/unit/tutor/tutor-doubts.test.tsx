import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { DOUBT_STEP_MS } from "@/components/tutor/doubt-explanation";
import { EXERCISE_SETS, TutorDoubts, exerciseFor } from "@/components/tutor/tutor-doubts";
import { EXERCISE_DOUBTS, doubtsFor } from "@/lib/tutor/dudas";
import { ExerciseSheet } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { ALGEBRA1B_EJERCICIOS } from "@/components/lesson/notebook/ejercicios/bach1/AlgebraEjercicios";

function doubtsAtStep(entry: NonNullable<ReturnType<typeof doubtsFor>>, step: number): number {
  return entry.sections.find((section) => section.at === step)?.doubts.length ?? 0;
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

/** Mismo criterio que la prueba de los ejercicios: lo que no está en Caveat tiene que ir dibujado. */
function isCaveatChar(ch: string): boolean {
  const cp = ch.codePointAt(0)!;
  if (cp >= 0x20 && cp <= 0x7e) return true;
  return (" ​" + "¡¿ÁÉÍÓÚÜÑÅØáéíóúüñ°·×÷ªº«»" + "ıˊ" + "…€−").includes(ch);
}

const allDoubts = EXERCISE_DOUBTS.flatMap((entry) => entry.sections.flatMap((section) => section.doubts));

describe("dudas de alumno por ejercicio", () => {
  it("cada juego de dudas apunta a un ejercicio y a pasos que existen", () => {
    for (const entry of EXERCISE_DOUBTS) {
      const exercise = exerciseFor(entry);
      expect(exercise, entry.id).toBeDefined();
      for (const section of entry.sections) {
        if (typeof section.at === "number") {
          expect(section.at, entry.id).toBeGreaterThanOrEqual(1);
          expect(section.at, entry.id).toBeLessThanOrEqual(exercise!.steps.length);
        }
        expect(section.doubts.length, `${entry.id} ${section.at}`).toBeGreaterThan(0);
      }
    }
  });

  it("cada ejercicio con dudas las tiene en todos sus pasos, y solo una vez", () => {
    const seen = new Set<string>();
    for (const entry of EXERCISE_DOUBTS) {
      const key = `${entry.setId}#${entry.index}`;
      expect(seen.has(key), `${key} repetido`).toBe(false);
      seen.add(key);
      exerciseFor(entry)!.steps.forEach((_, step) =>
        expect(doubtsAtStep(entry, step + 1), `${entry.id} paso ${step + 1}`).toBeGreaterThan(0),
      );
    }
  });

  it("los identificadores de las dudas no se repiten", () => {
    const ids = allDoubts.map((doubt) => doubt.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("todo símbolo de las cuentas tiene versión manuscrita", () => {
    const missing: string[] = [];
    for (const doubt of allDoubts) {
      const texs = [...doubt.steps.map((step) => step.tex), doubt.result.tex].filter(Boolean) as string[];
      for (const tex of texs) {
        for (const piece of splitHandMath(tex)) {
          if (!("tex" in piece)) continue;
          const html = renderHandKatex(piece.tex);
          const visual = html.slice(Math.max(0, html.indexOf('<span class="katex-html"')));
          for (const sm of visual.matchAll(/<svg\b([^>]*)>/g)) {
            const attrs = sm[1]!;
            const hasHand = /data-hand-glyph=/.test(attrs) || /class="[^"]*\b(?:pz-sqrt-bar|pz-overarrow-head)\b/.test(attrs);
            if (!hasHand) missing.push(`${doubt.id}: SVG sin trazo a mano en \`${tex}\``);
          }
          for (const dm of visual.matchAll(/<span class="delimsizing (size[1-4])"[^>]*>([^<]+)<\/span>/g)) {
            missing.push(`${doubt.id}: delimitador ${dm[1]} '${dm[2]}' sin trazo a mano en \`${tex}\``);
          }
          for (const lm of visual.matchAll(/<span class="(overline-line|underline-line|vertical-separator)"[^>]*><\/span>/g)) {
            missing.push(`${doubt.id}: línea ${lm[1]} sin trazo a mano en \`${tex}\``);
          }
          const plain = visual.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          for (const ch of plain) if (!isCaveatChar(ch)) missing.push(`${doubt.id}: '${ch}' en \`${tex}\``);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("las frases de la explicación dicen qué hacemos en primera persona del plural", () => {
    // Con letras acentuadas («podríamos», «añadimos»): \b y \w solo ven letras sin tilde.
    const verb = /(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu;
    const wrong = allDoubts.flatMap((doubt) =>
      doubt.steps.flatMap((step, index) => (verb.test(step.say) ? [] : [`${doubt.id} ${index + 1}: ${step.say}`])),
    );
    expect(wrong).toEqual([]);
  });
});

describe("tutor: barra de dudas y pizarra", () => {
  it("la barra agrupa las dudas en secciones encabezadas por el paso; la pizarra empieza con la resolución", () => {
    render(<TutorDoubts />);
    const sections = screen.getAllByTestId("tutor-doubt-section");
    const headings = sections.map((section) => within(section).getByRole("heading").textContent ?? "");
    expect(headings[0]).toMatch(/^Enunciado/);
    expect(headings.some((heading) => heading.startsWith("Paso 2") && heading.includes("Ruffini"))).toBe(true);
    expect(headings.at(-1)).toMatch(/^Resultado/);
    expect(screen.getByTestId("doubt-resolution").children).toHaveLength(3);
  });

  it("al elegir una duda, la explicación sale en la pizarra, no en la barra", () => {
    vi.useFakeTimers();
    render(<TutorDoubts />);
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué ponemos un 0 en Ruffini si en P(x) no aparece?" }));

    const board = screen.getByTestId("doubt-board");
    expect(within(board).getByTestId("doubt-question").textContent).toContain("¿Por qué ponemos un 0");
    expect(within(board).getByTestId("doubt-anchor").textContent).toContain("Paso 2");
    expect(within(board).getByTestId("doubt-steps").children).toHaveLength(1);

    act(() => vi.advanceTimersByTime(DOUBT_STEP_MS));
    expect(within(board).getByTestId("doubt-steps").children).toHaveLength(2);

    fireEvent.click(within(board).getByTestId("doubt-show-all"));
    expect(within(board).getByTestId("doubt-result").textContent).toContain("Ponemos 0");
    expect(within(board).getAllByTestId("exercise-step-note").length).toBeGreaterThan(0);
    expect(screen.getByRole("complementary").querySelector('[data-testid="doubt-steps"]')).toBeNull();

    fireEvent.click(screen.getByTestId("tutor-show-resolution"));
    expect(screen.getByTestId("doubt-resolution")).toBeTruthy();
  });

  it("el selector cambia de ejercicio y vuelve a la resolución", () => {
    render(<TutorDoubts />);
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué probamos con los divisores de 6?" }));
    fireEvent.change(screen.getByTestId("tutor-exercise-select"), { target: { value: "e1b-algebra-gauss" } });
    expect(screen.getByTestId("doubt-resolution")).toBeTruthy();
    expect(screen.getByRole("button", { name: "¿Cómo sale z = 3?" })).toBeTruthy();
  });

  it("todo ejercicio de los cuadernos dados de alta tiene dudas en cada paso", () => {
    for (const [setId, exercises] of Object.entries(EXERCISE_SETS)) {
      // Un cuaderno recién dado de alta, aún sin ninguna duda escrita, no cuenta todavía.
      if (!EXERCISE_DOUBTS.some((entry) => entry.setId === setId)) continue;
      exercises.forEach((exercise, index) => {
        const entry = doubtsFor(setId, index);
        expect(entry, `${setId} ${index + 1}. ${exercise.title}`).not.toBeNull();
        exercise.steps.forEach((_, step) =>
          expect(doubtsAtStep(entry!, step + 1), `${setId} ${exercise.title} paso ${step + 1}`).toBeGreaterThan(0),
        );
      });
    }
  });

  it("la aclaración morada se abre al pasar por encima", () => {
    render(<TutorDoubts />);
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué probamos con los divisores de 6?" }));
    fireEvent.click(screen.getByTestId("doubt-show-all"));
    const note = within(screen.getByTestId("doubt-steps")).getAllByTestId("exercise-step-note")[0]!;
    const tip = note.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tip.hidden).toBe(true);
    fireEvent.mouseEnter(note);
    expect(tip.hidden).toBe(false);
  });
});

describe("dudas dentro de la pizarra del ejercicio", () => {
  const spec = ALGEBRA1B_EJERCICIOS[0]!;
  const doubts = doubtsFor("e1b-algebra", 0);

  it("cada paso escrito ofrece sus dudas, y el enunciado también", () => {
    render(<ExerciseSheet number={1} spec={spec} beat={2} doubts={doubts} />);
    const marks = screen.getAllByTestId("exercise-doubts");
    // Enunciado + pasos 1 y 2 (el 3 y el resultado aún no están escritos).
    expect(marks.map((mark) => mark.querySelector("button")?.getAttribute("aria-label"))).toEqual([
      "Dudas sobre esta parte (1)",
      "Dudas sobre esta parte (4)",
      "Dudas sobre esta parte (4)",
    ]);
  });

  it("al elegir una duda se abre una pizarra encima del ejercicio, y al cerrarla se vuelve a él", () => {
    render(<ExerciseSheet number={1} spec={spec} beat={2} doubts={doubts} />);
    fireEvent.click(within(screen.getAllByTestId("exercise-doubts")[2]!).getByRole("button", { name: "Dudas sobre esta parte (4)" }));
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué ponemos un 0 en Ruffini si en P(x) no aparece?" }));

    const view = screen.getByRole("dialog");
    expect(view).toBe(screen.getByTestId("exercise-doubt"));
    expect(within(view).getByTestId("doubt-anchor").textContent).toContain("Paso 2");
    // El ejercicio sigue debajo, tal como estaba.
    expect(screen.getByTestId("exercise-steps").children).toHaveLength(2);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByTestId("exercise-doubt")).toBeNull();
    fireEvent.click(within(screen.getAllByTestId("exercise-doubts")[2]!).getByRole("button", { name: "Dudas sobre esta parte (4)" }));
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué ponemos un 0 en Ruffini si en P(x) no aparece?" }));

    fireEvent.click(screen.getByTestId("exercise-doubt-back"));
    expect(screen.queryByTestId("exercise-doubt")).toBeNull();
    expect(screen.getByTestId("exercise-steps").children).toHaveLength(2);
  });

  it("la duda se cierra al avanzar en el cuaderno", () => {
    const { rerender } = render(<ExerciseSheet number={1} spec={spec} beat={1} doubts={doubts} />);
    fireEvent.click(within(screen.getAllByTestId("exercise-doubts")[1]!).getByRole("button"));
    fireEvent.click(screen.getByRole("button", { name: "¿Por qué probamos con los divisores de 6?" }));
    expect(screen.getByTestId("exercise-doubt")).toBeTruthy();
    rerender(<ExerciseSheet number={1} spec={spec} beat={2} doubts={doubts} />);
    expect(screen.queryByTestId("exercise-doubt")).toBeNull();
  });

  it("el índice de Illi ofrece solo las dudas de lo ya escrito y abre la elegida encima", () => {
    const onIndexClose = vi.fn();
    render(<ExerciseSheet number={1} spec={spec} beat={1} doubts={doubts} indexOpen onIndexClose={onIndexClose} />);
    const index = screen.getByTestId("exercise-doubt-index");
    const headings = within(index)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent ?? "");
    expect(headings.map((heading) => heading.split(/(?=[A-ZÁÉÍÓÚ¿])/)[0])).toEqual(["Enunciado", "Paso 1"]);
    fireEvent.click(within(index).getByRole("button", { name: "¿Por qué probamos con los divisores de 6?" }));
    expect(onIndexClose).toHaveBeenCalled();
    expect(screen.getByTestId("exercise-doubt")).toBeTruthy();
  });

  it("sin dudas, la pizarra del ejercicio no cambia", () => {
    render(<ExerciseSheet number={1} spec={spec} beat={3} />);
    expect(screen.queryAllByTestId("exercise-doubts")).toHaveLength(0);
  });
});
