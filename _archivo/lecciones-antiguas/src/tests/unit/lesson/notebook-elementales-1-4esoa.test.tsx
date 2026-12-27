import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A73CuadParabola, {
  INITIAL_PARABOLA_4ESO,
  checkCuadParabola4Eso,
} from "@/components/lesson/notebook/eso4a/A73CuadParabola";
import A74CuadGeneral, {
  INITIAL_GENERAL_4ESO,
  checkCuadGeneral4Eso,
} from "@/components/lesson/notebook/eso4a/A74CuadGeneral";
import A75CuadAplicaciones, {
  INITIAL_APLICACIONES_4ESO,
  checkCuadAplicaciones4Eso,
} from "@/components/lesson/notebook/eso4a/A75CuadAplicaciones";
import A76InversaHiperbola, {
  INITIAL_HIPERBOLA_4ESO,
  checkInversaHiperbola4Eso,
} from "@/components/lesson/notebook/eso4a/A76InversaHiperbola";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 10 Otras funciones elementales (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("cuad-parabola-4eso")).toBe("n4a-73");
    expect(notebookTopicForLesson("cuad-general-4eso")).toBe("n4a-74");
    expect(notebookTopicForLesson("cuad-aplicaciones-4eso")).toBe("n4a-75");
    expect(notebookTopicForLesson("inversa-hiperbola-4eso")).toBe("n4a-76");
    expect(notebookTopicForLesson("cuad-parabola-4esob")).toBe("n4a-73");
    expect(notebookTopicForLesson("cuad-general-4esob")).toBe("n4a-74");
    expect(notebookTopicForLesson("cuad-aplicaciones-4esob")).toBe("n4a-75");
    expect(notebookTopicForLesson("inversa-hiperbola-4esob")).toBe("n4a-76");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A73: y = x² − 4
    expect(
      checkCuadParabola4Eso(
        INITIAL_PARABOLA_4ESO.vx,
        INITIAL_PARABOLA_4ESO.vy,
        INITIAL_PARABOLA_4ESO.ax,
        INITIAL_PARABOLA_4ESO.ay,
        INITIAL_PARABOLA_4ESO.bx,
        INITIAL_PARABOLA_4ESO.by,
      ).ok,
    ).toBe(false);
    expect(checkCuadParabola4Eso(0, 0, -2, 0, 2, 0).message).toMatch(/\(0, −4\)/);
    expect(checkCuadParabola4Eso(0, -4, -1, 0, 2, 0).message).toMatch(/\(−2, 0\)/);
    expect(checkCuadParabola4Eso(0, -4, -2, 0, 3, 0).message).toMatch(/\(2, 0\)/);
    expect(checkCuadParabola4Eso(0, -4, -2, 0, 2, 0).ok).toBe(true);

    // A74: y = x² − 6x + 6
    expect(
      checkCuadGeneral4Eso(
        INITIAL_GENERAL_4ESO.vx,
        INITIAL_GENERAL_4ESO.vy,
        INITIAL_GENERAL_4ESO.ly,
        INITIAL_GENERAL_4ESO.ry,
      ).ok,
    ).toBe(false);
    expect(checkCuadGeneral4Eso(2, -3, 1, 1).message).toMatch(/x_v.*= 3/);
    expect(checkCuadGeneral4Eso(3, 0, 1, 1).message).toMatch(/−3/);
    expect(checkCuadGeneral4Eso(3, -3, 2, 1).message).toMatch(/L en \(1, 2\)/);
    expect(checkCuadGeneral4Eso(3, -3, 1, 3).message).toMatch(/R en \(5, 3\)/);
    expect(checkCuadGeneral4Eso(3, -3, 1, 1).ok).toBe(true);

    // A75: h = 20t − 5t²
    expect(
      checkCuadAplicaciones4Eso(
        INITIAL_APLICACIONES_4ESO.mx,
        INITIAL_APLICACIONES_4ESO.my,
        INITIAL_APLICACIONES_4ESO.sx,
        INITIAL_APLICACIONES_4ESO.px,
      ).ok,
    ).toBe(false);
    expect(checkCuadAplicaciones4Eso(1, 20, 4, 1).message).toMatch(/2 s/);
    expect(checkCuadAplicaciones4Eso(2, 18, 4, 1).message).toMatch(/20 m/);
    expect(checkCuadAplicaciones4Eso(2, 20, 3, 1).message).toMatch(/4 s/);
    expect(checkCuadAplicaciones4Eso(2, 20, 4, 3).message).toMatch(/bajando/);
    expect(checkCuadAplicaciones4Eso(2, 20, 4, 2).message).toMatch(/t = 1 s/);
    expect(checkCuadAplicaciones4Eso(2, 20, 4, 1).ok).toBe(true);

    // A76: y = 6/x
    expect(
      checkInversaHiperbola4Eso(
        INITIAL_HIPERBOLA_4ESO.ay,
        INITIAL_HIPERBOLA_4ESO.by,
        INITIAL_HIPERBOLA_4ESO.cy,
      ).ok,
    ).toBe(false);
    expect(checkInversaHiperbola4Eso(3, 2, -3).message).toMatch(/\(1, 3\)/);
    expect(checkInversaHiperbola4Eso(6, 3, -3).message).toMatch(/\(3, 3\)/);
    expect(checkInversaHiperbola4Eso(6, 2, 3).message).toMatch(/3\.ᵉʳ cuadrante/);
    expect(checkInversaHiperbola4Eso(6, 2, -2).message).toMatch(/\(−2, −2\)/);
    expect(checkInversaHiperbola4Eso(6, 2, -3).ok).toBe(true);
  });

  it("los retos son 100 % manipulativos sin campos de texto y con botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n4a-73", A73CuadParabola],
      ["n4a-74", A74CuadGeneral],
      ["n4a-75", A75CuadAplicaciones],
      ["n4a-76", A76InversaHiperbola],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa en la construcción inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-73", A73CuadParabola],
      ["n4a-74", A74CuadGeneral],
      ["n4a-75", A75CuadAplicaciones],
      ["n4a-76", A76InversaHiperbola],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("muestran nivel 4.º de ESO A y renderizan las tres hojas de teoría", () => {
    for (const [id, Lesson] of [
      ["n4a-73", A73CuadParabola],
      ["n4a-74", A74CuadGeneral],
      ["n4a-75", A75CuadAplicaciones],
      ["n4a-76", A76InversaHiperbola],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("los cuatro retos se resuelven mediante teclado sobre los puntos arrastrables", () => {
    const press = (label: string, key: string, times: number) => {
      const target = screen.getByRole("button", { name: label });
      for (let i = 0; i < times; i += 1) {
        fireEvent.keyDown(target, { key });
      }
    };

    // A73: V(0, 2) -> (0, -4), A(-1, 3) -> (-2, 0), B(1, 3) -> (2, 0)
    openAt("n4a-73", 3);
    render(<A73CuadParabola />);
    press("Vértice V", "ArrowDown", 6);
    press("Corte izquierdo A", "ArrowLeft", 1);
    press("Corte izquierdo A", "ArrowDown", 3);
    press("Corte derecho B", "ArrowRight", 1);
    press("Corte derecho B", "ArrowDown", 3);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A74: V(2, 0) -> (3, -3), L(1, 3) -> (1, 1), R(5, 3) -> (5, 1)
    openAt("n4a-74", 3);
    render(<A74CuadGeneral />);
    press("Vértice V", "ArrowRight", 1);
    press("Vértice V", "ArrowDown", 3);
    press("Punto izquierdo L en x = 1", "ArrowDown", 2);
    press("Punto derecho R en x = 5", "ArrowDown", 2);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A75: M(1.5, 14) -> (2, 20), S(3, 0) -> (4, 0), P(2, 15) -> (1, 15)
    openAt("n4a-75", 3);
    render(<A75CuadAplicaciones />);
    press("Máximo M", "ArrowRight", 1);
    press("Máximo M", "ArrowUp", 6);
    press("Suelo S", "ArrowRight", 2);
    press("Punto P a 15 m", "ArrowLeft", 2);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();

    // A76: A(1, 2) -> (1, 6), B(3, 4) -> (3, 2), C(-2, 2) -> (-2, -3)
    openAt("n4a-76", 3);
    render(<A76InversaHiperbola />);
    press("Punto A en x = 1", "ArrowUp", 4);
    press("Punto B en x = 3", "ArrowDown", 2);
    press("Punto C en x = −2", "ArrowDown", 5);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    cleanup();
  });
});
