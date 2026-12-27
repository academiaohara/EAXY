"use client";

/** Sistema acotado en la libreta: el dibujo por pasos es el de diédrico; aquí van los retos de «lleva el punto a su sitio». */
import { useNotebookState } from "../state";
import type { Check } from "../uni-inf/tema1";
import { coma, en } from "./acotado-geo";
import { Asa, Diedrico } from "./diedrico";
import { dist, escalar, resta, type El, type V } from "./diedrico-geo";

export type AsaDef = { nombre: string; inicial: V; ajustar: (p: V) => V; tecla: (p: V, dx: number, dy: number) => V; leer: (p: V) => string };

/** Punto que corre por el segmento ab a saltos de `paso` metros; `s0` es la distancia inicial a `a`. */
export function asaLinea(nombre: string, a: V, b: V, paso: number, s0: number, leer: (s: number) => string): AsaDef {
  const L = dist(a, b);
  const s = (p: V) => escalar(resta(p, a), resta(b, a)) / L;
  const poner = (x: number) => en(a, b, Math.min(L, Math.max(0, Math.round(x / paso) * paso)) / L);
  return { nombre, inicial: poner(s0), ajustar: (p) => poner(s(p)), tecla: (p, dx, dy) => poner(s(p) + Math.sign(dx * (b[0] - a[0]) + dy * (b[1] - a[1]) || dx + dy) * paso), leer: (p) => leer(Math.round(s(p) * 100) / 100) };
}
/** Punto libre sobre una cuadrícula de `paso` metros dentro de la caja [min, max]. */
export function asaRejilla(nombre: string, inicial: V, paso: number, min: V, max: V): AsaDef {
  const poner = (x: number, i: 0 | 1) => Math.min(max[i], Math.max(min[i], Math.round(x / paso) * paso));
  return {
    nombre, inicial,
    ajustar: (p) => [poner(p[0], 0), poner(p[1], 1)],
    tecla: (p, dx, dy) => [poner(p[0] + dx * paso, 0), poner(p[1] + dy * paso, 1)],
    leer: (p) => `${coma(p[0])}; ${coma(p[1])}`,
  };
}

export function useRetoAsas(id: string, defs: readonly AsaDef[], check: (p: readonly V[]) => Check) {
  type S = { p: V[]; checked: boolean };
  const inicial: S = { p: defs.map((d) => d.inicial), checked: false };
  const [state, setState] = useNotebookState(id, inicial, (raw: unknown): S => {
    const s = (raw ?? {}) as Partial<S>;
    const vale = Array.isArray(s.p) && s.p.length === defs.length && s.p.every((q) => Array.isArray(q) && q.length === 2 && q.every((x) => Number.isFinite(x) && Math.abs(x) <= 1000));
    return { p: vale ? s.p! : inicial.p, checked: s.checked === true };
  });
  const poner = (k: number, q: V) => setState((s) => ({ p: s.p.map((x, j) => (j === k ? q : x)), checked: false }));
  return {
    p: state.p,
    defs,
    poner,
    result: state.checked ? check(state.p) : null,
    onCheck: () => setState((s) => ({ ...s, checked: true })),
    onReset: () => setState(inicial),
  };
}

/** El dibujo del reto, a lo ancho de la hoja. `els` puede depender de dónde estén los puntos; `caja` fija el encuadre. */
export function Reto({ reto, els, caja, label }: { reto: ReturnType<typeof useRetoAsas>; els: readonly El[]; caja: readonly V[]; label: string }) {
  return (
    <div style={{ width: "80%", margin: "0.4em auto 0" }}>
      <Diedrico els={els} caja={caja} label={label} w={720} h={340}>
        {(m) => reto.defs.map((d, k) => (
          <Asa key={d.nombre} m={m} p={reto.p[k]!} ok={reto.result?.ok} label={`${d.nombre}: ${d.leer(reto.p[k]!)}`}
            onMover={(q) => reto.poner(k, d.ajustar(q))} onTecla={(dx, dy) => reto.poner(k, d.tecla(reto.p[k]!, dx, dy))} />
        ))}
      </Diedrico>
    </div>
  );
}
