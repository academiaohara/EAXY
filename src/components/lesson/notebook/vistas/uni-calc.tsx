"use client";

import dynamic from "next/dynamic";
import { crearVista } from "./crear-vista";

/** Libretas de una asignatura de University (calculo): se cargan solo cuando se abren. */
export const PIEZAS = {
  "cal1-01": dynamic(() => import("../uni-calc/L01Numeros")),
  "cal1-02": dynamic(() => import("../uni-calc/L02Funciones")),
  "cal1-03": dynamic(() => import("../uni-calc/L03Elementales")),
  "cal1-04": dynamic(() => import("../uni-calc/L04Limite")),
  "cal1-05": dynamic(() => import("../uni-calc/L05Infinitesimos")),
  "cal1-06": dynamic(() => import("../uni-calc/L06Continuidad")),
  "cal1-07": dynamic(() => import("../uni-calc/L07Derivada")),
  "cal1-08": dynamic(() => import("../uni-calc/L08Reglas")),
  "cal1-09": dynamic(() => import("../uni-calc/L09ValorMedio")),
  "cal1-10": dynamic(() => import("../uni-calc/L10Taylor")),
  "cal1-11": dynamic(() => import("../uni-calc/L11Extremos")),
  "cal1-12": dynamic(() => import("../uni-calc/L12Representacion")),
  "cal2-01": dynamic(() => import("../uni-calc/N01Primitivas")),
  "cal2-02": dynamic(() => import("../uni-calc/N02Cambio")),
  "cal2-03": dynamic(() => import("../uni-calc/N03Partes")),
  "cal2-04": dynamic(() => import("../uni-calc/N04Racionales")),
  "cal2-05": dynamic(() => import("../uni-calc/N05Riemann")),
  "cal2-06": dynamic(() => import("../uni-calc/N06Propiedades")),
  "cal2-07": dynamic(() => import("../uni-calc/N07Fundamental")),
  "cal2-08": dynamic(() => import("../uni-calc/N08Impropias")),
  "cal2-09": dynamic(() => import("../uni-calc/N09Segunda")),
  "cal2-10": dynamic(() => import("../uni-calc/N10Areas")),
  "cal2-11": dynamic(() => import("../uni-calc/N11Volumenes")),
  "cal3-01": dynamic(() => import("../uni-calc/S01Sucesiones")),
  "cal3-02": dynamic(() => import("../uni-calc/S02Monotonas")),
  "cal3-03": dynamic(() => import("../uni-calc/S03Limites")),
  "cal3-04": dynamic(() => import("../uni-calc/S04Series")),
  "cal3-05": dynamic(() => import("../uni-calc/S05Positivas")),
  "cal3-06": dynamic(() => import("../uni-calc/S06Cociente")),
  "cal3-07": dynamic(() => import("../uni-calc/S07Alternadas")),
  "cal3-08": dynamic(() => import("../uni-calc/S08Potencias")),
  "cal3-09": dynamic(() => import("../uni-calc/S09Taylor")),
  "cal4-01": dynamic(() => import("../uni-calc/V01Funciones")),
  "cal4-02": dynamic(() => import("../uni-calc/V02Limites")),
  "cal4-03": dynamic(() => import("../uni-calc/V03Parciales")),
  "cal4-04": dynamic(() => import("../uni-calc/V04Plano")),
  "cal4-05": dynamic(() => import("../uni-calc/V05Gradiente")),
  "cal4-06": dynamic(() => import("../uni-calc/V06Segundas")),
  "cal4-07": dynamic(() => import("../uni-calc/V07Cadena")),
  "cal4-08": dynamic(() => import("../uni-calc/V08Extremos")),
  "cal4-09": dynamic(() => import("../uni-calc/V09Absolutos")),
  "cal4-10": dynamic(() => import("../uni-calc/V10Lagrange")),
} as const;

export default crearVista(PIEZAS);
