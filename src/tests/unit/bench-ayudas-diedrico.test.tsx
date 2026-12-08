// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BenchPracticeContext } from "@/components/lesson/bench/practice";
import { SlideBench } from "@/components/lesson/bench/SlideBench";
import { BENCH_STEPS } from "@/components/lesson/bench/scenes";
import type { BenchSceneId } from "@/lib/lesson/types";
import type { Pt } from "@/components/lesson/bench/geometry";

afterEach(cleanup);

/** Ayudas por fallos en las prácticas del sistema diédrico: guía al 2.º fallo, sitio marcado al 3.º y se quitan al acertar. */

function montar(scene: BenchSceneId) {
  const onCheck = vi.fn();
  const notas = Array.from({ length: BENCH_STEPS[scene] }, (_, i) => ({ title: `T${i}`, text: `Paso ${i}` }));
  render(
    <BenchPracticeContext.Provider value={{ onCheck }}>
      <SlideBench block={{ kind: "bench", scene, notes: notas }} />
    </BenchPracticeContext.Provider>,
  );
  const svg = () => screen.getByTestId("bench-practica");
  const arrastrar = (de: Pt, a: Pt) => {
    fireEvent.pointerDown(svg(), { clientX: de[0], clientY: de[1], pointerId: 1 });
    fireEvent.pointerMove(svg(), { clientX: a[0], clientY: a[1], pointerId: 1 });
    fireEvent.pointerUp(svg(), { pointerId: 1 });
  };
  const aviso = () => screen.queryByTestId("bench-aviso")?.textContent ?? "";
  return { onCheck, svg, arrastrar, aviso };
}

/** Centro del círculo que marca el sitio de una guía. */
const sitio = (testid: string): Pt => {
  const c = screen.getByTestId(testid).querySelector("circle")!;
  return [Number(c.getAttribute("cx")), Number(c.getAttribute("cy"))];
};

/** Tres fallos con la pieza: guía al segundo, sitio al tercero; luego se suelta en el sitio y la ayuda desaparece. */
function recorreAyuda(m: ReturnType<typeof montar>, bandeja: Pt, mal: Pt, guia: string, asa: string) {
  m.arrastrar(bandeja, mal);
  expect(screen.queryByTestId(guia)).toBeNull();
  m.arrastrar(bandeja, mal);
  expect(screen.getByTestId(guia).getAttribute("data-nivel")).toBe("guia");
  expect(m.aviso()).toMatch(/guía/);
  m.arrastrar(bandeja, mal);
  expect(screen.getByTestId(guia).getAttribute("data-nivel")).toBe("sitio");
  expect(m.aviso()).toMatch(/sitio/);
  m.arrastrar(bandeja, sitio(guia));
  expect(screen.queryByTestId(guia)).toBeNull();
  expect(screen.getByTestId(asa).getAttribute("data-colocada")).toBe("true");
}

const PLANOS: [BenchSceneId, string][] = [
  ["plano-pertenencia-practica", "Hp"],
  ["plano-lineas-practica", "Hp"],
  ["perfil-tercera-practica", "A1"],
  ["perfil-trazas-practica", "H1"],
  ["plano-especiales-practica", "A2"],
  ["figura-plana-practica", "P0"],
  ["rectas-cortan-practica", "P0"],
  ["rectas-cruzan-practica", "Q"],
];

describe("ayudas por fallos · prácticas de planos y rectas", () => {
  it.each(PLANOS)("%s: guía, sitio y se quita al acertar", (scene, k) => {
    const m = montar(scene);
    recorreAyuda(m, [60, 336], [45, 62], `pert-guia-${k}`, `pert-asa-${k}`);
  });

  it("plano perpendicular al 1.er bisector: α₂ vale en cualquier punto de la simétrica de α₁", () => {
    const m = montar("plano-especiales-practica");
    /* N = (330, 190), α₁ baja con pendiente 0,7: la simétrica sube con la misma pendiente. Un punto cualquiera de ella. */
    m.arrastrar([60, 336], [330 + 100, 190 - 70]);
    expect(screen.getByTestId("pert-asa-A2").getAttribute("data-colocada")).toBe("true");
  });
});

describe("ayudas por fallos · punto en los diedros", () => {
  it("A'': tras fallar se marca el tramo de la línea de referencia y después el sitio", () => {
    const m = montar("punto-diedros-practica");
    fireEvent.click(screen.getByTestId("punto-vista-perfil"));
    /* A tiene cota 70 y x = 375: un sitio equivocado es el del otro lado de la L.T. */
    recorreAyuda(m, [400, 330], [375, 190 + 70], "punto-guia-v", "punto-asa-v");
  });
});

describe("ayudas por fallos · trazas de la recta", () => {
  it("H'' (en la L.T.): guía, sitio y se quita al acertar", () => {
    const m = montar("recta-trazas-practica");
    recorreAyuda(m, [80, 336], [60, 70], "traza-guia-Hv", "traza-asa-Hv");
  });
});

describe("ayudas por fallos · trazas del plano", () => {
  it("traza oblicua en el lado equivocado: tras dos fallos sale un abanico de opciones", () => {
    const m = montar("plano-trazas-practica");
    m.arrastrar([90, 335], [450, 100]);
    m.arrastrar([90, 335], [450, 100]);
    expect(screen.getByTestId("plano-guia-h").getAttribute("data-abanico")).toBe("true");
    expect(m.aviso()).toMatch(/vale cualquiera/);
    m.arrastrar([90, 335], [450, 300]);
    expect(screen.queryByTestId("plano-guia-h")).toBeNull();
    expect(screen.getByTestId("plano-asa-h").getAttribute("data-colocada")).toBe("true");
  });

  it("se marcan las dos mitades de la hoja (plano vertical y horizontal)", () => {
    montar("plano-trazas-practica");
    expect(screen.getByTestId("plano-zonas").textContent).toMatch(/Plano vertical.*Plano horizontal/);
  });
});
