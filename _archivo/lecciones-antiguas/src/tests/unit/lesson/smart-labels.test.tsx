import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SmartLabel } from "@/components/lesson/labels";
import { boundingBox, clippedLength, overlapArea, rect, type Vec } from "@/components/lesson/labels/geometry";
import { placeLabels, type LabelSpec, type Scene } from "@/components/lesson/labels/placement";
import { boundsFor, collectScene, parsePathData } from "@/components/lesson/labels/scene-dom";
import { clearPin, exportPins, getPin, resetLabelStore, setPin } from "@/components/lesson/labels/store";

const stroke = (pts: Vec[], weight = 1) => ({ pts, bbox: boundingBox(pts), weight });
const empty = (bounds = rect(0, 0, 480, 320)): Scene => ({ bounds, strokes: [], boxes: [], shades: [] });
const label = (over: Partial<LabelSpec> = {}): LabelSpec => ({
  key: "P",
  anchor: { x: 200, y: 150 },
  w: 20,
  h: 16,
  preferred: { x: 23, y: -15 },
  ...over,
});

describe("geometría", () => {
  it("mide la parte de un segmento dentro de un rectángulo", () => {
    expect(clippedLength({ x: -10, y: 5 }, { x: 30, y: 5 }, rect(0, 0, 10, 10))).toBeCloseTo(10);
    expect(clippedLength({ x: -10, y: 20 }, { x: 30, y: 20 }, rect(0, 0, 10, 10))).toBe(0);
    expect(overlapArea(rect(0, 0, 10, 10), rect(5, 5, 10, 10))).toBe(25);
  });
});

describe("placeLabels", () => {
  it("respeta la posición del autor si no estorba a nada", () => {
    const [p] = placeLabels([label()], empty());
    expect(p.offset).toEqual({ x: 23, y: -15 });
    expect(p.leader).toBe(false);
  });

  it("respeta también una posición del autor alejada del ancla", () => {
    const [p] = placeLabels([label({ preferred: { x: 0, y: -40 } })], empty());
    expect(p.offset).toEqual({ x: 0, y: -40 });
  });

  it("se aparta de una recta que pasa por la posición preferida", () => {
    const scene = empty();
    // Recta y = −x + 350 que cruza justo por encima a la derecha del ancla.
    scene.strokes.push(stroke([{ x: 0, y: 342 }, { x: 480, y: -138 }]));
    const [p] = placeLabels([label()], scene);
    expect(clippedLength({ x: 0, y: 342 }, { x: 480, y: -138 }, p.rect)).toBe(0);
  });

  it("no tapa textos (números de los ejes) ni puntos", () => {
    const scene = empty();
    scene.boxes.push({ rect: rect(213, 157, 30, 18), kind: "text", weight: 1 });
    const [p] = placeLabels([label({ preferred: { x: 23, y: 15 } })], scene);
    expect(overlapArea(p.rect, rect(213, 157, 30, 18))).toBe(0);
  });

  it("no se sale del área visible", () => {
    const [p] = placeLabels([label({ anchor: { x: 470, y: 10 } })], empty());
    expect(p.rect.x + p.rect.w).toBeLessThanOrEqual(480);
    expect(p.rect.y).toBeGreaterThanOrEqual(0);
  });

  it("prefiere sitio fuera de la región sombreada", () => {
    const scene = empty();
    const poly = [{ x: 200, y: 0 }, { x: 480, y: 0 }, { x: 480, y: 150 }, { x: 200, y: 150 }];
    scene.shades.push({ poly, bbox: boundingBox(poly), weight: 1 });
    const [p] = placeLabels([label()], scene);
    expect(p.center.y > 150 || p.center.x < 200).toBe(true);
  });

  it("dos rótulos del mismo punto no se solapan", () => {
    const [a, b] = placeLabels([label({ key: "A" }), label({ key: "B" })], empty());
    expect(overlapArea(a.rect, b.rect)).toBe(0);
  });

  it("no salta si la posición anterior sigue siendo buena", () => {
    const previous = new Map([["P", { x: -23, y: 15 }]]);
    const [p] = placeLabels([label()], empty(), { previous });
    expect(p.offset).toEqual({ x: -23, y: 15 });
  });

  it("una posición fijada a mano manda y lleva línea de referencia si queda lejos", () => {
    const [p] = placeLabels([label({ pinned: { x: 80, y: -60 } })], empty());
    expect(p.pinned).toBe(true);
    expect(p.offset).toEqual({ x: 80, y: -60 });
    expect(p.leader).toBe(true);
  });

  it("con la zona del ancla llena busca sitio junto a otro punto del elemento", () => {
    const scene = empty();
    // Todo alrededor del ancla está ocupado por texto.
    scene.boxes.push({ rect: rect(110, 60, 180, 180), kind: "text", weight: 1 });
    const [p] = placeLabels([label({ along: [{ x: 380, y: 150 }] })], scene);
    expect(overlapArea(p.rect, rect(110, 60, 180, 180))).toBe(0);
  });
});

describe("lectura del DOM", () => {
  it("convierte trayectorias en polilíneas", () => {
    expect(parsePathData("M0,0 L10,0 h5 v5 Z")).toEqual([
      [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 15, y: 0 }, { x: 15, y: 5 }, { x: 0, y: 0 }],
    ]);
    expect(parsePathData("M0 0 10 10 M20 20 30 30")).toHaveLength(2);
  });

  it("clasifica trazos, textos, puntos, sombreados y cuadrícula", () => {
    const { container } = render(
      <svg viewBox="0 0 480 320">
        <line x1="0" y1="100" x2="480" y2="100" stroke="#000" strokeWidth="2" />
        <line data-label-weight="0.1" x1="0" y1="50" x2="480" y2="50" stroke="#ccc" />
        <text x="40" y="300" fontSize="16">
          12
        </text>
        <circle cx="200" cy="200" r="5" fill="#f00" />
        <rect x="300" y="150" width="100" height="100" fill="#00f" fillOpacity="0.2" />
        <rect data-label-ignore="" x="0" y="0" width="480" height="320" fill="transparent" />
        <path d="M0 0 L10 10" fill="none" stroke="none" />
      </svg>,
    );
    const svg = container.querySelector("svg")!;
    const scene = collectScene(svg, boundsFor(svg, svg.firstElementChild!));
    // Solo las dos rectas tienen trazo: el punto y el sombreado no llevan contorno.
    expect(scene.strokes.map((s) => s.weight)).toEqual([1, 0.1]);
    expect(scene.boxes.map((b) => b.kind).sort()).toEqual(["solid", "text"]);
    expect(scene.shades).toHaveLength(1);
  });

  it("el área visible tiene en cuenta el recorte del dibujo", () => {
    const { container } = render(
      <svg viewBox="0 0 480 320">
        <defs>
          <clipPath id="c">
            <rect x="36" y="14" width="432" height="278" />
          </clipPath>
        </defs>
        <g clipPath="url(#c)">
          <g id="target" />
        </g>
      </svg>,
    );
    const svg = container.querySelector("svg")!;
    expect(boundsFor(svg, container.querySelector("#target")!)).toEqual({ x: 38, y: 16, w: 428, h: 274 });
  });
});

describe("<SmartLabel>", () => {
  afterEach(() => resetLabelStore());

  const flush = () => act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });

  it("se queda donde lo escribió el autor si hay sitio", async () => {
    const { container } = render(
      <svg viewBox="0 0 480 320" aria-label="Libre">
        <SmartLabel at={[200, 150]} color="#123">
          P
        </SmartLabel>
      </svg>,
    );
    await flush();
    const inner = container.querySelector("[data-smart-label] > g")!;
    expect(inner.getAttribute("transform")).toBe("translate(0 0)");
    expect(container.querySelector("[data-label-edit-box]")).toBeNull();
  });

  it("se aparta de una recta que tapa su sitio preferido", async () => {
    const { container } = render(
      <svg viewBox="0 0 480 320" aria-label="Con recta">
        <line x1="0" y1="140" x2="480" y2="140" stroke="#000" strokeWidth="2" />
        <SmartLabel at={[200, 150]} dx={10} dy={-4} color="#123">
          P
        </SmartLabel>
      </svg>,
    );
    await flush();
    const inner = container.querySelector("[data-smart-label] > g")!;
    expect(inner.getAttribute("transform")).not.toBe("translate(0 0)");
  });

  it("usa la posición fijada a mano", async () => {
    setPin(`${window.location.pathname}::Fijado::P`, { x: 60, y: -40 });
    const { container } = render(
      <svg viewBox="0 0 480 320" aria-label="Fijado">
        <SmartLabel at={[200, 150]} color="#123">
          P
        </SmartLabel>
      </svg>,
    );
    await flush();
    expect(container.querySelector("[data-label-leader]")!.getAttribute("d")).toMatch(/^M/);
    clearPin(`${window.location.pathname}::Fijado::P`);
    expect(getPin(`${window.location.pathname}::Fijado::P`)).toBeNull();
    expect(exportPins()).toEqual({});
  });
});
