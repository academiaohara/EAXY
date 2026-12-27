import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A97 from "@/components/lesson/notebook/eso4a/A97EstadisticaRamas";
import A98 from "@/components/lesson/notebook/eso4a/A98EstadisticaTablas";
import A99 from "@/components/lesson/notebook/eso4a/A99EstadisticaMedia";
import A100 from "@/components/lesson/notebook/eso4a/A100EstadisticaDispersion";
import A101 from "@/components/lesson/notebook/eso4a/A101EstadisticaCV";
import A102 from "@/components/lesson/notebook/eso4a/A102EstadisticaPosicion";
import A103 from "@/components/lesson/notebook/eso4a/A103EstadisticaCaja";
import A104 from "@/components/lesson/notebook/eso4a/A104EstadisticaRepaso";
import {
  checkBigote,
  checkCuartiles,
  checkCV,
  checkDesviacion,
  checkEquilibrio,
  checkHistograma,
  checkMuestra,
  checkPercentil,
  DATOS_Q,
  ESTATURAS_CLASE,
  freqs,
  NOTAS_A,
  percentile,
} from "@/components/lesson/notebook/eso4a/estadistica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["n4a-97", A97],
  ["n4a-98", A98],
  ["n4a-99", A99],
  ["n4a-100", A100],
  ["n4a-101", A101],
  ["n4a-102", A102],
  ["n4a-103", A103],
  ["n4a-104", A104],
] as const;

describe("4.º ESO A · 13 Estadística", () => {
  it("las ocho lecciones y sus gemelas de 4.º B abren su libreta", () => {
    const names = ["ramas", "tablas", "media", "dispersion", "cv", "posicion", "caja", "repaso"];
    names.forEach((n, i) => {
      expect(notebookTopicForLesson(`estadistica-${n}-4eso`)).toBe(`n4a-${97 + i}`);
      expect(notebookTopicForLesson(`estadistica-${n}-4esob`)).toBe(`n4a-${97 + i}`);
    });
  });

  it("los datos de los retos cumplen lo que dice la teoría", () => {
    expect(freqs()).toEqual([2, 5, 6, 4, 3]);
    expect([25, 50, 75].map((k) => percentile(DATOS_Q, k))).toEqual([4, 7, 9]);
    expect([25, 50, 75].map((k) => percentile(ESTATURAS_CLASE, k))).toEqual([160.5, 165.5, 169.5]);
    expect([25, 50, 60, 75].map((k) => percentile(NOTAS_A, k))).toEqual([22, 25, 27.5, 30]);
  });

  it("validadores puros de los ocho retos", () => {
    expect(checkMuestra([3, 2, 1]).ok).toBe(true);
    expect(checkMuestra([2, 2, 2]).message).toMatch(/clase A/);
    expect(checkMuestra([3, 2, 0]).message).toMatch(/5 alumnos/);

    expect(checkHistograma([2, 5, 6, 4, 3]).ok).toBe(true);
    expect(checkHistograma([2, 4, 6, 4, 3]).message).toMatch(/\[155, 160\)/);

    expect(checkEquilibrio(5).ok).toBe(true);
    expect(checkEquilibrio(3).message).toMatch(/derecha/);

    expect(checkDesviacion([3, 3, 7, 7]).ok).toBe(true);
    expect(checkDesviacion([4, 5, 6, 5]).message).toMatch(/varianza es 0,5/);
    expect(checkDesviacion([4, 4, 4, 4]).message).toMatch(/media es 4/);

    expect(checkCV(6).ok).toBe(true);
    expect(checkCV(10).message).toMatch(/5 %/);

    expect(checkCuartiles(4, 7, 9).ok).toBe(true);
    expect(checkCuartiles(4, 7.5, 9).message).toMatch(/^Me/);

    expect(checkBigote(175).ok).toBe(true);
    expect(checkBigote(189).message).toMatch(/183/);
    expect(checkBigote(172).message).toMatch(/más altos/);

    expect(checkPercentil(27.5).ok).toBe(true);
    expect(checkPercentil(27).ok).toBe(false);
  });

  it("las hojas de teoría se dibujan en todos sus pasos", () => {
    for (const [id, Lesson] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("los retos no tienen campos de texto y no se aprueban sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando el dibujo", () => {
    const check = (id: string) => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    const press = (name: string, key: string, n: number) => {
      const h = screen.getByRole("button", { name });
      for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
    };

    openAt("n4a-97", 3);
    render(<A97 />);
    for (const n of [1, 2, 3]) fireEvent.click(screen.getByRole("button", { name: `Alumno ${n} de la clase A` }));
    for (const n of [13, 14]) fireEvent.click(screen.getByRole("button", { name: `Alumno ${n} de la clase B` }));
    fireEvent.click(screen.getByRole("button", { name: "Alumno 21 de la clase C" }));
    check("n4a-97");

    openAt("n4a-98", 3);
    render(<A98 />);
    [1, 4, 5, 3, 2].forEach((n, i) => press(`Altura de la barra [${150 + 5 * i}, ${155 + 5 * i})`, "ArrowUp", n));
    check("n4a-98");

    openAt("n4a-99", 3);
    render(<A99 />);
    press("Apoyo de la regla", "ArrowRight", 4);
    check("n4a-99");

    openAt("n4a-100", 3);
    render(<A100 />);
    press("Dato 1", "ArrowLeft", 1);
    press("Dato 2", "ArrowLeft", 2);
    press("Dato 3", "ArrowRight", 1);
    press("Dato 4", "ArrowRight", 2);
    check("n4a-100");

    openAt("n4a-101", 3);
    render(<A101 />);
    press("Borde x̄ + σ de B", "ArrowLeft", 8);
    check("n4a-101");

    openAt("n4a-102", 3);
    render(<A102 />);
    press("Marcador Q₁", "ArrowRight", 6);
    press("Marcador Me", "ArrowRight", 2);
    press("Marcador Q₃", "ArrowLeft", 8);
    check("n4a-102");

    openAt("n4a-103", 3);
    render(<A103 />);
    press("Final del bigote derecho", "ArrowLeft", 28);
    check("n4a-103");

    openAt("n4a-104", 3);
    render(<A104 />);
    press("Marcador P₆₀", "ArrowRight", 15);
    check("n4a-104");
  });
});
