import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkStand, standHeight, standMass, tipsOver } from "@/components/lesson/notebook/tec3/L01Especificaciones";
import L02, { beamMass, checkBeam, realLoad, simLoad } from "@/components/lesson/notebook/tec3/L02Simulacion";
import L03, { checkPlan, planEnd, planProblems } from "@/components/lesson/notebook/tec3/L03Recursos";
import L04, { assemble, checkCuts, pieces } from "@/components/lesson/notebook/tec3/L04Documentacion";
import L05, { checkLamp, lampTest, passed } from "@/components/lesson/notebook/tec3/L05Evaluacion";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import solutions from "@/components/lesson/notebook/solutions.json";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec3-01", L01, 4],
  ["tec3-02", L02, 5],
  ["tec3-03", L03, 4],
  ["tec3-04", L04, 5],
  ["tec3-05", L05, 5],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 3.º ESO; 01 Desarrollo de proyectos tecnológicos", () => {
  it("las cinco lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("especificaciones-tecnicas-3eso")).toBe("tec3-01");
    expect(notebookTopicForLesson("simulacion-digital-soluciones-3eso")).toBe("tec3-02");
    expect(notebookTopicForLesson("gestion-recursos-costes-3eso")).toBe("tec3-03");
    expect(notebookTopicForLesson("documentacion-tecnica-3eso")).toBe("tec3-04");
    expect(notebookTopicForLesson("difusion-evaluacion-proyecto-3eso")).toBe("tec3-05");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("simulaciones del tema", () => {
    const stand = { base: 1, tramos: ["p", "p", "p"] as ("p" | "a")[] };
    expect(standHeight(stand)).toBe(210);
    expect(standMass(stand)).toBe(460);
    expect(tipsOver(stand)).toBe(false);
    expect(tipsOver({ base: 0, tramos: ["p", "p", "p"] })).toBe(true);

    expect(simLoad({ mat: 0, sec: 1, canto: true })).toBe(1422);
    expect(simLoad({ mat: 0, sec: 1, canto: false })).toBe(356);
    expect(realLoad({ mat: 0, sec: 1, canto: true })).toBe(1138);
    expect(beamMass({ mat: 0, sec: 1, canto: true })).toBe(60);
    expect(realLoad({ mat: 1, sec: 0, canto: true })).toBe(960);

    expect(planEnd({ start: [0, 2, 3, 6, 8, 10], lane: [0, 0, 0, 0, 0, 0] })).toBe(11);
    expect(planProblems({ start: [0, 2, 3, 3, 6, 8], lane: [0, 0, 0, 1, 0, 0] })).toEqual([]);
    expect(planProblems({ start: [0, 2, 3, 3, 6, 8], lane: [0, 0, 0, 0, 0, 0] })).toEqual([{ kind: "overlap", a: 2, b: 3, lane: 0 }]);

    expect(pieces([150, 300, 450])).toEqual([150, 150, 150, 150]);
    expect(assemble([120, 300, 420]).closes).toBe(true);

    expect(lampTest({ bulb: 1, shade: 1, base: 2 })).toEqual({ temp: 40, lux: 405, watts: 7, mass: 700, stable: true });
    expect(passed({ bulb: 0, shade: 0, base: 0 })).toBe(2);
  });

  it("los retos se corrigen por condición y admiten varias soluciones", () => {
    expect(checkStand({ base: 1, tramos: ["p", "p", "p"] }).ok).toBe(true);
    expect(checkStand({ base: 1, tramos: ["a", "a", "a", "a"] }).ok).toBe(true);
    expect(checkStand({ base: 1, tramos: ["p", "a", "a", "a"] }).ok).toBe(true);
    expect(checkStand({ base: 0, tramos: ["p", "p", "p"] }).message).toMatch(/vuelca/);
    expect(checkStand({ base: 1, tramos: ["p", "p"] }).message).toMatch(/faltan 30 mm/);
    expect(checkStand({ base: 1, tramos: ["p", "p", "p", "p"] }).message).toMatch(/sobran 50 mm/);
    expect(checkStand({ base: 2, tramos: ["p", "p", "p"] }).message).toMatch(/pesa 740 g/);

    expect(checkBeam({ mat: 0, sec: 1, canto: true }).ok).toBe(true);
    expect(checkBeam({ mat: 1, sec: 1, canto: true }).ok).toBe(true);
    expect(checkBeam({ mat: 1, sec: 0, canto: true }).message).toMatch(/El simulador decía 1067 N/);
    expect(checkBeam({ mat: 0, sec: 1, canto: false }).message).toMatch(/Se rompe a 284 N/);
    expect(checkBeam({ mat: 2, sec: 2, canto: true }).message).toMatch(/pesa 180 g/);

    expect(checkPlan({ start: [0, 2, 3, 3, 6, 8], lane: [0, 0, 0, 1, 0, 0] }).ok).toBe(true);
    expect(checkPlan({ start: [0, 2, 3, 5, 6, 8], lane: [0, 0, 1, 0, 1, 0] }).ok).toBe(true);
    expect(checkPlan({ start: [0, 2, 3, 6, 8, 10], lane: [0, 0, 0, 0, 0, 0] }).message).toMatch(/listo el día 11/);
    expect(checkPlan({ start: [0, 2, 3, 3, 5, 8], lane: [0, 0, 0, 1, 0, 0] }).message).toMatch(/Pintar empieza el día 6, pero Cortar no acaba hasta el día 6/);
    expect(checkPlan({ start: [0, 2, 3, 3, 6, 8], lane: [0, 0, 0, 0, 0, 0] }).message).toMatch(/Ana tiene Cortar y Electrónica a la vez/);

    expect(checkCuts([180, 360, 480]).ok).toBe(true);
    expect(checkCuts([120, 300, 420]).ok).toBe(true);
    expect(checkCuts([150, 300, 450]).message).toMatch(/listones de 150 y 150 mm/);
    expect(checkCuts([100, 300, 450]).message).toMatch(/no cierra/);

    expect(checkLamp({ bulb: 1, shade: 1, base: 2 }).ok).toBe(true);
    expect(checkLamp({ bulb: 2, shade: 2, base: 2 }).ok).toBe(true);
    expect(checkLamp({ bulb: 1, shade: 2, base: 2 }).message).toMatch(/48 °C/);
    expect(checkLamp({ bulb: 2, shade: 1, base: 2 }).message).toMatch(/225 lx/);
    expect(checkLamp({ bulb: 1, shade: 1, base: 1 }).message).toMatch(/pesa 850 g/);
    expect(checkLamp({ bulb: 0, shade: 0, base: 0 }).message).toMatch(/Cumple 2 de 5 \(40 %\)/);
  });

  it("las soluciones de ejemplo pasan el corrector", () => {
    const s = solutions as Record<string, Record<string, unknown>>;
    expect(checkStand(s["tec3-01"] as never).ok).toBe(true);
    expect(checkBeam(s["tec3-02"] as never).ok).toBe(true);
    expect(checkPlan(s["tec3-03"] as never).ok).toBe(true);
    expect(checkCuts((s["tec3-04"] as { cuts: number[] }).cuts).ok).toBe(true);
    expect(checkLamp(s["tec3-05"] as never).ok).toBe(true);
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

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se montan y prueban con el teclado", () => {
    openAt("tec3-01", 3);
    render(<L01 />);
    press(control(/^Base ancha de pino/), "Enter");
    press(control(/^Tramo de pino; añadir/), "Enter");
    expect(check()).toBe("true");
    press(control(/^quitar el tramo 3/), "Enter");
    expect(screen.queryByRole("status")).toBeNull();
    cleanup();

    openAt("tec3-02", 4);
    render(<L02 />);
    press(control("listón: 10 × 40 mm"), "Enter");
    expect(check()).toBe("true");
    press(control(/^sección: 10 × 40 mm, de canto/), "Enter");
    expect(check()).toBe("false");
    cleanup();

    openAt("tec3-03", 3);
    render(<L03 />);
    const elec = control(/^Electrónica: Ana, empieza el día 7/);
    press(elec, "ArrowDown");
    press(control(/^Electrónica: Leo/), "ArrowLeft", 3);
    press(control(/^Pintar: /), "ArrowLeft", 2);
    press(control(/^Montar: /), "ArrowLeft", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-04", 4);
    render(<L04 />);
    press(control("corte 3: 450 mm"), "ArrowRight", 3);
    press(control("corte 2: 300 mm"), "ArrowRight", 6);
    press(control("corte 1: 150 mm"), "ArrowRight", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec3-05", 4);
    render(<L05 />);
    press(control(/^bombilla: /), "Enter");
    press(control(/^pantalla: /), "Enter");
    press(control(/^base: /), "Enter", 2);
    expect(check()).toBe("true");
  });
});
