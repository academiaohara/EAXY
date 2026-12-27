import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L14, { buoyFloats, buoyMass, checkBuoy } from "@/components/lesson/notebook/tec2/L14Densidad";
import L15, { checkTensile, stressMPa } from "@/components/lesson/notebook/tec2/L15Traccion";
import L16, { checkWoodCut, cutPieces } from "@/components/lesson/notebook/tec2/L16MaderaDespiece";
import L17, { checkBikeMaterials } from "@/components/lesson/notebook/tec2/L17MetalesPlasticos";
import L18, { DRONE_MATS, checkDroneWeights, droneScore } from "@/components/lesson/notebook/tec2/L18MatrizMaterial";
import L19, { checkWorkshopPlan } from "@/components/lesson/notebook/tec2/L19CorteUnionAcabado";
import L20, { caliperReading, checkCaliper } from "@/components/lesson/notebook/tec2/L20PieDeRey";
import L21, { checkPrintJob, layerCount, printMinutes } from "@/components/lesson/notebook/tec2/L21FabricacionDigital";
import L22, { checkSafetyBins } from "@/components/lesson/notebook/tec2/L22SeguridadReciclaje";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas]. */
const LESSONS = [
  ["tec2-14", L14, 4],
  ["tec2-15", L15, 4],
  ["tec2-16", L16, 4],
  ["tec2-17", L17, 4],
  ["tec2-18", L18, 4],
  ["tec2-19", L19, 4],
  ["tec2-20", L20, 4],
  ["tec2-21", L21, 4],
  ["tec2-22", L22, 4],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 03 Materiales y fabricación", () => {
  it("las nueve lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("propiedades-densidad-materiales-2eso")).toBe("tec2-14");
    expect(notebookTopicForLesson("ensayo-traccion-curva-2eso")).toBe("tec2-15");
    expect(notebookTopicForLesson("madera-tableros-despiece-2eso")).toBe("tec2-16");
    expect(notebookTopicForLesson("metales-plasticos-compuestos-2eso")).toBe("tec2-17");
    expect(notebookTopicForLesson("eleccion-material-matriz-decision-2eso")).toBe("tec2-18");
    expect(notebookTopicForLesson("corte-union-acabado-2eso")).toBe("tec2-19");
    expect(notebookTopicForLesson("medicion-marcado-pie-de-rey-2eso")).toBe("tec2-20");
    expect(notebookTopicForLesson("fabricacion-digital-impresion-3d-2eso")).toBe("tec2-21");
    expect(notebookTopicForLesson("seguridad-reciclaje-taller-2eso")).toBe("tec2-22");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos del tema", () => {
    expect(buoyMass(2, 1)).toBe(100);
    expect(buoyFloats(2)).toBe(true);
    expect(buoyFloats(0)).toBe(false);
    expect(stressMPa(1)).toBe(240);
    expect(cutPieces(0, 3).total).toBe(24);
    expect(droneScore(DRONE_MATS[2].scores, [5, 4, 1])).toBe(4.6);
    expect(caliperReading(23, 4)).toBe(23.4);
    expect(layerCount(1)).toBe(200);
    expect(printMinutes(1, 1)).toBe(36);
  });

  it("los retos del tema", () => {
    expect(checkBuoy(2, 1, true).ok).toBe(true);
    expect(checkBuoy(3, 2, true).ok).toBe(true);
    expect(checkBuoy(0, 0, true).message).toMatch(/se hunde/);
    expect(checkBuoy(2, 2, true).message).toMatch(/120 g/);
    expect(checkBuoy(2, 1, false).message).toMatch(/barniz/);

    expect(checkTensile(2, 1).ok).toBe(true);
    expect(checkTensile(1, 2).ok).toBe(true);
    expect(checkTensile(0, 2).message).toMatch(/frágil/);
    expect(checkTensile(1, 0).message).toMatch(/límite elástico/);

    expect(checkWoodCut(2, 0, true).ok).toBe(true);
    expect(checkWoodCut(0, 0, true).message).toMatch(/humedad/);
    expect(checkWoodCut(2, 0, false).message).toMatch(/3 mm/);

    expect(checkBikeMaterials(true, true, true, true).ok).toBe(true);
    expect(checkBikeMaterials(false, true, true, true).ok).toBe(false);

    expect(checkDroneWeights(5, 4, 1).ok).toBe(true);
    expect(checkDroneWeights(4, 4, 2).message).toMatch(/≥ 5/);
    expect(checkDroneWeights(5, 2, 2).message).toMatch(/suman 9/);

    expect(checkWorkshopPlan(true, true, true, true).ok).toBe(true);
    expect(checkWorkshopPlan(false, true, true, true).ok).toBe(false);

    expect(checkCaliper(23, 4, true).ok).toBe(true);
    expect(checkCaliper(23, 4, false).message).toMatch(/paralaje/);
    expect(checkCaliper(22, 4, true).message).toMatch(/23,4 mm/);

    expect(checkPrintJob(1, 1, true).ok).toBe(true);
    expect(checkPrintJob(2, 2, true).ok).toBe(true);
    expect(checkPrintJob(1, 0, true).message).toMatch(/0 %/);
    expect(checkPrintJob(0, 2, true).message).toMatch(/60 min/);
    expect(checkPrintJob(1, 1, false).message).toMatch(/supervisión/);

    expect(checkSafetyBins(true, true, true, true).ok).toBe(true);
    expect(checkSafetyBins(true, true, true, false).message).toMatch(/punto limpio/);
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
    openAt("tec2-14", 3);
    render(<L14 />);
    press(control(/^material: /), "Enter", 2);
    press(control(/^acabado: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-15", 3);
    render(<L15 />);
    press(control(/^material: /), "Enter", 2);
    press(control(/^sección: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-16", 3);
    render(<L16 />);
    press(control(/^tablero: /), "Enter", 2);
    press(control(/^orientación: /), "Enter");
    press(control(/^corte: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-17", 3);
    render(<L17 />);
    for (const pat of [/^cuadro: /, /^cable: /, /^puños: /, /^botella: /]) press(control(pat), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-18", 3);
    render(<L18 />);
    press(control(/^ligereza: /), "ArrowRight", 3);
    press(control(/^resistencia: /), "ArrowRight", 2);
    press(control(/^coste: /), "ArrowLeft", 3);
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-19", 3);
    render(<L19 />);
    for (const pat of [/^inicio: /, /^corte: /, /^unión: /, /^acabado: /]) press(control(pat), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-20", 3);
    render(<L20 />);
    press(control(/^enteros: /), "ArrowRight", 3);
    press(control(/^décimas: /), "ArrowRight", 4);
    press(control(/^vista: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-21", 3);
    render(<L21 />);
    press(control(/^capa: /), "Enter");
    press(control(/^relleno: /), "Enter");
    press(control(/^seguridad: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("tec2-22", 3);
    render(<L22 />);
    for (const pat of [/^EPI: /, /^cola: /, /^planos: /, /^barniz: /]) press(control(pat), "Enter");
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
