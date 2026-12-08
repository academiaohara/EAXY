import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E55, { checkVolumeUnits } from "@/components/lesson/notebook/eso2/E55UnidadesVolumen";
import E56, { checkCylinderVolume } from "@/components/lesson/notebook/eso2/E56VolumenPrismasCilindros";
import E57, { checkPyramidAndCone } from "@/components/lesson/notebook/eso2/E57VolumenPiramidesConos";
import E58, { checkSphereChallenge } from "@/components/lesson/notebook/eso2/E58VolumenEsfera";
import E59, { checkPeceraVolume } from "@/components/lesson/notebook/eso2/E59ProblemasVolumen";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 10 Medida del volumen", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("unidades-volumen-2eso")).toBe("n2e-55");
    expect(notebookTopicForLesson("volumen-prismas-cilindros-2eso")).toBe("n2e-56");
    expect(notebookTopicForLesson("volumen-piramides-conos-2eso")).toBe("n2e-57");
    expect(notebookTopicForLesson("volumen-esfera-2eso")).toBe("n2e-58");
    expect(notebookTopicForLesson("problemas-volumen-2eso")).toBe("n2e-59");
  });

  it("validadores puros de los cinco retos", () => {
    expect(checkVolumeUnits(4).ok).toBe(true);
    expect(checkVolumeUnits(4).message).toMatch(/2 500 dm³/);
    expect(checkVolumeUnits(3).ok).toBe(false);
    expect(checkVolumeUnits(3).message).toMatch(/2,5 m³/);
    expect(checkVolumeUnits(5).ok).toBe(false);
    expect(checkVolumeUnits(5).message).toMatch(/mililitros/);
    expect(checkVolumeUnits(6).message).toMatch(/mm³/);

    expect(checkCylinderVolume(4, 5).ok).toBe(true);
    expect(checkCylinderVolume(5, 4).ok).toBe(false);
    expect(checkCylinderVolume(5, 4).message).toMatch(/314/);
    expect(checkCylinderVolume(2, 3).message).toMatch(/37,68/);

    expect(checkPyramidAndCone(8, 200).ok).toBe(true);
    expect(checkPyramidAndCone(4, 200).ok).toBe(false);
    expect(checkPyramidAndCone(4, 200).message).toMatch(/48 cm³/);
    expect(checkPyramidAndCone(8, 300).message).toMatch(/300 cm³/);

    expect(checkSphereChallenge(3, 4).ok).toBe(true);
    expect(checkSphereChallenge(6, 4).ok).toBe(false);
    expect(checkSphereChallenge(6, 4).message).toMatch(/904,32/);
    expect(checkSphereChallenge(3, 3).message).toMatch(/3\/6/);

    expect(checkPeceraVolume(6.25).ok).toBe(true);
    expect(checkPeceraVolume(8).ok).toBe(false);
    expect(checkPeceraVolume(8).message).toMatch(/8 l/);
    expect(checkPeceraVolume(1.75).message).toMatch(/1,75 l/);
    expect(checkPeceraVolume(7).message).toMatch(/derrama/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-55", E55],
      ["n2e-56", E56],
      ["n2e-57", E57],
      ["n2e-58", E58],
      ["n2e-59", E59],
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
      ["n2e-55", E55],
      ["n2e-56", E56],
      ["n2e-57", E57],
      ["n2e-58", E58],
      ["n2e-59", E59],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        expect(container.querySelector("svg")).not.toBeNull();
        cleanup();
      }
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    openAt("n2e-55", 3);
    render(<E55 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
