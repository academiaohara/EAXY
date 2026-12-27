"use client";

import dynamic from "next/dynamic";
import { crearVista } from "./crear-vista";

/** Libretas de una asignatura de University (maquinas-electricas): se cargan solo cuando se abren. */
export const PIEZAS = {
  "me1-01": dynamic(() => import("../uni-me/L01Flujo")),
  "me1-02": dynamic(() => import("../uni-me/L02Ensayos")),
  "me1-03": dynamic(() => import("../uni-me/L03Caida")),
  "me1-04": dynamic(() => import("../uni-me/L04Tomas")),
  "me1-05": dynamic(() => import("../uni-me/L05Rendimiento")),
  "me1-06": dynamic(() => import("../uni-me/L06Trifasico")),
  "me1-07": dynamic(() => import("../uni-me/L07Paralelo")),
  "me1-08": dynamic(() => import("../uni-me/L08PorUnidad")),
  "me1-09": dynamic(() => import("../uni-me/L09Calentamiento")),
  "me1-10": dynamic(() => import("../uni-me/L10Grupos")),
  "me2-01": dynamic(() => import("../uni-me/G01Maquina")),
  "me2-02": dynamic(() => import("../uni-me/G02Fasores")),
  "me2-03": dynamic(() => import("../uni-me/G03Potencias")),
  "me2-04": dynamic(() => import("../uni-me/G04Linea")),
  "me2-05": dynamic(() => import("../uni-me/G05Estabilidad")),
  "me2-06": dynamic(() => import("../uni-me/G06Construccion")),
  "me3-01": dynamic(() => import("../uni-me/M01Campo")),
  "me3-02": dynamic(() => import("../uni-me/M02Circuito")),
  "me3-03": dynamic(() => import("../uni-me/M03Balance")),
  "me3-04": dynamic(() => import("../uni-me/M04Lineal")),
  "me3-05": dynamic(() => import("../uni-me/M05Conexion")),
  "me3-06": dynamic(() => import("../uni-me/M06Construccion")),
  "me4-01": dynamic(() => import("../uni-me/W01Capacidad")),
  "me4-02": dynamic(() => import("../uni-me/W02Placa")),
  "me4-03": dynamic(() => import("../uni-me/W03Lineas")),
  "me4-04": dynamic(() => import("../uni-me/W04Scig")),
  "me4-05": dynamic(() => import("../uni-me/W05Dfig")),
  "me4-06": dynamic(() => import("../uni-me/W06Turbina")),
  "me5-01": dynamic(() => import("../uni-me/V01Variador")),
  "me5-02": dynamic(() => import("../uni-me/V02Conexion")),
  "me5-03": dynamic(() => import("../uni-me/V03Sincrono")),
  "me5-04": dynamic(() => import("../uni-me/V04FactorPotencia")),
  "me5-05": dynamic(() => import("../uni-me/V05Grupo")),
  "me5-06": dynamic(() => import("../uni-me/V06Vectorial")),
  "me5-07": dynamic(() => import("../uni-me/V07Otros")),
} as const;

export default crearVista(PIEZAS);
