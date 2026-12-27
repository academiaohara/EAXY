import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A65LinealIdea, {
  INITIAL_IDEA_4ESO,
  checkLinealIdea4Eso,
} from "@/components/lesson/notebook/eso4a/A65LinealIdea";
import A66LinealTipos, {
  INITIAL_TIPOS_4ESO,
  checkLinealTipos4Eso,
} from "@/components/lesson/notebook/eso4a/A66LinealTipos";
import A67LinealPendienteGrafica, {
  INITIAL_PENDIENTE_GRAFICA_4ESO,
  checkPendienteGrafica4Eso,
} from "@/components/lesson/notebook/eso4a/A67LinealPendienteGrafica";
import A68LinealPendientePuntos, {
  INITIAL_PENDIENTE_PUNTOS_4ESO,
  checkPendientePuntos4Eso,
} from "@/components/lesson/notebook/eso4a/A68LinealPendientePuntos";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 09 Las funciones lineales (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("lineal-idea-4eso")).toBe("n4a-65");
    expect(notebookTopicForLesson("lineal-tipos-4eso")).toBe("n4a-66");
    expect(notebookTopicForLesson("lineal-pendiente-grafica-4eso")).toBe("n4a-67");
    expect(notebookTopicForLesson("lineal-pendiente-puntos-4eso")).toBe("n4a-68");
    expect(notebookTopicForLesson("lineal-idea-4esob")).toBe("n4a-65");
    expect(notebookTopicForLesson("lineal-tipos-4esob")).toBe("n4a-66");
    expect(notebookTopicForLesson("lineal-pendiente-grafica-4esob")).toBe("n4a-67");
    expect(notebookTopicForLesson("lineal-pendiente-puntos-4esob")).toBe("n4a-68");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A65: y = 30 + 15x en [0, 6]
    expect(
      checkLinealIdea4Eso(
        INITIAL_IDEA_4ESO.y0,
        INITIAL_IDEA_4ESO.px,
        INITIAL_IDEA_4ESO.py,
        INITIAL_IDEA_4ESO.y6,
      ).ok,
    ).toBe(false);
    expect(checkLinealIdea4Eso(20, 3, 75, 120).message).toMatch(/30 cm/);
    expect(checkLinealIdea4Eso(30, 3, 75, 100).message).toMatch(/120 cm/);
    expect(checkLinealIdea4Eso(30, 3, 60, 120).message).toMatch(/75 cm/);
    expect(checkLinealIdea4Eso(30, 2, 75, 120).message).toMatch(/x = 3 kg/);
    expect(checkLinealIdea4Eso(30, 3, 75, 120).ok).toBe(true);

    // A66: constante y = 5 y general y = 2x − 3
    expect(
      checkLinealTipos4Eso(
        INITIAL_TIPOS_4ESO.ky,
        INITIAL_TIPOS_4ESO.ny,
        INITIAL_TIPOS_4ESO.py,
      ).ok,
    ).toBe(false);
    expect(checkLinealTipos4Eso(4, -3, 3).message).toMatch(/altura 5/);
    expect(checkLinealTipos4Eso(5, 1, 3).message).toMatch(/\(0, −3\)/);
    expect(checkLinealTipos4Eso(5, -3, 0).message).toMatch(/= 3/);
    expect(checkLinealTipos4Eso(5, -3, 3).ok).toBe(true);

    // A67: pendiente m = −2/3 desde (−2, 6)
    expect(
      checkPendienteGrafica4Eso(
        INITIAL_PENDIENTE_GRAFICA_4ESO.ax,
        INITIAL_PENDIENTE_GRAFICA_4ESO.ay,
        INITIAL_PENDIENTE_GRAFICA_4ESO.bx,
        INITIAL_PENDIENTE_GRAFICA_4ESO.by,
      ).ok,
    ).toBe(false);
    expect(checkPendienteGrafica4Eso(0, 6, 4, 2).message).toMatch(/\(−2, 6\)/);
    expect(checkPendienteGrafica4Eso(-2, 6, -3, 6).message).toMatch(/x > −2/);
    expect(checkPendienteGrafica4Eso(-2, 6, 0, 3).message).toMatch(/intercambiado/);
    expect(checkPendienteGrafica4Eso(-2, 6, 4, 4).message).toMatch(/−2\/3/);
    expect(checkPendienteGrafica4Eso(-2, 6, 1, 4).ok).toBe(true);
    expect(checkPendienteGrafica4Eso(-2, 6, 4, 2).ok).toBe(true);

    // A68: 2x + 3y − 7 = 0
    expect(
      checkPendientePuntos4Eso(
        INITIAL_PENDIENTE_PUNTOS_4ESO.ax,
        INITIAL_PENDIENTE_PUNTOS_4ESO.ay,
        INITIAL_PENDIENTE_PUNTOS_4ESO.bx,
        INITIAL_PENDIENTE_PUNTOS_4ESO.by,
      ).ok,
    ).toBe(false);
    expect(checkPendientePuntos4Eso(2, 1, 2, 1).message).toMatch(/mismo punto/);
    expect(checkPendientePuntos4Eso(2, 1, 2, 4).message).toMatch(/vertical/);
    expect(checkPendientePuntos4Eso(0, 0, 3, 2).message).toMatch(/−2\/3/);
    expect(checkPendientePuntos4Eso(0, 0, 3, -2).message).toMatch(/2x \+ 3y − 7 = 0/);
    expect(checkPendientePuntos4Eso(-1, 3, 2, 1).ok).toBe(true);
    expect(checkPendientePuntos4Eso(2, 1, 5, -1).ok).toBe(true);
  });

  it("los retos son 100 % manipulativos sin campos de texto y con botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n4a-65", A65LinealIdea],
      ["n4a-66", A66LinealTipos],
      ["n4a-67", A67LinealPendienteGrafica],
      ["n4a-68", A68LinealPendientePuntos],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa en la construcción inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-65", A65LinealIdea],
      ["n4a-66", A66LinealTipos],
      ["n4a-67", A67LinealPendienteGrafica],
      ["n4a-68", A68LinealPendientePuntos],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("muestran nivel 4.º de ESO A y renderizan las tres hojas de teoría", () => {
    for (const [id, Lesson] of [
      ["n4a-65", A65LinealIdea],
      ["n4a-66", A66LinealTipos],
      ["n4a-67", A67LinealPendienteGrafica],
      ["n4a-68", A68LinealPendientePuntos],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        cleanup();
      }
    }
  });
});
