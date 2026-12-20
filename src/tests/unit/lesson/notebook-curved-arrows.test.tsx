import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { arrowHeadPath, curvedArrow } from "@/components/lesson/notebook/kit";
import { Jump, NumberLine } from "@/components/lesson/notebook/naturales-1eso/shared";

function parseTriangle(d: string): [[number, number], [number, number], [number, number]] {
  const nums = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  expect(nums).toHaveLength(6);
  return [
    [nums[0]!, nums[1]!],
    [nums[2]!, nums[3]!],
    [nums[4]!, nums[5]!],
  ];
}

describe("Puntas de flecha alineadas con la tangente", () => {
  it("arrowHeadPath genera un triángulo isósceles simétrico orientado según la tangente", () => {
    const cases: [number, number, number, number][] = [
      [10, 20, 40, 50], // abajo-derecha
      [40, 20, 10, 50], // abajo-izquierda
      [10, 50, 40, 20], // arriba-derecha
      [40, 50, 10, 20], // arriba-izquierda
      [0, 10, 50, 10], // horizontal
      [20, 60, 20, 10], // vertical
    ];

    for (const [fx, fy, tx, ty] of cases) {
      const d = arrowHeadPath(fx, fy, tx, ty, 10, 0.5);
      expect(d).not.toMatch(/NaN|Infinity/);
      const [tip, left, right] = parseTriangle(d);
      expect(tip[0]).toBeCloseTo(tx, 1);
      expect(tip[1]).toBeCloseTo(ty, 1);

      // Lados laterales iguales (triángulo isósceles)
      const dl = Math.hypot(left[0] - tip[0], left[1] - tip[1]);
      const dr = Math.hypot(right[0] - tip[0], right[1] - tip[1]);
      expect(dl).toBeCloseTo(dr, 1);

      // Eje de simetría (punto medio de la base -> vértice) colineal con la tangente
      const baseMidX = (left[0] + right[0]) / 2;
      const baseMidY = (left[1] + right[1]) / 2;
      const axisX = tip[0] - baseMidX;
      const axisY = tip[1] - baseMidY;
      const tangX = tx - fx;
      const tangY = ty - fy;
      const dot = (axisX * tangX + axisY * tangY) / (Math.hypot(axisX, axisY) * Math.hypot(tangX, tangY));
      expect(dot).toBeCloseTo(1, 3);
    }
  });

  it("curvedArrow recorta el arco antes de la punta y maneja arcos normales, invertidos, por debajo y cortos", () => {
    const cases: Parameters<typeof curvedArrow>[] = [
      [30, 127, 132.9, -10, 235.8, 127, { size: 9.5, tipBack: 3.5 }],
      [235.8, 127, 290.4, 36, 345, 127, { size: 9.5, tipBack: 3.5 }],
      [300, 127, 200, -10, 100, 127, { size: 9.5, tipBack: 3.5 }],
      [100, 133, 200, 270, 300, 133, { size: 9.5, tipBack: 3.5 }],
      [100, 127, 103, 103, 106, 127, { size: 6.5, tipBack: 0.8 }],
    ];

    for (const args of cases) {
      const { arc, head } = curvedArrow(...args);
      expect(arc).toMatch(/^M-?\d/);
      expect(head).toMatch(/^M-?\d/);
      expect(arc).not.toMatch(/NaN|Infinity/);
      expect(head).not.toMatch(/NaN|Infinity/);

      // La punta debe quedar exactamente en la tangente del final del arco recortado o del punto recortado
      const [tip, left, right] = parseTriangle(head);
      const dl = Math.hypot(left[0] - tip[0], left[1] - tip[1]);
      const dr = Math.hypot(right[0] - tip[0], right[1] - tip[1]);
      expect(dl).toBeCloseTo(dr, 1);

      // El arco recortado termina por detrás del vértice de la flecha
      const arcNums = arc.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      expect(arcNums).toHaveLength(6);
      const endX = arcNums[4]!;
      const endY = arcNums[5]!;
      expect(Math.hypot(tip[0] - endX, tip[1] - endY)).toBeGreaterThan(2);
    }

    // Arco degenerado (from === to): sin NaN
    expect(curvedArrow(50, 50, 50, 50, 50, 50)).toEqual({ arc: "", head: "" });
  });

  it("Jump dibuja trazos y puntas válidas hacia la derecha, hacia la izquierda y por debajo", () => {
    const { container } = render(
      <NumberLine label="Saltos" min={-10} max={20} tick={1} every={5}>
        {(line) => (
          <>
            <Jump line={line} from={0} to={10} label="+10" />
            <Jump line={line} from={10} to={-4} label="−14" />
            <Jump line={line} from={-4} to={5} label="+9" below />
          </>
        )}
      </NumberLine>,
    );

    const paths = [...container.querySelectorAll("path")];
    // 1 eje + 3 * 2 (arco + punta) = 7 paths
    expect(paths).toHaveLength(7);
    for (const p of paths) {
      const d = p.getAttribute("d") ?? "";
      expect(d.length).toBeGreaterThan(0);
      expect(d).not.toMatch(/NaN|Infinity/);
    }
  });
});
