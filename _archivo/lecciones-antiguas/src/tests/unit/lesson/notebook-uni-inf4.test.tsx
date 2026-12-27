import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-inf/D01Tablas";
import D02 from "@/components/lesson/notebook/uni-inf/D02Claves";
import D03 from "@/components/lesson/notebook/uni-inf/D03UnoVarios";
import D04 from "@/components/lesson/notebook/uni-inf/D04VariosVarios";
import D05 from "@/components/lesson/notebook/uni-inf/D05EntidadRelacion";
import D06 from "@/components/lesson/notebook/uni-inf/D06Reglas";
import D07 from "@/components/lesson/notebook/uni-inf/D07Consultas";
import D08 from "@/components/lesson/notebook/uni-inf/D08DisenoCompleto";
import {
  D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS, D06_DOUBTS, D07_DOUBTS, D08_DOUBTS,
} from "@/components/lesson/notebook/uni-inf/tema4-dudas";
import {
  CAMPOS_8, CRIT_PRECIO, CRIT_STOCK, PEDIDOS_2, SOLUCION_1, SOLUCION_3, SOLUCION_4, SOLUCION_5, SOLUCION_8,
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, rechazo2, sale7,
} from "@/components/lesson/notebook/uni-inf/tema4";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-inf/BasesDatosEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf4-01", D01, D01_DOUBTS],
  ["inf4-02", D02, D02_DOUBTS],
  ["inf4-03", D03, D03_DOUBTS],
  ["inf4-04", D04, D04_DOUBTS],
  ["inf4-05", D05, D05_DOUBTS],
  ["inf4-06", D06, D06_DOUBTS],
  ["inf4-07", D07, D07_DOUBTS],
  ["inf4-08", D08, D08_DOUBTS],
] as const;
const RETO = 4;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};

describe("University; Fundamentos de Informática; Tema 4 Bases de datos", () => {
  it("el catálogo abre las ocho libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-4")!;
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(topic.exercises).toBe(EXERCISES.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(5);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(combina(Array(6).fill(3)).filter((f) => checkR1(f).ok)).toEqual([[...SOLUCION_1]]);
    const malas = PEDIDOS_2.flatMap((_, k) => (rechazo2(k) ? [k] : []));
    expect(malas).toEqual([2, 3, 4]);
    const subconjuntos = combina(Array(6).fill(2)).map((b) => b.flatMap((v, k) => (v ? [k] : [])));
    expect(subconjuntos.filter((s) => checkR2(s).ok)).toEqual([malas]);
    const uno = (v: number) => (v ? "n" : "1");
    const claves = ["—", "IdPaís", "IdCiudad", "IdHotel"];
    const tres = combina([2, 2, 2, 2, 4, 4, 4]).map((c) => ({ ext: c.slice(0, 4).map(uno), fk: c.slice(4).map((k) => claves[k]!) }));
    expect(tres.filter((s) => checkR3(s).ok)).toEqual([SOLUCION_3]);
    const campos = ["—", "IdAlumno", "IdAsignatura", "Nota", "Nombre"];
    const cuatro = combina([2, 2, 2, 2, 5, 5, 5]).map((c) => ({ ext: c.slice(0, 4).map(uno), campos: c.slice(4).map((k) => campos[k]!) })).filter((s) => checkR4(s).ok);
    // Los tres campos valen en cualquier orden: 3! = 6.
    expect(cuatro).toHaveLength(6);
    for (const s of cuatro) expect([s.ext, [...s.campos].sort()]).toEqual([SOLUCION_4.ext, [...SOLUCION_4.campos].sort()]);
    const cinco = combina(Array(9).fill(2)).map((c) => ({ ext: c.slice(0, 6).map((v, k) => (v ? (k === 3 ? "m" : "n") : "1")), tabla: c.slice(6).map(Boolean) }));
    expect(cinco.filter((s) => checkR5(s).ok)).toEqual([SOLUCION_5]);
    expect(combina(Array(5).fill(2)).filter((f) => checkR6(f).ok)).toEqual([[1, 1, 1, 1, 1]]);
    const ocho = combina(Array(6).fill(CAMPOS_8.length)).map((c) => c.map((k) => CAMPOS_8[k]!)).filter((f) => checkR8(f).ok);
    expect(ocho).toHaveLength(6);
    expect(ocho).toContainEqual([...SOLUCION_8]);
  });

  it("los criterios de la consulta se dan por buenos justo cuando sacan lo pedido", () => {
    const juguetes = Array.from({ length: 31 }, (_, s) => s * 10).flatMap((stock) => Array.from({ length: 13 }, (_, precio) => ({ stock, precio })));
    const todas = combina([CRIT_STOCK.length, CRIT_PRECIO.length, CRIT_STOCK.length, CRIT_PRECIO.length]);
    for (const r of todas) {
      const sacaLoPedido = juguetes.every((j) => sale7(r, j) === ((j.stock > 100 && j.stock <= 200) || j.precio < 5));
      expect(checkR7(r).ok, String(r)).toBe(sacaLoPedido);
    }
    // «>100 O <=200» (3) lo cumple cualquier stock: junto a <5 equivale a dejarlo en blanco.
    expect(todas.filter((r) => checkR7(r).ok)).toEqual([[0, 1, 2, 0], [2, 0, 0, 1], [2, 0, 3, 1], [3, 1, 2, 0]]);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 5; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        const tab = screen.getAllByRole("button").find((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: `));
        expect(tab).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity|katex-error/);
        cleanup();
      }
    }
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, RETO);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      cleanup();
      localStorage.clear();
    }
    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, RETO);
      render(<Lesson />);
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("inf4-01", D01, () => ["Cliente", "Precio", "Fecha", "Teléfono", "Producto", "Enviado"].forEach((c, k) => press(new RegExp(`^${c}: `), SOLUCION_1[k]! + 1)));
    solve("inf4-02", D02, () => [3, 4, 5].forEach((f) => press(new RegExp(`^Fila ${f}, `))));
    solve("inf4-03", D03, () => {
      press(/^Extremo de Ciudades hacia Países: /);
      press(/^Extremo de Hoteles: /);
      press(/^Clave ajena de Ciudades: /);
      press(/^Clave ajena de Hoteles: /, 2);
    });
    solve("inf4-04", D04, () => {
      press(/^Extremo de Matrículas hacia Alumnos: /);
      press(/^Extremo de Matrículas hacia Asignaturas: /);
      [1, 2, 3].forEach((k) => press(new RegExp(`^Campo ${k} de Matrículas: `), k));
    });
    solve("inf4-05", D05, () => {
      press(/^Películas, en «dirige»: /);
      press(/^Películas, en «proyecta»: /);
      press(/^Salas, en «proyecta»: /);
      press(/^Salas, en «tiene»: /);
      press(/^Relación proyecta: /);
    });
    solve("inf4-06", D06, () => [/^Primera relación: /, /^Conectiva: /, /^Segunda relación: /, /^Requerido: /, /^Sin duplicados: /].forEach((n) => press(n)));
    solve("inf4-07", D07, () => {
      press(/^Stock, fila 1: /, 2);
      press(/^Precio, fila 2: /);
    });
    solve("inf4-08", D08, () => {
      press(/^Hueco de Clases: /);
      press(/^Hueco de Reservas, 1: /, 2);
      press(/^Hueco de Reservas, 2: /, 3);
      press(/^Hueco de Reservas, 3: /, 4);
    });
  }, 60_000);

  it("cada problema de diseño lleva su esquema, con una línea por clave ajena", () => {
    EXERCISES.forEach((e, k) => {
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      const { container } = render(<Figure beat={e.steps.length} />);
      const textos = [...container.querySelectorAll("text")].map((t) => t.textContent);
      const ajenas = textos.filter((t) => t === "FK").length;
      expect(textos.filter((t) => t === "n"), e.title).toHaveLength(ajenas);
      expect(textos.filter((t) => t === "1"), e.title).toHaveLength(ajenas);
      // El texto del último paso nombra una relación por cada línea.
      expect(e.steps.at(-1)!.tex!.match(/1:n/g), e.title).toHaveLength(ajenas);
      expect(container.innerHTML).not.toMatch(/NaN|undefined/);
      cleanup();
    });
  });
});
