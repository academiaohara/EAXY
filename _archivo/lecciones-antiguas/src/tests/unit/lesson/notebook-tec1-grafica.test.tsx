import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L08, { angleWithAB, checkBisector } from "@/components/lesson/notebook/tec1/L08Trazados";
import L09, { checkSketch } from "@/components/lesson/notebook/tec1/L09Croquis";
import L10, { checkDims } from "@/components/lesson/notebook/tec1/L10Acotacion";
import L11, { checkScale, drawn } from "@/components/lesson/notebook/tec1/L11Escalas";
import L12, { checkViews, frontView, sideView } from "@/components/lesson/notebook/tec1/L12Vistas";
import L13, { checkCavalier } from "@/components/lesson/notebook/tec1/L13Caballera";
import L14, { between, checkIso } from "@/components/lesson/notebook/tec1/L14Isometrica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec1-08", L08],
  ["tec1-09", L09],
  ["tec1-10", L10],
  ["tec1-11", L11],
  ["tec1-12", L12],
  ["tec1-13", L13],
  ["tec1-14", L14],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 02 Expresión y comunicación gráfica", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("instrumentos-dibujo-trazados")).toBe("tec1-08");
    expect(notebookTopicForLesson("bocetos-croquis")).toBe("tec1-09");
    expect(notebookTopicForLesson("acotacion-piezas")).toBe("tec1-10");
    expect(notebookTopicForLesson("escalas-dibujo")).toBe("tec1-11");
    expect(notebookTopicForLesson("vistas-alzado-planta-perfil")).toBe("tec1-12");
    expect(notebookTopicForLesson("perspectiva-caballera")).toBe("tec1-13");
    expect(notebookTopicForLesson("perspectiva-isometrica-piezas")).toBe("tec1-14");
  });

  it("cálculos del tema", () => {
    expect(angleWithAB(120)).toBe(90);
    expect(angleWithAB(165)).toBe(45);
    expect(drawn(25)).toBe(240);
    expect(drawn(20)).toBe(300);
    expect(frontView([1, 1, 2, 3])).toEqual([2, 3]);
    expect(sideView([1, 1, 2, 3])).toEqual([1, 3]);
    expect(between(30)).toBe(120);
  });

  it("los retos del tema", () => {
    expect(checkBisector(120).ok).toBe(true);
    expect(checkBisector(30).message).toMatch(/coincide con AB/);
    expect(checkSketch(6, 4).ok).toBe(true);
    expect(checkSketch(3, 2).message).toMatch(/forma de la tapa/);
    expect(checkDims(1, 2).ok).toBe(true);
    expect(checkDims(2, 1).message).toMatch(/cruza/);
    expect(checkDims(1, 1).message).toMatch(/se pisan/);
    expect(checkScale(25).ok).toBe(true);
    expect(checkScale(20).message).toMatch(/no cabe/);
    expect(checkScale(50).message).toMatch(/1:45/);
    expect(checkViews([1, 1, 2, 3]).ok).toBe(true);
    expect(checkViews([0, 1, 2, 3]).message).toMatch(/planta/);
    expect(checkCavalier(45, 25).ok).toBe(true);
    expect(checkCavalier(45, 50).message).toMatch(/mitad/);
    expect(checkIso(30, 50).ok).toBe(true);
    expect(checkIso(30, 25).message).toMatch(/caballera/);
    expect(checkIso(45, 50).message).toMatch(/90°/);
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

  it("trazados, croquis, cotas y escala se resuelven con el teclado", () => {
    openAt("tec1-08", 2);
    render(<L08 />);
    press(control(/^giro: /), "ArrowRight", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-09", 2);
    render(<L09 />);
    press(control(/^ancho: /), "ArrowRight", 5);
    press(control(/^alto: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-10", 2);
    render(<L10 />);
    press(control(/^cota de 30: /), "ArrowRight", 1);
    press(control(/^cota de 100: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-11", 2);
    render(<L11 />);
    press(control(/^denominador n: /), "ArrowLeft", 15);
    expect(check()).toBe("true");
  });

  it("vistas y perspectivas se resuelven con el teclado", () => {
    openAt("tec1-12", 2);
    render(<L12 />);
    press(control(/^delante izquierda: /), "ArrowRight", 1);
    press(control(/^delante derecha: /), "ArrowRight", 1);
    press(control(/^detrás izquierda: /), "ArrowRight", 2);
    press(control(/^detrás derecha: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-13", 2);
    render(<L13 />);
    press(control(/^ángulo del fondo: /), "ArrowRight", 3);
    press(control(/^fondo dibujado: /), "ArrowRight", 5);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-14", 2);
    render(<L14 />);
    press(control(/^inclinación de los ejes: /), "ArrowRight", 6);
    press(control(/^fondo dibujado: /), "ArrowRight", 10);
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      cleanup();
    }
  });

  it("las exploraciones e interacciones 3D de L12, L13 y L14 actualizan su estado", () => {
    openAt("tec1-12", 2);
    render(<L12 />);
    fireEvent.click(control(/Apilar cubo en delante izquierda/));
    expect(control(/^delante izquierda: /)).toHaveAttribute("aria-label", "delante izquierda: 1");
    cleanup();

    openAt("tec1-13", 1);
    render(<L13 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 3" }));
    const cmpBtn = control(/Comparar fondo reducido/);
    fireEvent.click(cmpBtn);
    expect(cmpBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Sin reducir: parece estirada")).toBeInTheDocument();
    cleanup();

    openAt("tec1-14", 1);
    render(<L14 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const stepBtn = control(/Escalón en L/);
    fireEvent.click(stepBtn);
    expect(stepBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Volumen equilibrado")).toBeInTheDocument();
  });

  it("ningún path ni polygon del Tema 02 contiene NaN ni Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of container.querySelectorAll("path")) {
          const d = el.getAttribute("d") ?? "";
          expect(d).not.toMatch(/NaN|Infinity/);
        }
        for (const el of container.querySelectorAll("polygon")) {
          const pts = el.getAttribute("points") ?? "";
          expect(pts).not.toMatch(/NaN|Infinity/);
        }
        cleanup();
      }
    }
  });
});
