import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L08, { D0, checkDistance, energy } from "@/components/lesson/notebook/fq1b/L08Ionico";
import L09, { aroundC, aroundO, checkCO2, electronsUsed } from "@/components/lesson/notebook/fq1b/L09Lewis";
import L10, { checkWater, totalDipole } from "@/components/lesson/notebook/fq1b/L10Geometria";
import L11, { checkTrend } from "@/components/lesson/notebook/fq1b/L11Intermoleculares";
import L12, { PHOTON_EV, checkGap, kindOf } from "@/components/lesson/notebook/fq1b/L12Metalico";
import { TEMA3_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema3-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-08", L08],
  ["fq1b-09", L09],
  ["fq1b-10", L10],
  ["fq1b-11", L11],
  ["fq1b-12", L12],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (prefix: RegExp) => screen.getByRole("button", { name: prefix });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 03 Enlace químico", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["enlace-ionico-redes", "enlace-covalente-lewis", "geometria-molecular-polaridad", "fuerzas-intermoleculares", "enlace-metalico-propiedades"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fb1`)).toBe(`fq1b-${String(8 + i).padStart(2, "0")}`));
  });

  it("cálculos del tema", () => {
    expect(D0).toBe(283);
    expect(energy(D0)).toBeCloseTo(-1, 10);
    expect(energy(D0 - 20)).toBeGreaterThan(energy(D0));
    expect(energy(D0 + 20)).toBeGreaterThan(energy(D0));
    expect(electronsUsed(2, 2)).toBe(16);
    expect(aroundC(2)).toBe(8);
    expect(aroundO(2, 2)).toBe(8);
    expect(totalDipole(180)).toBeCloseTo(0, 10);
    expect(totalDipole(104.5)).toBeCloseTo(1.85, 2);
    expect(PHOTON_EV).toBeCloseTo(1.127, 3);
    expect(kindOf(0)).toBe("conductor");
    expect(kindOf(1.1)).toBe("semiconductor");
    expect(kindOf(4)).toBe("aislante");
  });

  it("los retos del tema", () => {
    expect(checkDistance(285).ok).toBe(true);
    expect(checkDistance(280).ok).toBe(true);
    expect(checkDistance(250).message).toMatch(/Separa/);
    expect(checkDistance(320).message).toMatch(/acerca/);
    expect(checkCO2(2, 2).ok).toBe(true);
    expect(checkCO2(1, 3).message).toMatch(/solo tiene 4/);
    expect(checkCO2(3, 1).message).toMatch(/12 electrones/);
    expect(checkCO2(1, 0).message).toMatch(/Has dibujado 4/);
    expect(checkWater(104.5).ok).toBe(true);
    expect(checkWater(104).ok).toBe(false);
    expect(checkWater(120).message).toMatch(/cierra el ángulo/);
    expect(checkWater(100).message).toMatch(/abre más/);
    expect(checkTrend(195).ok).toBe(true);
    expect(checkTrend(373).message).toMatch(/Sigue bajando/);
    expect(checkTrend(150).message).toMatch(/19 K/);
    expect(checkGap(1.1).ok).toBe(true);
    expect(checkGap(0).message).toMatch(/metal/);
    expect(checkGap(2).message).toMatch(/Estrecha/);
    expect(checkGap(0.6).message).toMatch(/Ensancha/);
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
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("iones y Lewis se resuelven con el teclado", () => {
    openAt("fq1b-08", 2);
    render(<L08 />);
    press(control(/^distancia: /), "ArrowLeft", 24);
    press(control(/^distancia: /), "ArrowRight");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-09", 2);
    render(<L09 />);
    press(control(/^Añadir enlace izquierdo/), "Enter");
    press(control(/^Añadir par al oxígeno derecho/), "Enter", 2);
    expect(check()).toBe("true");
  });

  it("ángulo, tendencia y bandas se resuelven con el teclado", () => {
    openAt("fq1b-10", 2);
    render(<L10 />);
    press(control(/^ángulo: /), "ArrowLeft", 32);
    press(control(/^ángulo: /), "ArrowRight");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-11", 2);
    render(<L11 />);
    press(control(/^H₂O sin enlace de H: /), "ArrowLeft", 37);
    press(control(/^H₂O sin enlace de H: /), "ArrowRight");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-12", 2);
    render(<L12 />);
    press(control(/^banda prohibida: /), "ArrowLeft", 30);
    press(control(/^banda prohibida: /), "ArrowRight");
    expect(check()).toBe("true");
  });

  it("sin cuadros de texto en la página de reto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA3_FQ1B_READY_SRCS)) {
      const abs = join(process.cwd(), "public", src.replace(/^\//, ""));
      const stat = statSync(abs);
      expect(stat.isFile()).toBe(true);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(150 * 1024);
    }
  });

  it("geometría SVG libre de NaN e Infinity en todas las hojas", () => {
    const attrs = ["d", "x1", "y1", "x2", "y2", "points"] as const;
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of Array.from(container.querySelectorAll("svg *"))) {
          for (const attr of attrs) {
            const v = el.getAttribute(attr);
            if (v !== null) expect(v).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
