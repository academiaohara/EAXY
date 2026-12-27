"use client";

import dynamic from "next/dynamic";

/** Libretas de School de la carpeta `derivadas-2bach/`: se cargan solo cuando se abren. */
export const PIEZAS = {
  "d2b-06": dynamic(() => import("../derivadas-2bach/D06LogaritmicaImplicita")),
  "d2b-07": dynamic(() => import("../derivadas-2bach/D07TangenteNormal")),
  "d2b-08": dynamic(() => import("../derivadas-2bach/D08RolleLagrange")),
  "d2b-09": dynamic(() => import("../derivadas-2bach/D09Lhopital")),
  "d2b-11": dynamic(() => import("../derivadas-2bach/D11Curvatura")),
} as const;
