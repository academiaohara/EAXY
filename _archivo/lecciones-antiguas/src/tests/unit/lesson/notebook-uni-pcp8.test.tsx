import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import H01 from "@/components/lesson/notebook/uni-pcp/H01Referencias";
import H02 from "@/components/lesson/notebook/uni-pcp/H02Busqueda";
import H03 from "@/components/lesson/notebook/uni-pcp/H03Simulacion";
import H04 from "@/components/lesson/notebook/uni-pcp/H04Texto";
import H05 from "@/components/lesson/notebook/uni-pcp/H05Tablas";
import H06 from "@/components/lesson/notebook/uni-pcp/H06Consultas";
import {
  dniLetter,
  formatRef,
  lookupApprox,
  manhattan,
  parseRef,
  shiftRef,
  simPeriod,
} from "@/components/lesson/notebook/uni-pcp/hoja";
import {
  anchorFormula,
  checkAnchor,
  checkNorm,
  checkQuery,
  checkTramos,
  TRAMOS_TARGET,
} from "@/components/lesson/notebook/uni-pcp/tema8-datos";
import {
  H01_DOUBTS,
  H02_DOUBTS,
  H03_DOUBTS,
  H04_DOUBTS,
  H05_DOUBTS,
  H06_DOUBTS,
} from "@/components/lesson/notebook/uni-pcp/tema8-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaEjercicios";
import { HOJA_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/HojaApuntes";
import type { TableWalk } from "@/components/lesson/notebook/ejercicios/table-walk";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(
    notebookKey(`reading:${id}`),
    JSON.stringify({ page, visited: [page] }),
  );

/** [id, lección, número de hojas, dudas por hoja] */
const LESSONS = [
  ["pcp8-01", H01, 5, H01_DOUBTS],
  ["pcp8-02", H02, 4, H02_DOUBTS],
  ["pcp8-03", H03, 5, H03_DOUBTS],
  ["pcp8-04", H04, 4, H04_DOUBTS],
  ["pcp8-05", H05, 5, H05_DOUBTS],
  ["pcp8-06", H06, 5, H06_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(
    screen.getByRole("button", { name: "Comprobar construcción" }),
  );
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 8 Excel y bases de datos", () => {
  it("el tema 8 abre sus seis libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find(
      (s) => s.slug === "planificacion-produccion",
    )!;
    const tema = subject.topics.find((t) => t.slug === "tema-8")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(
      LESSONS.map(([id]) => id),
    );
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, doubts] of LESSONS)
      expect(doubts).toHaveLength(sheets);
    for (const [, , , doubts] of LESSONS)
      for (const d of doubts.flat()) expect(d.message).not.toContain("$");
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    expect(formatRef(shiftRef(parseRef("$B3"), 2, 3))).toBe("$B5");
    expect(formatRef(shiftRef(parseRef("C$2"), 2, 3))).toBe("F$2");
    expect(formatRef(shiftRef(parseRef("A1"), 2, 1))).toBe("B3");
    expect(dniLetter(12345678)).toBe("Z");
    expect(dniLetter(47123456)).toBe("K");
    expect(manhattan([1, 1], [4, 4])).toBe(6);
    expect(manhattan([4, 2], [5, 0])).toBe(3);
    const costs = {
      price: 3,
      fixed: 45000,
      variable: 0.45,
      scrap: 0.5,
      production: 40000,
    };
    expect(simPeriod(costs, 10000).profit).toBe(-48000);
    expect(simPeriod(costs, 40000).profit).toBe(57000);
    expect(simPeriod(costs, 60000).profit).toBe(57000);
    expect(
      lookupApprox(2000, [0, 500, 1000, 2000], ["0", "5", "8", "12"]),
    ).toBe("12");
    expect(lookupApprox(0.55, [0, 0.1, 0.55, 0.85], [10, 20, 40, 60])).toBe(40);
  });

  it("la corrección de los retos", () => {
    expect(checkAnchor(0, 0).ok).toBe(false);
    expect(checkAnchor(2, 3).ok).toBe(false);
    expect(checkAnchor(1, 1).ok).toBe(false);
    expect(checkAnchor(3, 2).ok).toBe(true);
    expect(anchorFormula(3, 2)).toBe("=$B3*C$2");
    expect(checkTramos([0, 5, 10, 15]).ok).toBe(false);
    expect(checkTramos(TRAMOS_TARGET).ok).toBe(true);
    expect(checkNorm([true, true, true, true]).ok).toBe(false);
    expect(checkNorm([true, true, true, false]).ok).toBe(true);
    expect(checkQuery([0, 1, 0]).ok).toBe(false);
    expect(checkQuery([0, 1, 4]).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading =
          screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(
          screen.getByRole("button", {
            name: new RegExp(`^Hoja ${page + 1}: `),
          }),
        ).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 8; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 30_000);

  it("el reto de las referencias se resuelve pulsando la fórmula", () => {
    openAt("pcp8-01", 4);
    render(<H01 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    for (let k = 0; k < 3; k += 1)
      fireEvent.click(
        screen.getByRole("button", {
          name: "Cambiar los $ de la referencia a las horas",
        }),
      );
    for (let k = 0; k < 2; k += 1)
      fireEvent.click(
        screen.getByRole("button", {
          name: "Cambiar los $ de la referencia a la tarifa",
        }),
      );
    expect(check()).toBe("true");
  });

  it("el reto de los tramos se resuelve moviendo los límites", () => {
    openAt("pcp8-03", 4);
    render(<H03 />);
    expect(check()).toBe("false");
    const press = (name: string, n: number) => {
      for (let k = 0; k < n; k += 1)
        fireEvent.click(screen.getByRole("button", { name }));
    };
    press("Bajar el límite del tramo 2", 3);
    press("Subir el límite del tramo 3", 1);
    press("Subir el límite del tramo 4", 2);
    expect(check()).toBe("true");
  });

  it("el reto de la segunda forma normal se resuelve marcando campos", () => {
    openAt("pcp8-05", 4);
    render(<H05 />);
    fireEvent.click(
      screen.getByRole("button", { name: "Marcar Nombre_alumno" }),
    );
    expect(check()).toBe("false");
    fireEvent.click(
      screen.getByRole("button", { name: "Marcar Nombre_curso" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Marcar Créditos" }));
    expect(check()).toBe("true");
  });

  it("el reto de la consulta se resuelve con la fila Total", () => {
    openAt("pcp8-06", 4);
    render(<H06 />);
    expect(check()).toBe("false");
    fireEvent.click(
      screen.getByRole("button", { name: "Cambiar el total de Importe" }),
    );
    for (let k = 0; k < 4; k += 1)
      fireEvent.click(
        screen.getByRole("button", { name: "Cambiar el total de Provincia" }),
      );
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(7);
    expect(HOJA_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES)
      expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries())
      expect(Boolean(HOJA_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of HOJA_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });
  it("las tablas paso a paso llegan a los valores de la solución", () => {
    const walks = EXERCISES.map((e) => e.steps.flatMap((s) => (s.walk ? [s.walk] : [])));
    /** Lo que queda escrito en una tabla al acabar el paso (la última escritura gana). */
    const final = (w: TableWalk, table: string) => {
      const out = new Map<string, string>();
      for (const c of w.cells) {
        for (const x of c.also ?? []) if (x.ref.table === table) out.set(`${x.ref.row}|${x.ref.col}`, x.value);
        if (c.table === table) out.set(`${c.row}|${c.col}`, c.value);
      }
      return out;
    };
    const row = (m: Map<string, string>, r: string, n: number) => Array.from({ length: n }, (_, c) => m.get(`${r}|${c}`));

    // Las cuentas con miles y decimales se escriben bien en TeX (ni «\\{,}» ni coma suelta tras el espacio fino).
    for (const c of walks.flat().flatMap((w) => w.cells)) expect(`${c.sym ?? ""} ${c.num}`).not.toMatch(/\\\{,\}|\\,,/);
    // Matriz de distancias: entera y simétrica.
    const m = final(walks[0]![0]!, "m");
    expect(row(m, "A", 5)).toEqual(["0", "3", "4", "6", "5"]);
    expect(row(m, "C", 5)).toEqual(["4", "3", "0", "2", "3"]);
    expect(walks[0]![0]!.cells).toHaveLength(15);
    // Barcos: claves y casillas del tablero.
    expect(row(final(walks[1]![0]!, "lista"), "3", 1)).toEqual(["B2"]);
    const t = final(walks[1]![1]!, "t");
    expect([t.get("1|0"), t.get("2|1"), t.get("2|3"), t.get("5|2"), t.get("5|4")]).toEqual(["", "3", "3", "", "1"]);
    // DNI.
    const dni = final(walks[2]![0]!, "c");
    expect([dni.get("q|0"), dni.get("resto|0"), dni.get("letra|0")]).toEqual(["2\u202F048\u202F845", "21", "K"]);
    // Simulación: tramos, hoja y beneficio esperado.
    expect(Array.from({ length: 4 }, (_, k) => final(walks[3]![0]!, "tr").get(`${k + 8}|0`))).toEqual(["0,00", "0,10", "0,55", "0,85"]);
    const sim = final(walks[3]![1]!, "sim");
    expect([1, 2, 3, 4].map((c) => sim.get(`5|${c}`))).toEqual(["40\u202F000", "40\u202F000", "0", "57\u202F000"]);
    expect([1, 2, 3, 4].map((c) => sim.get(`6|${c}`))).toEqual(["10\u202F000", "10\u202F000", "30\u202F000", "−48\u202F000"]);
    expect(sim.get("8|1")).toBe("60\u202F000");
    const exp = final(walks[3]![2]!, "e");
    expect(row(exp, "B", 4)).toEqual(["−48\u202F000", "−13\u202F000", "57\u202F000", "57\u202F000"]);
    expect(row(exp, "p·B", 5)).toEqual(["−4800", "−5850", "17\u202F100", "8550", "15\u202F000"]);
    // Formas normales: comprobación y tablas partidas.
    expect(row(final(walks[4]![0]!, "t1"), "Dep.", 5)).toEqual(["clave", "clave", "DNI ✗", "Num ✗", "las dos ✓"]);
    expect(final(walks[4]![1]!, "e1").size).toBe(4);
    expect(final(walks[4]![1]!, "h1").size).toBe(12);
    expect(row(final(walks[4]![3]!, "f2"), "3", 2)).toEqual(["5678B", "201"]);
    // Incidencias: claves ajenas en Incidencias.
    const d = final(walks[5]![0]!, "d");
    expect(d.get("1|2")).toBe("PK ID_incid.");
    expect([d.get("7|2"), d.get("8|2")]).toEqual(["FK ID_cliente", "FK ID_operario"]);
    // Consulta.
    const q = final(walks[6]![0]!, "q");
    expect(row(q, "Total", 5)).toEqual(["Agrupar", "Agrupar", "Promedio", "Donde", "Donde"]);
    expect(row(q, "Mostrar", 5)).toEqual(["Sí", "Sí", "Sí", "No", "No"]);
    expect(q.get("Criterio|3")).toBe('Como "?u*"');
  });
});
