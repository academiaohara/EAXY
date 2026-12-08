import { describe, expect, it } from "vitest";
import {
  ecuacion,
  equilibrada,
  estadoInicial,
  pesoCaja,
  platoQueBaja,
  quitar,
  resuelta,
  type EstadoBalanza,
} from "@/lib/lesson/mesa-balanza";

const paso = (e: EstadoBalanza, lado: "izq" | "der", tipo: "caja" | "bola") => {
  const r = quitar(e, lado, tipo);
  if (!r.estado) throw new Error(r.aviso);
  return r.estado;
};

describe("mesa de la balanza", () => {
  it("quitar de un solo plato la inclina y del otro la equilibra", () => {
    const reto = { a: 1, b: 3, c: 7 };
    const x = pesoCaja(reto);
    let e = estadoInicial(reto);
    expect(equilibrada(e, x)).toBe(true);
    e = paso(e, "izq", "bola");
    expect(platoQueBaja(e, x)).toBe("der");
    expect(ecuacion(e, x)).toBe("x + 2 \\neq 7");
    e = paso(e, "der", "bola");
    expect(equilibrada(e, x)).toBe(true);
  });

  it("con varias cajas se descubre la división quitando una caja y las bolitas que equilibran", () => {
    const reto = { a: 3, b: 0, c: 12 };
    const x = pesoCaja(reto);
    let e = estadoInicial(reto);
    for (let k = 0; k < 2; k += 1) {
      e = paso(e, "izq", "caja");
      for (let i = 0; i < 4; i += 1) e = paso(e, "der", "bola");
      expect(equilibrada(e, x)).toBe(true);
    }
    expect(resuelta(e, x)).toBe(true);
    expect(e.der.bolas).toBe(4);
  });

  it("no deja quitar la última caja ni lo que no hay", () => {
    let e = estadoInicial({ a: 1, b: 0, c: 5 });
    expect(quitar(e, "izq", "caja").estado).toBeNull();
    expect(quitar(e, "izq", "bola").estado).toBeNull();
    e = paso(e, "der", "bola");
    expect(resuelta(e, 5)).toBe(false);
  });
});
