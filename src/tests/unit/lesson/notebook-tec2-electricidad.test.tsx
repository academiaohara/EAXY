import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L31, { checkLedConfig, ledCurrentMa } from "@/components/lesson/notebook/tec2/L31Magnitudes";
import L32, { checkOhmBench, ohmCurrent } from "@/components/lesson/notebook/tec2/L32LeyOhm";
import L33, { checkHomeEnergy, dailyCostEur, dailyEnergyKwh } from "@/components/lesson/notebook/tec2/L33PotenciaEnergia";
import L34, { checkSeriesCircuit, seriesMetrics } from "@/components/lesson/notebook/tec2/L34Serie";
import L35, { checkParallelCircuit, parallelMetrics } from "@/components/lesson/notebook/tec2/L35Paralelo";
import L36, { checkMixedCircuit, mixedMetrics } from "@/components/lesson/notebook/tec2/L36Mixtos";
import L37, { checkMultimeterSetup } from "@/components/lesson/notebook/tec2/L37EsquemasPolimetro";
import L38, { checkSafetyPanel } from "@/components/lesson/notebook/tec2/L38SeguridadElectrica";
import { LESSON_NOTEBOOKS, notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tec2-31", L31, 4],
  ["tec2-32", L32, 4],
  ["tec2-33", L33, 4],
  ["tec2-34", L34, 4],
  ["tec2-35", L35, 4],
  ["tec2-36", L36, 4],
  ["tec2-37", L37, 4],
  ["tec2-38", L38, 4],
] as const;

const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Tecnología 2.º ESO; 05 Electricidad", () => {
  it("las ocho lecciones del tema abren su libreta y están registradas", () => {
    expect(notebookTopicForLesson("magnitudes-electricas-2eso")).toBe("tec2-31");
    expect(notebookTopicForLesson("ley-ohm-2eso")).toBe("tec2-32");
    expect(notebookTopicForLesson("potencia-energia-electrica-2eso")).toBe("tec2-33");
    expect(notebookTopicForLesson("circuitos-serie-2eso")).toBe("tec2-34");
    expect(notebookTopicForLesson("circuitos-paralelo-2eso")).toBe("tec2-35");
    expect(notebookTopicForLesson("circuitos-mixtos-2eso")).toBe("tec2-36");
    expect(notebookTopicForLesson("esquemas-polimetro-2eso")).toBe("tec2-37");
    expect(notebookTopicForLesson("simulacion-seguridad-electrica-2eso")).toBe("tec2-38");
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cálculos del tema", () => {
    expect(ledCurrentMa(1)).toBe(20);
    expect(ohmCurrent(1, 1)).toBe(2);
    expect(ohmCurrent(2, 2)).toBe(2);
    expect(dailyEnergyKwh(1, 1, true)).toBe(2.2);
    expect(dailyCostEur(1, 1, true)).toBe(0.33);
    expect(seriesMetrics(2, 2)).toMatchObject({ req: 60, i: 0.2, v1: 6, v2: 6 });
    expect(parallelMetrics(1, 3)).toMatchObject({ i1: 2, i2: 1, iTotal: 3, req: 4, tripped: false });
    expect(mixedMetrics(1, 1, 1)).toMatchObject({ rPar: 3, req: 7, iTotal: 2 });
  });

  it("los retos del tema", () => {
    expect(checkLedConfig(1, 1, true).ok).toBe(true);
    expect(checkLedConfig(0, 1, true).message).toMatch(/CC/);
    expect(checkLedConfig(1, 0, true).message).toMatch(/60 mA/);

    expect(checkOhmBench(0, 0).ok).toBe(true);
    expect(checkOhmBench(1, 1).ok).toBe(true);
    expect(checkOhmBench(2, 2).ok).toBe(true);
    expect(checkOhmBench(0, 3).ok).toBe(false);

    expect(checkHomeEnergy(1, 1, true).ok).toBe(true);
    expect(checkHomeEnergy(1, 0, true).ok).toBe(true);
    expect(checkHomeEnergy(0, 1, true).message).toMatch(/LED/);
    expect(checkHomeEnergy(1, 2, true).message).toMatch(/0,45 €/);

    expect(checkSeriesCircuit(2, 2).ok).toBe(true);
    expect(checkSeriesCircuit(1, 3).message).toMatch(/V₂/);

    expect(checkParallelCircuit(1, 3).ok).toBe(true);
    expect(checkParallelCircuit(2, 2).ok).toBe(true);
    expect(checkParallelCircuit(0, 0).message).toMatch(/magnetotérmico/);

    expect(checkMixedCircuit(1, 1, 1).ok).toBe(true);
    expect(checkMixedCircuit(2, 0, 0).ok).toBe(true);
    expect(checkMixedCircuit(1, 0, 2).ok).toBe(true);
    expect(checkMixedCircuit(0, 2, 2).ok).toBe(false);

    expect(checkMultimeterSetup(true, true, true, true).ok).toBe(true);
    expect(checkMultimeterSetup(true, false, true, true).message).toMatch(/serie/);

    expect(checkSafetyPanel(1, true, true, true).ok).toBe(true);
    expect(checkSafetyPanel(0, true, true, true).message).toMatch(/10 A/);
    expect(checkSafetyPanel(2, true, true, true).message).toMatch(/16 A/);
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

  it("ningún reto se aprueba sin mover el dibujo, ni usa textbox, ni genera NaN en SVG", () => {
    for (const [id, Lesson, pages] of LESSONS) {
      openAt(id, pages - 1);
      const { container } = render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      for (const el of container.querySelectorAll("svg *")) {
        for (const attr of Array.from(el.attributes)) {
          expect(attr.value).not.toMatch(/NaN|Infinity/);
        }
      }
      expect(check()).toBe("false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando sus controles SVG interactivos", () => {
    // L31
    openAt("tec2-31", 3);
    render(<L31 />);
    fireEvent.click(control(/Cambiar fuente/));
    fireEvent.click(control(/Cambiar resistencia/));
    fireEvent.click(control(/Cambiar conversión/));
    expect(check()).toBe("true");
    cleanup();

    // L32 (initial 6V / 24Ω -> click resistance once -> 3Ω -> 6/3 = 2 A)
    openAt("tec2-32", 3);
    render(<L32 />);
    fireEvent.click(control(/Cambiar resistencia/));
    expect(check()).toBe("true");
    cleanup();

    // L33 (initial 60W, 4h -> LED, 1h)
    openAt("tec2-33", 3);
    render(<L33 />);
    fireEvent.click(control(/Cambiar tipo de bombilla/));
    fireEvent.click(control(/Cambiar horas de calefactor/));
    expect(check()).toBe("true");
    cleanup();

    // L34 (initial 10Ω, 10Ω -> 30Ω, 30Ω)
    openAt("tec2-34", 3);
    render(<L34 />);
    fireEvent.click(control(/Cambiar R1/));
    fireEvent.click(control(/Cambiar R1/));
    fireEvent.click(control(/Cambiar R2/));
    fireEvent.click(control(/Cambiar R2/));
    expect(check()).toBe("true");
    cleanup();

    // L35 (initial 4Ω, 4Ω -> 8Ω, 8Ω)
    openAt("tec2-35", 3);
    render(<L35 />);
    fireEvent.click(control(/Cambiar resistencia rama 1/));
    fireEvent.click(control(/Cambiar resistencia rama 1/));
    fireEvent.click(control(/Cambiar resistencia rama 2/));
    fireEvent.click(control(/Cambiar resistencia rama 2/));
    expect(check()).toBe("true");
    cleanup();

    // L36 (initial 2Ω, 12Ω, 12Ω -> 4Ω, 6Ω, 6Ω)
    openAt("tec2-36", 3);
    render(<L36 />);
    fireEvent.click(control(/Cambiar R1 serie/));
    fireEvent.click(control(/Cambiar R2 paralelo/));
    fireEvent.click(control(/Cambiar R2 paralelo/));
    fireEvent.click(control(/Cambiar R3 paralelo/));
    fireEvent.click(control(/Cambiar R3 paralelo/));
    expect(check()).toBe("true");
    cleanup();

    // L37
    openAt("tec2-37", 3);
    render(<L37 />);
    fireEvent.click(control(/Cambiar conexión del voltímetro/));
    fireEvent.click(control(/Cambiar conexión del amperímetro/));
    fireEvent.click(control(/Cambiar estado de alimentación/));
    fireEvent.click(control(/Cambiar escala inicial/));
    expect(check()).toBe("true");
    cleanup();

    // L38
    openAt("tec2-38", 3);
    render(<L38 />);
    fireEvent.click(control(/Cambiar magnetotérmico PIA/));
    fireEvent.click(control(/Activar o desactivar interruptor diferencial/));
    fireEvent.click(control(/Cortar o mantener tensión/));
    fireEvent.click(control(/Verificar manos secas/));
    expect(check()).toBe("true");
    cleanup();
  });
});
