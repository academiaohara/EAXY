"use client";

/** Árbol para elegir contraste: cada respuesta abre la siguiente pregunta; al final, contraste, estadístico y región. */
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { tinte } from "../uni-inf/hardware";
import { Hoja } from "../uni-alg/matriz";
import { T } from "../uni-myt/dibujo";
import { recorrer } from "./tema5";

export function ArbolContraste({ label, camino, onCamino, ok = false }: {
  label: string;
  camino: readonly string[];
  /** Sin esta función el árbol es fijo. */
  onCamino?: (camino: string[]) => void;
  ok?: boolean;
}) {
  const { filas, hoja } = recorrer(camino);
  /* Con cuatro preguntas las filas se aprietan para que quepa el resultado. */
  const alto = filas.length > 3 ? 50 : 62;
  const chip = filas.length > 3 ? 25 : 30;
  const titulo = filas.length > 3 ? 15 : 17;
  const fin = 14 + filas.length * alto;
  return (
    <Hoja label={label} interactive={Boolean(onCamino)}>
      {filas.map(({ p, elegida }, k) => {
        const y = 14 + k * alto;
        /* Los cuatro primeros rótulos no miden lo mismo: cada ficha, a su medida. */
        const anchos = p.opciones.length > 2 ? [98, 130, 118, 88] : [160, 160];
        return (
          <g key={p.pregunta}>
            <T x={14} y={y + 12} size={titulo} bold anchor="start">{p.pregunta}</T>
            {p.opciones.map((o, i) => {
              const w = anchos[i];
              const x = 14 + anchos.slice(0, i).reduce((s, a) => s + a + 6, 0);
              const si = elegida === o.texto;
              const color = si ? (ok ? CAL.ok : CAL.p) : CAL.muted;
              return (
                <g key={o.texto} {...(onCamino ? pulsable(`Paso ${k + 1}: ${o.texto}`, () => onCamino([...camino.slice(0, k), o.texto])) : {})}>
                  <rect x={x} y={y + 18} width={w} height={chip} rx={7} fill={si ? tinte(color) : "#fff"} stroke={color} strokeWidth={si ? 2.2 : 1.2} />
                  <T x={x + w / 2} y={y + 18 + chip / 2 + 6} size={p.opciones.length > 2 ? 15 : 16} bold={si} color={color}>{o.texto}</T>
                </g>
              );
            })}
          </g>
        );
      })}
      {hoja && (
        <g>
          <rect x={14} y={fin} width={452} height={104} rx={10} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.8} />
          <T x={240} y={fin + 24} size={19} bold color={CAL.ok}>{hoja.nombre}</T>
          <T x={240} y={fin + 47} size={15}>{`en R: ${hoja.r}`}</T>
          <T x={240} y={fin + 71} size={16}>{hoja.estadistico}</T>
          <T x={240} y={fin + 94} size={15} color={CAL.muted}>{hoja.regla}</T>
        </g>
      )}
    </Hoja>
  );
}
