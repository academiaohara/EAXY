import type { ReactNode } from "react";

/** Lecciones de University descritas con datos: tres hojas de teoría, «Cómo se calcula» y un reto. */
export type Hoja = {
  titulo: string;
  eyebrow: string;
  /** Un texto por paso; el segundo elemento, si lo hay, es la fórmula. */
  textos: [string, string?][];
  fig: (beat: number) => ReactNode;
};

export type RetoValor = {
  tipo: "valor";
  titulo: string;
  lead: string;
  min: number;
  max: number;
  paso: number;
  inicial: number;
  objetivo: number;
  texto: (v: number) => string;
  fig: (v: number) => ReactNode;
  bien: string;
  bajo: string;
  alto: string;
};

export type RetoElegir = {
  tipo: "elegir";
  titulo: string;
  lead: string;
  opciones: string[];
  /** Fila del dibujo, índice de la opción correcta y pista si se falla. */
  filas: [string, number, string][];
  bien: string;
};

export type LeccionExtra = {
  id: string;
  title: string;
  level: string;
  hojas: [Hoja, Hoja, Hoja];
  calculo: { titulo: string; lead: string; caption: string; steps: [string, string][] };
  reto: RetoValor | RetoElegir;
  /** Una duda por hoja (cinco): pregunta, respuesta y detalle. */
  dudas: [string, string, string][];
};
