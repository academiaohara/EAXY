import { describe, expect, it } from "vitest";
import {
  advanceInclineMotion,
  getInclineForces,
  type InclineMotionState,
  type InclineParameters,
} from "@/lib/lesson/inclined-plane-motion";

const parameters: InclineParameters = { mass: 10, angleDeg: 30, friction: 0.2 };

describe("modelo del plano inclinado", () => {
  it("mantiene el bloque quieto si el rozamiento estático basta", () => {
    const forces = getInclineForces({ ...parameters, friction: 0.7 });

    expect(forces.slides).toBe(false);
    expect(forces.acceleration).toBe(0);
    expect(forces.friction).toBeCloseTo(10 * 9.8 * Math.sin(Math.PI / 6));
  });

  it("calcula la aceleración sin rozamiento", () => {
    const forces = getInclineForces({ ...parameters, friction: 0 });

    expect(forces.slides).toBe(true);
    expect(forces.acceleration).toBeCloseTo(9.8 * Math.sin(Math.PI / 6));
  });

  it("usa el rozamiento cinético y muestra que la aceleración no depende de la masa", () => {
    const light = getInclineForces({ ...parameters, angleDeg: 45, friction: 0.5, mass: 4 });
    const heavy = getInclineForces({ ...parameters, angleDeg: 45, friction: 0.5, mass: 20 });

    expect(light.slides).toBe(true);
    expect(light.acceleration).toBeCloseTo(9.8 * (Math.SQRT1_2 - 0.5 * Math.SQRT1_2));
    expect(heavy.acceleration).toBeCloseTo(light.acceleration);
  });

  it("limita el delta de tiempo y detiene el bloque al llegar al pie", () => {
    const initial: InclineMotionState = { position: 0, velocity: 0 };
    const shortStep = advanceInclineMotion(initial, { ...parameters, friction: 0 }, 0.05);
    const longStep = advanceInclineMotion(initial, { ...parameters, friction: 0 }, 1);

    expect(longStep.position).toBeCloseTo(shortStep.position);
    const atEnd = advanceInclineMotion(
      { position: 2.39, velocity: 5 },
      { ...parameters, friction: 0 },
      0.05,
    );
    expect(atEnd.position).toBe(2.4);
    expect(atEnd.velocity).toBe(0);
    expect(atEnd.finished).toBe(true);
  });
});
