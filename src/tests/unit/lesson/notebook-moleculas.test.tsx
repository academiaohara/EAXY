import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  EMPTY_MOLECULE,
  MoleculeBuilder,
  addAtom,
  addBond,
  bondOrder,
  bondsOf,
  formulaOf,
  isConnected,
  missing,
  moleculeStatus,
  moveAtom,
  removeAtom,
  validMolecule,
  AREA,
  type Molecule,
} from "@/components/lesson/notebook/interactivos/Moleculas";

afterEach(cleanup);

/** CO₂ de prueba: C en el centro y dos O. */
function co2(orders: [number, number]) {
  let m = addAtom(addAtom(addAtom(EMPTY_MOLECULE, "C"), "O"), "O");
  for (let i = 0; i < orders[0]; i += 1) m = addBond(m, "C1", "O1");
  for (let i = 0; i < orders[1]; i += 1) m = addBond(m, "C1", "O2");
  return m;
}

describe("Constructor de moléculas · lógica", () => {
  it("pone átomos con nombres propios en sitios libres y distintos", () => {
    const m = addAtom(addAtom(addAtom(EMPTY_MOLECULE, "O"), "H"), "H");
    expect(m.atoms.map((a) => a.id)).toEqual(["O1", "H1", "H2"]);
    const spots = new Set(m.atoms.map((a) => `${a.x},${a.y}`));
    expect(spots.size).toBe(3);
  });

  it("los enlaces suben de simple a triple y luego desaparecen", () => {
    let m = co2([0, 0]);
    m = addBond(m, "C1", "O1");
    expect(bondOrder(m, "O1", "C1")).toBe(1);
    m = addBond(addBond(m, "O1", "C1"), "C1", "O1");
    expect(bondOrder(m, "C1", "O1")).toBe(3);
    m = addBond(m, "C1", "O1");
    expect(bondOrder(m, "C1", "O1")).toBe(0);
    expect(addBond(m, "C1", "C1")).toBe(m);
  });

  it("cuenta enlaces, lo que falta y lo que sobra", () => {
    const m = co2([2, 3]);
    expect(bondsOf(m, "C1")).toBe(5);
    expect(missing(m, "C1")).toBe(-1);
    expect(missing(m, "O1")).toBe(0);
    expect(missing(m, "O2")).toBe(-1);
    const st = moleculeStatus(co2([2, 2]));
    expect(st).toMatchObject({ formula: "CO₂", lacking: [], over: [], connected: true });
  });

  it("escribe las fórmulas en el orden habitual", () => {
    const water = addAtom(addAtom(addAtom(EMPTY_MOLECULE, "H"), "O"), "H");
    expect(formulaOf(water)).toBe("H₂O");
    const ammonia = ["H", "H", "N", "H"].reduce((m, el) => addAtom(m, el), EMPTY_MOLECULE);
    expect(formulaOf(ammonia)).toBe("NH₃");
    const methane = ["H", "C", "H", "H", "H"].reduce((m, el) => addAtom(m, el), EMPTY_MOLECULE);
    expect(formulaOf(methane)).toBe("CH₄");
  });

  it("sabe si es una sola pieza, mueve dentro de la mesa y quita átomos con sus enlaces", () => {
    expect(isConnected(co2([2, 0]))).toBe(false);
    expect(isConnected(co2([1, 1]))).toBe(true);
    const moved = moveAtom(co2([1, 1]), "O1", -500, 999);
    expect(moved.atoms.find((a) => a.id === "O1")).toMatchObject({ x: AREA.x0, y: AREA.y1 });
    const rest = removeAtom(co2([1, 1]), "C1");
    expect(rest.atoms).toHaveLength(2);
    expect(rest.bonds).toHaveLength(0);
  });

  it("valida lo guardado", () => {
    expect(validMolecule(co2([2, 2]))).toBe(true);
    expect(validMolecule({ atoms: [{ id: "X1", el: "Xx", x: 0, y: 0 }], bonds: [] })).toBe(false);
    expect(validMolecule({ atoms: [], bonds: [{ a: "C1", b: "O1", order: 1 }] })).toBe(false);
    expect(validMolecule(null)).toBe(false);
  });
});

function Harness({ onState }: { onState?: (m: Molecule) => void }) {
  const [m, setM] = useState<Molecule>(EMPTY_MOLECULE);
  return (
    <svg viewBox="0 0 480 320">
      <MoleculeBuilder
        value={m}
        onChange={(next) => {
          setM(next);
          onState?.(next);
        }}
      />
    </svg>
  );
}

describe("Constructor de moléculas · se maneja pulsando", () => {
  it("construye O=C=O con la bandeja y pulsando átomos y varillas", () => {
    let last: Molecule = EMPTY_MOLECULE;
    render(<Harness onState={(m) => (last = m)} />);
    fireEvent.click(screen.getByRole("button", { name: "Poner un átomo de C en la mesa" }));
    fireEvent.click(screen.getByRole("button", { name: "Poner un átomo de O en la mesa" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Poner un átomo de O en la mesa" }), { key: "Enter" });
    expect(formulaOf(last)).toBe("CO₂");

    const atoms = () => screen.getAllByRole("button", { name: /^Átomo de/ });
    // C con el primer O, dos veces: enlace doble.
    fireEvent.click(atoms()[0]);
    expect(atoms()[0]).toHaveAccessibleName(/seleccionado/);
    fireEvent.click(atoms()[1]);
    fireEvent.click(atoms()[0]);
    fireEvent.click(atoms()[1]);
    // C con el segundo O, con el teclado: simple y luego la varilla lo sube a doble.
    fireEvent.keyDown(atoms()[0], { key: "Enter" });
    fireEvent.keyDown(atoms()[2], { key: " " });
    fireEvent.click(screen.getByRole("button", { name: /^Enlace simple C–O/ }));
    expect(moleculeStatus(last)).toMatchObject({ formula: "CO₂", lacking: [], over: [], connected: true });
    expect(screen.getAllByRole("button", { name: /completo/ })).toHaveLength(3);

    // Las flechas mueven y Suprimir quita.
    const before = last.atoms[1].x;
    fireEvent.keyDown(atoms()[1], { key: "ArrowRight" });
    expect(last.atoms[1].x).toBeGreaterThan(before);
    fireEvent.keyDown(atoms()[2], { key: "Delete" });
    expect(formulaOf(last)).toBe("CO");
    expect(screen.getAllByRole("button", { name: /^Enlace/ })).toHaveLength(1);
  });

  it("sin interactive solo dibuja: no hay botones", () => {
    render(
      <svg viewBox="0 0 480 320">
        <MoleculeBuilder value={co2([2, 2])} interactive={false} />
      </svg>,
    );
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});
