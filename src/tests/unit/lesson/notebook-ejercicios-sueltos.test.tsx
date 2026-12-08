import fs from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buildExerciseIndex, INDEX_PATH, renderExerciseIndex } from "../../../../scripts/generate-exercise-index";
import { HandMath, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { EXERCISE_INDEX } from "@/components/lesson/notebook/ejercicios/indice";
import { ExerciseFocus } from "@/components/lesson/notebook/ejercicios/ExerciseSheet";
import { EXERCISE_SET_KEYS, exerciseHref, exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import FraccionesEjercicios, {
  FRACCIONES_EJERCICIOS,
} from "@/components/lesson/notebook/ejercicios/eso1/FraccionesEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("ejercicios resueltos sueltos (uno por página, desde el tema)", () => {
  it("el índice de títulos está al día (si falla: npx tsx scripts/generate-exercise-index.ts)", () => {
    expect(fs.readFileSync(INDEX_PATH, "utf8").replace(/\r\n/g, "\n")).toBe(renderExerciseIndex(buildExerciseIndex()));
  });

  it("cada tema con ejercicios tiene un título por ejercicio", () => {
    for (const key of EXERCISE_SET_KEYS) {
      const [course, topic] = key.split("/");
      const set = exerciseSetFor(course!, topic!)!;
      expect(EXERCISE_INDEX[set.id], key).toHaveLength(set.count);
    }
    expect(EXERCISE_INDEX["e1e-fracciones"].map((e) => e.title)).toEqual(FRACCIONES_EJERCICIOS.map((e) => e.title));
    expect(exerciseHref("matematicas-1-eso", "fracciones", 3)).toBe(
      "/aprender/curso/matematicas-1-eso/tema/fracciones/ejercicios/3",
    );
  });

  it("con ExerciseFocus el cuaderno abre solo ese ejercicio, con su número", () => {
    render(
      <ExerciseFocus.Provider value={2}>
        <FraccionesEjercicios />
      </ExerciseFocus.Provider>,
    );
    const spec = FRACCIONES_EJERCICIOS[2]!;
    expect(screen.getByRole("heading", { level: 2, name: spec.title })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1, name: `Ejercicio 3 de ${FRACCIONES_EJERCICIOS.length}` })).toBeTruthy();
    expect(screen.queryByRole("heading", { level: 2, name: FRACCIONES_EJERCICIOS[0]!.title })).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Hojas del cuaderno" })).toBeNull();
    expect(screen.queryByText(/espacio/i)).toBeNull();
  });
});

describe(String.raw`flecha de paso en la pizarra (\paso{…})`, () => {
  it("parte la cuenta en la expresión de antes, la flecha con su explicación y la de después", () => {
    expect(splitHandMath(String.raw`-2 < x - 3 < 2 \paso{Sumo 3 a los tres miembros} 1 < x < 5`)).toEqual([
      { tex: "-2 < x - 3 < 2 " },
      { step: "Sumo 3 a los tres miembros" },
      { tex: " 1 < x < 5" },
    ]);
    expect(splitHandMath(String.raw`a \paso b`)).toEqual([{ tex: "a " }, { step: "" }, { tex: "b" }]);
  });

  it("la flecha explica el paso al pulsarla, sin avanzar la pizarra", () => {
    render(<HandMath tex={String.raw`5x = 60 \paso{Divido entre 5} x = 12`} />);
    const arrow = screen.getByRole("button", { name: "Paso: Divido entre 5" });
    expect(arrow.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(arrow);
    expect(arrow.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("tooltip").textContent).toBe("Divido entre 5");
  });
});
