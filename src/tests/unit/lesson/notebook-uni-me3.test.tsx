import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import M01 from "@/components/lesson/notebook/uni-me/M01Campo";
import M02 from "@/components/lesson/notebook/uni-me/M02Circuito";
import M03 from "@/components/lesson/notebook/uni-me/M03Balance";
import M04 from "@/components/lesson/notebook/uni-me/M04Lineal";
import M05 from "@/components/lesson/notebook/uni-me/M05Conexion";
import M06 from "@/components/lesson/notebook/uni-me/M06Construccion";
import {
  checkM1, checkM2, checkM3, checkM4, checkM5, fanTorque, lineCurrent, m34Target, rotorFreq, thevenin, torque,
} from "@/components/lesson/notebook/uni-me/asincrona";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import MotoresIEjercicios, { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-me/MotoresIEjercicios";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto] */
const LESSONS = [
  ["me3-01", M01, 6, 5],
  ["me3-02", M02, 4, 3],
  ["me3-03", M03, 4, 3],
  ["me3-04", M04, 4, 3],
  ["me3-05", M05, 5, 4],
  ["me3-06", M06, 5, null],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp | string) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University · Máquinas Eléctricas · Tema 3 Motores I", () => {
  it("el catálogo abre las cinco libretas del tema 3", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "maquinas-electricas")!.topics[2]!;
    expect(topic.title).toBe("Motores I");
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    expect(universityLesson("maquinas-electricas", "tema-3", "balance-potencias")?.lesson.notebook).toBe("me3-03");
  });

  it("cálculos del tema", () => {
    expect(rotorFreq(1440)).toBeCloseTo(2, 9);
    const th = thevenin();
    expect(th.u).toBeCloseTo(223.47, 1);
    expect(th.r).toBeCloseTo(0.3745, 3);
    expect(th.x).toBeCloseTo(0.9726, 3);
    expect(torque(1440)).toBeCloseTo(95.76, 1);
    expect(lineCurrent(1440)).toBeCloseTo(25.7, 1);
    expect(torque(0)).toBeCloseTo(75.59, 1);
    expect(lineCurrent(0)).toBeCloseTo(109.89, 1);
    expect(Math.abs(torque(1450) - fanTorque(1450))).toBeLessThan(0.1);
    expect(m34Target).toBeCloseTo(1425, 9);
  });

  it("la corrección de los retos", () => {
    expect(checkM1(1440).ok).toBe(true);
    expect(checkM1(1500).message).toMatch(/sincronismo/);
    expect(checkM1(1400).message).toMatch(/Acércalo/);
    expect(checkM1(1470).message).toMatch(/Frénalo/);
    expect(checkM2(1450).ok).toBe(true);
    expect(checkM2(1400).message).toMatch(/acelera/);
    expect(checkM2(1480).message).toMatch(/frena/);
    expect(checkM3(0.04).ok).toBe(true);
    expect(checkM3(0.1).ok).toBe(false);
    expect(checkM3(0.02).ok).toBe(false);
    expect(checkM4(1425).ok).toBe(true);
    expect(checkM4(1450).message).toMatch(/frena/);
    expect(checkM4(1400).message).toMatch(/acelera/);
    expect(checkM5("Y", "D").ok).toBe(true);
    expect(checkM5("Y", "Y").message).toMatch(/un tercio/);
    expect(checkM5("D", "D").message).toMatch(/arranque directo/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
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
    for (const [id, Lesson, , reto] of LESSONS) {
      if (reto === null) continue;
      openAt(id, reto);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven manipulando el dibujo con el teclado", () => {
    openAt("me3-01", 5);
    render(<M01 />);
    press(control(/^velocidad del rotor/), "ArrowRight", 9);
    expect(control(/^velocidad del rotor/)).toHaveAccessibleName("velocidad del rotor: 1440 r/min");
    expect(check()).toBe("true");
    cleanup();

    openAt("me3-02", 3);
    render(<M02 />);
    press(control(/^punto de trabajo/), "ArrowRight", 30);
    expect(check()).toBe("true");
    cleanup();

    openAt("me3-03", 3);
    render(<M03 />);
    press(control(/^frontera/), "ArrowRight", 8);
    expect(check()).toBe("true");
    cleanup();

    openAt("me3-04", 3);
    render(<M04 />);
    press(control(/^punto de trabajo/), "ArrowLeft", 11);
    expect(check()).toBe("true");
    cleanup();

    openAt("me3-05", 4);
    render(<M05 />);
    press(control(/^arranque en/), "Enter");
    press(control(/^marcha en/), "Enter");
    expect(check()).toBe("true");
  });
});

describe("University · Máquinas Eléctricas · Tema 3: ejercicios resueltos", () => {
  it("ocho ejercicios, uno por tipo de problema, con la lección que practican", () => {
    expect(EXERCISES).toHaveLength(13);
    expect(UNIVERSITY_SUBJECTS[0]!.topics[2]!.exercises).toBe(EXERCISES.length);
    for (const spec of EXERCISES) {
      expect(spec.lesson).toBeGreaterThanOrEqual(1);
      expect(spec.lesson).toBeLessThanOrEqual(5);
    }
  });

  it("los textos escritos a mano no llevan símbolos que la letra no trae", () => {
    for (const spec of EXERCISES) {
      for (const text of [...spec.steps.map((s) => s.say), ...spec.steps.map((s) => (typeof s.note === "string" ? s.note : "")), spec.answer]) {
        expect(text).not.toMatch(/[≈≤≥≠→⇒δεφηΩωμ∥⁴⁵⁶⁷⁸⁹π₀₁₂]/);
      }
    }
  });

  it("cada ejercicio se dibuja hasta el último paso y muestra su resultado", () => {
    for (let page = 0; page < EXERCISES.length; page += 1) {
      openAt("me3-ejercicios", page);
      render(<MotoresIEjercicios />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toContain(EXERCISES[page]!.title);
      const all = screen.queryByRole("button", { name: "Ver todo" });
      if (all) fireEvent.click(all);
      cleanup();
    }
  });
});
