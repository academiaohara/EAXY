"use client";

import dynamic from "next/dynamic";

/** Libretas de School de la carpeta `derivadas-1bach/`: se cargan solo cuando se abren. */
export const PIEZAS = {
  "d1b-01": dynamic(() => import("../derivadas-1bach/L01TasaMedia")),
  "d1b-02": dynamic(() => import("../derivadas-1bach/L02DerivadaPunto")),
  "d1b-03": dynamic(() => import("../derivadas-1bach/L03DerivadaDefinicion")),
  "d1b-04": dynamic(() => import("../derivadas-1bach/L04Derivabilidad")),
  "d1b-05": dynamic(() => import("../derivadas-1bach/L05FuncionDerivada")),
  "d1b-06": dynamic(() => import("../derivadas-1bach/L06ProductoCociente")),
  "d1b-07": dynamic(() => import("../derivadas-1bach/L07ReglaCadena")),
  "d1b-08": dynamic(() => import("../derivadas-1bach/L08ExpLog")),
  "d1b-09": dynamic(() => import("../derivadas-1bach/L09Trigonometricas")),
  "d1b-10": dynamic(() => import("../derivadas-1bach/L10InversaArcos")),
  "d1b-11": dynamic(() => import("../derivadas-1bach/L11RectaTangente")),
  "d1b-12": dynamic(() => import("../derivadas-1bach/L12VelocidadAceleracion")),
  "d1b-13": dynamic(() => import("../derivadas-1bach/L13Crecimiento")),
  "d1b-14": dynamic(() => import("../derivadas-1bach/L14MaximosMinimos")),
  "d1b-15": dynamic(() => import("../derivadas-1bach/L15Optimizacion")),
} as const;
