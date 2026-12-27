"use client";

import dynamic from "next/dynamic";

/** Libretas de School de la carpeta `eso4b/`: se cargan solo cuando se abren. */
export const PIEZAS = {
  "n4b-01": dynamic(() => import("../eso4b/B01Intervalos")),
  "n4b-02": dynamic(() => import("../eso4b/B02Semirrectas")),
  "n4b-03": dynamic(() => import("../eso4b/B03Division")),
  "n4b-04": dynamic(() => import("../eso4b/B04Ruffini")),
  "n4b-05": dynamic(() => import("../eso4b/B05Raices")),
  "n4b-06": dynamic(() => import("../eso4b/B06Identidades")),
  "n4b-07": dynamic(() => import("../eso4b/B07Factorizacion")),
  "n4b-08": dynamic(() => import("../eso4b/B08FraccionesSimplificar")),
  "n4b-09": dynamic(() => import("../eso4b/B09FraccionesSuma")),
  "n4b-10": dynamic(() => import("../eso4b/B10FraccionesProducto")),
  "n4b-11": dynamic(() => import("../eso4b/B11Problemas")),
  "n4b-12": dynamic(() => import("../eso4b/B12EcuacionesFactorizadas")),
  "n4b-13": dynamic(() => import("../eso4b/B13SistemasInecuaciones")),
  "n4b-14": dynamic(() => import("../eso4b/B14TrigRazones")),
  "n4b-15": dynamic(() => import("../eso4b/B15TrigIndependiente")),
  "n4b-16": dynamic(() => import("../eso4b/B16TrigRelaciones")),
  "n4b-17": dynamic(() => import("../eso4b/B17TrigUnaRazon")),
  "n4b-18": dynamic(() => import("../eso4b/B18TrigNotables")),
  "n4b-19": dynamic(() => import("../eso4b/B19TrigCalculadora")),
  "n4b-20": dynamic(() => import("../eso4b/B20TrigDosLados")),
  "n4b-21": dynamic(() => import("../eso4b/B21TrigLadoAngulo")),
  "n4b-22": dynamic(() => import("../eso4b/B22TrigProblemas")),
  "n4b-23": dynamic(() => import("../eso4b/B23CombQueEs")),
  "n4b-24": dynamic(() => import("../eso4b/B24CombArbol")),
  "n4b-25": dynamic(() => import("../eso4b/B25CombVariacionesRep")),
  "n4b-26": dynamic(() => import("../eso4b/B26CombVariaciones")),
  "n4b-27": dynamic(() => import("../eso4b/B27CombPermutaciones")),
  "n4b-28": dynamic(() => import("../eso4b/B28CombSinOrden")),
  "n4b-29": dynamic(() => import("../eso4b/B29CombCombinaciones")),
  "n4b-30": dynamic(() => import("../eso4b/B30CombProblemas")),
} as const;
