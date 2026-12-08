import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E50, { checkPrismBox } from "@/components/lesson/notebook/eso2/E50Prismas";
import E51, { checkPyramidArea } from "@/components/lesson/notebook/eso2/E51Piramides";
import E52, { checkCylinderBuild } from "@/components/lesson/notebook/eso2/E52Cilindros";
import E53, { checkCone } from "@/components/lesson/notebook/eso2/E53Conos";
import E54, { checkSphereCap } from "@/components/lesson/notebook/eso2/E54Esferas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 09 Cuerpos geométricos (segunda mitad)", () => {
  it("las cinco últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("prismas-2eso")).toBe("n2e-50");
    expect(notebookTopicForLesson("piramides-2eso")).toBe("n2e-51");
    expect(notebookTopicForLesson("cilindros-2eso")).toBe("n2e-52");
    expect(notebookTopicForLesson("conos-2eso")).toBe("n2e-53");
    expect(notebookTopicForLesson("esferas-2eso")).toBe("n2e-54");
  });

  it("validadores puros de los cinco retos", () => {
    expect(checkPrismBox(4, 5).ok).toBe(true);
    expect(checkPrismBox(2, 5).ok).toBe(false);
    expect(checkPrismBox(2, 5).message).toMatch(/12 cm²/);
    expect(checkPrismBox(4, 3).ok).toBe(false);
    expect(checkPrismBox(4, 3).message).toMatch(/94 cm²/);

    expect(checkPyramidArea(5, 12).ok).toBe(true);
    expect(checkPyramidArea(3, 12).ok).toBe(false);
    expect(checkPyramidArea(3, 12).message).toMatch(/100 cm²/);
    expect(checkPyramidArea(5, 6).ok).toBe(false);
    expect(checkPyramidArea(5, 6).message).toMatch(/13 cm/);

    expect(checkCylinderBuild(4, 5, 1).ok).toBe(true);
    expect(checkCylinderBuild(2, 5, 1).ok).toBe(false);
    expect(checkCylinderBuild(2, 5, 1).message).toMatch(/50,24 cm²/);
    expect(checkCylinderBuild(4, 3, 1).ok).toBe(false);
    expect(checkCylinderBuild(4, 3, 1).message).toMatch(/125,6 cm²/);
    expect(checkCylinderBuild(4, 5, 2).ok).toBe(false);
    expect(checkCylinderBuild(4, 5, 2).message).toMatch(/1 base/);

    expect(checkCone(3, 4).ok).toBe(true);
    expect(checkCone(2, 4).ok).toBe(false);
    expect(checkCone(2, 4).message).toMatch(/28,26 cm²/);
    expect(checkCone(3, 2).ok).toBe(false);
    expect(checkCone(3, 2).message).toMatch(/5 cm/);

    expect(checkSphereCap(20, 2).ok).toBe(true);
    expect(checkSphereCap(14, 2).ok).toBe(false);
    expect(checkSphereCap(14, 2).message).toMatch(/5024 cm²/);
    expect(checkSphereCap(20, 5).ok).toBe(false);
    expect(checkSphereCap(20, 5).message).toMatch(/251,2 cm²/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-50", E50],
      ["n2e-51", E51],
      ["n2e-52", E52],
      ["n2e-53", E53],
      ["n2e-54", E54],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("las hojas de explicación se dibujan sin errores", () => {
    for (const [id, Lesson] of [
      ["n2e-50", E50],
      ["n2e-51", E51],
      ["n2e-52", E52],
      ["n2e-53", E53],
      ["n2e-54", E54],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        expect(container.querySelector("svg.nb-graph")).not.toBeNull();
        cleanup();
      }
    }
  });

  it("el aljibe se abre quitando la tapa del dibujo, sin botones de opción", () => {
    openAt("n2e-52", 3);
    render(<E52 />);
    expect(screen.queryByRole("button", { name: /1 base/ })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Quitar la tapa de arriba" }));
    expect(screen.getByRole("button", { name: "Poner la tapa de arriba" })).toBeInTheDocument();
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n2e-50", E50],
      ["n2e-51", E51],
      ["n2e-52", E52],
      ["n2e-53", E53],
      ["n2e-54", E54],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
