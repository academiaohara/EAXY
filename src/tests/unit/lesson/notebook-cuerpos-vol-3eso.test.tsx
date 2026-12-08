import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T62, { checkCylinderTank } from "@/components/lesson/notebook/eso3/T62VolumenPrismaCilindro";
import T63, { checkFrustumAndCone } from "@/components/lesson/notebook/eso3/T63VolumenPiramideCono";
import T64, { checkSphereAndCylinder } from "@/components/lesson/notebook/eso3/T64VolumenEsfera";
import T65, { checkGeoCoords } from "@/components/lesson/notebook/eso3/T65CoordenadasGeograficas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 10 Cuerpos geométricos (volúmenes y coordenadas)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("volumen-prisma-cilindro-3eso")).toBe("n3e-62");
    expect(notebookTopicForLesson("volumen-piramide-cono-3eso")).toBe("n3e-63");
    expect(notebookTopicForLesson("volumen-esfera-3eso")).toBe("n3e-64");
    expect(notebookTopicForLesson("coordenadas-geograficas-3eso")).toBe("n3e-65");
  });

  it("validadores puros de las cuatro lecciones", () => {
    expect(checkCylinderTank(3, 10).ok).toBe(true);
    expect(checkCylinderTank(2, 6).ok).toBe(false);
    expect(checkCylinderTank(2, 6).message).toMatch(/75,36/);
    expect(checkCylinderTank(5, 4).message).toMatch(/314/);

    expect(checkFrustumAndCone(6, 90).ok).toBe(true);
    expect(checkFrustumAndCone(4, 90).ok).toBe(false);
    expect(checkFrustumAndCone(4, 90).message).toMatch(/138,67/);
    expect(checkFrustumAndCone(6, 150).ok).toBe(false);
    expect(checkFrustumAndCone(6, 150).message).toMatch(/150 cm³/);

    expect(checkSphereAndCylinder(6, 60).ok).toBe(true);
    expect(checkSphereAndCylinder(3, 60).ok).toBe(false);
    expect(checkSphereAndCylinder(3, 60).message).toMatch(/113,04/);
    expect(checkSphereAndCylinder(4, 60).message).toMatch(/267,95/);
    expect(checkSphereAndCylinder(6, 45).ok).toBe(false);
    expect(checkSphereAndCylinder(6, 45).message).toMatch(/45 cm³/);

    expect(checkGeoCoords(-30, 30, 21).ok).toBe(true);
    expect(checkGeoCoords(-30, -30, 21).ok).toBe(false);
    expect(checkGeoCoords(-30, -30, 21).message).toMatch(/30° N/);
    expect(checkGeoCoords(30, 30, 21).message).toMatch(/30° O/);
    expect(checkGeoCoords(-30, 30, 3).message).toMatch(/más tarde/);
    expect(checkGeoCoords(-30, 30, 12).message).toMatch(/21 h/);
  });

  it("los retos no tienen campos de texto y muestran el botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-62", T62],
      ["n3e-63", T63],
      ["n3e-64", T64],
      ["n3e-65", T65],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa si la construcción aún no cumple el reto", () => {
    openAt("n3e-62", 3);
    render(<T62 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
