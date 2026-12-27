import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L07, { checkBlockViews, frontProfile, leftProfile } from "@/components/lesson/notebook/tec2/L07Vistas";
import L08, { checkScaleSheet, paperSize } from "@/components/lesson/notebook/tec2/L08AcotacionEscalas";
import L09, { checkPerspective, drawnDepth } from "@/components/lesson/notebook/tec2/L09Perspectivas";
import L10, { checkRoomPlan, realAreaM2 } from "@/components/lesson/notebook/tec2/L10PlanosSimbologia";
import L11, { checkLaserFile, holeCount } from "@/components/lesson/notebook/tec2/L11Cad2d";
import L12, { checkPart3d, partMass, partVolume } from "@/components/lesson/notebook/tec2/L12Modelado3d";
import L13, { checkDrawingSheet, sheetLengthMm } from "@/components/lesson/notebook/tec2/L13Lamina";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec2-07", L07, 4],
  ["tec2-08", L08, 4],
  ["tec2-09", L09, 4],
  ["tec2-10", L10, 4],
  ["tec2-11", L11, 4],
  ["tec2-12", L12, 4],
  ["tec2-13", L13, 4],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 02 Dibujo técnico y diseño digital", () => {
  it("las siete lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("vistas-normalizadas-croquis-2eso")).toBe("tec2-07");
    expect(notebookTopicForLesson("acotacion-escalas-normalizadas-2eso")).toBe("tec2-08");
    expect(notebookTopicForLesson("perspectivas-isometrica-caballera-conica-2eso")).toBe("tec2-09");
    expect(notebookTopicForLesson("interpretacion-planos-simbologia-2eso")).toBe("tec2-10");
    expect(notebookTopicForLesson("cad-2d-diseno-asistido-2eso")).toBe("tec2-11");
    expect(notebookTopicForLesson("modelado-3d-operaciones-2eso")).toBe("tec2-12");
    expect(notebookTopicForLesson("documentacion-grafica-lamina-2eso")).toBe("tec2-13");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos del tema", () => {
    expect(frontProfile([3, 1, 2, 0])).toEqual([3, 1]);
    expect(leftProfile([3, 1, 2, 0])).toEqual([3, 2]);
    expect(paperSize(10)).toEqual({ w: 240, h: 120 });
    expect(drawnDepth(0)).toBe(20);
    expect(realAreaM2(1)).toBe(20);
    expect(holeCount(2)).toBe(12);
    expect(partVolume(2)).toBe(16);
    expect(partMass(1, 2)).toBe(43.2);
    expect(sheetLengthMm(1)).toBe(30);
  });

  it("los retos del tema", () => {
    expect(checkBlockViews([3, 1, 2, 0]).ok).toBe(true);
    expect(checkBlockViews([3, 0, 2, 1]).ok).toBe(true);
    expect(checkBlockViews([1, 1, 1, 1]).ok).toBe(false);

    expect(checkScaleSheet(1, true, true).ok).toBe(true);
    expect(checkScaleSheet(0, true, true).message).toMatch(/se sale del A4/);
    expect(checkScaleSheet(2, true, true).message).toMatch(/más pequeña de lo necesario/);
    expect(checkScaleSheet(1, false, true).message).toMatch(/medida real/);
    expect(checkScaleSheet(1, true, false).message).toMatch(/cruzarse/);

    expect(checkPerspective(1, 0, 1).ok).toBe(true);
    expect(checkPerspective(0, 0, 1).message).toMatch(/isométrica/);
    expect(checkPerspective(1, 0, 0).message).toMatch(/45°/);
    expect(checkPerspective(1, 2, 1).message).toMatch(/0,5/);

    expect(checkRoomPlan(true, true, 1).ok).toBe(true);
    expect(checkRoomPlan(false, true, 1).message).toMatch(/escritorio/);
    expect(checkRoomPlan(true, false, 1).message).toMatch(/tabique interior/);
    expect(checkRoomPlan(true, true, 0).message).toMatch(/20 m²/);

    expect(checkLaserFile(2, true, true, true).ok).toBe(true);
    expect(checkLaserFile(0, true, true, true).message).toMatch(/pide 12/);
    expect(checkLaserFile(2, false, true, true).message).toMatch(/redondeo/);
    expect(checkLaserFile(2, true, false, true).message).toMatch(/capa de cotas/);
    expect(checkLaserFile(2, true, true, false).message).toMatch(/DXF/);

    expect(checkPart3d(1, 2, true).ok).toBe(true);
    expect(checkPart3d(2, 2, true).message).toMatch(/metálica/);
    expect(checkPart3d(0, 2, true).message).toMatch(/supera el límite/);
    expect(checkPart3d(1, 0, true).message).toMatch(/taladro pasante/);
    expect(checkPart3d(1, 2, false).message).toMatch(/aristas vivas/);

    expect(checkDrawingSheet(true, 1, true, true).ok).toBe(true);
    expect(checkDrawingSheet(false, 1, true, true).message).toMatch(/esquina inferior derecha/);
    expect(checkDrawingSheet(true, 0, true, true).message).toMatch(/pide 1:5/);
    expect(checkDrawingSheet(true, 1, false, true).message).toMatch(/cotas ni ejes/);
    expect(checkDrawingSheet(true, 1, true, false).message).toMatch(/lista de piezas/);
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
    openAt("tec2-07", 3);
    render(<L07 />);
    press(control(/^casilla A1: /), "ArrowUp", 2);
    press(control(/^casilla B1: /), "ArrowUp", 1);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-08", 3);
    render(<L08 />);
    press(control(/^escala: /), "Enter");
    press(control(/^cifra: /), "Enter");
    press(control(/^cotas: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-09", 3);
    render(<L09 />);
    press(control(/^sistema: /), "Enter");
    press(control(/^coeficiente: /), "Enter");
    press(control(/^ejes: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-10", 3);
    render(<L10 />);
    press(control(/^puerta: /), "Enter");
    press(control(/^ventana: /), "Enter");
    press(control(/^escala: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-11", 3);
    render(<L11 />);
    press(control(/^matriz: /), "Enter", 2);
    press(control(/^esquinas: /), "Enter");
    press(control(/^capa cotas: /), "Enter");
    press(control(/^formato: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-12", 3);
    render(<L12 />);
    press(control(/^material: /), "Enter");
    press(control(/^vaciado: /), "Enter", 2);
    press(control(/^aristas: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-13", 3);
    render(<L13 />);
    press(control(/^cajetín: /), "Enter");
    press(control(/^escala: /), "Enter");
    press(control(/^cotas y ejes: /), "Enter");
    press(control(/^lista piezas: /), "Enter");
    expect(check()).toBe("true");
  });

  it("ningún reto usa campos de texto (solo manipulación del dibujo)", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox").length).toBe(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("todos los controles interactivos bloquean la navegación del lector", () => {
    const controlsByLesson: Array<[string, (typeof LESSONS)[number][1], number, Array<RegExp | string>]> = [
      ["tec2-07", L07, 3, [/^casilla A1: /, /^casilla A2: /, /^casilla B1: /, /^casilla B2: /]],
      ["tec2-08", L08, 3, [/^escala: /, /^cifra: /, /^cotas: /]],
      ["tec2-09", L09, 3, [/^sistema: /, /^coeficiente: /, /^ejes: /]],
      ["tec2-10", L10, 3, [/^puerta: /, /^ventana: /, /^escala: /]],
      ["tec2-11", L11, 3, [/^matriz: /, /^esquinas: /, /^capa cotas: /, /^formato: /]],
      ["tec2-12", L12, 3, [/^material: /, /^vaciado: /, /^aristas: /]],
      ["tec2-13", L13, 3, [/^cajetín: /, /^escala: /, /^cotas y ejes: /, /^lista piezas: /]],
    ];
    for (const [id, Lesson, page, patterns] of controlsByLesson) {
      openAt(id, page);
      render(<Lesson />);
      for (const pat of patterns) {
        expect(control(pat).getAttribute("data-notebook-interactive")).toBe("true");
      }
      cleanup();
      localStorage.clear();
    }
  });

  it("ningún trazado SVG contiene NaN o Infinity", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      for (let page = 0; page < pages; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of container.querySelectorAll("svg *")) {
          for (const attr of el.attributes) {
            expect(attr.value, `${id} p${page} ${attr.name}`).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
