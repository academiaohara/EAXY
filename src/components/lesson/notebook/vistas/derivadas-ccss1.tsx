"use client";

import dynamic from "next/dynamic";

/** Libretas de School de la carpeta `derivadas-ccss1/`: se cargan solo cuando se abren. */
export const PIEZAS = {
  "dcs1-13": dynamic(() => import("../derivadas-ccss1/E13AplicacionesEconomicas")),
} as const;
