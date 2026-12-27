import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E13, { checkMarginal } from "@/components/lesson/notebook/derivadas-ccss1/E13AplicacionesEconomicas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Derivadas CCSS I", () => {
  it("las lecciones comunes abren la libreta de 1.º Bachillerato", () => {
    expect(notebookTopicForLesson("tasa-variacion-media-ccss1")).toBe("d1b-01");
    expect(notebookTopicForLesson("regla-cadena-ccss1")).toBe("d1b-07");
    expect(notebookTopicForLesson("recta-tangente-ccss1")).toBe("d1b-11");
    expect(notebookTopicForLesson("optimizacion-ccss1")).toBe("d1b-15");
    expect(notebookTopicForLesson("aplicaciones-economicas-ccss1")).toBe("dcs1-13");
  });

  it("reto: beneficio máximo donde I′ = C′ (x = 20)", () => {
    expect(checkMarginal(20).ok).toBe(true);
    expect(checkMarginal(20).message).toMatch(/300/);
    expect(checkMarginal(12).message).toMatch(/derecha/);
    expect(checkMarginal(25).message).toMatch(/izquierda/);
    expect(checkMarginal(35).message).toMatch(/menos de 0/);
  });

  it("el reto no se aprueba en la posición inicial", () => {
    expect(checkMarginal(8).ok).toBe(false);
  });

  it("el reto se resuelve sin teclear", () => {
    localStorage.setItem(notebookKey("reading:dcs1-13"), JSON.stringify({ page: 4, visited: [4] }));
    render(<E13 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
  });
});
