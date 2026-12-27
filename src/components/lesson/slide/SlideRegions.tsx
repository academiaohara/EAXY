"use client";

import type { CSSProperties } from "react";
import { SlideBlockView } from "@/components/lesson/slide/SlideBlocks";
import { slideColumnsTemplate } from "@/lib/lesson/slide-layout";
import type { SlideBlock, SlideRegion } from "@/lib/lesson/types";
import { cn } from "@/lib/utils";

function Blocks({ blocks }: { blocks: SlideBlock[] }) {
  return blocks.map((block, i) => <SlideBlockView key={i} block={block} />);
}

/**
 * Una región de una diapositiva compuesta. Cada bloque se pinta con `SlideBlockView`, igual que en la diapositiva
 * clásica: aquí solo se decide dónde va.
 */
function SlideRegionView({ region, index }: { region: SlideRegion; index: number }) {
  if (region.kind === "columns") {
    // Las columnas van lado a lado desde `lg`; por debajo se apilan en el mismo orden en que se escriben (no se
    // reordenan con CSS, así que el orden visual coincide con el de lectura).
    const style = { "--slide-columns": slideColumnsTemplate(region.columns) } as CSSProperties;
    return (
      <div
        className={cn(
          "grid min-w-0 grid-cols-1 gap-6 lg:[grid-template-columns:var(--slide-columns)] lg:gap-8",
          region.align === "center" ? "lg:items-center" : "lg:items-start",
        )}
        style={style}
        data-slide-region="columns"
        data-region-index={index}
      >
        {region.columns.map((column, i) => (
          <div
            key={i}
            className="flex min-w-0 flex-col gap-4"
            data-slide-column={column.width ?? "equal"}
          >
            <Blocks blocks={column.blocks} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4",
        // `stack`: ancho de lectura cómodo para texto; `full`: todo el ancho para lo que lo necesita.
        region.kind === "stack" ? "w-full max-w-[52rem]" : "w-full",
      )}
      data-slide-region={region.kind}
      data-region-index={index}
    >
      <Blocks blocks={region.blocks} />
    </div>
  );
}

/** Diapositiva compuesta: regiones una debajo de otra, en el orden en que se declaran. */
export function SlideRegions({ regions }: { regions: SlideRegion[] }) {
  return regions.map((region, i) => <SlideRegionView key={i} region={region} index={i} />);
}
