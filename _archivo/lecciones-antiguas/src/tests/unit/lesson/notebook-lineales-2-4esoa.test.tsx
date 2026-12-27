import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A69, { checkPuntoPendiente4Eso } from "@/components/lesson/notebook/eso4a/A69LinealPuntoPendiente";
import A70, { checkModeloMontana4Eso } from "@/components/lesson/notebook/eso4a/A70LinealProblemas";
import A71, { checkFuncionTrozos4Eso } from "@/components/lesson/notebook/eso4a/A71LinealTrozos";
import A72, { checkRepasoLineales4Eso } from "@/components/lesson/notebook/eso4a/A72LinealRepaso";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 09 Funciones lineales (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("lineal-punto-pendiente-4eso")).toBe("n4a-69");
    expect(notebookTopicForLesson("lineal-problemas-4eso")).toBe("n4a-70");
    expect(notebookTopicForLesson("lineal-trozos-4eso")).toBe("n4a-71");
    expect(notebookTopicForLesson("lineal-repaso-4eso")).toBe("n4a-72");
    expect(notebookTopicForLesson("lineal-punto-pendiente-4esob")).toBe("n4a-69");
    expect(notebookTopicForLesson("lineal-problemas-4esob")).toBe("n4a-70");
    expect(notebookTopicForLesson("lineal-trozos-4esob")).toBe("n4a-71");
    expect(notebookTopicForLesson("lineal-repaso-4esob")).toBe("n4a-72");
  });

  it("validador puro A69: recta por (−5, 7) con pendiente −3/5", () => {
    expect(checkPuntoPendiente4Eso(-5, 7, 0, 4).ok).toBe(true);
    expect(checkPuntoPendiente4Eso(-5, 7, 5, 1).ok).toBe(true);
    expect(checkPuntoPendiente4Eso(-2, 3, 0, 4).ok).toBe(false);
    expect(checkPuntoPendiente4Eso(-2, 3, 0, 4).message).toMatch(/\(−5, 7\)/);
    expect(checkPuntoPendiente4Eso(-5, 7, -5, 7).message).toMatch(/Separa/);
    expect(checkPuntoPendiente4Eso(-5, 7, -5, 2).message).toMatch(/vertical/);
    expect(checkPuntoPendiente4Eso(-5, 7, 0, 5).message).toMatch(/−3\/5/);
  });

  it("validador puro A70: modelo lineal de temperatura en la montaña", () => {
    expect(checkModeloMontana4Eso(8, 4, 1800).ok).toBe(true);
    expect(checkModeloMontana4Eso(5, 4, 1800).ok).toBe(false);
    expect(checkModeloMontana4Eso(5, 4, 1800).message).toMatch(/360 m/);
    expect(checkModeloMontana4Eso(8, 7, 1800).message).toMatch(/1 080 m/);
    expect(checkModeloMontana4Eso(8, 4, 1440).message).toMatch(/1 800 m/);
  });

  it("validador puro A71: función a trozos con salto en x = 0 y empalme en x = 3", () => {
    expect(checkFuncionTrozos4Eso(-2, 1, 4, 4).ok).toBe(true);
    expect(checkFuncionTrozos4Eso(1, 1, 4, 4).ok).toBe(false);
    expect(checkFuncionTrozos4Eso(1, 1, 4, 4).message).toMatch(/−2/);
    expect(checkFuncionTrozos4Eso(-2, -1, 4, 4).message).toMatch(/f\(0\) = 0 \+ 1 = 1/);
    expect(checkFuncionTrozos4Eso(-2, 1, 2, 4).message).toMatch(/x = 3/);
    expect(checkFuncionTrozos4Eso(-2, 1, 4, 1).message).toMatch(/empalma con el segundo tramo/);
  });

  it("validador puro A72: recta r por (−2, −5) con m = 2, horizontal 2y − 6 = 0 y corte C(2, 3)", () => {
    expect(checkRepasoLineales4Eso(1, 1, 3, 2, 3).ok).toBe(true);
    expect(checkRepasoLineales4Eso(0, -1, 3, 2, 3).ok).toBe(true);
    expect(checkRepasoLineales4Eso(-2, -5, 3, 2, 3).message).toMatch(/Separa/);
    expect(checkRepasoLineales4Eso(-2, 1, 3, 2, 3).message).toMatch(/vertical/);
    expect(checkRepasoLineales4Eso(2, -1, 3, 2, 3).message).toMatch(/en lugar de 2/);
    expect(checkRepasoLineales4Eso(1, 1, 1, 2, 3).message).toMatch(/y = 3/);
    expect(checkRepasoLineales4Eso(1, 1, 3, 0, 1).message).toMatch(/C\(2, 3\)/);
  });

  it("las cuatro hojas de reto no tienen textbox y suspenden la construcción inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-69", A69],
      ["n4a-70", A70],
      ["n4a-71", A71],
      ["n4a-72", A72],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const btn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(btn).toBeInTheDocument();
      fireEvent.click(btn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las cuatro lecciones renderizan sus tres páginas de teoría con nivel 4.º de ESO A", () => {
    for (const [id, Lesson] of [
      ["n4a-69", A69],
      ["n4a-70", A70],
      ["n4a-71", A71],
      ["n4a-72", A72],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("A69 se resuelve desplazando P a (−5, 7) y H a (0, 4)", () => {
    openAt("n4a-69", 3);
    render(<A69 />);
    const p = screen.getByRole("button", { name: "Punto P" });
    const h = screen.getByRole("button", { name: "Asa de pendiente H" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(p, { key: "ArrowLeft" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(p, { key: "ArrowUp" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(h, { key: "ArrowLeft" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(h, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A70 se resuelve ajustando A, B y C con teclado", () => {
    openAt("n4a-70", 3);
    render(<A70 />);
    const a = screen.getByRole("button", { name: "Punto A en h = 360 m" });
    const b = screen.getByRole("button", { name: "Punto B en h = 1 080 m" });
    const c = screen.getByRole("button", { name: "Punto C en T = 0 °C" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(a, { key: "ArrowUp" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(b, { key: "ArrowDown" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(c, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A71 se resuelve ajustando los cuatro tramos con teclado", () => {
    openAt("n4a-71", 3);
    render(<A71 />);
    const a = screen.getByRole("button", { name: "Altura A del primer tramo (x < 0)" });
    const b = screen.getByRole("button", { name: "Inicio B del tramo central en x = 0" });
    const c = screen.getByRole("button", { name: "Fin C del tramo central en x = 3" });
    const d = screen.getByRole("button", { name: "Altura D del tercer tramo (x ≥ 3)" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(a, { key: "ArrowDown" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(b, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(c, { key: "ArrowUp" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(d, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A72 se resuelve ajustando B, H y el punto de corte C", () => {
    openAt("n4a-72", 3);
    render(<A72 />);
    const b = screen.getByRole("button", { name: "Punto B de la recta r" });
    const h = screen.getByRole("button", { name: "Altura H de la recta horizontal s" });
    const c = screen.getByRole("button", { name: "Punto de corte C" });
    fireEvent.keyDown(b, { key: "ArrowLeft" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(b, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(h, { key: "ArrowUp" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(c, { key: "ArrowRight" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(c, { key: "ArrowUp" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});
