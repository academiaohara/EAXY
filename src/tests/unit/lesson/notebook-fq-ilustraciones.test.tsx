import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { FiguraTecnica } from "@/components/lesson/notebook/figura-tecnica";

type Props = { x: number; y: number; opacity: number; rotate: number };
const modules = import.meta.glob(
  [
    "/src/components/lesson/notebook/fq3/tema*-sketches.tsx",
    "/src/components/lesson/notebook/fq4/tema*-sketches.tsx",
    "/src/components/lesson/notebook/fq1b/tema*-sketches.tsx",
  ],
  { eager: true },
) as Record<string, Record<string, ComponentType<Props>>>;

describe("Ilustraciones de Física y Química", () => {
  it("encuentra láminas de los tres cursos", () => {
    for (const course of ["fq3", "fq4", "fq1b"]) {
      expect(Object.keys(modules).some((path) => path.includes(`/${course}/`))).toBe(true);
    }
  });

  it("coloca la figura sin interceptar los controles", () => {
    const svg = renderToStaticMarkup(
      <svg>
        <FiguraTecnica x={240} y={160} opacity={0.75} rotate={15}>
          <circle cx={240} cy={160} r={10} />
        </FiguraTecnica>
      </svg>,
    );
    expect(svg).toContain('pointer-events="none"');
    expect(svg).toContain('rotate(15 240 160)');
    expect(svg).toContain('opacity="0.75"');
  });

  it.each(Object.entries(modules))("dibuja %s en SVG", (path, figures) => {
    const components = Object.entries(figures).filter(([, Figure]) => typeof Figure === "function");
    expect(components.length).toBeGreaterThan(0);
    for (const [name, Figure] of components) {
      const svg = renderToStaticMarkup(
        <svg viewBox="0 0 480 320">
          <Figure x={240} y={160} opacity={0.75} rotate={15} />
        </svg>,
      );
      const context = `${path} · ${name}`;
      expect(svg, context).toMatch(/<(path|rect|circle|ellipse|line|polygon|polyline)\b/);
      expect(svg, context).not.toMatch(/<(image|img)\b|NaN|Infinity/);
    }
  });
});
