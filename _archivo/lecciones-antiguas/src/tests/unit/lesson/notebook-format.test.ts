import { describe, expect, it } from "vitest";
import {
  notebookNumber,
  plainRelation,
  plainRelationFine,
  texRelation,
  texRelationFine,
} from "@/components/lesson/notebook/format";

describe("números del cuaderno", () => {
  it("usa coma decimal y «=» cuando el valor es exacto", () => {
    expect(plainRelation(6.5)).toBe("=\u00A06,5");
    expect(texRelation(42.25)).toBe("=42{,}25");
    expect(texRelation(10)).toBe("=10");
  });

  it("escribe los cocientes sencillos como fracción exacta", () => {
    expect(texRelation(4 / 3)).toBe(String.raw`=\frac{4}{3}`);
    expect(texRelation(-2 / 3)).toBe(String.raw`=-\frac{2}{3}`);
    expect(notebookNumber(1 / 3).plain).toBe("1/3");
  });

  it("reserva «≈» para los valores redondeados", () => {
    expect(texRelation(Math.sqrt(2))).toBe(String.raw`\approx1{,}41`);
    expect(plainRelation(Math.hypot(6.5, 4))).toBe("≈\u00A07,63");
  });

  it("no escribe nunca un incremento distinto de cero como 0", () => {
    expect(texRelationFine(2 ** -14)).not.toMatch(/^=0$|^\\approx0$/);
    expect(texRelationFine(2 ** -14)).toContain("10^{");
    expect(plainRelationFine(0.0625)).toBe("=\u00A00,0625");
  });
});
