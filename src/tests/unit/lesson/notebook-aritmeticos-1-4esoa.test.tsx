import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A25ProporcionalidadSimple, {
  INITIAL_PROP_SIMPLE,
  checkProporcionalidadSimple,
} from "@/components/lesson/notebook/eso4a/A25ProporcionalidadSimple";
import A26ProporcionalidadCompuesta, {
  INITIAL_PROP_COMPUESTA,
  checkProporcionalidadCompuesta,
} from "@/components/lesson/notebook/eso4a/A26ProporcionalidadCompuesta";
import A27RepartosProporcionales, {
  INITIAL_REPARTO,
  checkRepartosProporcionales,
} from "@/components/lesson/notebook/eso4a/A27RepartosProporcionales";
import A28MezclasPromedios, {
  INITIAL_MEZCLAS,
  checkMezclasPromedios,
} from "@/components/lesson/notebook/eso4a/A28MezclasPromedios";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 04 Problemas aritméticos (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("proporcionalidad-simple-4eso")).toBe("n4a-25");
    expect(notebookTopicForLesson("proporcionalidad-compuesta-4eso")).toBe("n4a-26");
    expect(notebookTopicForLesson("repartos-proporcionales-4eso")).toBe("n4a-27");
    expect(notebookTopicForLesson("mezclas-promedios-4eso")).toBe("n4a-28");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A25: 10 cajas = 1 500 g -> 3 cajas = 450 g; 5 operarios = 45 min -> 3 operarios = 75 min
    expect(checkProporcionalidadSimple(INITIAL_PROP_SIMPLE.grams3, INITIAL_PROP_SIMPLE.mins3).ok).toBe(false);
    expect(checkProporcionalidadSimple(300, 75).message).toMatch(/450 g/);
    expect(checkProporcionalidadSimple(450, 25).message).toMatch(/más tiempo, no menos/);
    expect(checkProporcionalidadSimple(450, 60).message).toMatch(/75 min/);
    expect(checkProporcionalidadSimple(450, 75).ok).toBe(true);

    // A26: excavadora (1 000 m, 10 h/día -> 8 días; 600 m, 12 h/día -> 4 días)
    expect(
      checkProporcionalidadCompuesta(
        INITIAL_PROP_COMPUESTA.relMeters,
        INITIAL_PROP_COMPUESTA.relHours,
        INITIAL_PROP_COMPUESTA.days,
      ).ok,
    ).toBe(false);
    expect(checkProporcionalidadCompuesta("I", "I", 4).message).toMatch(/Directa/);
    expect(checkProporcionalidadCompuesta("D", "D", 4).message).toMatch(/Inversa/);
    expect(checkProporcionalidadCompuesta("D", "I", 8).message).toMatch(/4 días/);
    expect(checkProporcionalidadCompuesta("D", "I", 4).ok).toBe(true);

    // A27: reparto de 264 € según 2, 3 y 7 días (44 €, 66 €, 154 €)
    expect(checkRepartosProporcionales(INITIAL_REPARTO.cut1, INITIAL_REPARTO.cut2).ok).toBe(false);
    expect(checkRepartosProporcionales(88, 176).message).toMatch(/tres partes iguales/);
    expect(checkRepartosProporcionales(50, 110).message).toMatch(/44 €/);
    expect(checkRepartosProporcionales(44, 100).message).toMatch(/66 €/);
    expect(checkRepartosProporcionales(44, 110).ok).toBe(true);

    // A28: café (12 kg a 12,40 + 8 kg a 7,40 -> 10,40 €/kg) y velocidad media (100 km/h)
    expect(checkMezclasPromedios(INITIAL_MEZCLAS.cafePrice, INITIAL_MEZCLAS.avgSpeed).ok).toBe(false);
    expect(checkMezclasPromedios(9.9, 100).message).toMatch(/media simple/);
    expect(checkMezclasPromedios(10.4, 105).message).toMatch(/media de 90 y 120/);
    expect(checkMezclasPromedios(10.4, 90).message).toMatch(/100 km\/h/);
    expect(checkMezclasPromedios(10.4, 100).ok).toBe(true);
  });

  it("los cuatro retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-25", A25ProporcionalidadSimple],
      ["n4a-26", A26ProporcionalidadCompuesta],
      ["n4a-27", A27RepartosProporcionales],
      ["n4a-28", A28MezclasPromedios],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n4a-25", A25ProporcionalidadSimple],
      ["n4a-26", A26ProporcionalidadCompuesta],
      ["n4a-27", A27RepartosProporcionales],
      ["n4a-28", A28MezclasPromedios],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las hojas de teoría (0 a 2) se dibujan con título y sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-25", A25ProporcionalidadSimple],
      ["n4a-26", A26ProporcionalidadCompuesta],
      ["n4a-27", A27RepartosProporcionales],
      ["n4a-28", A28MezclasPromedios],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });
});
