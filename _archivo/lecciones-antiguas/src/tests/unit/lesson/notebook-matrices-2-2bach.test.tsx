import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAdyacencia, checkDespeje, checkGaussJordan, checkInversa, checkRango, checkTraspuesta } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["traspuesta-simetricas", "M07Traspuesta", "n2b-07"],
  ["matriz-inversa", "M08Inversa", "n2b-08"],
  ["inversa-gauss-jordan", "M09GaussJordan", "n2b-09"],
  ["ecuaciones-matriciales", "M10Ecuaciones", "n2b-10"],
  ["rango-matriz", "M11Rango", "n2b-11"],
  ["grafos-matrices", "M12Grafos", "n2b-12"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 01 Matrices (7 a 12)", () => {
  it("cada lección y su gemela de CCSS II abren su libreta", () => {
    LESSONS.forEach(([slug, , k]) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(k);
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(k);
    });
  });

  it("correcciones", () => {
    expect(checkTraspuesta({ "11": 0, "12": 3, "21": 1, "22": 4, "31": 2, "32": 5 }).ok).toBe(true);
    expect(checkTraspuesta({ "11": 0, "12": 1 }).ok).toBe(false);
    expect(checkInversa([1, -1, -1, 2]).ok).toBe(true);
    expect(checkInversa([1, 0, 0, 1]).ok).toBe(false);
    expect(checkInversa([1, 0, 0, 1]).message).toContain("fila 1");
    expect(checkInversa([1, -1, 0, 1]).message).toContain("fila 2");
    expect(checkGaussJordan(["a21-1", "a12-2"]).ok).toBe(true);
    expect(checkGaussJordan([]).ok).toBe(false);
    expect(checkDespeje("derecha").ok).toBe(true);
    expect(checkDespeje("izquierda").message).toMatch(/A⁻¹·X·A/);
    const echelon = ["a21-2", "a31-3", "a32-1"];
    expect(checkRango(echelon).ok).toBe(false);
    expect(checkRango(echelon, ["11", "23"]).ok).toBe(true);
    expect(checkRango(echelon, ["11", "22"]).ok).toBe(false);
    expect(checkRango([...echelon, "d2:3"], ["23", "11"]).ok).toBe(true);
    expect(checkRango(["a21-2"]).ok).toBe(false);
    expect(checkAdyacencia(["12", "23", "31", "34", "42"]).ok).toBe(true);
    expect(checkAdyacencia(["21"]).message).toMatch(/salida/);
  });

  it("la traspuesta intercambia los índices y conserva los seis colores", async () => {
    const Lesson = await load("M07Traspuesta");
    render(<Lesson />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 3" }));
    const drawing = screen.getByRole("img", { name: "Una matriz y su traspuesta" });
    const moving = Array.from(drawing.querySelectorAll<SVGGElement>(".nb-transpose-moving"));
    expect(moving.map((cell) => cell.textContent)).toEqual(["a₂₁", "a₂₂", "a₂₃"]);
    expect(moving.map((cell) => cell.style.getPropertyValue("--transpose-delay"))).toEqual(["0ms", "650ms", "1300ms"]);
    expect(moving[2]?.style.getPropertyValue("--transpose-dy")).toBe("-48px");
    expect(drawing.querySelector(".nb-transpose-dimension")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 4" }));
    expect(drawing.querySelector(".nb-transpose-moving")).toBeNull();
    const source = drawing.querySelector('[aria-label="A (2 × 3)"]')!;
    const target = drawing.querySelector('[aria-label="A traspuesta (3 × 2)"]')!;
    expect(drawing.textContent).toContain("2 filas de A → 2 columnas de At");
    expect(drawing.textContent).toContain("3 columnas de A → 3 filas de At");
    const superscripts = Array.from(drawing.querySelectorAll("tspan"));
    expect(superscripts.map((part) => [part.textContent, part.getAttribute("dy")]))
      .toEqual([["t", "-9"], ["t", "-9"], ["t", "-9"]]);

    const sourceDigits = Array.from(source.querySelectorAll("text")).filter((node) => /^[23]$/.test(node.textContent ?? ""));
    const dimensionMoves = Array.from(target.querySelectorAll<SVGGElement>(".nb-transpose-dimension"));
    expect(dimensionMoves.map((digit) => digit.textContent)).toEqual(["3", "2"]);
    expect(dimensionMoves.map((digit) => digit.style.getPropertyValue("--transpose-dimension-arc"))).toEqual(["23px", "-23px"]);
    expect(dimensionMoves.map((digit) => digit.querySelector("text")?.getAttribute("fill")))
      .toEqual(sourceDigits.map((digit) => digit.getAttribute("fill")).reverse());

    const cells = Array.from(drawing.querySelectorAll("text"))
      .filter((node) => /^a[₁₂₃]{2}$/.test(node.textContent ?? ""));
    const original = cells.slice(0, 6);
    const transposed = cells.slice(6);
    expect(new Set(original.map((node) => node.getAttribute("fill"))).size).toBe(6);
    expect(transposed.map((node) => node.textContent)).toEqual(["a₁₁", "a₂₁", "a₁₂", "a₂₂", "a₁₃", "a₂₃"]);
    for (const cell of transposed) {
      expect(cell.getAttribute("fill")).toBe(
        original.find((node) => node.textContent === cell.textContent)?.getAttribute("fill"),
      );
    }
  });

  it("compara la simétrica y la antisimétrica por parejas de casillas", async () => {
    openAt("n2b-07", 1);
    const Lesson = await load("M07Traspuesta");
    render(<Lesson />);
    expect(screen.getByRole("img", { name: "Matriz simétrica" })).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
    const drawing = screen.getByRole("img", { name: "Matriz simétrica y matriz antisimétrica" });
    const read = (label: string) => Array.from(drawing.querySelectorAll(`[aria-label="${label}"] text`))
      .filter((node) => /^−?\d+$/.test(node.textContent ?? ""));
    const symmetric = read("Simétrica");
    const antisymmetric = read("Antisimétrica");
    const value = (node: Element) => Number(node.textContent?.replace("−", "-"));
    const pairs = [[1, 3], [2, 6], [5, 7]] as const;
    expect(new Set(pairs.map(([i]) => symmetric[i]?.getAttribute("fill"))).size).toBe(3);
    for (const [i, j] of pairs) {
      expect(value(symmetric[i]!)).toBe(value(symmetric[j]!));
      expect(value(antisymmetric[i]!)).toBe(-value(antisymmetric[j]!));
      expect(symmetric[i]?.getAttribute("fill")).toBe(symmetric[j]?.getAttribute("fill"));
      expect(antisymmetric[i]?.getAttribute("fill")).toBe(antisymmetric[j]?.getAttribute("fill"));
    }
    expect([0, 4, 8].map((index) => value(antisymmetric[index]!))).toEqual([0, 0, 0]);
  });

  it("coloca cada t de la traspuesta del producto sobre su factor", async () => {
    openAt("n2b-07", 2);
    const Lesson = await load("M07Traspuesta");
    render(<Lesson />);
    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 2" }));
    const drawing = screen.getByRole("img", { name: "Traspuesta de un producto" });
    const read = () => Array.from(drawing.querySelectorAll("tspan")).filter((span) => span.textContent === "t");
    expect(read()).toHaveLength(1);
    expect(read()[0]?.parentElement?.textContent).toBe("(AD)t");

    fireEvent.click(screen.getByRole("button", { name: "Ir al paso 3" }));
    const exponents = read();
    expect(exponents.map((span) => span.getAttribute("dy"))).toEqual(["-9", "-9"]);
    expect(exponents[1]?.parentElement?.getAttribute("dy")).toBe("9");
    expect(exponents[0]?.parentElement?.textContent).toBe("DtAt");
  });


  it("desglosa las operaciones de Gauss-Jordan a ambos lados de la barra", async () => {
    const Lesson = await load("M09GaussJordan");
    const go = (n: number) => fireEvent.click(screen.getByRole("button", { name: `Ir al paso ${n}` }));
    const cells = () => Array.from(document.querySelectorAll(".nb-graph text"))
      .map((node) => node.textContent).filter((value) => /^−?\d+(\/2)?$/.test(value ?? "")).slice(0, 8);
    openAt("n2b-09", 0);
    render(<Lesson />);
    const left = document.querySelector(".nb-columns > div")!;
    const explanation = left.textContent;
    for (const [i, calc] of ["3 − 3 · 1", "4 − 3 · 2", "0 − 3 · 1", "1 − 3 · 0"].entries()) {
      go(i + 3);
      expect(screen.getByText(calc)).toBeTruthy();
      expect(left.textContent).toBe(explanation);
    }
    const intermediate = ["1", "2", "1", "0", "0", "−2", "−3", "1"];
    expect(cells()).toEqual(intermediate);
    go(2);
    expect(cells().slice(4)).toEqual(["3", "4", "0", "1"]);
    cleanup();
    openAt("n2b-09", 1);
    render(<Lesson />);
    expect(cells()).toEqual(intermediate);
    go(4);
    expect(cells().slice(0, 4)).toEqual(["1", "0", "−2", "1"]);
    go(8);
    expect(cells()).toEqual(["1", "0", "−2", "1", "0", "1", "3/2", "−1/2"]);
  });

  it("conserva la relación entre ambos bloques hasta obtener la inversa de orden 3", async () => {
    openAt("n2b-09", 2);
    const Lesson = await load("M09GaussJordan");
    render(<Lesson />);
    const original = [[-1, 1, 2], [1, 0, 3], [4, 1, 1]];
    const steps = screen.getAllByRole("button", { name: /^Ir al paso/ });
    expect(steps).toHaveLength(18);
    for (const step of steps) {
      fireEvent.click(step);
      const cells = Array.from(screen.getByLabelText("Matriz ampliada de orden 3").querySelectorAll("text"), (node) => {
        const [n, d = 1] = node.textContent!.replace("−", "-").split("/").map(Number);
        return n! / d;
      });
      expect(cells).toHaveLength(18);
      for (let i = 0; i < 3; i++) {
        const row = cells.slice(i * 6, i * 6 + 6);
        for (let j = 0; j < 3; j++) {
          const product = original.reduce((sum, r, k) => sum + row[3 + k]! * r[j]!, 0);
          expect(product).toBe(row[j]);
          if (step === steps.at(-1)) expect(product).toBe(i === j ? 1 : 0);
        }
      }
    }
  });

  it("permite elegir ambas filas en el reto 3 × 3 y reiniciarlo sin perder el 2 × 2", async () => {
    const Lesson = await load("M09GaussJordan");
    openAt("n2b-09", 4);
    const saved = JSON.stringify({ ids: ["a21-1"], checked: false });
    localStorage.setItem(notebookKey("n2b-09"), saved);
    render(<Lesson />);
    const cells = () => Array.from(screen.getByLabelText("Matriz actual").querySelectorAll("text"), (cell) => cell.textContent);
    const initial = cells();
    expect(initial).toHaveLength(18);
    fireEvent.keyDown(screen.getByLabelText("Arrastrar fila 3 para intercambiar filas"), { key: "Enter" });
    expect(cells().slice(0, 6)).toEqual(initial.slice(12));
    tap("Eliminar paso 1 y posteriores");
    for (const [row, source, times] of [[2, 1, 2], [3, 1, 1], [3, 2, 1], [2, 3, 1], [1, 2, 1]] as const) {
      for (let i = 1; i < row; i++) tap("Cambiar fila");
      if (source !== (row === 1 ? 2 : 1)) tap("Cambiar segunda fila de la operación");
      tap("Cambiar operación");
      fireEvent.change(screen.getByLabelText("Número de la operación"), { target: { value: String(times) } });
      tap("Aplicar operación");
    }
    expect(cells()).toEqual([
      "1", "0", "0", "4", "−2", "1",
      "0", "1", "0", "−3", "2", "−1",
      "0", "0", "1", "1", "−1", "1",
    ]);
    comprobar();
    expect(correct()).toBe("true");
    tap("Reiniciar");
    expect(cells()).toEqual(initial);
    expect(localStorage.getItem(notebookKey("n2b-09"))).toBe(saved);
  });

  it("despeja X por ambos lados y mantiene unido el exponente de la inversa", async () => {
    openAt("n2b-10", 0);
    const Lesson = await load("M10Ecuaciones");
    render(<Lesson />);
    const go = (n: number) => fireEvent.click(screen.getByRole("button", { name: `Ir al paso ${n}` }));
    const formulas = () => Array.from(document.querySelectorAll(".nb-graph text"), (node) => node.textContent?.replaceAll("\u200B", ""));
    go(3);
    expect(formulas()).toContain("I · X");
    go(4);
    expect(formulas()).toContain("X = A−1 · B");
    go(7);
    expect(formulas()).toContain("X · I");
    go(8);
    expect(formulas()).toContain("X = B · A−1");
    go(9);
    expect(formulas()).toContain("X = A−1 · B");
    expect(formulas()).toContain("X = B · A−1");
    const superscripts = document.querySelectorAll('.nb-graph tspan[dy="-0.85em"]');
    expect(Array.from(superscripts, (node) => node.textContent)).toEqual(["−1", "−1"]);
    for (const exponent of superscripts) expect(exponent.nextElementSibling?.getAttribute("dy")).toBe("0.85em");
  });

  it("construye X casilla a casilla y recupera B al multiplicar por A", async () => {
    openAt("n2b-10", 1);
    const Lesson = await load("M10Ecuaciones");
    render(<Lesson />);
    const go = (n: number) => fireEvent.click(screen.getByRole("button", { name: `Ir al paso ${n}` }));
    const cells = (label: string) => Array.from(screen.getByLabelText(label).querySelectorAll("text"), (node) => node.textContent);
    go(4);
    expect(screen.getByText("F₁ → F₁ − F₂")).toBeTruthy();
    const solution = ["1", "−1", "1", "4"];
    for (let i = 0; i < 4; i++) {
      go(6 + i);
      expect(cells("Casillas de X")).toEqual(solution.map((value, j) => j <= i ? value : "?"));
    }
    go(10);
    expect(cells("Producto de comprobación")).toEqual(["2", "3", "?", "?"]);
    go(12);
    expect(cells("Producto de comprobación")).toEqual(["2", "3", "1", "4"]);
  });

  it("agrupa las dos X antes de invertir la suma y permite explorar cada casilla de BA inversa", async () => {
    const Lesson = await load("M10Ecuaciones");
    openAt("n2b-10", 2);
    render(<Lesson />);
    const drawing = () => document.querySelector(".nb-graph")!.textContent!.replaceAll("\u200B", "");
    tap("Ir al paso 2");
    expect(drawing()).toContain("A · X + I · X = B");
    tap("Ir al paso 4");
    expect(drawing()).toContain("(A + I) · X = B");
    tap("Ir al paso 7");
    expect(drawing()).toContain("X = (A + I)−1 · B");
    cleanup();
    openAt("n2b-10", 3);
    render(<Lesson />);
    tap("Multiplicar por A⁻¹ por la izquierda");
    expect(drawing()).toContain("A−1 · X · A");
    comprobar();
    expect(correct()).toBe("false");
    tap("Multiplicar por A⁻¹ por la derecha");
    expect(drawing()).toContain("X = B · A−1");
    const calculations = ["2 · 1 + 3 · 0 = 2", "2 · (−1) + 3 · 1 = 1", "1 · 1 + 4 · 0 = 1", "1 · (−1) + 4 · 1 = 3"];
    calculations.forEach((calc, k) => {
      tap(`Calcular X, fila ${1 + Math.floor(k / 2)}, columna ${1 + k % 2}`);
      expect(drawing()).toContain(calc);
    });
    comprobar();
    expect(correct()).toBe("true");
  });

  it("explica la dependencia y cuenta solo los pivotes de las matrices escalonadas", async () => {
    const Lesson = await load("M11Rango");
    for (const page of [0, 1, 2]) {
      openAt("n2b-11", page);
      render(<Lesson />);
      for (let step = 1; step <= 7; step++) {
        tap("Ir al paso " + step);
        if (page === 0 && step === 5) expect(screen.getByText("= −7")).toBeTruthy();
        if (page === 1 && step === 4) expect(screen.getByText("F₂ = F₃")).toBeTruthy();
      }
      const rank = page === 2 ? 1 : 2;
      expect(screen.getByText("Rango = " + rank)).toBeTruthy();
      if (page > 0) expect(screen.getAllByText("Pivote")).toHaveLength(rank);
      cleanup();
    }
  });

  it("relaciona las flechas con sus casillas y distingue los recorridos de los vuelos directos", async () => {
    const Lesson = await load("M12Grafos");
    for (const page of [0, 1, 2]) {
      openAt("n2b-12", page);
      render(<Lesson />);
      const last = page === 2 ? 6 : 7;
      for (let step = 1; step <= last; step++) tap("Ir al paso " + step);
      if (page === 0) {
        const grid = screen.getByLabelText("Matriz de adyacencia");
        const values = Array.from(grid.querySelectorAll("text"), (node) => node.textContent).slice(-16);
        expect(values.join("")).toBe("0100001010000000");
      } else {
        expect(screen.getByText(page === 1 ? "(A²)₁₁ = 1 + 1 = 2" : "(A + A²)₁₃ = 0 + 1 = 1")).toBeTruthy();
      }
      cleanup();
    }
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [, file, k] of LESSONS) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(k, page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          if (!["M08Inversa", "M09GaussJordan", "M11Rango"].includes(file)) expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("los retos se resuelven desde sus controles", async () => {
    const solve: Record<string, () => void> = {
      M07Traspuesta: () => {
        for (let i = 1; i <= 3; i++)
          for (let j = 1; j <= 2; j++) {
            tap(`Elemento de A en fila ${j}, columna ${i}`);
            tap(`Casilla de la traspuesta en fila ${i}, columna ${j}`);
          }
      },
      M08Inversa: () => {
        const graph = screen.getByRole("group", { name: "Reto: matriz inversa" });
        const first = screen.getByRole<HTMLInputElement>("textbox", { name: "B fila 1, columna 1" });
        const second = screen.getByRole<HTMLInputElement>("textbox", { name: "B fila 1, columna 2" });
        expect(screen.getAllByRole("textbox")).toHaveLength(2);
        expect(first.value).toBe("");
        expect(second.value).toBe("");
        const product = () => Array.from(graph.querySelectorAll("text")).slice(-4).map((cell) => cell.textContent);
        expect(product()).toEqual(["?", "?", "0", "1"]);

        fireEvent.change(first, { target: { value: "1" } });
        fireEvent.change(second, { target: { value: "a" } });
        expect(second.getAttribute("aria-invalid")).toBe("true");
        comprobar();
        expect(correct()).toBe("false");

        fireEvent.change(second, { target: { value: "−1" } });
        expect(product()).toEqual(["1", "0", "0", "1"]);
      },
      M09GaussJordan: () => {
        const history = () => Array.from(screen.getByLabelText("Pasos aplicados").querySelectorAll("li"), (item) => item.children[1]?.textContent);
        const matrix = () => Array.from(screen.getByLabelText("Matriz actual").querySelectorAll("text"), (cell) => cell.textContent);
        const enter = (value: string) => fireEvent.change(screen.getByLabelText("Número de la operación"), { target: { value } });
        const initial = matrix();
        fireEvent.keyDown(screen.getByLabelText("Arrastrar fila 1 para intercambiar filas"), { key: "Enter" });
        expect(history()).toEqual(["F₁ ↔ F₂"]);
        expect(matrix().slice(0, 4)).toEqual(initial.slice(4));
        tap("Eliminar paso 1 y posteriores");
        expect(matrix()).toEqual(initial);
        tap("Cambiar fila");
        tap("Cambiar operación");
        expect(screen.getByLabelText("Vista previa de la fila").textContent).toContain("3 − 2");
        expect(matrix()).toEqual(initial);
        tap("Aplicar operación");
        const first = matrix();
        expect(first.slice(4)).toEqual(["0", "1", "−1", "1"]);
        tap("Cambiar operación");
        tap("Cambiar operación");
        enter("0");
        tap("Aplicar operación");
        expect(history()).toEqual(["F₂ → F₂ − F₁"]);
        enter("3");
        tap("Aplicar operación");
        expect(matrix().slice(0, 4)).toEqual(["1/3", "2/3", "1/3", "0"]);
        enter("4");
        tap("Aplicar operación");
        expect(history()).toHaveLength(3);
        tap("Eliminar paso 2 y posteriores");
        expect(history()).toEqual(["F₂ → F₂ − F₁"]);
        expect(matrix()).toEqual(first);
        tap("Cambiar operación");
        enter("2");
        tap("Aplicar operación");
        expect(history()).toEqual(["F₂ → F₂ − F₁", "F₁ → F₁ − 2F₂"]);
        expect(matrix()).toEqual(["1", "0", "3", "−2", "0", "1", "−1", "1"]);
      },
      M10Ecuaciones: () => tap("Multiplicar por A⁻¹ por la derecha"),
      M11Rango: () => {
        const subtract = (row: number, factor: string, fromSecond = false) => {
          for (let i = 1; i < row; i++) tap("Cambiar fila");
          if (fromSecond) tap("Cambiar segunda fila de la operación");
          tap("Cambiar operación");
          fireEvent.change(screen.getByLabelText("Número de la operación"), { target: { value: factor } });
          tap("Aplicar operación");
        };
        subtract(2, "2");
        subtract(3, "3");
        subtract(3, "1", true);
        expect(screen.queryByText("Rango = 2")).toBeNull();
        comprobar();
        expect(correct()).toBe("false");
        tap("Pivote en fila 1, columna 1");
        tap("Eliminar paso 2 y posteriores");
        expect(screen.getByLabelText("Número de la operación")).toBeTruthy();
        subtract(3, "3");
        subtract(3, "1", true);
        expect(screen.getByText("Casillas marcadas: 0")).toBeTruthy();
        tap("Pivote en fila 1, columna 1");
        tap("Pivote en fila 2, columna 2");
        comprobar();
        expect(correct()).toBe("false");
        tap("Pivote en fila 2, columna 2");
        tap("Pivote en fila 2, columna 3");
        comprobar();
        expect(screen.getByText("Rango = 2")).toBeTruthy();
      },
      M12Grafos: () => {
        tap("De 2 a 1");
        expect(screen.getByText(/Revisa el sentido/)).toBeTruthy();
        tap("De 2 a 1");
        ["De 1 a 2", "De 2 a 3", "De 3 a 1", "De 3 a 4", "De 4 a 2"].forEach(tap);
        expect(screen.getByText("Flechas representadas: 5 de 5")).toBeTruthy();
      },
    };
    for (const [, file, k] of LESSONS) {
      openAt(k, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
