import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L52, { checkLifespan, perYear } from "@/components/lesson/notebook/tec1/L52Impacto";
import L53 from "@/components/lesson/notebook/tec1/L53Consumo";
import L54, { checkLamp, monthly } from "@/components/lesson/notebook/tec1/L54Ahorro";
import L55, { WASTE, checkBins } from "@/components/lesson/notebook/tec1/L55Residuos";
import L56, { checkCircle, flows } from "@/components/lesson/notebook/tec1/L56Circular";
import L57, { checkRamp, slope } from "@/components/lesson/notebook/tec1/L57Accesibilidad";
import L58 from "@/components/lesson/notebook/tec1/L58ODS";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec1-52", L52, 3],
  ["tec1-53", L53, 3],
  ["tec1-54", L54, 3],
  ["tec1-55", L55, 3],
  ["tec1-56", L56, 3],
  ["tec1-57", L57, 3],
  ["tec1-58", L58, 3],
] as const;
const EXPLAIN_ONLY = [LESSONS[1], LESSONS[6]];
const WITH_RETO = [LESSONS[0], LESSONS[2], LESSONS[3], LESSONS[4], LESSONS[5]];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 1.º ESO; 08 Tecnología sostenible", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("impacto-ambiental-productos-eso")).toBe("tec1-52");
    expect(notebookTopicForLesson("consumo-responsable-eso")).toBe("tec1-53");
    expect(notebookTopicForLesson("ahorro-materiales-energia-eso")).toBe("tec1-54");
    expect(notebookTopicForLesson("residuos-reduccion-clasificacion")).toBe("tec1-55");
    expect(notebookTopicForLesson("reutilizacion-economia-circular-eso")).toBe("tec1-56");
    expect(notebookTopicForLesson("seguridad-salud-accesibilidad-diseno")).toBe("tec1-57");
    expect(notebookTopicForLesson("tecnologia-sostenible-asturias-ods")).toBe("tec1-58");
  });

  it("cálculos del tema", () => {
    expect(perYear(5)).toBe(14);
    expect(perYear(2)).toBe(35);
    expect(monthly(60, 5)).toBe(9);
    expect(monthly(8, 5)).toBeCloseTo(1.2);
    expect(flows(0, 80).landfill).toBe(20);
    expect(flows(50, 60)).toEqual({ reused: 50, recycled: 30, landfill: 20, fresh: 20 });
    expect(slope(5)).toBe(8);
    expect(slope(2)).toBe(20);
  });

  it("los retos del tema", () => {
    expect(checkLifespan(5).ok).toBe(true);
    expect(checkLifespan(2).message).toMatch(/70\s÷\s2\s=\s35\skg/);
    expect(checkLifespan(3).message).toMatch(/70\s÷\s3\s≈\s23,3\skg/);
    expect(checkLifespan(7).message).toMatch(/exactamente 14/);
    expect(checkLamp(2, 5).ok).toBe(true);
    expect(checkLamp(0, 2).message).toMatch(/60\s·\s2\s·\s30\s÷\s1000\s=\s3,6\skWh\sal\smes,\smás/);
    expect(checkLamp(2, 4).message).toMatch(/=\s0,96\skWh\sal\smes,\smenos/);
    expect(checkBins(WASTE.map((w) => w.answer)).ok).toBe(true);
    expect(checkBins([4, 0, 3, 1, -1]).message).toMatch(/Queda.* 1 residuo sin/);
    expect(checkBins([4, 1, 3, 0, 2]).message).toMatch(/^La lata no va al azul/);
    expect(checkBins([4, 0, 3, 1, 1]).message).toMatch(/^El tarro no va al azul/);
    expect(checkCircle(0, 80).ok).toBe(true);
    expect(checkCircle(50, 60).ok).toBe(true);
    expect(checkCircle(0, 20).message).toMatch(/80 kg, más de 20/);
    expect(checkRamp(5).ok).toBe(true);
    expect(checkRamp(2).message).toMatch(/0,40\s÷\s2\s·\s100\s=\s20\s%,\smás\sdel\s8/);
    expect(checkRamp(6).message).toMatch(/≈\s6,7\s%:\scumple,\spero/);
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
    openAt("tec1-52", 2);
    render(<L52 />);
    press(control(/^años de uso: /), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-54", 2);
    render(<L54 />);
    press(control(/^bombilla: /), "Enter", 2);
    press(control(/^horas al día: /), "ArrowRight", 6);
    expect(control("bombilla: LED, 8 W")).toBeTruthy();
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-55", 2);
    render(<L55 />);
    press(control(/^residuo «pila gastada»/), "Enter", 5);
    press(control(/^residuo «lata de refresco»/), "Enter", 1);
    press(control(/^residuo «piel de plátano»/), "Enter", 4);
    press(control(/^residuo «caja de cereales»/), "Enter", 2);
    press(control(/^residuo «tarro de miel»/), "Enter", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-56", 2);
    render(<L56 />);
    press(control(/^reciclar lo tirado: /), "ArrowRight", 6);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec1-57", 2);
    render(<L57 />);
    press(control(/^longitud: /), "ArrowRight", 6);
    expect(check()).toBe("true");
  });

  it("ninguna página de reto contiene campos textbox", () => {
    for (const [id, Lesson] of WITH_RETO) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
    }
  });

  it("las exploraciones interactivas de L53, L54 y L57 responden y actualizan su estado", () => {
    openAt("tec1-53", 1);
    render(<L53 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const obsBtn = screen.getByRole("button", { name: "Alternar entre obsolescencia programada y percibida" });
    expect(obsBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(obsBtn);
    expect(obsBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Viendo: percibida")).toBeTruthy();
    cleanup();

    openAt("tec1-54", 1);
    render(<L54 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const ledBtn = screen.getByRole("button", { name: "Comparar bombilla de 60 W frente a LED de 8 W en el gráfico de energía" });
    expect(ledBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(ledBtn);
    expect(ledBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/40 Wh/)).toBeTruthy();
    cleanup();

    openAt("tec1-57", 1);
    render(<L57 />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const postureBtn = screen.getByRole("button", { name: "Comparar postura correcta frente a postura encorvada" });
    expect(postureBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(postureBtn);
    expect(postureBtn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("cuello forzado")).toBeTruthy();
  });

  it("ningún path ni polygon del Tema 08 contiene NaN ni Infinity", () => {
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
