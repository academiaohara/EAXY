import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L05, { checkJump, photon } from "@/components/lesson/notebook/fq3/L05Modelos";
import L06, { checkIon, notation } from "@/components/lesson/notebook/fq3/L06Iones";
import L07, { checkBoron, meanMass } from "@/components/lesson/notebook/fq3/L07Isotopos";
import L08, { checkShells, layout } from "@/components/lesson/notebook/fq3/L08Capas";
import L09, { checkPlace, kind, valence } from "@/components/lesson/notebook/fq3/L09Tabla";
import { charge, sub, sup } from "@/components/lesson/notebook/fq3/ciencia";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-05", L05],
  ["fq3-06", L06],
  ["fq3-07", L07],
  ["fq3-08", L08],
  ["fq3-09", L09],
] as const;

describe("Física y Química 3.º ESO · 02 El átomo y el sistema periódico", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["modelos-atomicos-bohr", "numero-atomico-masico-iones", "isotopos-masa-atomica", "distribucion-electronica", "tabla-periodica-propiedades"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-0${5 + i}`));
  });

  it("cálculos del tema", () => {
    expect(photon(3, 2)).toBe(1.89);
    expect(photon(4, 2)).toBe(2.55);
    expect(photon(4, 1)).toBe(12.75);
    expect(sup(18)).toBe("¹⁸");
    expect(sub(8)).toBe("₈");
    expect(charge(-2)).toBe("²⁻");
    expect(charge(1)).toBe("⁺");
    expect(charge(0)).toBe("");
    expect(notation(8, 10, 10).text).toBe("¹⁸₈O²⁻");
    expect(notation(11, 12, 11)).toMatchObject({ Z: 11, A: 23, q: 0 });
    expect(meanMass(35, 37, 75)).toBe(35.5);
    expect(meanMass(10, 11, 20)).toBe(10.8);
    expect(layout([2, 8, 5])).toBe("2 – 8 – 5");
    expect(layout([2, 3, 0])).toBe("2 – 3");
    expect(valence(13)).toBe(3);
    expect(valence(1)).toBe(1);
    expect(kind(3, 2)).toBe("metal");
    expect(kind(2, 5)).toBe("no metal");
    expect(kind(4, 7)).toBe("gas noble");
  });

  it("los retos del tema", () => {
    expect(checkJump(2).ok).toBe(true);
    expect(checkJump(4).message).toMatch(/no emite/);
    expect(checkJump(1).message).toMatch(/12,75 eV/);
    expect(checkIon(8, 10, 10).ok).toBe(true);
    expect(checkIon(6, 6, 6).message).toMatch(/carbono/);
    expect(checkIon(8, 8, 10).message).toMatch(/= 16/);
    expect(checkIon(8, 10, 8).message).toMatch(/= 0; tiene que ser −2/);
    expect(checkIon(8, 10, 6).message).toMatch(/= \+2/);
    expect(checkBoron(20).ok).toBe(true);
    expect(checkBoron(60).message).toMatch(/10,4 u.*Sobra/);
    expect(checkBoron(0).message).toMatch(/11 u.*más boro-10/);
    expect(checkShells([2, 8, 5]).ok).toBe(true);
    expect(checkShells([2, 3, 0]).message).toMatch(/5 electrones/);
    expect(checkShells([2, 5, 8]).message).toMatch(/interior no está llena/);
    expect(checkPlace(3, 2).ok).toBe(true);
    expect(checkPlace(1, 0).message).toMatch(/periodo 1.*grupo 1 .*1 electrón/);
    expect(checkPlace(3, 5).message).toMatch(/grupo 16 .*6 electrones/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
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
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });
});
