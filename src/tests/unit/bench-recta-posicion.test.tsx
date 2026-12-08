// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BenchPracticeContext } from "@/components/lesson/bench/practice";
import { SlideBench } from "@/components/lesson/bench/SlideBench";
import { CASOS_POSICION } from "@/components/lesson/bench/practica-recta-posicion";
import { diedricoPracticas } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";
import type { Pt } from "@/components/lesson/bench/geometry";

afterEach(cleanup);

/* Mismas constantes que la práctica: L.T. en y = 200 y origen del dibujo en x = 340. */
const v = (p: [number, number, number]): Pt => [340 + p[0], 200 - p[2]];
const h = (p: [number, number, number]): Pt => [340 + p[0], 200 + p[1]];
const BANDEJA = { v: [120, 338] as Pt, p: [200, 338] as Pt };

function montar(a: number) {
  const onCheck = vi.fn();
  render(
    <BenchPracticeContext.Provider value={{ onCheck }}>
      <SlideBench block={{ kind: "bench", scene: "recta-posicion-practica", params: { a }, notes: [{ title: "Recta", text: "Texto" }] }} />
    </BenchPracticeContext.Provider>,
  );
  const svg = () => screen.getByTestId("bench-practica");
  const arrastrar = (de: Pt, a: Pt) => {
    fireEvent.pointerDown(svg(), { clientX: de[0], clientY: de[1], pointerId: 1 });
    fireEvent.pointerMove(svg(), { clientX: a[0], clientY: a[1], pointerId: 1 });
    fireEvent.pointerUp(svg(), { pointerId: 1 });
  };
  const aviso = () => screen.queryByTestId("bench-aviso")?.textContent ?? null;
  return { onCheck, svg, arrastrar, aviso };
}

describe("práctica · posiciones de la recta", () => {
  it("el tema tiene un ejercicio separado por cada posición", () => {
    const ejercicios = diedricoPracticas
      .flatMap((g) => g.steps)
      .filter((s) => s.type === "bench_task" && s.scene === "recta-posicion-practica");
    expect(ejercicios).toHaveLength(CASOS_POSICION.length);
    ejercicios.forEach((s, i) => {
      expect(s.type === "bench_task" && s.params?.a).toBe(i);
      expect(s.type === "bench_task" && s.notes).toHaveLength(1);
    });
  });

  it.each(CASOS_POSICION.map((c, i) => [c.n, i] as const))("recta %s: colocando B'' y B' en su sitio se supera y se ve en el espacio", (_n, i) => {
    const caso = CASOS_POSICION[i];
    const { onCheck, svg, arrastrar, aviso } = montar(i);
    expect(svg().getAttribute("data-caso")).toBe(caso.n);
    expect(screen.getByTestId("recta-espacio")).toBeTruthy();
    expect(screen.queryByTestId("recta-espacio-recta")).toBeNull();

    arrastrar(BANDEJA.v, v(caso.B));
    expect(aviso()).toBeNull();
    expect(screen.getByTestId("recta-asa-v").getAttribute("data-colocada")).toBe("true");
    arrastrar(BANDEJA.p, h(caso.B));

    expect(onCheck).toHaveBeenCalledWith({ correct: true, snapshot: { kind: "bench_task", isCorrect: true } });
    expect(svg().getAttribute("data-hecho")).toBe("true");
    expect(screen.getByTestId("recta-espacio-recta")).toBeTruthy();
    expect(screen.getByTestId("bench-resultado").textContent).toBe(caso.ok);
  });

  it("si B' no está en la misma perpendicular que B'', avisa y lo devuelve a la bandeja", () => {
    const caso = CASOS_POSICION[2];
    const { onCheck, arrastrar, aviso } = montar(2);
    arrastrar(BANDEJA.v, v(caso.B));
    const [x, y] = h(caso.B);
    arrastrar(BANDEJA.p, [x - 40, y]);
    expect(aviso()).toMatch(/misma perpendicular/);
    expect(screen.getByTestId("recta-asa-p").getAttribute("data-colocada")).toBe("false");
    expect(onCheck).not.toHaveBeenCalled();
  });

  it("perpendicular al PH: B' fuera de A' no vale", () => {
    const caso = CASOS_POSICION[0];
    const { arrastrar, aviso } = montar(0);
    const [x, y] = h(caso.A);
    arrastrar(BANDEJA.p, [x + 50, y]);
    expect(aviso()).toMatch(/coincidir con A'/);
  });

  it.each([20, 85, 115])("perpendicular al PH: B vale a cualquier cota (%i) y al colocar B' se ve su línea de referencia", (cota) => {
    const caso = CASOS_POSICION[0];
    const { onCheck, arrastrar, aviso } = montar(0);
    arrastrar(BANDEJA.p, h(caso.A));
    expect(aviso()).toBeNull();
    expect(screen.getByTestId("recta-referencia-b")).toBeTruthy();
    arrastrar(BANDEJA.v, v([caso.A[0], caso.A[1], cota]));
    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId("recta-referencia-b")).toBeNull();
  });

  it.each([10, 60, 140])("perpendicular al PV: B vale a cualquier alejamiento (%i)", (alej) => {
    const caso = CASOS_POSICION[1];
    const { onCheck, arrastrar } = montar(1);
    arrastrar(BANDEJA.v, v(caso.A));
    arrastrar(BANDEJA.p, h([caso.A[0], alej, caso.A[2]]));
    expect(onCheck).toHaveBeenCalledTimes(1);
  });

  it("paralela a la L.T.: tras dos fallos sale una guía horizontal y al acertar se quita", () => {
    const caso = CASOS_POSICION[2];
    const { arrastrar, aviso } = montar(2);
    const [x, y] = v(caso.B);
    arrastrar(BANDEJA.v, [x, y - 40]);
    expect(screen.queryByTestId("recta-guia-v")).toBeNull();
    arrastrar(BANDEJA.v, [x, y + 30]);
    expect(aviso()).toMatch(/guía/);
    const linea = screen.getByTestId("recta-guia-v").querySelector("line");
    expect(linea?.getAttribute("y1")).toBe(String(y));
    expect(linea?.getAttribute("y2")).toBe(String(y));
    arrastrar(BANDEJA.v, [x, y]);
    expect(screen.queryByTestId("recta-guia-v")).toBeNull();
    expect(screen.getByTestId("recta-asa-v").getAttribute("data-colocada")).toBe("true");
  });

  it("perpendicular al PH: tras dos fallos con B' se marca A' como guía", () => {
    const caso = CASOS_POSICION[0];
    const { arrastrar } = montar(0);
    const [x, y] = h(caso.A);
    arrastrar(BANDEJA.p, [x + 50, y]);
    arrastrar(BANDEJA.p, [x + 50, y + 30]);
    expect(screen.getByTestId("recta-guia-p").querySelector("circle")?.getAttribute("cx")).toBe(String(x));
    arrastrar(BANDEJA.p, [x, y]);
    expect(screen.queryByTestId("recta-guia-p")).toBeNull();
  });

  it.each([[3, "p"], [4, "v"]] as const)("caso %i: tras dos fallos con la proyección oblicua sale un abanico de opciones y cualquiera de ellas vale", (i, k) => {
    const caso = CASOS_POSICION[i];
    const { onCheck, arrastrar, aviso } = montar(i);
    const fija = k === "p" ? "v" : "p";
    arrastrar(BANDEJA[fija], fija === "v" ? v(caso.B) : h(caso.B));
    const A = k === "p" ? h(caso.A) : v(caso.A);
    /* A la misma distancia de la L.T. que A: no es oblicua. */
    arrastrar(BANDEJA[k], [h(caso.B)[0], A[1]]);
    arrastrar(BANDEJA[k], [h(caso.B)[0], A[1] + 5]);
    expect(aviso()).toMatch(/vale cualquiera/);
    const guia = screen.getByTestId(`recta-guia-${k}`);
    expect(guia.getAttribute("data-abanico")).toBe("true");
    const lineas = guia.querySelectorAll("line");
    expect(lineas.length).toBe(3);
    const fin = lineas[1];
    arrastrar(BANDEJA[k], [Number(fin.getAttribute("x2")), Number(fin.getAttribute("y2"))]);
    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId(`recta-guia-${k}`)).toBeNull();
  });

  it("fuera del dibujo avisa", () => {
    const { arrastrar, aviso } = montar(3);
    arrastrar(BANDEJA.v, [200, 120]);
    expect(aviso()).toMatch(/dibujo de la derecha/);
  });

  it("frontal: B'' por debajo de la L.T. también vale (B en otro diedro) y la parte oculta se dibuja de trazos", () => {
    const caso = CASOS_POSICION[4];
    const { onCheck, arrastrar, aviso } = montar(4);
    const [x] = h(caso.B);
    arrastrar(BANDEJA.p, [x, h(caso.A)[1]]);
    arrastrar(BANDEJA.v, [x, 200 + 50]);
    expect(aviso() ?? "").not.toMatch(/encima/);
    expect(onCheck).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("recta-oculta")).toBeTruthy();
  });

  it("frontal: B'' a la misma altura que A'' explica que sería paralela a la L.T.", () => {
    const caso = CASOS_POSICION[4];
    const { arrastrar, aviso } = montar(4);
    arrastrar(BANDEJA.v, [h(caso.B)[0], v(caso.A)[1]]);
    expect(aviso()).toMatch(/paralela a la línea de tierra, un caso particular/);
  });

  it("recta que corta a la L.T.: aunque B quede un poco desviado, la recta pasa exactamente por P", () => {
    const caso = CASOS_POSICION[5];
    const { onCheck, arrastrar } = montar(5);
    const [xv, yv] = v(caso.B);
    const [, yp] = h(caso.B);
    arrastrar(BANDEJA.v, [xv, yv - 6]);
    arrastrar(BANDEJA.p, [xv, yp + 6]);
    expect(onCheck).toHaveBeenCalledTimes(1);
    const P = v(caso.P!);
    for (const l of screen.getByTestId("recta-dibujo").querySelectorAll("line")) {
      const extremos = [[Number(l.getAttribute("x1")), Number(l.getAttribute("y1"))], [Number(l.getAttribute("x2")), Number(l.getAttribute("y2"))]];
      expect(extremos.some(([x, y]) => Math.hypot(x - P[0], y - P[1]) < 0.5)).toBe(true);
    }
  });
});
