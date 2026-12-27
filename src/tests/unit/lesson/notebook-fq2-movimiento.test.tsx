import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L25, { checkTrip, trip } from "@/components/lesson/notebook/fq2/L25Referencia";
import L26, { checkRide, speeds } from "@/components/lesson/notebook/fq2/L26Velocidad";
import L27, { checkCar, position } from "@/components/lesson/notebook/fq2/L27MRU";
import L28, { checkWalk, slope } from "@/components/lesson/notebook/fq2/L28GraficasXT";
import L29, { checkMeeting, meeting } from "@/components/lesson/notebook/fq2/L29Encuentro";
import { num } from "@/components/lesson/notebook/fq2/movimiento";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO · 06 El movimiento", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["sistema-referencia-desplazamiento", "velocidad-media", "movimiento-rectilineo-uniforme", "graficas-posicion-tiempo", "problemas-movimiento-encuentro"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-${25 + i}`));
  });

  it("cálculos del tema", () => {
    expect(num(-150)).toBe("−150");
    expect(num(1.5)).toBe("1,5");
    expect(trip(100)).toEqual({ distance: 500, displacement: 100 });
    expect(trip(-200)).toEqual({ distance: 800, displacement: -200 });
    expect(speeds(36, 2)).toEqual({ kmh: 18, ms: 5 });
    expect(position(10, 15, 4)).toBe(70);
    expect(slope(20, 0)).toBe(-2);
    expect(meeting(60)).toEqual({ vb: 5, t: 8, x: 80 });
  });

  it("los retos del tema", () => {
    expect(checkTrip(100).ok).toBe(true);
    expect(checkTrip(300).message).toMatch(/300 m en total/);
    expect(checkRide(2).ok).toBe(true);
    expect(checkRide(3.5).message).toMatch(/≈\s10,3 km\/h/);
    expect(checkRide(1).message).toMatch(/más de 5/);
    expect(checkCar(10, 15).ok).toBe(true);
    expect(checkCar(0, 5).message).toMatch(/Cambia la velocidad/);
    expect(checkCar(20, 15).message).toMatch(/posición inicial/);
    expect(checkWalk(20, 0).ok).toBe(true);
    expect(checkWalk(0, 0).message).toMatch(/empieza en 0 m/);
    expect(checkWalk(20, 40).message).toMatch(/pendiente 2 m\/s/);
    expect(checkMeeting(60).ok).toBe(true);
    expect(checkMeeting(120).message).toMatch(/más deprisa/);
    expect(checkMeeting(0).message).toMatch(/más despacio/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["fq2-25", L25, 3],
      ["fq2-26", L26, 3],
      ["fq2-27", L27, 3],
      ["fq2-28", L28, 4],
      ["fq2-29", L29, 3],
    ] as const) {
      for (let page = 0; page < sheets; page += 1) {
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
    for (const [id, Lesson, page] of [
      ["fq2-25", L25, 2],
      ["fq2-26", L26, 2],
      ["fq2-27", L27, 2],
      ["fq2-28", L28, 3],
      ["fq2-29", L29, 2],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      const feedback = screen.getAllByRole("status").filter(el => el.hasAttribute("data-correct"));
      expect(feedback).toHaveLength(1);
      expect(feedback[0]).toHaveAttribute("data-correct", "false");
      cleanup();
      localStorage.clear();
    }
  });
});
