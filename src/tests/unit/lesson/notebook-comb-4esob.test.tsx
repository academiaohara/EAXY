import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  Cnk,
  V,
  checkApretones,
  checkBancos,
  checkBanderas,
  checkCargos,
  checkMezclas,
  checkPoda,
  checkRegalos,
  checkTabla,
  fact,
} from "@/components/lesson/notebook/eso4b/comb";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["comb-que-es", "B23CombQueEs"],
  ["comb-arbol", "B24CombArbol"],
  ["comb-variaciones-repeticion", "B25CombVariacionesRep"],
  ["comb-variaciones", "B26CombVariaciones"],
  ["comb-permutaciones", "B27CombPermutaciones"],
  ["comb-sin-orden", "B28CombSinOrden"],
  ["comb-combinaciones", "B29CombCombinaciones"],
  ["comb-problemas", "B30CombProblemas"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/eso4b/${file}.tsx`)).default as ComponentType;

const tap = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const press = (name: string, key: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("4.º ESO B · 11 Combinatoria", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-4esob`)).toBe(`n4b-${23 + i}`));
  });

  it("fórmulas y correcciones", () => {
    expect(fact(6)).toBe(720);
    expect(V(9, 5)).toBe(15120);
    expect(Cnk(6, 4)).toBe(15);
    expect(checkTabla(6, 2).ok).toBe(true);
    expect(checkTabla(2, 6).ok).toBe(true);
    expect(checkTabla(3, 4).ok).toBe(false);
    expect(checkPoda(["A-A", "B-B", "C-C", "D-D"]).ok).toBe(true);
    expect(checkPoda(["A-A", "B-B", "C-C"]).message).toMatch(/D campeón/);
    expect(checkPoda(["A-A", "B-B", "C-C", "D-D", "A-B"]).ok).toBe(false);
    expect(checkBanderas(Array.from({ length: 8 }, (_, i) => [i & 4 ? 1 : 0, i & 2 ? 1 : 0, i & 1])).ok).toBe(true);
    expect(checkBanderas(Array.from({ length: 8 }, () => [0, 0, 0])).ok).toBe(false);
    expect(checkCargos([[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]]).ok).toBe(true);
    expect(checkCargos([[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]]).message).toMatch(/misma persona/);
    expect(checkBancos([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).ok).toBe(true);
    expect(checkApretones(["0-1", "0-2"]).ok).toBe(false);
    expect(checkMezclas([[0, 1], [1, 0], [0, 2], [0, 3], [1, 2], [2, 3]]).ok).toBe(false);
    expect(checkMezclas([[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]).ok).toBe(true);
    expect(checkRegalos([6, 5, 4]).ok).toBe(true);
    expect(checkRegalos([6, 6, 6]).message).toMatch(/polos/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const id = `n4b-${23 + i}`;
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(id, page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("los retos se resuelven manipulando el dibujo", async () => {
    const L = "ABCD";
    const solve: Record<string, () => void> = {
      B23CombQueEs: () => {
        press("Esquina de la tabla", "ArrowRight", 3);
        press("Esquina de la tabla", "ArrowDown", 1);
      },
      B24CombArbol: () => {
        for (const p of L) tap(`Rama ${p} campeón, ${p} subcampeón`);
      },
      B25CombVariacionesRep: () => {
        for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if (i & (4 >> j)) tap(`Bandera ${i + 1}, franja ${j + 1}`);
      },
      B26CombVariaciones: () => {
        const target = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
        target.forEach(([d, s], row) => {
          for (let k = 0; k < (d - 0 + 3) % 3; k++) tap(new RegExp(`^Fila ${row + 1}, delegado`));
          for (let k = 0; k < (s - 1 + 3) % 3; k++) tap(new RegExp(`^Fila ${row + 1}, subdelegado`));
        });
      },
      B27CombPermutaciones: () => {
        const swaps: [number, number][][] = [[], [[2, 3]], [[1, 2]], [[1, 3]], [[1, 2], [2, 3]], [[1, 3], [2, 3]]];
        swaps.forEach((list, b) =>
          list.forEach(([x, y]) => {
            tap(new RegExp(`^Banco ${b + 1}, sitio ${x}:`));
            tap(new RegExp(`^Banco ${b + 1}, sitio ${y}:`));
          }),
        );
      },
      B28CombSinOrden: () => {
        const names = ["Ana", "Bea", "Carlos", "Dani", "Eva"];
        for (let a = 0; a < 5; a++)
          for (let b = a + 1; b < 5; b++) {
            tap(names[a]);
            tap(names[b]);
          }
      },
      B29CombCombinaciones: () => {
        const colors = ["rojo", "azul", "amarillo", "verde"];
        const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
        pairs.forEach((p, row) => p.forEach((c) => tap(`Mezcla ${row + 1}, bote ${colors[c]}`)));
      },
      B30CombProblemas: () => {
        tap("Patines, persona 1");
        tap("Chándal, persona 1");
        tap("Chándal, persona 2");
      },
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(`n4b-${23 + i}`, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
