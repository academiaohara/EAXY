"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { TablaEq } from "../../uni-qui/equilibrio";

type Tabla = {
  especies: readonly string[]; unidad: string;
  inicio: readonly string[]; cambio: readonly string[]; equilibrio: readonly string[];
  /** Paso a partir del cual aparece cada fila. */
  desde: readonly [number, number, number];
};

/** Figura de un ejercicio de equilibrio: datos arriba, tabla por filas y resultados debajo. */
export function figura({ reaccion, datos, tabla, notas = [] }: {
  reaccion: string; datos: readonly string[]; tabla: Tabla; notas?: readonly { desde: number; texto: string }[];
}): ExerciseFigure {
  return function FiguraEquilibrio({ beat }: { beat: number }) {
    const vistas = notas.filter((x) => beat >= x.desde).slice(-2);
    return (
      <Lienzo label={`Datos y tabla de equilibrio de ${reaccion}`}>
        <T x={240} y={30} size={20} bold>{reaccion}</T>
        {datos.map((d, k) => <T key={d} x={240} y={60 + k * 24} size={17} color={CAL.muted}>{d}</T>)}
        <TablaEq y={102} rh={38} size={17} unidad={tabla.unidad} especies={tabla.especies} inicio={tabla.inicio} cambio={tabla.cambio} equilibrio={tabla.equilibrio}
          filas={tabla.desde.filter((p) => beat >= p).length} />
        {vistas.map((x, k) => <T key={x.texto} x={240} y={280 + k * 27} size={18} bold color={CAL.ok}>{x.texto}</T>)}
      </Lienzo>
    );
  };
}
