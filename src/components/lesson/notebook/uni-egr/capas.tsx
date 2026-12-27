"use client";

import type { ComponentProps, ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { useNotebookState } from "../state";
import { TINTA } from "./linea";
import { Vistas, type Capas } from "./vistas";

/** «En papel»: el enunciado para dibujar a mano, la solución por capas y la lista de comprobación. No se corrige. */

type Dibujo = Omit<ComponentProps<typeof Vistas>, "capas" | "label">;
export type DatosPapel = {
  titulo: string;
  enunciado: ReactNode;
  /** Lámina que se da. */
  dada: Dibujo;
  /** Solución: las mismas vistas con el corte y las cotas. */
  solucion: Dibujo;
  /** Capas que se ofrecen, en orden. */
  capas?: readonly (keyof Capas)[];
  /** Lo que se lee al abrir la solución (por ejemplo, la escala). */
  resultado?: string;
  lista: readonly string[];
};
const NOMBRE: Record<keyof Capas, string> = { ejes: "Ejes", contorno: "Contorno", ocultas: "Ocultas", corte: "Plano de corte", rayado: "Rayado", cotas: "Cotas" };
const NINGUNA: Capas = { ejes: false, contorno: false, ocultas: false, corte: false, rayado: false, cotas: false };
type Estado = { capas: string[]; hechas: number[] };
const VACIO: Estado = { capas: [], hechas: [] };

export function Papel({ id, papel }: { id: string; papel: DatosPapel }) {
  const orden = papel.capas ?? (["ejes", "contorno", "corte", "rayado", "cotas"] as const);
  const [e, setE] = useNotebookState<Estado>(`papel:${id}`, VACIO, (raw) => {
    const s = (raw ?? {}) as Partial<Estado>;
    return {
      capas: Array.isArray(s.capas) ? s.capas.filter((c) => (orden as readonly string[]).includes(c)) : [],
      hechas: Array.isArray(s.hechas) ? s.hechas.filter((k) => Number.isInteger(k) && k >= 0 && k < papel.lista.length) : [],
    };
  });
  const alterna = <T,>(l: T[], x: T) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]);
  const abierta = e.capas.length > 0;
  return (
    <div className="nb-columns">
      <div>
        {papel.enunciado}
        <p className="nb-caption">Lista de comprobación; márcala con tu lámina delante.</p>
        <ul data-notebook-interactive="true" style={{ listStyle: "none", padding: 0, margin: "0.3em 0 0" }}>
          {papel.lista.map((t, k) => (
            <li key={k} style={{ margin: "0.28em 0", fontSize: "0.86em", lineHeight: 1.4 }}>
              <label style={{ display: "flex", gap: "0.55em", alignItems: "baseline", cursor: "pointer" }}>
                <input type="checkbox" checked={e.hechas.includes(k)} onChange={() => setE({ ...e, hechas: alterna(e.hechas, k) })} />
                <span style={{ color: e.hechas.includes(k) ? CAL.ok : undefined }}>{t}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div data-notebook-interactive="true" role="group" aria-label="Capas de la solución" style={{ display: "flex", flexWrap: "wrap", gap: "0.35em", alignItems: "center", paddingBottom: "0.4em" }}>
          <span style={{ fontSize: "0.8em", color: CAL.muted }}>Solución por capas</span>
          {orden.map((c) => {
            const on = e.capas.includes(c);
            return (
              <button key={c} type="button" aria-pressed={on} aria-label={`Capa: ${NOMBRE[c].toLowerCase()}`} onClick={() => setE({ ...e, capas: alterna(e.capas, c) })}
                style={{ border: `1.5px solid ${on ? TINTA.corte : CAL.cardBorder}`, background: on ? "#e7eefe" : "#fff", borderRadius: 10 }}>{NOMBRE[c]}</button>
            );
          })}
        </div>
        {abierta ? (
          <Vistas {...papel.solucion} label="Solución por capas" capas={{ ...NINGUNA, ...Object.fromEntries(e.capas.map((c) => [c, true])) }} />
        ) : (
          <Vistas {...papel.dada} label="Lámina para hacer en papel" />
        )}
        {abierta && papel.resultado && <p className="nb-caption">{papel.resultado}</p>}
      </div>
    </div>
  );
}
