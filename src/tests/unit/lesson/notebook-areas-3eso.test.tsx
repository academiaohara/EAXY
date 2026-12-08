import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T52, { checkTrapezoid3 } from "@/components/lesson/notebook/eso3/T52AreaCuadrilateros";
import T53, { checkTriangle3 } from "@/components/lesson/notebook/eso3/T53AreaTriangulos";
import T54, { checkPentagon3 } from "@/components/lesson/notebook/eso3/T54AreaPoligonos";
import T55, { checkCircleScale } from "@/components/lesson/notebook/eso3/T55CirculoLongitudArea";
import T56, { checkSegment3 } from "@/components/lesson/notebook/eso3/T56AreasFigurasCurvas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 09 Problemas métricos en el plano (5–9)", () => {
  it("las cinco últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("area-cuadrilateros-3eso")).toBe("n3e-52");
    expect(notebookTopicForLesson("area-triangulos-3eso")).toBe("n3e-53");
    expect(notebookTopicForLesson("area-poligonos-3eso")).toBe("n3e-54");
    expect(notebookTopicForLesson("circulo-longitud-area-3eso")).toBe("n3e-55");
    expect(notebookTopicForLesson("areas-figuras-curvas-3eso")).toBe("n3e-56");
  });

  it("validadores puros de las cinco lecciones", () => {
    expect(checkTrapezoid3(8, 5).ok).toBe(true);
    expect(checkTrapezoid3(9, 3).ok).toBe(false);
    expect(checkTrapezoid3(9, 3).message).toMatch(/lado oblicuo/);
    expect(checkTrapezoid3(7, 4).ok).toBe(false);
    expect(checkTrapezoid3(7, 4).message).toMatch(/18 cm²/);

    expect(checkTriangle3(5, 4).ok).toBe(true);
    expect(checkTriangle3(2, 6).ok).toBe(false);
    expect(checkTriangle3(2, 6).message).toMatch(/isósceles/);
    expect(checkTriangle3(5, 5).ok).toBe(false);
    expect(checkTriangle3(5, 5).message).toMatch(/5 cm/);

    expect(checkPentagon3(3, 7).ok).toBe(true);
    expect(checkPentagon3(4, 6).ok).toBe(false);
    expect(checkPentagon3(4, 6).message).toMatch(/tejado/);
    expect(checkPentagon3(4, 8).ok).toBe(false);
    expect(checkPentagon3(4, 8).message).toMatch(/30 u²/);

    expect(checkCircleScale(6, 4).ok).toBe(true);
    expect(checkCircleScale(4, 2).ok).toBe(false);
    expect(checkCircleScale(4, 2).message).toMatch(/12π cm/);
    expect(checkCircleScale(6, 2).ok).toBe(false);
    expect(checkCircleScale(6, 2).message).toMatch(/4 veces/);

    expect(checkSegment3(6, 90).ok).toBe(true);
    expect(checkSegment3(4, 120).ok).toBe(false);
    expect(checkSegment3(4, 120).message).toMatch(/9π cm²/);
    expect(checkSegment3(3, 360).ok).toBe(false);
    expect(checkSegment3(3, 360).message).toMatch(/18 cm²/);
  });

  it("los cinco retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-52", T52],
      ["n3e-53", T53],
      ["n3e-54", T54],
      ["n3e-55", T55],
      ["n3e-56", T56],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("comprobar la construcción inicial muestra el diagnóstico de error en cada reto", () => {
    for (const [id, Lesson] of [
      ["n3e-52", T52],
      ["n3e-53", T53],
      ["n3e-54", T54],
      ["n3e-55", T55],
      ["n3e-56", T56],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
