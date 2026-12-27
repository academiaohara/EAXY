import { describe, expect, it } from "vitest";
import {
  composedSlide,
  region,
  resolveSlideComposition,
  slideColumnsTemplate,
  slideStepBlocks,
} from "@/lib/lesson/slide-layout";
import { buildHelpRoute } from "@/lib/lesson/help-route";
import type { SlideBlock, SlideStep } from "@/lib/lesson/types";

const text = (t: string): SlideBlock => ({ kind: "text", text: t });
const anim: SlideBlock & { kind: "anim" } = { kind: "anim", scene: "romano-resta" };

const classic = (extra: Partial<Extract<SlideStep, { regions?: undefined }>> = {}): SlideStep => ({
  id: "c",
  type: "slide",
  title: "Clásica",
  blocks: [text("a")],
  ...extra,
});

describe("resolveSlideComposition", () => {
  it("sin nada nuevo se comporta como antes: split con visual y stack sin ella", () => {
    expect(resolveSlideComposition(classic({ visual: anim }))).toEqual({ mode: "legacy", arrange: "split" });
    expect(resolveSlideComposition(classic())).toEqual({ mode: "legacy", arrange: "stack" });
  });

  it("precedencia: regions del paso > arrange del paso > colocación de la lección > automática", () => {
    const composed = composedSlide({ id: "r", title: "R", regions: [region.full(text("x"))] });
    expect(resolveSlideComposition(composed, "visual-top").mode).toBe("regions");
    expect(resolveSlideComposition(classic({ visual: anim, arrange: "stack" }), "visual-top")).toEqual({
      mode: "legacy",
      arrange: "stack",
    });
    expect(resolveSlideComposition(classic({ visual: anim }), "visual-top")).toEqual({
      mode: "legacy",
      arrange: "visual-top",
    });
    // La colocación de la lección solo afecta a diapositivas con visual.
    expect(resolveSlideComposition(classic(), "text-top")).toEqual({ mode: "legacy", arrange: "stack" });
  });

  it("unas regions vacías no cuentan: cae en la colocación clásica", () => {
    const empty = { ...composedSlide({ id: "e", title: "E", regions: [] }) };
    expect(resolveSlideComposition(empty)).toEqual({ mode: "legacy", arrange: "stack" });
  });
});

describe("slideColumnsTemplate", () => {
  it("traduce los anchos predefinidos a fracciones de la rejilla", () => {
    expect(slideColumnsTemplate([{ width: "narrow", blocks: [] }, { width: "wide", blocks: [] }])).toBe(
      "minmax(0, 4fr) minmax(0, 7fr)",
    );
    expect(slideColumnsTemplate([{ blocks: [] }, { width: "equal", blocks: [] }])).toBe(
      "minmax(0, 5fr) minmax(0, 5fr)",
    );
  });
});

describe("slideStepBlocks", () => {
  it("devuelve los bloques en orden de lectura, también en columnas", () => {
    const composed = composedSlide({
      id: "o",
      title: "Orden",
      regions: [
        region.stack(text("1")),
        region.columns([{ blocks: [text("2"), text("3")] }, { blocks: [anim] }]),
        region.full(text("4")),
      ],
    });
    expect(slideStepBlocks(composed).map((b) => (b.kind === "text" ? b.text : b.kind))).toEqual([
      "1",
      "2",
      "3",
      "anim",
      "4",
    ]);
  });

  it("en la clásica la visual va donde se pinta", () => {
    expect(slideStepBlocks(classic({ visual: anim })).map((b) => b.kind)).toEqual(["text", "anim"]);
    expect(slideStepBlocks(classic({ visual: anim, arrange: "visual-top" })).map((b) => b.kind)).toEqual([
      "anim",
      "text",
    ]);
  });

  it("la ayuda resume también las diapositivas compuestas", () => {
    const composed = composedSlide({
      id: "h",
      title: "Ayuda",
      regions: [
        region.columns([
          { blocks: [{ kind: "definition", text: "Definición clave" }] },
          { blocks: [{ kind: "formula", tex: "E = mc^2" }] },
        ]),
      ],
    });
    const theory = buildHelpRoute(composed, null).nodes.find((node) => node.id === "theory");
    expect(theory?.detail).toEqual(["Definición clave"]);
    expect(theory?.math).toEqual(["E = mc^2"]);
  });
});
