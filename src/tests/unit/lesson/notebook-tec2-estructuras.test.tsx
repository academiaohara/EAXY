import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L23, { checkTieRod, safetyFactor, tieStress } from "@/components/lesson/notebook/tec2/L23EsfuerzosTension";
import L24, { checkShelfFrame, inertiaRatio } from "@/components/lesson/notebook/tec2/L24TriangulacionPerfiles";
import L25, { checkTower, soilPressure } from "@/components/lesson/notebook/tec2/L25EstabilidadCimientos";
import L26, { checkLiftMachine, mechAdvantage, simpleForce } from "@/components/lesson/notebook/tec2/L26MaquinasSimples";
import L27, { checkGearReducer, gearOutput } from "@/components/lesson/notebook/tec2/L27EngranajesPar";
import L28, { checkBeltDrive, drivenRpm } from "@/components/lesson/notebook/tec2/L28PoleasCorreas";
import L29, { checkJack, screwAdvance } from "@/components/lesson/notebook/tec2/L29TransformacionMovimiento";
import L30, { checkWinch, drumTorque, motorTorque } from "@/components/lesson/notebook/tec2/L30Elevador";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec2-23", L23, 4],
  ["tec2-24", L24, 4],
  ["tec2-25", L25, 4],
  ["tec2-26", L26, 4],
  ["tec2-27", L27, 4],
  ["tec2-28", L28, 4],
  ["tec2-29", L29, 4],
  ["tec2-30", L30, 4],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 04 Estructuras y mecanismos", () => {
  it("las ocho lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("esfuerzos-tension-resistencia-2eso")).toBe("tec2-23");
    expect(notebookTopicForLesson("triangulacion-perfiles-refuerzos-2eso")).toBe("tec2-24");
    expect(notebookTopicForLesson("estabilidad-estructuras-2eso")).toBe("tec2-25");
    expect(notebookTopicForLesson("maquinas-simples-ventaja-mecanica-2eso")).toBe("tec2-26");
    expect(notebookTopicForLesson("engranajes-transmision-par-2eso")).toBe("tec2-27");
    expect(notebookTopicForLesson("poleas-correas-2eso")).toBe("tec2-28");
    expect(notebookTopicForLesson("transformacion-movimiento-2eso")).toBe("tec2-29");
    expect(notebookTopicForLesson("elevador-maquina-cotidiana-2eso")).toBe("tec2-30");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos del tema", () => {
    expect(tieStress(1)).toBe(20);
    expect(safetyFactor(1, 1)).toBe(2);
    expect(inertiaRatio(true)).toBe(9);
    expect(soilPressure(1)).toBe(40000);
    expect(mechAdvantage(1, 2)).toBe(4);
    expect(simpleForce(1, 2)).toBe(200);
    expect(gearOutput(10, 40)).toEqual({ i: 4, n2: 300, m2: 8 });
    expect(drivenRpm(2)).toBe(600);
    expect(screwAdvance(1, 2)).toBe(30);
    expect(drumTorque(0)).toBe(20);
    expect(motorTorque(0, 1, 1)).toBe(2);
  });

  it("los retos del tema", () => {
    expect(checkTieRod(1, 1).ok).toBe(true);
    expect(checkTieRod(2, 2).ok).toBe(true);
    expect(checkTieRod(2, 0).message).toMatch(/MPa/);
    expect(checkTieRod(0, 1).message).toMatch(/CS|seguridad/);

    expect(checkShelfFrame(true, true, true).ok).toBe(true);
    expect(checkShelfFrame(false, true, true).message).toMatch(/diagonal/);

    expect(checkTower(true, true, 1).ok).toBe(true);
    expect(checkTower(true, true, 2).ok).toBe(true);
    expect(checkTower(true, true, 0).message).toMatch(/Pa/);

    expect(checkLiftMachine(1, 2).ok).toBe(true);
    expect(checkLiftMachine(2, 2).ok).toBe(true);
    expect(checkLiftMachine(0, 2).message).toMatch(/polea fija/);

    expect(checkGearReducer([10, 40]).ok).toBe(true);
    expect(checkGearReducer([25, 25]).ok).toBe(false);
    expect(checkGearReducer([10, 30]).ok).toBe(false);

    expect(checkBeltDrive(2, true, true).ok).toBe(true);
    expect(checkBeltDrive(1, true, true).message).toMatch(/600 rpm/);
    expect(checkBeltDrive(2, false, true).message).toMatch(/patina/);
    expect(checkBeltDrive(2, true, false).message).toMatch(/abierta/);

    expect(checkJack(2, 1, 2).ok).toBe(true);
    expect(checkJack(2, 2, 1).ok).toBe(true);
    expect(checkJack(0, 1, 2).message).toMatch(/vaivén/);

    expect(checkWinch(0, 1, 1).ok).toBe(true);
    expect(checkWinch(0, 2, 0).ok).toBe(true);
    expect(checkWinch(1, 0, 0).message).toMatch(/N·m/);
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

  it("los retos se resuelven con el teclado", () => {
    openAt("tec2-23", 3);
    render(<L23 />);
    press(control(/^material: /), "Enter");
    press(control(/^sección: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-24", 3);
    render(<L24 />);
    for (const pat of [/^marco: /, /^listón: /, /^esquinas: /]) press(control(pat), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-25", 3);
    render(<L25 />);
    press(control(/^base: /), "Enter");
    press(control(/^lastre: /), "Enter");
    press(control(/^zapata: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-26", 3);
    render(<L26 />);
    press(control(/^máquina: /), "Enter");
    press(control(/^factor: /), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-27", 3);
    render(<L27 />);
    press(control(/rueda de 10 dientes/i), "Enter");
    press(control(/puesto A/i), "Enter");
    press(control(/rueda de 40 dientes/i), "Enter");
    press(control(/puesto B/i), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-28", 3);
    render(<L28 />);
    press(control(/^polea d2: /), "Enter", 2);
    press(control(/^correa: /), "Enter");
    press(control(/^montaje: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-29", 3);
    render(<L29 />);
    press(control(/^mecanismo: /), "Enter", 2);
    press(control(/^paso: /), "Enter");
    press(control(/^vueltas: /), "Enter", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-30", 3);
    render(<L30 />);
    press(control(/^tambor: /), "Enter");
    press(control(/^reductor: /), "Enter");
    press(control(/^rendimiento: /), "Enter");
    expect(check()).toBe("true");
  });

  it("ningún reto usa campos de texto ni valores NaN/Infinity en SVG", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        if (page === pages - 1) expect(screen.queryAllByRole("textbox").length).toBe(0);
        for (const el of container.querySelectorAll("svg *")) {
          for (const attr of el.attributes) {
            expect(attr.value, `${id} p${page} ${attr.name}`).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
      localStorage.clear();
    }
  });
});
