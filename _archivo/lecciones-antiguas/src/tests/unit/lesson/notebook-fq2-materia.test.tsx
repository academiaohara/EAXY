import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L06, { checkBlock, volumeOf } from "@/components/lesson/notebook/fq2/L06Densidad";
import {
  EMPTY_LAB, checkLab, moveSample, readLab,
} from "@/components/lesson/notebook/interactivos/LaboratorioDensidad";
import L07, { checkSyringes } from "@/components/lesson/notebook/fq2/L07Estados";
import L08, { checkThermometer, toKelvin } from "@/components/lesson/notebook/fq2/L08Cinetico";
import L09, { changeName, checkArrows } from "@/components/lesson/notebook/fq2/L09CambiosEstado";
import L10, { checkCurve, heatingCurve } from "@/components/lesson/notebook/fq2/L10Calentamiento";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO · 02 La materia y sus propiedades", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["densidad-masa-volumen", "estados-agregacion", "modelo-cinetico-molecular", "cambios-de-estado", "graficas-calentamiento"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${String(6 + i).padStart(2, "0")}`));
  });

  it("densidad y jeringuillas", () => {
    expect(volumeOf(4)).toBe(100);
    expect(checkBlock(4).ok).toBe(true);
    expect(checkBlock(6).message).toMatch(/150 cm³.*1,8/);
    expect(checkBlock(2).message).toMatch(/más denso/);
    expect(checkSyringes(20).ok).toBe(true);
    expect(checkSyringes(60).message).toMatch(/sigue en 60/);
    expect(checkSyringes(30).message).toMatch(/30 mL/);
  });

  it("kelvin, cambios de estado y mesetas", () => {
    expect(toKelvin(27)).toBe(300);
    expect(checkThermometer(27).ok).toBe(true);
    expect(checkThermometer(30).message).toMatch(/303 K.*baja/);
    expect(changeName("s", "g")).toBe("sublimación");
    expect(changeName("g", "l")).toBe("condensación");
    expect(checkArrows("g", "l").ok).toBe(true);
    expect(checkArrows("l", "l").message).toMatch(/fusión/);
    expect(checkArrows("g", "s").message).toMatch(/sublimación inversa/);
    expect(heatingCurve(0, 100)[2]).toEqual([7, 0]);
    expect(checkCurve(60, 140).ok).toBe(true);
    expect(checkCurve(140, 60).message).toMatch(/por debajo/);
    expect(checkCurve(50, 140).message).toMatch(/fusión, está a 50/);
    expect(checkCurve(60, 120).message).toMatch(/ebullición, está a 120/);
  });

  it("compara dos piezas de igual masa y conserva las medidas de cada una al cambiar de instrumento", () => {
    let lab = moveSample(EMPTY_LAB, "A", "scale");
    lab = moveSample(lab, "A", "cylinder");
    expect(lab.scale).toBeNull();
    lab = moveSample(lab, "C", "scale");
    expect(checkLab(lab).ok).toBe(false);
    lab = moveSample(lab, "C", "cylinder");
    expect(lab.cylinder).toBe("C");
    expect(lab.scale).toBeNull();
    expect(lab.immersed).toEqual(["A", "C"]);
    lab = moveSample(lab, "A", "scale");
    expect(checkLab(lab).message).toContain("4,5");
    lab = moveSample(lab, "C", "scale");
    expect(checkLab(lab).ok).toBe(true);
    expect(readLab(JSON.parse(JSON.stringify(lab)))).toEqual(lab);
    expect(checkLab(moveSample(lab, "C", "tray")).ok).toBe(false);
    expect(checkLab(readLab({ scale: "X", weighed: ["X"], immersed: "C", checked: true })).ok).toBe(false);
  });

  it("se puede medir en cualquier orden, comprobar, volver a la hoja y restablecer el laboratorio", () => {
    openAt("fq2-06", 5);
    render(<L06 />);
    const piece = () => screen.getByRole("button", { name: /^Pieza C/ });
    const check = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    fireEvent.keyDown(piece(), { key: "Enter" });
    fireEvent.keyDown(screen.getByRole("button", { name: /Probeta/ }), { key: " " });
    expect(screen.getByText(/150 − 100/)).toBeInTheDocument();
    check();
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
    fireEvent.click(piece());
    fireEvent.click(screen.getByRole("button", { name: /Balanza/ }));
    check();
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();
    openAt("fq2-06", 5);
    render(<L06 />);
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.click(screen.getByRole("button", { name: "Restablecer" }));
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("slider")).toBeNull();
    check();
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["fq2-06", L06, 6],
      ["fq2-07", L07, 3],
      ["fq2-08", L08, 4],
      ["fq2-09", L09, 4],
      ["fq2-10", L10, 4],
    ] as const) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, page] of [
      ["fq2-06", L06, 4],
      ["fq2-06", L06, 5],
      ["fq2-07", L07, 2],
      ["fq2-08", L08, 3],
      ["fq2-09", L09, 3],
      ["fq2-10", L10, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      const feedback = screen.getAllByRole("status").filter(el => el.hasAttribute("data-correct"));
      expect(feedback).toHaveLength(1);
      expect(feedback[0]).toHaveAttribute("data-correct", "false");
      cleanup();
      localStorage.clear();
    }
  });
});
