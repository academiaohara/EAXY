import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-inf/F01Funciones";
import F02 from "@/components/lesson/notebook/uni-inf/F02Arranque";
import F03 from "@/components/lesson/notebook/uni-inf/F03Procesos";
import F04 from "@/components/lesson/notebook/uni-inf/F04Usuarios";
import F05 from "@/components/lesson/notebook/uni-inf/F05MemoriaVirtual";
import F06 from "@/components/lesson/notebook/uni-inf/F06Ficheros";
import F07 from "@/components/lesson/notebook/uni-inf/F07Drivers";
import F08 from "@/components/lesson/notebook/uni-inf/F08Comandos";
import F09 from "@/components/lesson/notebook/uni-inf/F09Seguridad";
import {
  F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS, F08_DOUBTS, F09_DOUBTS,
} from "@/components/lesson/notebook/uni-inf/tema6-dudas";
import {
  CLASES_1, CLASES_4, CLASES_9, COMANDOS_8, DRIVERS_7, ENCARGOS_1, ENCARGOS_4, ENCARGOS_9, INICIAL_2, INICIAL_5, PAGINAS_5, PASOS_2, PIEZAS_7,
  PROCESOS_3, SOLUCION_3, SOLUCION_7, TROZOS_6, USADAS_5, absoluta, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, checkR9,
  ejecuta8, mueve5, paginas, reparto, turnos, type Encargo,
} from "@/components/lesson/notebook/uni-inf/tema6";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-inf/SistemasEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf6-01", F01, F01_DOUBTS],
  ["inf6-02", F02, F02_DOUBTS],
  ["inf6-03", F03, F03_DOUBTS],
  ["inf6-04", F04, F04_DOUBTS],
  ["inf6-05", F05, F05_DOUBTS],
  ["inf6-06", F06, F06_DOUBTS],
  ["inf6-07", F07, F07_DOUBTS],
  ["inf6-08", F08, F08_DOUBTS],
  ["inf6-09", F09, F09_DOUBTS],
] as const;
const RETO = 4;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
/** Pulsa la ficha cuyo nombre accesible empieza por ese texto. */
const press = (nombre: string, times = 1) => {
  for (let k = 0; k < times; k += 1) {
    const boton = screen.getAllByRole("button").find((b) => b.getAttribute("aria-label")?.startsWith(nombre));
    expect(boton, nombre).toBeTruthy();
    fireEvent.keyDown(boton!, { key: "Enter" });
  }
};

describe("University; Fundamentos de Informática; Tema 6 Sistemas operativos", () => {
  it("el catálogo abre las nueve libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-6")!;
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(topic.exercises).toBe(EXERCISES.length);
    expect(FIGURES).toHaveLength(EXERCISES.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      for (const page of doubts) expect(page.length).toBeGreaterThan(0);
    }
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    const clasifica = (encargos: readonly Encargo[], clases: readonly string[], corrige: (c: readonly string[]) => { ok: boolean }) => {
      const bien = encargos.map((e) => e.c);
      expect(corrige(bien).ok).toBe(true);
      bien.forEach((_, k) => clases.filter((c) => c !== bien[k]).forEach((c) => expect(corrige(bien.map((v, i) => (i === k ? c : v))).ok).toBe(false)));
    };
    clasifica(ENCARGOS_1, CLASES_1, checkR1);
    clasifica(ENCARGOS_4, CLASES_4, checkR4);
    clasifica(ENCARGOS_9, CLASES_9, checkR9);
    expect(combina(Array(5).fill(5)).filter((o) => new Set(o).size === 5 && checkR2(o).ok)).toEqual([[0, 1, 2, 3, 4]]);
    expect(combina(Array(6).fill(4)).map((t) => t.map((v) => v - 1)).filter((t) => checkR3(t).ok)).toEqual([[...SOLUCION_3]]);
    const cuatros = combina(Array(4).fill(PAGINAS_5.length)).filter((c) => c.every((v, k) => k === 0 || v > c[k - 1]!)).map((c) => c.map((k) => PAGINAS_5[k]!));
    expect(cuatros.filter((ram) => checkR5(ram).ok)).toEqual([[...USADAS_5]]);
    expect(combina(Array(4).fill(TROZOS_6.length)).map((c) => c.map((k) => TROZOS_6[k]!)).filter((t) => checkR6(t).ok)).toEqual([["..", "..", "Fotos", "playa.jpg"]]);
    const siete = combina([PIEZAS_7.length, PIEZAS_7.length, PIEZAS_7.length, DRIVERS_7.length]).map((c) => [PIEZAS_7[c[0]!]!, PIEZAS_7[c[1]!]!, PIEZAS_7[c[2]!]!, DRIVERS_7[c[3]!]!]);
    expect(siete.filter((h) => checkR7(h).ok)).toEqual([[...SOLUCION_7]]);
    expect(combina(Array(4).fill(COMANDOS_8.length)).map((c) => c.map((k) => COMANDOS_8[k]!)).filter((o) => checkR8(o).ok)).toEqual([["cd Trabajo", "copy *.txt ..\\Copia", "cd ..\\Copia", "dir"]]);
  });

  it("los modelos hacen lo que dicen los ejercicios", () => {
    // A: 60 ms; B: 20 ms; C: 40 ms, con turnos de 20 ms.
    const orden = reparto([60, 20, 40].map((t) => turnos(t, 20)));
    expect(orden.map((k) => "ABC"[k]).join("")).toBe("ABCACA");
    expect([0, 1, 2].map((p) => (orden.lastIndexOf(p) + 1) * 20)).toEqual([120, 40, 100]);
    expect(turnos(25, 10)).toBe(3);
    expect(turnos(35, 10)).toBe(4);
    expect(paginas(50, 4)).toBe(13);
    expect(paginas(30, 4)).toBe(8);
    expect(paginas(1000 * 1024, 4) - 600 * 256).toBe(102_400);
    expect(mueve5(INICIAL_5, "B0")).toEqual(INICIAL_5);
    expect(absoluta("media.py")).toBe("C:\\Datos\\Trabajo\\Python\\media.py");
    expect(ejecuta8(["cd Trabajo", "copy *.txt ..\\Copia", "cd ..\\Copia", "dir"]).sale[3]).toBe("lista.txt; notas.txt");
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
    const clasifica = (encargos: readonly Encargo[], clases: readonly string[]) => () => encargos.forEach((e) => press(e.t, clases.indexOf(e.c)));
    solve("inf6-01", F01, clasifica(ENCARGOS_1, CLASES_1));
    solve("inf6-02", F02, () => {
      const orden = [...INICIAL_2];
      for (let fin = PASOS_2.length - 1; fin > 0; fin -= 1)
        for (let k = 0; k < fin; k += 1)
          if (orden[k]! > orden[k + 1]!) {
            press(`Intercambiar las filas ${k + 1} y ${k + 2}`);
            [orden[k], orden[k + 1]] = [orden[k + 1]!, orden[k]!];
          }
    });
    solve("inf6-03", F03, () => SOLUCION_3.forEach((p, k) => press(`Turno ${k + 1} para ${PROCESOS_3[p]!.n}: no`)));
    solve("inf6-04", F04, clasifica(ENCARGOS_4, CLASES_4));
    solve("inf6-05", F05, () => {
      INICIAL_5.filter((p) => !(USADAS_5 as readonly string[]).includes(p)).forEach((p) => press(`${p}, en la RAM`));
      USADAS_5.filter((p) => !INICIAL_5.includes(p)).forEach((p) => press(`${p}, en el disco`));
    });
    solve("inf6-06", F06, () => ["..", "..", "Fotos", "playa.jpg"].forEach((v, k) => press(`Trozo ${k + 1} de la ruta`, (TROZOS_6 as readonly string[]).indexOf(v))));
    solve("inf6-07", F07, () => {
      [1, 2, 3].forEach((k) => press(`Hueco ${k} de la cadena`, (PIEZAS_7 as readonly string[]).indexOf(SOLUCION_7[k - 1]!)));
      press("Driver que se instala", (DRIVERS_7 as readonly string[]).indexOf(SOLUCION_7[3]));
    });
    solve("inf6-08", F08, () => ["cd Trabajo", "copy *.txt ..\\Copia", "cd ..\\Copia"].forEach((o, k) => press(`Orden ${k + 1}`, (COMANDOS_8 as readonly string[]).indexOf(o))));
    solve("inf6-09", F09, clasifica(ENCARGOS_9, CLASES_9));
  }, 60_000);
});
