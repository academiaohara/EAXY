import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  TrenEngranajes,
  alPulsarPuesto,
  analizarTren,
  estadoEtapa,
  explicarTren,
  type Puestos,
} from "@/components/lesson/notebook/interactivos/TrenEngranajes";

afterEach(cleanup);

describe("Banco de engranajes (lógica)", () => {
  it("solo engranan las ruedas cuyos dientes suman lo que piden los ejes", () => {
    expect(estadoEtapa(12, 36, 48)).toBe("engrana");
    expect(estadoEtapa(12, 24, 48)).toBe("separadas");
    expect(estadoEtapa(12, 48, 48)).toBe("chocan");
    expect(estadoEtapa(12, null, 48)).toBe("vacia");
  });

  it("una etapa: la salida gira en sentido contrario y a n1·z1/z2", () => {
    const a = analizarTren([12, 36], 1, 48, 120);
    expect(a.salida).toBe(-40);
    expect(analizarTren([12, 24], 1, 48, 120).salida).toBeNull();
  });

  it("dos etapas: dos engranes devuelven el sentido del motor y multiplican las relaciones", () => {
    // 1600 rpm; 6:48 (×1/8) y 18:36 (×1/2) -> 100 rpm
    const a = analizarTren([6, 48, 18, 36], 2, 54, 1600);
    expect(a.salida).toBe(100);
    expect(a.rpm[1]).toBe(-200);
    // Si la primera etapa se atasca, la segunda no gira
    const b = analizarTren([6, 40, 18, 36], 2, 54, 1600);
    expect(b.estados).toEqual(["separadas", "engrana"]);
    expect(b.salida).toBeNull();
  });

  it("pulsar un puesto pone la rueda elegida, quita la que hay y respeta las fijas", () => {
    const fijo = [true, false];
    const z: Puestos = [12, null];
    const puesta = alPulsarPuesto(z, fijo, 36, 1);
    expect(puesta).toEqual({ z: [12, 36], sel: null });
    expect(alPulsarPuesto(puesta.z, fijo, null, 1).z).toEqual([12, null]);
    expect(alPulsarPuesto(z, fijo, 36, 0).z).toBe(z);
  });

  it("explica el fallo con su causa", () => {
    expect(explicarTren([12, 24], 1, 48, 120, -40).message).toMatch(/separadas/);
    expect(explicarTren([12, 48], 1, 48, 120, -40).message).toMatch(/chocan/);
    expect(explicarTren([12, 36], 1, 48, 120, -40).ok).toBe(true);
    expect(explicarTren([12, null], 1, 48, 120, -40).ok).toBe(false);
  });
});

describe("Banco de engranajes (dibujo)", () => {
  it("se pulsa la rueda de la bandeja y después el puesto", () => {
    const picks: (number | null)[] = [];
    const slots: number[] = [];
    render(
      <svg>
        <TrenEngranajes
          z={[12, null]}
          fijo={[true, false]}
          etapas={1}
          suma={48}
          n0={120}
          sel={null}
          t={0}
          interactive
          onPick={(v) => picks.push(v)}
          onSlot={(i) => slots.push(i)}
        />
      </svg>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Rueda de 36 dientes" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Puesto B: vacío" }), { key: "Enter" });
    expect(picks).toEqual([36]);
    expect(slots).toEqual([1]);
    expect(screen.queryByRole("button", { name: /Puesto A/ })).toBeNull();
  });
});
