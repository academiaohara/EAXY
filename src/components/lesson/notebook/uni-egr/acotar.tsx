"use client";

import { useState, type ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { useNotebookState } from "../state";
import {
  clave, corregirAcotar, leer, nivelar, validarAcotar, type Acotar, type CorreccionAcotar, type EstadoAcotar, type HojaCotas, type Medida,
} from "./acotar-datos";
import type { UsoLamina } from "./lamina";
import { CotaSvg, FILAS, Rotulo, TINTA } from "./linea";
import { trazaDe } from "./montaje";
import { Vistas, type CotaDe } from "./vistas";

export * from "./acotar-datos";

const COLOR = { bien: CAL.ok, sobra: TINTA.sobra, mal: TINTA.falta } as const;

/** Vistas sin mover con las cotas que se le den (ya repartidas en filas) y, cada una, con su color. */
export function DibujoCotas({ d, cotas, colores = [], label, children }: {
  d: HojaCotas; cotas: readonly CotaDe[]; colores?: readonly (string | undefined)[]; label: string; children?: ReactNode | ((X: (vista: CotaDe["vista"], u: number, v: number) => [number, number], k: number) => ReactNode);
}) {
  const puestas = nivelar(cotas);
  return (
    <Vistas modelo={d.modelo} vistas={d.vistas} cortes={d.cortes} w={d.w} h={d.h} margen={d.margen} hueco={d.hueco} titulo={false} label={label}>
      {(montaje) => (
        <>
          {(d.cortes ?? []).map((corte) => {
            const m = montaje.vistas[corte.vista];
            if (!m || !corte.letra) return null;
            const filas = Math.max(0, ...puestas.map((c) => (c.vista === corte.vista && !("r" in c) && c.lado === "arriba" ? (c.nivel ?? 1) : 0)));
            return <Rotulo key={corte.letra} x={m.X(m.u0) - 4} y={m.Y(m.v1) - 12 - (filas ? FILAS.primera + (filas - 1) * FILAS.paso : 0)} size={17} bold color={TINTA.corte} anchor="end">{`${corte.letra}-${corte.letra}`}</Rotulo>;
          })}
          {puestas.map((c, k) => {
            const m = montaje.vistas[c.vista]!;
            const aparta = (d.cortes ?? []).some((o) => o.letra && trazaDe(d.modelo, o, c.vista, 0)?.dir[0] === 0) ? 32 : 0;
            return <CotaSvg key={k} c={c} m={m} color={colores[k]} aparta={aparta} />;
          })}
          {typeof children === "function" ? children((v, u, w) => [montaje.vistas[v]!.X(u), montaje.vistas[v]!.Y(w)], montaje.k) : children}
        </>
      )}
    </Vistas>
  );
}

const boton = (activo: boolean, color: string = CAL.cardBorder) => ({
  border: `1.5px solid ${activo ? TINTA.corte : color}`, background: activo ? "#e7eefe" : "#fff", borderRadius: 9, fontSize: "0.72em", lineHeight: 1.25, padding: "0.22em 0.5em", textAlign: "left" as const,
});

/**
 * El alumno acota: elige una medida de la lista, ve qué distancia es y la coloca en una vista y un lado. `id` = clave de la lección.
 * Devuelve lo mismo que `useLamina`, para `LeccionLamina`.
 */
export function useAcotar(id: string, a: Acotar): UsoLamina {
  const inicial: EstadoAcotar = { cotas: [], checked: false };
  const [estado, setEstado] = useNotebookState<EstadoAcotar>(id, inicial, (raw) => validarAcotar(a, raw));
  const [elegida, setElegida] = useState<string | null>(null);
  const result = estado.checked ? corregirAcotar(a, estado) : null;
  return {
    result,
    onCheck: () => {
      setElegida(null);
      setEstado((s) => ({ ...s, checked: true }));
    },
    onReset: () => {
      setElegida(null);
      setEstado(inicial);
    },
    hoja: <HojaAcotar a={a} e={estado} r={result} elegida={elegida} onElegir={setElegida} onCambia={(cotas) => setEstado({ cotas, checked: false })} />,
  };
}

function HojaAcotar({ a, e, r, elegida, onElegir, onCambia }: {
  a: Acotar; e: EstadoAcotar; r: CorreccionAcotar | null; elegida: string | null; onElegir: (id: string | null) => void; onCambia: (c: string[]) => void;
}) {
  const puestas = e.cotas.map((c) => ({ c, ...leer(a, c)! }));
  const m: Medida | undefined = a.medidas.find((x) => x.id === elegida);
  const suyas = puestas.filter((p) => p.m.id === elegida);
  const marca = m?.lados[0]?.cota;
  return (
    <div data-notebook-interactive="true" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.75fr) minmax(0,1fr)", gap: "0.8em", flex: 1, minHeight: 0 }}>
      <div style={{ display: "flex", flexDirection: "column", minHeight: 0, minWidth: 0 }}>
        <DibujoCotas d={a} label="Lámina para acotar" cotas={puestas.map((p) => p.l.cota)} colores={puestas.map((p) => (r ? COLOR[r.juicio[p.c] ?? "bien"] : p.m.id === elegida ? CAL.p : undefined))}>
          {(X, k) => {
            if (!marca) return null;
            if ("r" in marca) {
              const [x, y] = X(marca.vista, marca.c[0], marca.c[1]);
              return <circle cx={q(x)} cy={q(y)} r={q(marca.r * k)} fill="none" stroke={CAL.p} strokeWidth={6} strokeOpacity={0.45} />;
            }
            return [marca.de, marca.a].map((p, j) => {
              const [x, y] = X(marca.vista, p[0], p[1]);
              return <circle key={j} cx={q(x)} cy={q(y)} r={6.5} fill={CAL.p} fillOpacity={0.75} />;
            });
          }}
        </DibujoCotas>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.3em", minHeight: 0, overflowY: "auto" }}>
        <div role="group" aria-label="Medidas" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.25em" }}>
          {a.medidas.map((x) => {
            const n = puestas.filter((p) => p.m.id === x.id).length;
            return (
              <button key={x.id} type="button" aria-label={`Medida: ${x.nombre}`} aria-pressed={x.id === elegida} onClick={() => onElegir(x.id === elegida ? null : x.id)}
                style={boton(x.id === elegida, n ? CAL.ok : undefined)}>
                {n ? "✓ " : ""}{x.nombre}
              </button>
            );
          })}
        </div>
        {m ? (
          <div role="group" aria-label="Dónde va" style={{ display: "flex", flexDirection: "column", gap: "0.25em", borderTop: `1px solid ${CAL.cardBorder}`, paddingTop: "0.3em" }}>
            <span style={{ fontSize: "0.72em", color: CAL.muted }}>¿Dónde la pones?</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25em" }}>
              {m.lados.map((l, k) => (
                <button key={k} type="button" aria-label={`Poner en: ${l.donde}`} disabled={e.cotas.includes(clave(m, k))} onClick={() => onCambia([...e.cotas, clave(m, k)])}
                  style={{ ...boton(false), opacity: e.cotas.includes(clave(m, k)) ? 0.4 : 1 }}>{l.donde}</button>
              ))}
              {suyas.length > 0 && (
                <button type="button" aria-label={`Quitar la cota: ${m.nombre}`} onClick={() => onCambia(e.cotas.filter((c) => c !== suyas[suyas.length - 1]!.c))}
                  style={boton(false, TINTA.sobra)}>Quitar</button>
              )}
            </div>
          </div>
        ) : (
          <span style={{ fontSize: "0.72em", color: CAL.muted }}>Toca una medida: se marca en el dibujo y eliges dónde va.</span>
        )}
      </div>
    </div>
  );
}
