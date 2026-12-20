import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L07, { attraction, checkCharges, empirical } from "@/components/lesson/notebook/fq4/L07Ionico";
import L08, { checkAmmonia, geometry, lonePairs } from "@/components/lesson/notebook/fq4/L08Covalente";
import L09, { checkHammer, ionicBreaks } from "@/components/lesson/notebook/fq4/L09Metalico";
import L10, { checkBoiling, isGas } from "@/components/lesson/notebook/fq4/L10Intermoleculares";
import { TEMA3_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema3-sketches";
import { EMPTY_MOLECULE, addAtom, addBond } from "@/components/lesson/notebook/interactivos/Moleculas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-07", L07],
  ["fq4-08", L08],
  ["fq4-09", L09],
  ["fq4-10", L10],
] as const;

/** NH₃ con `bonds` enlaces del N con cada H. */
function ammonia(bonds: number[]) {
  const m = ["N", "H", "H", "H"].reduce((acc, el) => addAtom(acc, el), EMPTY_MOLECULE);
  return bonds.reduce((acc, n, i) => Array.from({ length: n }).reduce<typeof acc>((a) => addBond(a, "N1", `H${i + 1}`), acc), m);
}

describe("Física y Química 4.º ESO; 03 Enlace químico", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["enlace-ionico-redes-cristalinas", "enlace-covalente-lewis-geometria", "enlace-metalico-propiedades-sustancias", "fuerzas-intermoleculares"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${String(7 + i).padStart(2, "0")}`));
  });

  it("cálculos del tema", () => {
    expect(attraction(2, 2)).toBe(4);
    expect(empirical(1, 1)).toBe("MX");
    expect(empirical(2, 1)).toBe("MX₂");
    expect(empirical(3, 2)).toBe("M₂X₃");
    expect(empirical(2, 2)).toBe("MX");
    expect(lonePairs(5, 3)).toBe(1);
    expect(lonePairs(6, 2)).toBe(2);
    expect(geometry(4, 0)).toBe("tetraédrica");
    expect(geometry(3, 1)).toBe("piramidal");
    expect(geometry(2, 2)).toBe("angular");
    expect(geometry(2, 0)).toBe("lineal");
    expect(ionicBreaks(1)).toBe(true);
    expect(ionicBreaks(2)).toBe(false);
    expect(isGas(-162, -80)).toBe(true);
    expect(isGas(100, 80)).toBe(false);
  });

  it("los retos del tema", () => {
    expect(checkCharges(2, 2).ok).toBe(true);
    expect(checkCharges(1, 1).message).toMatch(/1 · 1 = 1 veces/);
    expect(checkCharges(3, 2).message).toMatch(/= 6 veces/);
    expect(checkAmmonia(ammonia([1, 1, 1])).ok).toBe(true);
    expect(checkAmmonia(ammonia([1, 1, 1])).message).toMatch(/piramidal/);
    expect(checkAmmonia(ammonia([1, 1, 0])).message).toMatch(/una sola molécula/);
    expect(checkAmmonia(ammonia([2, 1, 1])).message).toMatch(/sobran/);
    expect(checkAmmonia(EMPTY_MOLECULE).message).toMatch(/vacía/);
    expect(checkHammer(1, 1).ok).toBe(true);
    expect(checkHammer(0, 1).message).toMatch(/metal/);
    expect(checkHammer(2, 2).message).toMatch(/2 posiciones/);
    expect(checkBoiling(20).ok).toBe(true);
    expect(checkBoiling(-180).message).toMatch(/agua sigue sólida/);
    expect(checkBoiling(-100).message).toMatch(/A −100 °C.*HCl sigue líquido/);
    expect(checkBoiling(120).message).toMatch(/punto de ebullición/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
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
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("distingue el hielo del agua líquida en la cámara", () => {
    for (const t of [-80, -40, 0, 100]) expect(checkBoiling(t).ok).toBe(false);
    expect(checkBoiling(80).ok).toBe(true);
    openAt("fq4-10", 2);
    render(<L10 />);
    const click = (name:string) => fireEvent.click(screen.getByRole("button", { name }));
    click("Ensayar a -40 °C");
    expect(screen.getAllByText("Gas")).toHaveLength(2);
    expect(screen.getByText("Sólido")).toBeInTheDocument();
    click("Ensayar a 20 °C");
    expect(screen.getByText("Líquido")).toBeInTheDocument();
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("los iones cambian de carga pulsándolos", () => {
    openAt("fq4-07", 2);
    render(<L07 />);
    fireEvent.click(screen.getByRole("button", { name: /^Catión de carga 1\+/ }));
    fireEvent.keyDown(screen.getByRole("button", { name: /^Anión de carga 1−/ }), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("los retos no usan cuadros de texto para teclear respuestas", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public/ y pesan menos de 150 KB", () => {
    for (const src of TEMA3_FQ4_READY_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath), `Falta el PNG ${src}`).toBe(true);
      const { size } = fs.statSync(filePath);
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("las geometrías SVG de todas las hojas carecen de NaN o Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("path, line, polygon, polyline")) {
            for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
              const v = el.getAttribute(attr);
              if (v !== null) {
                expect(v).not.toMatch(/NaN|Infinity/);
              }
            }
          }
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });
});
