import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-inf/G01Referencias";
import G02 from "@/components/lesson/notebook/uni-inf/G02Porcentajes";
import G03 from "@/components/lesson/notebook/uni-inf/G03Condicion";
import G04 from "@/components/lesson/notebook/uni-inf/G04Contar";
import G05 from "@/components/lesson/notebook/uni-inf/G05Graficos";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS } from "@/components/lesson/notebook/uni-inf/tema7-dudas";
import {
  CLAVES_2, ENTRE_2, FILAS_2, GRADOS_4, INICIAL_4, LIMITES_4, MAXIMOS_5, OPCIONES_3, OPS_4, RESTO_4, RETO_2, checkR1, checkR2, checkR3, checkR4,
  checkR5, formula2, grafico5, tablaXl, topeAuto,
} from "@/components/lesson/notebook/uni-inf/tema7";
import { calcula, celdas, conModo, copia, enTrozos, muestra, valorDe } from "@/components/lesson/notebook/uni-inf/formulas";
import { EXERCISES, FIGURES, HOJAS } from "@/components/lesson/notebook/ejercicios/uni-inf/HojaCalculoEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf7-01", G01, G01_DOUBTS],
  ["inf7-02", G02, G02_DOUBTS],
  ["inf7-03", G03, G03_DOUBTS],
  ["inf7-04", G04, G04_DOUBTS],
  ["inf7-05", G05, G05_DOUBTS],
] as const;
const RETO = 4;

const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);
/** Todos los subconjuntos de una lista. */
const partes = (xs: readonly number[]) => combina(Array(xs.length).fill(2)).map((m) => xs.filter((_, k) => m[k]));

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (nombre: string, times = 1) => {
  for (let k = 0; k < times; k += 1) {
    const boton = screen.getAllByRole("button").find((b) => b.getAttribute("aria-label")?.startsWith(nombre));
    expect(boton, nombre).toBeTruthy();
    fireEvent.keyDown(boton!, { key: "Enter" });
  }
};

describe("University; Fundamentos de Informática; Tema 7 Hoja de cálculo", () => {
  it("el catálogo abre las cinco libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-7")!;
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(topic.exercises).toBe(EXERCISES.length);
    expect(FIGURES).toHaveLength(EXERCISES.length);
    // Cada hoja dibujada pertenece a un ejercicio, y los cinco apartados de laboratorio están.
    for (const t of Object.keys(HOJAS)) expect(EXERCISES.map((e) => e.title)).toContain(t);
    expect(EXERCISES.filter((e) => e.source === "Examen de laboratorio")).toHaveLength(5);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      for (const page of doubts) expect(page.length).toBeGreaterThan(0);
    }
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("copiar una fórmula mueve solo lo que no lleva dólar", () => {
    expect(copia("=B2*C2", 3)).toBe("=B5*C5");
    expect(copia("=$A2*B$1", 1, 1)).toBe("=$A3*C$1");
    expect(copia("=B2*$B$6", 5, 2)).toBe("=D7*$B$6");
    expect(copia('=SI(B2="A1";MIN(GradosCIT);K.ESIMO.MENOR(B$2:B9;2))', 1)).toBe('=SI(B3="A1";MIN(GradosCIT);K.ESIMO.MENOR(B$2:B10;2))');
    expect(copia("=A1", -1)).toBe("=#¡REF!");
    expect([0, 1, 2, 3].map((m) => conModo("B2", m))).toEqual(["B2", "$B$2", "B$2", "$B2"]);
    expect(celdas("B2:C3;E5")).toEqual(["B2", "C2", "B3", "C3", "E5"]);
    expect(enTrozos("B", [9, 3, 4, 6, 8])).toBe("B3:B4;B6;B8:B9");
  });

  it("el motor calcula como la hoja de cálculo", () => {
    const h = tablaXl([["Nombre", "Valor"], ["a", "4"], ["b", "5"], ["c", "7"], ["d", "5"], ["e", "9"], [], ["f", "SÍ"]]);
    const c = (f: string) => muestra(calcula(f, h, { Zona: "B2:B3;B6" }));
    expect(c("=2+3*4")).toBe("14");
    expect(c("=(2+3)*4")).toBe("20");
    expect(c("=SUMA(B2;B5)")).toBe("9");
    expect(c("=SUMA(B2:B5)")).toBe("21");
    expect(c("=SUMA(Zona)")).toBe("18");
    expect(c("=PROMEDIO(B2:B6)")).toBe("6");
    expect(c("=MAX(B1:B8)-MIN(B1:B8)")).toBe("5");
    expect(c("=CONTAR(B1:B8)")).toBe("5");
    expect(c('=CONTAR.SI(B2:B6;">5")')).toBe("2");
    expect(c('=CONTAR.SI(B2:B6;">=5")')).toBe("4");
    expect(c('=CONTAR.SI(B1:B8;"sí")')).toBe("1");
    expect(c("=K.ESIMO.MENOR(B2:B6;2)")).toBe("5");
    expect(c("=K.ESIMO.MAYOR(B2:B6;2)")).toBe("7");
    expect(c("=K.ESIMO.MENOR(B2:B6;9)")).toBe("#¡NUM!");
    expect(c("=B2/B7")).toBe("#¡DIV/0!");
    expect(c("=B2*A2")).toBe("#¡VALOR!");
    expect(c("=SI(B2>3;SÍ;NO)")).toBe("#¿NOMBRE?");
    expect(c("=SI(B2>10;1)")).toBe("FALSO");
    expect(c('=SI(B7="";"vacía";"llena")')).toBe("vacía");
    expect(c('=SI(B2="";"vacía";"llena")')).toBe("llena");
    expect(c("=REDONDEAR(1/3;2)*3")).toBe("0,99");
    expect(muestra(0.25, { pct: true, dec: 2 })).toBe("25,00 %");
    expect(muestra(0.335, { dec: 2 })).toBe("0,34");
  });

  it("las hojas de los ejercicios dan lo que dice su respuesta", () => {
    const ve = (t: string, refs: string[]) => {
      const { hoja, formatos = {} } = HOJAS[t]!;
      return refs.map((r) => muestra(valorDe(hoja, r), formatos[r] ?? formatos[r[0]!]));
    };
    expect(ve("La comisión que sale a cero", ["C2", "C3", "C4"])).toEqual(["100", "175", "60"]);
    expect(ve("Una tabla entera con una sola fórmula", ["B2", "C2", "B4", "C4"])).toEqual(["20", "30", "50", "75"]);
    expect(copia(HOJAS["Una tabla entera con una sola fórmula"]!.hoja.B2!, 2, 1)).toBe("=$A4*C$1");
    expect(ve("Un porcentaje mayor que 100", ["B7", "C2"])).toEqual(["1000", "60,00 %"]);
    expect(muestra(calcula("=SUMA(B2:B4)/B7", HOJAS["Un porcentaje mayor que 100"]!.hoja), { pct: true, dec: 2 })).toBe("120,00 %");
    expect(ve("Dos decimales que no cuadran", ["B2", "B3", "B4"])).toEqual(["0,34", "0,34", "0,67"]);
    expect(ve("Apto, no apto o no presentado", ["C2", "C3", "C4", "C5"])).toEqual(["Apto", "No apto", "NP", "Apto"]);
    expect(ve("Descuento a partir de 10 unidades", ["D2", "D3", "D4"])).toEqual(["54", "36", "24"]);
    expect(ve("Porcentaje de aprobados", ["B7"])).toEqual(["60,00 %"]);
    expect(ve("Un empate en el precio más bajo", ["C2", "C3", "C4", "C5"])).toEqual(["", "18,5", "", "18,5"]);
    expect(muestra(calcula("=K.ESIMO.MENOR(B2:B5;CONTAR.SI(B2:B5;MIN(B2:B5))+1)", HOJAS["Un empate en el precio más bajo"]!.hoja))).toBe("19,9");
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    // 1: precio y unidades con la fila libre; cambio con la fila fija.
    for (const m of combina([4, 4, 4])) expect(checkR1(m).ok, String(m)).toBe([0, 3].includes(m[0]!) && [0, 3].includes(m[1]!) && [1, 2].includes(m[2]!));
    // 2: toda selección aprobada suma 2400, y se ve 77,42 %.
    const dos = partes(FILAS_2).flatMap((sel) => ENTRE_2.flatMap((entre) => CLAVES_2.map((fmt) => ({ sel, entre, fmt }))));
    const bien2 = dos.filter((s) => checkR2(s).ok);
    expect(bien2).toHaveLength(4);
    for (const s of bien2) expect(muestra(calcula(formula2(s), RETO_2), { pct: true, dec: 2 })).toBe("77,42 %");
    // 3: «B2>=2*C2» y sus tres formas equivalentes.
    const tres = combina(OPCIONES_3.map((o) => o.length)).map((c) => c.map((k, i) => OPCIONES_3[i]![k]!));
    expect(tres.filter((h) => checkR3(h).ok).map((h) => h.join(" ")).sort()).toEqual(
      ["2*C2 <= B2 SÍ NO SÍ", "2*C2 > B2 NO SÍ SÍ", "B2 < 2*C2 NO SÍ SÍ", "B2 >= 2*C2 SÍ NO SÍ"].sort(),
    );
    // 4: los cinco grados, «<=» el segundo menor y un texto vacío.
    const cuatro = partes([2, 3, 4, 5, 6, 7, 8, 9]).flatMap((sel) => OPS_4.flatMap((op) => LIMITES_4.flatMap((lim) => RESTO_4.map((resto) => ({ sel, op, lim, resto })))));
    expect(cuatro.filter((s) => checkR4(s).ok)).toEqual([{ sel: [...GRADOS_4], op: "<=", lim: LIMITES_4[1], resto: '""' }]);
    // 5: nombres, hombres y mujeres; títulos y tres ramas; hasta 25000.
    const cinco = combina([...Array(9).fill(2), MAXIMOS_5.length]).map((c) => ({ cols: c.slice(0, 4).map(Boolean), filas: c.slice(4, 9).map(Boolean), max: MAXIMOS_5[c[9]!]! }));
    const bien5 = cinco.filter((s) => checkR5(s).ok);
    expect(bien5).toHaveLength(1);
    expect(grafico5(bien5[0]!)).toMatchObject({ categorias: ["Ciencias", "Informática", "Ingeniería"], series: [{ n: "Hombres" }, { n: "Mujeres" }], max: 25000 });
    expect(topeAuto(18700).max).toBe(20000);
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
    solve("inf7-01", G01, () => press("Cambio", 2));
    solve("inf7-02", G02, () => {
      press("Celda B2, CIENCIAS");
      press("Celda B5, INGENIERÍA");
      press("Dividir entre");
      press("Formato", 3);
    });
    solve("inf7-03", G03, () => {
      press("Comparación", 3);
      press("Segundo lado", 2);
      press("Texto que se pone en rojo");
    });
    solve("inf7-04", G04, () => {
      INICIAL_4.sel.filter((f) => !(GRADOS_4 as readonly number[]).includes(f)).forEach((f) => press(`Celda B${f}, `));
      press("Comparación");
      press("Límite");
      press("En las demás", 2);
    });
    solve("inf7-05", G05, () => {
      press("Columna B");
      press("Fila 5");
      press("Máximo del eje Y", 2);
    });
  }, 60_000);
});
