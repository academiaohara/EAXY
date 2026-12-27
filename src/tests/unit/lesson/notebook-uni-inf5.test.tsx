import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-inf/E01VonNeumann";
import E02 from "@/components/lesson/notebook/uni-inf/E02Procesador";
import E03 from "@/components/lesson/notebook/uni-inf/E03Memoria";
import E04 from "@/components/lesson/notebook/uni-inf/E04Buses";
import E05 from "@/components/lesson/notebook/uni-inf/E05Almacenamiento";
import E06 from "@/components/lesson/notebook/uni-inf/E06Perifericos";
import E07 from "@/components/lesson/notebook/uni-inf/E07Redes";
import E08 from "@/components/lesson/notebook/uni-inf/E08DireccionIp";
import {
  E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS, E07_DOUBTS, E08_DOUBTS,
} from "@/components/lesson/notebook/uni-inf/tema5-dudas";
import {
  APARATOS_6, CAMPOS_8, CLASES_6, DIRS_2, EQUIPOS_7, INICIAL_2, LINEAS_3, OPS_2, PALABRAS_3, PARTES_1, PISTAS_1, SOLUCION_1, SOLUCION_7, SOLUCION_8,
  bytes3, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, ejecuta, ipValida, red,
} from "@/components/lesson/notebook/uni-inf/tema5";
import type { Bit } from "@/components/lesson/notebook/uni-inf/tema1";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-inf/HardwareEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf5-01", E01, E01_DOUBTS],
  ["inf5-02", E02, E02_DOUBTS],
  ["inf5-03", E03, E03_DOUBTS],
  ["inf5-04", E04, E04_DOUBTS],
  ["inf5-05", E05, E05_DOUBTS],
  ["inf5-06", E06, E06_DOUBTS],
  ["inf5-07", E07, E07_DOUBTS],
  ["inf5-08", E08, E08_DOUBTS],
] as const;
const RETO = 4;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, cual = 0) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getAllByRole("button", { name })[cual]!, { key: "Enter" });
};

describe("University; Fundamentos de Informática; Tema 5 Hardware y redes", () => {
  it("el catálogo abre las ocho libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-5")!;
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
    expect(combina(Array(5).fill(6)).map((c) => c.map((k) => PARTES_1[k]!)).filter((h) => checkR1(h).ok)).toEqual([[...SOLUCION_1]]);
    const programas = combina([4, 3, 4, 3, 4, 3]).map((c) => [0, 2, 4].map((k) => ({ op: OPS_2[c[k]!]!, dir: DIRS_2[c[k + 1]!]! })));
    const buenos = programas.filter((p) => checkR2(p).ok);
    // Con A a 0, sumar el 12 vale igual que cargarlo, y da lo mismo restar el 5 antes o después.
    expect(buenos.map((p) => p.map((i) => `${i.op} ${i.dir}`).join("; ")).sort()).toEqual(["CARGA 4; RESTA 5; GUARDA 6", "RESTA 5; SUMA 4; GUARDA 6", "SUMA 4; RESTA 5; GUARDA 6"]);
    for (const p of buenos) expect(ejecuta(p).mem[6]).toBe(7);
    expect(ejecuta(INICIAL_2).a).toBe(12);
    const tres = LINEAS_3.flatMap((lineas) => PALABRAS_3.map((palabra) => ({ lineas, palabra }))).filter((s) => checkR3(s).ok);
    expect(tres).toEqual([{ lineas: 11, palabra: 16 }]);
    expect(bytes3(tres[0]!)).toBe(4096);
    const cuatro = combina(Array(8).fill(2)).filter((b) => checkR4({ dir: b.slice(0, 3) as Bit[], dato: b.slice(3, 7) as Bit[], orden: b[7] ? "escribir" : "leer" }).ok);
    expect(cuatro).toEqual([[1, 1, 0, 1, 1, 0, 1, 1]]);
    const ordenes = combina(Array(5).fill(5)).filter((o) => new Set(o).size === 5);
    const borras = combina(Array(5).fill(2)).map((b) => b.map(Boolean));
    const cinco = ordenes.flatMap((orden) => borras.map((borra) => ({ orden, borra }))).filter((s) => checkR5(s).ok);
    expect(cinco).toEqual([{ orden: [0, 1, 2, 3, 4], borra: [true, true, true, false, false] }]);
    const clases = APARATOS_6.map((a) => a.c as string);
    expect(checkR6(clases).ok).toBe(true);
    clases.forEach((_, k) => CLASES_6.filter((c) => c !== clases[k]).forEach((c) => expect(checkR6(clases.map((v, i) => (i === k ? c : v))).ok).toBe(false)));
    expect(combina([4, 4, 4]).map((c) => c.map((k) => EQUIPOS_7[k]!)).filter((e) => checkR7(e).ok)).toEqual([[...SOLUCION_7]]);
    expect(combina(CAMPOS_8.map((c) => c.v.length)).map((c) => c.map((k, i) => CAMPOS_8[i]!.v[k]!)).filter((c) => checkR8(c).ok)).toEqual([[...SOLUCION_8]]);
  });

  it("las direcciones de los ejercicios son lo que dicen", () => {
    expect(["156.35.14.0", "10.0.0.25", "8.8.8.8"].every(ipValida)).toBe(true);
    expect(["168.192.0.259", "192.168.1", "192.168.1.1.5"].some(ipValida)).toBe(false);
    expect(red("192.168.5.77", "255.255.255.0")).toBe("192.168.5.0");
    expect(red("10.0.3.15", "255.255.255.0")).not.toBe(red("10.0.7.20", "255.255.255.0"));
    expect(red("10.0.3.15", "255.255.0.0")).toBe(red("10.0.7.20", "255.255.0.0"));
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
    solve("inf5-01", E01, () => PISTAS_1.forEach((p, k) => press(new RegExp(`^Hueco «${p}»`), PARTES_1.indexOf(SOLUCION_1[k]!))));
    solve("inf5-02", E02, () => {
      press(/^Orden 2: /, 2);
      press(/^Posición de la orden 2: /);
      press(/^Orden 3: /, 3);
      press(/^Posición de la orden 3: /, 2);
    });
    solve("inf5-03", E03, () => {
      press(/^Líneas de dirección: /, 3);
      press(/^Bits de cada palabra: /);
    });
    solve("inf5-04", E04, () => {
      // Dirección 110 y dato 1101: los pesos 4, 2 y 1 salen en las dos filas de bits.
      press(/de peso 4: /, 1, 0);
      press(/de peso 2: /, 1, 0);
      press(/de peso 8: /);
      press(/de peso 4: /, 1, 1);
      press(/de peso 1: /, 1, 1);
      press(/^Orden: /);
    });
    solve("inf5-05", E05, () => {
      [1, 2, 3, 4, 1, 3, 2].forEach((k) => press(new RegExp(`^Intercambiar las filas ${k} y ${k + 1}`)));
      ["Registros", "Caché", "RAM"].forEach((m) => press(new RegExp(`^${m}, al apagar: `)));
    });
    solve("inf5-06", E06, () => APARATOS_6.forEach((a) => press(new RegExp(`^${a.n}: `), CLASES_6.indexOf(a.c))));
    solve("inf5-07", E07, () => ["la sala 1", "la sala 2", "salida"].forEach((s, k) => press(new RegExp(`^Aparato de ${s}: `), (EQUIPOS_7 as readonly string[]).indexOf(SOLUCION_7[k]!))));
    solve("inf5-08", E08, () => CAMPOS_8.forEach((c, k) => press(new RegExp(`^${c.n}: `), (c.v as readonly string[]).indexOf(SOLUCION_8[k]!))));
  }, 60_000);

  it("solo lleva dibujo el ejercicio que lo pide", () => {
    EXERCISES.forEach((e, k) => {
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      const { container } = render(<Figure beat={e.steps.length} />);
      expect(container.innerHTML).not.toMatch(/NaN|undefined/);
      cleanup();
    });
  });
});
