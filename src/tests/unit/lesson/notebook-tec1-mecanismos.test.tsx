import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L31 from "@/components/lesson/notebook/tec1/L31Maquinas";
import L32, { checkLever, torqueGap } from "@/components/lesson/notebook/tec1/L32Palancas";
import L33, { checkHoist, pull, rope } from "@/components/lesson/notebook/tec1/L33Poleas";
import L34, { checkWinch, crankForce } from "@/components/lesson/notebook/tec1/L34Ruedas";
import L35, { checkGear, drivenSpeed } from "@/components/lesson/notebook/tec1/L35Engranajes";
import L36, { checkReductor, checkTrain, middle, output } from "@/components/lesson/notebook/tec1/L36Transmision";
import L37, { BEST, checkGearing, turns } from "@/components/lesson/notebook/tec1/L37Bicicleta";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-31", L31, 3],
  ["tec1-32", L32, 4],
  ["tec1-33", L33, 3],
  ["tec1-34", L34, 3],
  ["tec1-35", L35, 3],
  ["tec1-36", L36, 3],
  ["tec1-37", L37, 3],
] as const;
/** [id, lección, hoja del reto]. */
const WITH_RETO = [
  ["tec1-32", L32, 3],
  ["tec1-33", L33, 2],
  ["tec1-34", L34, 2],
  ["tec1-35", L35, 2],
  ["tec1-36", L36, 2],
  ["tec1-37", L37, 2],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 05 Mecanismos básicos", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("maquinas-mecanismos-movimientos")).toBe("tec1-31");
    expect(notebookTopicForLesson("palancas-ley-generos")).toBe("tec1-32");
    expect(notebookTopicForLesson("poleas-polipasto-basico")).toBe("tec1-33");
    expect(notebookTopicForLesson("ruedas-ejes-manivelas")).toBe("tec1-34");
    expect(notebookTopicForLesson("engranajes-transmision-giro")).toBe("tec1-35");
    expect(notebookTopicForLesson("relacion-transmision-trenes")).toBe("tec1-36");
    expect(notebookTopicForLesson("mecanismos-cotidianos-bicicleta")).toBe("tec1-37");
  });

  it("cálculos del tema", () => {
    expect(torqueGap(0.5)).toBe(0);
    expect(pull(4)).toBe(50);
    expect(rope(4)).toBe(8);
    expect(crankForce(40)).toBe(10);
    expect(drivenSpeed(36)).toBe(40);
    expect(middle(40)).toBe(400);
    expect(output(40, 40)).toBe(100);
    expect(turns(48, 32)).toBe(1.5);
    expect(BEST).toEqual({ p: 48, s: 32 });
  });

  it("los retos del tema", () => {
    expect(checkLever(0.5).ok).toBe(true);
    expect(checkLever(1).message).toMatch(/Acerca el apoyo/);
    expect(checkLever(0.25).message).toMatch(/de sobra/);
    expect(checkHoist(4).ok).toBe(true);
    expect(checkHoist(3).message).toMatch(/≈\s66,7\skg/);
    expect(checkHoist(5).message).toMatch(/10 m de cuerda/);
    expect(checkWinch(40).ok).toBe(true);
    expect(checkWinch(30).message).toMatch(/≈\s13,3\skg/);
    expect(checkWinch(50).message).toMatch(/más larga/);
    expect(checkGear(36).ok).toBe(true);
    expect(checkGear(24).message).toMatch(/=\s60\srpm:\sdemasiado\srápido/);
    expect(checkGear(48).message).toMatch(/demasiado despacio/);
    expect(checkTrain(40, 40).ok).toBe(true);
    expect(checkTrain(20, 40).message).toMatch(/=\s200\srpm:\sla\ssalida\sva\sdemasiado\srápida/);
    expect(checkTrain(50, 40).message).toMatch(/despacio/);
    expect(checkReductor([6, 48, 18, 36]).ok).toBe(true);
    expect(checkReductor([18, 36, 6, 48]).ok).toBe(true);
    expect(checkReductor([18, 36, 18, 36]).message).toMatch(/400 rpm/);
    expect(checkReductor([12, 36, 18, 36]).message).toMatch(/separadas/);
    expect(checkGearing(48, 32).ok).toBe(true);
    expect(checkGearing(48, 30).message).toMatch(/demasiado dura/);
    expect(checkGearing(38, 26).message).toMatch(/otra combinación/);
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

  it("la lección de máquinas y movimientos es solo de explicación", () => {
    for (let page = 0; page < 3; page += 1) {
      openAt("tec1-31", page);
      render(<L31 />);
      expect(screen.queryByRole("button", { name: "Comprobar construcción" })).toBeNull();
      cleanup();
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, page] of WITH_RETO) {
      openAt(id, page);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    openAt("tec1-32", 3);
    render(<L32 />);
    press(control(/^apoyo: /), "ArrowLeft", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-33", 2);
    render(<L33 />);
    press(control(/^tramos: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-34", 2);
    render(<L34 />);
    press(control(/^manivela: /), "ArrowRight", 5);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-35", 2);
    render(<L35 />);
    fireEvent.click(control(/^Rueda de 36 dientes$/));
    fireEvent.click(control(/^Puesto B: vacío$/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-36", 2);
    render(<L36 />);
    fireEvent.click(control(/^Rueda de 6 dientes$/));
    fireEvent.click(control(/^Puesto A: vacío$/));
    fireEvent.click(control(/^Rueda de 48 dientes$/));
    fireEvent.click(control(/^Puesto B: vacío$/));
    fireEvent.click(control(/^Rueda de 18 dientes$/));
    fireEvent.click(control(/^Puesto C: vacío$/));
    fireEvent.click(control(/^Rueda de 36 dientes$/));
    fireEvent.click(control(/^Puesto D: vacío$/));
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-37", 2);
    render(<L37 />);
    press(control(/^piñón: /), "ArrowRight", 10);
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson, page] of WITH_RETO) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("las exploraciones interactivas de L31, L35 y L37 responden y actualizan su estado", () => {
    openAt("tec1-31", 1);
    render(<L31 />);
    const toggleSim = screen.getByRole("button", { name: "Activar o pausar la simulación de movimientos" });
    expect(toggleSim.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(toggleSim);
    expect(toggleSim.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("Reanudar")).toBeTruthy();
    cleanup();

    openAt("tec1-35", 0);
    render(<L35 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const toggleChain = screen.getByRole("button", { name: "Alternar entre engranaje directo y transmisión por cadena" });
    expect(toggleChain.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggleChain);
    expect(toggleChain.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/con cadena → giran en el mismo sentido/)).toBeTruthy();
    cleanup();

    openAt("tec1-37", 1);
    render(<L37 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const toggleGear = screen.getByRole("button", { name: "Alternar entre desarrollo de llano y desarrollo de cuesta" });
    expect(toggleGear.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggleGear);
    expect(toggleGear.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("plato · 22")).toBeTruthy();
    expect(screen.getByText("piñón · 22")).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 05 contiene NaN ni Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of container.querySelectorAll("path, polygon")) {
          const d = el.getAttribute("d") ?? "";
          const points = el.getAttribute("points") ?? "";
          expect(`${d} ${points}`).not.toMatch(/NaN|Infinity/);
        }
        cleanup();
      }
    }
  });
});
