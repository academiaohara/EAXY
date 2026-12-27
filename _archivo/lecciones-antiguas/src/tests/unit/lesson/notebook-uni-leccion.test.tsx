import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Leccion, type HojaReto } from "@/components/lesson/notebook/uni-alg/hojas";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const RETO: HojaReto = { titulo: "Reto: prueba", lead: "Coloca el punto.", caption: "Arrastra.", result: null, onCheck: () => {}, figura: <svg /> };

const montar = (reto?: HojaReto, eyebrow?: string) =>
  render(
    <Leccion
      id="leccion-prueba"
      title="Prueba"
      teoria={[{ titulo: "Idea", eyebrow: "teoría", textos: [<p key="a">Uno</p>], figura: () => <svg /> }]}
      calculo={{ titulo: "El proceso", eyebrow, lead: "Qué se pide.", caption: "Aviso.", steps: [{ tex: "x = y", reason: "Porque sí." }] }}
      reto={reto}
      dudas={reto ? [[], [], []] : [[], []]}
      onReset={() => {}}
    />,
  );
const hojas = () => screen.getAllByRole("button", { name: /^Hoja \d+: / });

describe("University; armazón de la lección", () => {
  it("sin reto acaba en «Cómo se calcula»", () => {
    montar();
    expect(hojas()).toHaveLength(2);
    fireEvent.click(hojas()[1]!);
    expect(screen.getByText("Cómo se calcula; fórmula y proceso")).toBeInTheDocument();
    expect(screen.queryByText(/Construye y comprueba/)).toBeNull();
  });

  it("con reto lo pone en la última hoja, y el rótulo de la de cálculo se puede cambiar", () => {
    montar(RETO, "Cómo se decide");
    expect(hojas()).toHaveLength(3);
    fireEvent.click(hojas()[1]!);
    expect(screen.getByText("Cómo se decide")).toBeInTheDocument();
    fireEvent.click(hojas()[2]!);
    expect(screen.getByText(/Construye y comprueba/)).toBeInTheDocument();
  });
});
