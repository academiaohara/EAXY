import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-inf/A01Binario";
import A02 from "@/components/lesson/notebook/uni-inf/A02Hexadecimal";
import A03 from "@/components/lesson/notebook/uni-inf/A03Complemento";
import A04 from "@/components/lesson/notebook/uni-inf/A04Tablas";
import A05 from "@/components/lesson/notebook/uni-inf/A05DeMorgan";
import A06 from "@/components/lesson/notebook/uni-inf/A06Traducir";
import { A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS } from "@/components/lesson/notebook/uni-inf/tema1-dudas";
import {
  aBits, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, cumple5, divisiones, hex, original5, R4_SOLUCION, valor, valorC2,
} from "@/components/lesson/notebook/uni-inf/tema1";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["inf1-01", A01, 5, 4, A01_DOUBTS],
  ["inf1-02", A02, 5, 4, A02_DOUBTS],
  ["inf1-03", A03, 5, 4, A03_DOUBTS],
  ["inf1-04", A04, 5, 4, A04_DOUBTS],
  ["inf1-05", A05, 5, 4, A05_DOUBTS],
  ["inf1-06", A06, 5, 4, A06_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};

describe("University; Fundamentos de Informática; Tema 1 Información y lógica", () => {
  it("el catálogo es de 1.º curso, con test, y el tema 1 abre sus seis libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!;
    expect(universityCourseLabel(subject)).toBe("1.º curso");
    expect(subject.theoryExam).toBe("test");
    expect(subject.topics.find((t) => t.slug === "tema-1")!.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("fundamentos-informatica", "tema-1", "de-morgan")?.lesson.notebook).toBe("inf1-05");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con bits, también las de los ejercicios de examen", () => {
    const bits = (v: number, n: number) => aBits(v, n).join("");
    expect(bits(-50, 8)).toBe("11001110");
    expect(bits(-33, 8)).toBe("11011111");
    expect(valorC2(aBits(-128, 8))).toBe(-128);
    expect(valor(aBits(130, 8))).toBe(130);
    expect(valorC2(aBits(130, 8))).toBe(-126);
    expect(divisiones(48842, 16).map((f) => hex(f.r)).reverse().join("")).toBe("BECA");
    expect(divisiones(28, 2).map((f) => f.r).reverse().join("")).toBe("11100");
    expect(0x3afe4).toBe(241636);
    expect((0x3afe4).toString(2)).toBe("111010111111100100");
  });

  it("las negaciones de los ejercicios son justo lo contrario de su condición", () => {
    const eje = [-3, -1, 0, 1, 6, 7, 9, 10, 11, 12, 20, 21];
    for (const x of eje) {
      const par = x % 2 === 0;
      expect(par && x < 10).toBe(!(!par || (par && x >= 10)));
      expect(!par || x >= 20).toBe(!(par && x < 20));
      expect(cumple5({ r1: "<", c: "or", r2: ">=" }, x)).toBe(!original5(x));
      for (const y of eje) {
        expect((x < 0 || y < 0) && (x >= 0 || y >= 0)).toBe(!((x >= 0 && y >= 0) || (x < 0 && y < 0)));
        const uno = x >= 0 && y >= 0 && ((x < 10 && y >= 10) || (x >= 10 && y < 10));
        expect(x < 0 || y < 0 || ((x >= 10 || y < 10) && (x < 10 || y >= 10))).toBe(!uno);
      }
    }
  });

  it("la corrección de los retos", () => {
    expect(checkR1(aBits(150, 8)).ok).toBe(true);
    expect(checkR1(aBits(105, 8)).ok).toBe(false);
    expect(checkR2(aBits(0xb6c, 12)).ok).toBe(true);
    expect(checkR2(aBits(0xc6b, 12)).ok).toBe(false);
    expect(checkR3(aBits(-20, 8)).ok).toBe(true);
    expect(checkR3(aBits(20, 8)).ok).toBe(false);
    expect(checkR3(aBits(-21, 8)).ok).toBe(false);
    expect(checkR4(R4_SOLUCION).ok).toBe(true);
    expect(R4_SOLUCION.map((f) => f.join(""))).toEqual(["VFF", "VFF", "VVV", "FVF"]);
    expect(checkR5({ r1: "<", c: "or", r2: ">=" }).ok).toBe(true);
    expect(checkR5({ r1: "<", c: "and", r2: ">=" }).ok).toBe(false);
    expect(checkR5({ r1: "<=", c: "or", r2: ">=" }).ok).toBe(false);
    expect(checkR6(["<", ">=", ">=", "<"]).ok).toBe(true);
    expect(checkR6([">=", "<", "<", ">="]).ok).toBe(true);
    expect(checkR6(["<", ">=", "<", ">="]).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      openAt(id, reto);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }

    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, 4);
      render(<Lesson />);
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    const bit = (k: number) => press(new RegExp(`^Bit ${k} `));
    solve("inf1-01", A01, () => [1, 4, 6, 7].forEach(bit));
    solve("inf1-02", A02, () => [1, 3, 4, 6, 7, 9, 10].forEach(bit));
    solve("inf1-03", A03, () => [1, 2, 3, 4, 5].forEach(bit));
    solve("inf1-04", A04, () => {
      const nombres = [/^p or q, fila /, /^not p, fila /, /^\(p or q\) and not p, fila /];
      R4_SOLUCION.forEach((f, i) => f.forEach((v, c) => press(new RegExp(`${nombres[c]!.source}${i + 1}`), v === "V" ? 1 : 2)));
    });
    solve("inf1-05", A05, () => {
      press(/^Primera relación/);
      press(/^Conectiva/);
      press(/^Segunda relación/, 3);
    });
    solve("inf1-06", A06, () => {
      const xs = screen.getAllByRole("button", { name: /^(Primer|Segundo) caso, [xy]/ });
      expect(xs).toHaveLength(4);
      press(/^Primer caso, x/);
      press(/^Segundo caso, y/);
    });
  }, 60_000);
});
