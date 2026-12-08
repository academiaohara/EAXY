import type { AnimBuild } from "@/components/lesson/anim/types";
import { construirDiagrama, type Diagrama } from "./engine";
import { DIAGRAMAS_ACOTADOS } from "./acotados";
import { DIAGRAMAS_ACOTADOS_ESPACIO } from "./acotados-espacio";
import { DIAGRAMAS_ACOTADOS_TERRENO } from "./acotados-terreno";
import { DIAGRAMAS_AXONOMETRICO } from "./axonometrico";
import { DIAGRAMAS_AXONOMETRICO_ESPACIO } from "./axonometrico-espacio";
import { DIAGRAMAS_CABALLERA } from "./caballera";
import { DIAGRAMAS_CABALLERA_ESPACIO } from "./caballera-espacio";
import { DIAGRAMAS_DIEDRICO } from "./diedrico";
import { DIAGRAMAS_GEOMETRIA } from "./geometria";
import { DIAGRAMAS_NORMALIZACION } from "./normalizacion";
import { DIAGRAMAS_ACOTACION } from "./acotacion";
import { DIAGRAMAS_ROTULACION } from "./rotulacion";
import { DIAGRAMAS_CONICO } from "./conico";
import { DIAGRAMAS_HISTORIA } from "./historia-geometria";
import { DIAGRAMAS_CAD } from "./cad";
import { DIAGRAMAS_DT2_ARQUITECTURA } from "./dt2-arquitectura";
import { DIAGRAMAS_DT2_HOMOLOGIA } from "./dt2-homologia";
import { DIAGRAMAS_DT2_POTENCIA } from "./dt2-potencia";
import { DIAGRAMAS_DT2_CONICAS } from "./dt2-conicas";
import { DIAGRAMAS_DT2_DIEDRICO } from "./dt2-diedrico";
import { DIAGRAMAS_DT2_CUERPOS } from "./dt2-cuerpos";
import { DIAGRAMAS_DT2_SISTEMAS } from "./dt2-sistemas";
import { DIAGRAMAS_DT2_NORMALIZACION } from "./dt2-normalizacion";
import { DIAGRAMAS_DT2_CAD } from "./dt2-cad";
import { DIAGRAMAS_DT2_TRAZADOS } from "./dt2-trazados";
import { DIAGRAMAS_DT2_POTENCIA_LIBRO } from "./dt2-potencia-libro";
import { DIAGRAMAS_DT2_POLIGONOS } from "./dt2-poligonos";
import { DIAGRAMAS_DT2_TRANSFORMACIONES } from "./dt2-transformaciones";
import { DIAGRAMAS_DT2_TANGENCIAS } from "./dt2-tangencias";
import { DIAGRAMAS_DT2_CICLICAS } from "./dt2-ciclicas";
import { DIAGRAMAS_DT2_CONICAS_LIBRO } from "./dt2-conicas-libro";
import { DIAGRAMAS_DT2_INTERSECCIONES } from "./dt2-intersecciones";
import { DIAGRAMAS_DT2_PARALELISMO } from "./dt2-paralelismo";
import { DIAGRAMAS_DT2_ABATIMIENTOS } from "./dt2-abatimientos";
import { DIAGRAMAS_DT2_CUERPOS_LIBRO } from "./dt2-cuerpos-libro";
import { DIAGRAMAS_DT2_AXONOMETRICO } from "./dt2-axonometrico";
import { DIAGRAMAS_DT2_CABALLERA } from "./dt2-caballera";
import { DIAGRAMAS_DT2_CONICO } from "./dt2-conico";
import { DIAGRAMAS_DT2_CONICO2 } from "./dt2-conico2";
import { DIAGRAMAS_DT2_INDUSTRIAL } from "./dt2-industrial";
import { DIAGRAMAS_DT2_ROSCAS } from "./dt2-roscas";
import { DIAGRAMAS_DT2_SIMPLIFICACION } from "./dt2-simplificacion";
import { DIAGRAMAS_DT2_FORMATOS } from "./dt2-formatos";

export const DIAGRAMAS: Record<string, Diagrama> = {
  ...DIAGRAMAS_GEOMETRIA,
  ...DIAGRAMAS_DIEDRICO,
  ...DIAGRAMAS_ACOTADOS,
  /* Tema 13: los dibujos rehechos con vista en el espacio sustituyen a los anteriores de la misma clave. */
  ...DIAGRAMAS_ACOTADOS_ESPACIO,
  /* Tema 13: los dibujos del terreno (uso, cota, curvas de nivel, perfiles, desmonte, explanación, símbolos), calculados sobre un modelo. */
  ...DIAGRAMAS_ACOTADOS_TERRENO,
  ...DIAGRAMAS_AXONOMETRICO,
  /* Tema 14: los dibujos rehechos sobre el modelo del triedro sustituyen a los anteriores de la misma clave. */
  ...DIAGRAMAS_AXONOMETRICO_ESPACIO,
  ...DIAGRAMAS_CABALLERA,
  /* Tema 15: los dibujos rehechos sobre el modelo de la perspectiva caballera sustituyen a los anteriores de la misma clave. */
  ...DIAGRAMAS_CABALLERA_ESPACIO,
  /* Tema 16: normalización, en la mesa de dibujo. */
  ...DIAGRAMAS_NORMALIZACION,
  /* Tema 18: acotación, en la mesa de dibujo. */
  ...DIAGRAMAS_ACOTACION,
  /* Tema 17: rotulación normalizada, en la mesa de dibujo. */
  ...DIAGRAMAS_ROTULACION,
  /* Tema 21 (ampliación): sistema cónico, en la mesa de dibujo. */
  ...DIAGRAMAS_CONICO,
  /* Tema 20 (ampliación): historia y fundamentos geométricos, en la mesa de dibujo. */
  ...DIAGRAMAS_HISTORIA,
  /* Tema 22 (ampliación): sistemas CAD, en la mesa de dibujo. */
  ...DIAGRAMAS_CAD,
  /* Dibujo Técnico 2º Bachillerato, tema 1. */
  ...DIAGRAMAS_DT2_ARQUITECTURA,
  ...DIAGRAMAS_DT2_HOMOLOGIA,
  ...DIAGRAMAS_DT2_POTENCIA,
  ...DIAGRAMAS_DT2_CONICAS,
  ...DIAGRAMAS_DT2_DIEDRICO,
  ...DIAGRAMAS_DT2_CUERPOS,
  ...DIAGRAMAS_DT2_SISTEMAS,
  ...DIAGRAMAS_DT2_NORMALIZACION,
  ...DIAGRAMAS_DT2_CAD,
  ...DIAGRAMAS_DT2_TRAZADOS,
  ...DIAGRAMAS_DT2_POTENCIA_LIBRO,
  ...DIAGRAMAS_DT2_POLIGONOS,
  ...DIAGRAMAS_DT2_TRANSFORMACIONES,
  ...DIAGRAMAS_DT2_TANGENCIAS,
  ...DIAGRAMAS_DT2_CICLICAS,
  ...DIAGRAMAS_DT2_CONICAS_LIBRO,
  ...DIAGRAMAS_DT2_INTERSECCIONES,
  ...DIAGRAMAS_DT2_PARALELISMO,
  ...DIAGRAMAS_DT2_ABATIMIENTOS,
  ...DIAGRAMAS_DT2_CUERPOS_LIBRO,
  ...DIAGRAMAS_DT2_AXONOMETRICO,
  ...DIAGRAMAS_DT2_CABALLERA,
  ...DIAGRAMAS_DT2_CONICO,
  ...DIAGRAMAS_DT2_CONICO2,
  ...DIAGRAMAS_DT2_INDUSTRIAL,
  ...DIAGRAMAS_DT2_ROSCAS,
  ...DIAGRAMAS_DT2_SIMPLIFICACION,
  ...DIAGRAMAS_DT2_FORMATOS,
};

export function buildDiagrama(clave: string | undefined): AnimBuild {
  const def = clave ? DIAGRAMAS[clave] : undefined;
  if (!def) throw new Error(`Diagrama desconocido: ${clave}`);
  return construirDiagrama(def);
}
