import type {
  LessonStepBase,
  SlideArrange,
  SlideBlock,
  SlideColumn,
  SlideColumnWidth,
  SlideRegion,
  SlideStep,
} from "@/lib/lesson/types";

/**
 * Composición de una diapositiva ya resuelta:
 * - `regions`: regiones declaradas en el paso (`step.regions`).
 * - `legacy`: colocación clásica `blocks` + `visual` con un `arrange`.
 */
export type SlideComposition =
  | { mode: "regions"; regions: SlideRegion[] }
  | { mode: "legacy"; arrange: SlideArrange };

/**
 * Decide cómo se compone una diapositiva. Orden de precedencia (gana el primero que exista):
 * 1. `step.regions` con alguna región: la composición declarada en el paso.
 * 2. `step.arrange`: la colocación clásica que pide el paso.
 * 3. `lessonArrange` (`lesson.stage.slideArrange`): la colocación por defecto de la lección, solo si el paso tiene
 *    `visual` (sin visual no hay nada que colocar al lado del texto).
 * 4. Automática, como hasta ahora: `split` si hay `visual` y `stack` si no.
 */
export function resolveSlideComposition(step: SlideStep, lessonArrange?: SlideArrange): SlideComposition {
  if (step.regions && step.regions.length > 0) return { mode: "regions", regions: step.regions };
  if (step.arrange) return { mode: "legacy", arrange: step.arrange };
  if (step.visual) return { mode: "legacy", arrange: lessonArrange ?? "split" };
  return { mode: "legacy", arrange: "stack" };
}

/** Peso de cada ancho en la rejilla: una columna ancha mide algo menos del doble que una estrecha. */
export const SLIDE_COLUMN_FR: Record<SlideColumnWidth, number> = { narrow: 4, equal: 5, wide: 7 };

/** `grid-template-columns` de una región `columns` (sin ancho, cada columna es `equal`). */
export function slideColumnsTemplate(columns: readonly SlideColumn[]): string {
  return columns.map((column) => `minmax(0, ${SLIDE_COLUMN_FR[column.width ?? "equal"]}fr)`).join(" ");
}

/** Bloques de una región, en el orden en que se leen. */
export function slideRegionBlocks(region: SlideRegion): SlideBlock[] {
  return region.kind === "columns" ? region.columns.flatMap((column) => column.blocks) : region.blocks;
}

/**
 * Todos los bloques de una diapositiva en orden de lectura, sea clásica o compuesta. En la clásica, la visual va al
 * final (o al principio con `visual-top` / `visual-left`, que es donde se pinta).
 */
export function slideStepBlocks(step: SlideStep, lessonArrange?: SlideArrange): SlideBlock[] {
  const composition = resolveSlideComposition(step, lessonArrange);
  if (composition.mode === "regions") return composition.regions.flatMap(slideRegionBlocks);
  if (!step.visual) return [...step.blocks];
  return composition.arrange === "visual-top" || composition.arrange === "visual-left"
    ? [step.visual, ...step.blocks]
    : [...step.blocks, step.visual];
}

type ComposedSlideInput = LessonStepBase & {
  regions: SlideRegion[];
};

/** Escribe una diapositiva compuesta (`regions`) sin tener que poner `blocks: []` a mano. */
export function composedSlide({ regions, ...rest }: ComposedSlideInput): SlideStep {
  return { ...rest, type: "slide", blocks: [], regions };
}

/** Atajos para escribir regiones. */
export const region = {
  stack: (...blocks: SlideBlock[]): SlideRegion => ({ kind: "stack", blocks }),
  full: (...blocks: SlideBlock[]): SlideRegion => ({ kind: "full", blocks }),
  columns: (
    columns: [SlideColumn, SlideColumn] | [SlideColumn, SlideColumn, SlideColumn],
    align?: "start" | "center",
  ): SlideRegion => ({ kind: "columns", columns, ...(align ? { align } : {}) }),
};
