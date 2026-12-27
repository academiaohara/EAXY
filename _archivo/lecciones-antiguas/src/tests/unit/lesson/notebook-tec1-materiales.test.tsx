import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L15 from "@/components/lesson/notebook/tec1/L15MateriasPrimas";
import L16, { checkLimit, loaded, residual } from "@/components/lesson/notebook/tec1/L16Propiedades";
import L17, { checkPlywood } from "@/components/lesson/notebook/tec1/L17Madera";
import L18, { checkBronze, tinShare } from "@/components/lesson/notebook/tec1/L18Metales";
import L19 from "@/components/lesson/notebook/tec1/L19Plasticos";
import L20, { checkConcrete } from "@/components/lesson/notebook/tec1/L20Petreos";
import L21 from "@/components/lesson/notebook/tec1/L21Seleccion";
import L22, { START, checkWorkshop } from "@/components/lesson/notebook/tec1/L22Taller";
import L23 from "@/components/lesson/notebook/tec1/L23Reciclaje";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec1-15", L15, 3],
  ["tec1-16", L16, 3],
  ["tec1-17", L17, 3],
  ["tec1-18", L18, 3],
  ["tec1-19", L19, 3],
  ["tec1-20", L20, 3],
  ["tec1-21", L21, 2],
  ["tec1-22", L22, 3],
  ["tec1-23", L23, 3],
] as const;
const WITH_RETO = [
  ["tec1-16", L16],
  ["tec1-17", L17],
  ["tec1-18", L18],
  ["tec1-20", L20],
  ["tec1-22", L22],
] as const;
const EXPLAIN_ONLY = [
  ["tec1-15", L15, 3],
  ["tec1-19", L19, 3],
  ["tec1-21", L21, 2],
  ["tec1-23", L23, 3],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 03 Materiales de uso técnico", () => {
  it("las nueve lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("materias-primas-materiales")).toBe("tec1-15");
    expect(notebookTopicForLesson("propiedades-materiales")).toBe("tec1-16");
    expect(notebookTopicForLesson("madera-derivados")).toBe("tec1-17");
    expect(notebookTopicForLesson("metales-aleaciones-basico")).toBe("tec1-18");
    expect(notebookTopicForLesson("plasticos-basico")).toBe("tec1-19");
    expect(notebookTopicForLesson("textiles-petreos-ceramicos")).toBe("tec1-20");
    expect(notebookTopicForLesson("seleccion-materiales-aplicacion")).toBe("tec1-21");
    expect(notebookTopicForLesson("herramientas-seguridad-taller")).toBe("tec1-22");
    expect(notebookTopicForLesson("reciclaje-residuos-materiales")).toBe("tec1-23");
  });

  it("cálculos del tema", () => {
    expect(loaded(6)).toBe(64);
    expect(residual(6)).toBe(0);
    expect(residual(8)).toBe(6);
    expect(tinShare(450, 50)).toBe(10);
    expect(tinShare(0, 0)).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkLimit(6).ok).toBe(true);
    expect(checkLimit(4).message).toMatch(/todavía aguanta/);
    expect(checkLimit(8).message).toMatch(/6 mm más larga/);
    expect(checkPlywood([0, 1, 0, 1, 0]).ok).toBe(true);
    expect(checkPlywood([0, 0, 1, 0, 1]).message).toMatch(/chapas 1 y 2/);
    expect(checkPlywood([1, 0, 1, 0, 1]).message).toMatch(/caras/);
    expect(checkBronze(450, 50).ok).toBe(true);
    expect(checkBronze(400, 100).message).toMatch(/el 20 %/);
    expect(checkBronze(450, 25).message).toMatch(/475 g/);
    expect(checkConcrete(4, 6).ok).toBe(true);
    expect(checkConcrete(4, 0).message).toMatch(/mortero/);
    expect(checkConcrete(4, 3).message).toMatch(/hay 3/);
    expect(checkWorkshop([0, 0, 0, 0, 0, 0]).ok).toBe(true);
    expect(checkWorkshop(START).message).toMatch(/Quedan 4/);
    expect(checkWorkshop([0, 0, 0, 0, 0, 1]).message).toMatch(/Queda una/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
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

  it("las lecciones de explicación no llevan reto", () => {
    for (const [id, Lesson, pages] of EXPLAIN_ONLY) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of WITH_RETO) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec1-16", 2);
    render(<L16 />);
    press(control(/^carga: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-17", 2);
    render(<L17 />);
    press(control(/^chapa 2: /), "Enter");
    press(control(/^chapa 4: /), " ");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-18", 2);
    render(<L18 />);
    press(control(/^cobre: /), "ArrowRight", 18);
    press(control(/^estaño: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-20", 2);
    render(<L20 />);
    press(control(/^arena: /), "ArrowRight", 4);
    press(control(/^grava: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-22", 2);
    render(<L22 />);
    for (const name of [/^gafas: /, /^pieza: /, /^cúter: /, /^cable del taladro: /]) press(control(name), "Enter");
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson] of WITH_RETO) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryByRole("textbox")).toBeNull();
      cleanup();
    }
  });

  it("las exploraciones interactivas de L18, L19 y L21 responden y actualizan su estado", () => {
    openAt("tec1-18", 0);
    render(<L18 />);
    const magBtn = control(/electroimán separador/);
    expect(magBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(magBtn);
    expect(magBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Piezas en reposo")).toBeInTheDocument();
    cleanup();

    openAt("tec1-19", 2);
    render(<L19 />);
    const heatBtn = control(/Calentar o enfriar la cámara térmica/);
    expect(heatBtn).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(heatBtn);
    expect(heatBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText("Sólido a 20 °C")).toBeInTheDocument();
    cleanup();

    openAt("tec1-21", 1);
    render(<L21 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const steelHandle = control(/Mango conductor/);
    fireEvent.click(steelHandle);
    expect(steelHandle).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Mango acero/)).toBeInTheDocument();
  });

  it("ningún path ni polygon del Tema 03 contiene NaN ni Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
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
