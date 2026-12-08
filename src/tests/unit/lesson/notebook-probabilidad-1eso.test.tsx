import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N67, { checkScale, ITEMS } from "@/components/lesson/notebook/naturales-1eso/N67Aleatorio";
import N68, { checkPairs } from "@/components/lesson/notebook/naturales-1eso/N68EspacioMuestral";
import N69, { checkSum } from "@/components/lesson/notebook/naturales-1eso/N69Sucesos";
import N70, { BOMBO, checkCoins } from "@/components/lesson/notebook/naturales-1eso/N70Frecuencias";
import N71, { checkBag } from "@/components/lesson/notebook/naturales-1eso/N71Laplace";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Probabilidad", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["experimento-aleatorio-determinista", "espacio-muestral", "sucesos-seguro-imposible", "frecuencias", "laplace"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`probabilidad-${s}`)).toBe(`n1e-${67 + i}`));
  });

  it("la escala de probabilidad", () => {
    expect(checkScale(ITEMS.map((it) => it.slot)).ok).toBe(true);
    expect(checkScale([2, 2, 4, 1, 3]).message).toMatch(/imposible/);
  });

  it("espacio muestral y sucesos", () => {
    const pairs = Array.from({ length: 9 }, (_, k) => Math.floor(k / 3) !== k % 3);
    expect(checkPairs(pairs).ok).toBe(true);
    expect(checkPairs(pairs.map((v, k) => v || k === 4)).message).toMatch(/\(2, 2\)/);
    const sum8 = Array.from({ length: 36 }, (_, k) => Math.floor(k / 6) + (k % 6) + 2 === 8);
    expect(sum8.filter(Boolean)).toHaveLength(5);
    expect(checkSum(sum8).ok).toBe(true);
    expect(checkSum(sum8.map((v, k) => v && k !== 11)).message).toMatch(/faltan/);
  });

  it("frecuencias y Laplace", () => {
    expect(BOMBO.reduce((a, b) => a + b, 0)).toBe(100);
    const side = Array.from({ length: 20 }, (_, i) => (i < 13 ? "X" : "C")) as ("C" | "X")[];
    expect(checkCoins(side).ok).toBe(true);
    expect(checkBag([3, 4, 1]).ok).toBe(true);
    expect(checkBag([6, 8, 2]).ok).toBe(true);
    expect(checkBag([3, 3, 2]).message).toMatch(/P\(azul\) = 3\/8/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-67", N67, 2],
      ["n1e-68", N68, 3],
      ["n1e-69", N69, 2],
      ["n1e-70", N70, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-71", 3);
    render(<N71 />);
    fireEvent.click(screen.getByRole("button", { name: "Meter una roja" }));
    fireEvent.click(screen.getByRole("button", { name: "Meter una roja" }));
    fireEvent.click(screen.getByRole("button", { name: "Meter una azul" }));
    fireEvent.click(screen.getByRole("button", { name: "Meter una azul" }));
    fireEvent.click(screen.getByRole("button", { name: "Meter una azul" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: 3 rojas, 4 azules y 1 verde/)).toBeInTheDocument();
  });
});
