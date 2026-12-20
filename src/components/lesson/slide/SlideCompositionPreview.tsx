"use client";

import { LessonStepControlProvider } from "@/components/lesson/LessonStepControlContext";
import { SlideStepView } from "@/components/lesson/slide/SlideStepView";
import { composedSlide, region } from "@/lib/lesson/slide-layout";

/**
 * Diapositiva piloto de la composición por regiones (`regions`): una idea apilada, columnas estrecha | ancha con
 * texto y animación, una fórmula a todo el ancho y tres columnas iguales. Solo para la vista previa.
 */
export const PILOT_SLIDE = composedSlide({
  id: "piloto-composicion",
  title: "Numeración romana: restar delante",
  regions: [
    region.stack({
      kind: "definition",
      text: "En la numeración romana, un símbolo **menor delante de uno mayor** se resta: IV = 5 − 1.",
    }),
    region.columns([
      {
        width: "narrow",
        blocks: [
          { kind: "text", text: "Solo se resta en seis parejas: **IV, IX, XL, XC, CD y CM**." },
          { kind: "warning", text: "IC no vale para 99: se escribe XCIX (90 + 9)." },
        ],
      },
      { width: "wide", blocks: [{ kind: "anim", scene: "romano-resta" }] },
    ]),
    region.full({ kind: "formula", tex: "\\mathrm{MCMXCIV} = \\mathrm{M} + \\mathrm{CM} + \\mathrm{XC} + \\mathrm{IV} = 1000 + 900 + 90 + 4 = 1994" }),
    region.columns(
      [
        { blocks: [{ kind: "rule", title: "Suma", text: "Mayor delante de menor: VI = 6." }] },
        { blocks: [{ kind: "rule", title: "Resta", text: "Menor delante de mayor: IV = 4." }] },
        { blocks: [{ kind: "rule", title: "Repetición", text: "Hasta tres veces: III = 3." }] },
      ],
      "center",
    ),
  ],
});

export function SlideCompositionPreview() {
  return (
    <LessonStepControlProvider>
      <div className="flex h-[calc(100dvh-14rem)] min-h-[32rem] flex-col rounded-2xl bg-[#1a2332] p-6">
        <SlideStepView step={PILOT_SLIDE} theme="board" onContinue={() => {}} />
      </div>
    </LessonStepControlProvider>
  );
}
