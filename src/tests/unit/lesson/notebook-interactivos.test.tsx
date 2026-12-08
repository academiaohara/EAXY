import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Abaco, abacusNumber, addBead } from "@/components/lesson/notebook/interactivos/Abaco";
import { removePiece, Scale, type Eq } from "@/components/lesson/notebook/naturales-1eso/balanza";

describe("interactivos de la libreta", () => {
  it("ábaco: diez bolas de una varilla se canjean por una de la siguiente", () => {
    expect(addBead({ c: 0, d: 0, u: 3 }, "u")).toEqual({ value: { c: 0, d: 0, u: 4 }, carried: null });
    expect(addBead({ c: 0, d: 1, u: 9 }, "u")).toEqual({ value: { c: 0, d: 2, u: 0 }, carried: "u" });
    expect(addBead({ c: 0, d: 9, u: 9 }, "u")?.value).toEqual({ c: 1, d: 0, u: 0 });
    // 999 no cabe en tres varillas: no se añade nada.
    expect(addBead({ c: 9, d: 9, u: 9 }, "u")).toBeNull();
    expect(abacusNumber({ c: 3, d: 0, u: 5 })).toBe(305);
  });

  it("ábaco interactivo: pulsar una varilla añade una bola", () => {
    render(
      <svg>
        <Abaco value={{ c: 0, d: 1, u: 0 }} interactive />
      </svg>,
    );
    const units = screen.getByRole("button", { name: "Añadir una bola a las unidades" });
    fireEvent.click(units);
    fireEvent.click(units);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("balanza: quitar piezas de un plato", () => {
    const eq: Eq = { l: { x: 2, u: 3 }, r: { x: 0, u: 11 } };
    expect(removePiece(eq, "l", "u")).toEqual({ l: { x: 2, u: 2 }, r: { x: 0, u: 11 } });
    expect(removePiece(eq, "r", "x")).toBe(eq);
  });

  it("balanza: solo las piezas de una balanza manipulable son botones", () => {
    const eq: Eq = { l: { x: 1, u: 2 }, r: { x: 0, u: 5 } };
    const { rerender } = render(
      <svg>
        <Scale eq={eq} tilt={0} />
      </svg>,
    );
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    const taken: string[] = [];
    rerender(
      <svg>
        <Scale eq={eq} tilt={0} onPiece={(side, piece) => taken.push(`${side}${piece}`)} />
      </svg>,
    );
    expect(screen.getAllByRole("button")).toHaveLength(8);
    fireEvent.keyDown(screen.getByRole("button", { name: "Quitar una caja del plato izquierdo" }), { key: "Enter" });
    expect(taken).toEqual(["lx"]);
  });
});
