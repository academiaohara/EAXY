import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/eso4b/B01Intervalos";
import B02 from "@/components/lesson/notebook/eso4b/B02Semirrectas";
import { checkComun, checkIntervalo, contains, inequality, notation } from "@/components/lesson/notebook/eso4b/intervalos";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO B · lecciones gemelas de 4.º A", () => {
  it("las lecciones iguales a las de 4.º A abren la misma libreta", () => {
    const twins: [string, number][] = [
      ["numeros-irracionales", 17],
      ["racionalizar", 23],
      ["notacion-cientifica", 14],
      ["polinomios", 35],
      ["factor-comun", 38],
      ["ecuaciones-segundo-grado-completas", 44],
      ["metodo-reduccion", 53],
      ["inecuaciones", 48],
    ];
    for (const [slug, n] of twins) {
      expect(notebookTopicForLesson(`${slug}-4esob`)).toBe(`n4a-${String(n).padStart(2, "0")}`);
      expect(notebookTopicForLesson(`${slug}-4eso`)).toBe(`n4a-${String(n).padStart(2, "0")}`);
    }
  });
});

describe("4.º ESO B · 01 Números reales: intervalos", () => {
  it("las dos lecciones propias abren su libreta", () => {
    expect(notebookTopicForLesson("intervalos-acotados-4esob")).toBe("n4b-01");
    expect(notebookTopicForLesson("semirrectas-recta-real-4esob")).toBe("n4b-02");
  });

  it("notación, desigualdad y pertenencia", () => {
    expect(notation({ a: -2, b: 3, ca: false, cb: true })).toBe("(−2, 3]");
    expect(notation({ a: 1, b: null, ca: true, cb: true })).toBe("[1, +∞)");
    expect(inequality({ a: null, b: 2, ca: false, cb: false })).toBe("x < 2");
    expect(contains({ a: -2, b: 3, ca: true, cb: false }, 3)).toBe(false);
    expect(contains({ a: -2, b: 3, ca: true, cb: false }, -2)).toBe(true);
  });

  it("validadores de los retos", () => {
    expect(checkIntervalo({ a: -2, b: 3, ca: false, cb: true }).ok).toBe(true);
    expect(checkIntervalo({ a: -2, b: 3, ca: true, cb: true }).message).toMatch(/no entra/);
    expect(checkIntervalo({ a: 3, b: -2, ca: false, cb: true }).message).toMatch(/izquierda/);
    expect(checkComun({ a: 1, b: null, ca: true, cb: false }).ok).toBe(true);
    expect(checkComun({ a: -2, b: null, ca: false, cb: false }).message).toMatch(/extremo izquierdo es 1/);
    expect(checkComun({ a: 1, b: 6, ca: true, cb: true }).message).toMatch(/\+∞/);
  });

  it("las hojas se dibujan y los retos no se aprueban sin tocar el dibujo", () => {
    for (const [id, Lesson] of [
      ["n4b-01", B01],
      ["n4b-02", B02],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO B/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("los retos se resuelven arrastrando extremos y pulsando corchetes", () => {
    const press = (name: string, key: string, n: number) => {
      const h = screen.getByRole("button", { name });
      for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
    };
    const check = () => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
    };

    openAt("n4b-01", 3);
    render(<B01 />);
    press("Extremo izquierdo", "ArrowLeft", 4);
    press("Extremo derecho", "ArrowRight", 4);
    fireEvent.click(screen.getByRole("button", { name: "Abrir o cerrar el extremo izquierdo" }));
    check();

    openAt("n4b-02", 3);
    render(<B02 />);
    press("Extremo izquierdo", "ArrowRight", 4);
    press("Extremo derecho", "ArrowRight", 9);
    expect(screen.getByText("[1, +∞)")).toBeInTheDocument();
    check();
  });
});

describe("4.º ESO B · 03 Ecuaciones, inecuaciones y sistemas: lecciones propias", () => {
  it("abren su libreta y sus retos se corrigen", async () => {
    const { checkSoluciones, checkSistema } = await import("@/components/lesson/notebook/eso4b/ecuaciones");
    expect(notebookTopicForLesson("ecuaciones-factorizadas-4esob")).toBe("n4b-12");
    expect(notebookTopicForLesson("sistemas-inecuaciones-4esob")).toBe("n4b-13");
    expect(checkSoluciones([1, 2, -3]).ok).toBe(true);
    expect(checkSoluciones([1, 3]).message).toMatch(/3 no es solución/);
    expect(checkSoluciones([1]).message).toMatch(/Ruffini/);
    expect(checkSistema({ a: 3, b: 5, ca: false, cb: true }).ok).toBe(true);
    expect(checkSistema({ a: 3, b: 5, ca: true, cb: true }).message).toMatch(/cambia el sentido/);
    expect(checkSistema({ a: 3, b: 5, ca: false, cb: false }).message).toMatch(/el 5 entra/);
  });

  it("las hojas se dibujan y los retos se resuelven manipulando", async () => {
    const { default: B12 } = await import("@/components/lesson/notebook/eso4b/B12EcuacionesFactorizadas");
    const { default: B13 } = await import("@/components/lesson/notebook/eso4b/B13SistemasInecuaciones");
    for (const [id, Lesson] of [
      ["n4b-12", B12],
      ["n4b-13", B13],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
    const check = () => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    openAt("n4b-12", 3);
    render(<B12 />);
    for (const n of ["1", "2", "−3"]) fireEvent.click(screen.getByRole("button", { name: `Número ${n}` }));
    check();

    openAt("n4b-13", 3);
    render(<B13 />);
    const left = screen.getByRole("button", { name: "Extremo izquierdo" });
    for (let i = 0; i < 6; i++) fireEvent.keyDown(left, { key: "ArrowRight" });
    const right = screen.getByRole("button", { name: "Extremo derecho" });
    for (let i = 0; i < 8; i++) fireEvent.keyDown(right, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Abrir o cerrar el extremo izquierdo" }));
    check();
  });
});
