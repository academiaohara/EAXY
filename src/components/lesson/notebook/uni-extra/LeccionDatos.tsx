"use client";

import { Fragment, type KeyboardEvent } from "react";
import { Formula } from "../primitives";
import { useNotebookState } from "../state";
import type { NotebookDoubt } from "../tutor";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Boton } from "../uni-num/boton";
import type { LeccionExtra, RetoElegir } from "./tipos";

type State = { v: number; sel: number[]; checked: boolean };

export function comprueba(l: LeccionExtra, s: Pick<State, "v" | "sel">) {
  const r = l.reto;
  if (r.tipo === "valor") {
    if (Math.abs(s.v - r.objetivo) < 1e-9) return { ok: true, message: r.bien };
    return { ok: false, message: s.v < r.objetivo ? r.bajo : r.alto };
  }
  const mal = r.filas.findIndex(([, sol], k) => s.sel[k] !== sol);
  return mal < 0 ? { ok: true, message: r.bien } : { ok: false, message: s.sel[mal] === -1 ? "Aún quedan filas sin elegir." : r.filas[mal]![2] };
}

const teclas = (f: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    f();
  }
};

function Elegir({ r, sel, pulsa }: { r: RetoElegir; sel: number[]; pulsa: (k: number) => void }) {
  const paso = Math.min(62, 290 / r.filas.length);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label={r.titulo} data-notebook-interactive="true">
      {r.filas.map(([texto], k) => {
        const y = 18 + k * paso;
        return (
          <g key={texto}>
            <T x={14} y={y + 26} size={15} bold anchor="start">{texto}</T>
            <g role="button" tabIndex={0} aria-label={`Elegir para ${texto}`} style={{ cursor: "pointer" }} onClick={() => pulsa(k)} onKeyDown={teclas(() => pulsa(k))}>
              <rect x={292} y={y} width={176} height={40} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
              <T x={380} y={y + 26} size={15} bold color={CAL.p}>{sel[k]! >= 0 ? r.opciones[sel[k]!]! : "pulsa"}</T>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function LeccionDatos({ spec }: { spec: LeccionExtra }) {
  const r = spec.reto;
  const inicial: State = { v: r.tipo === "valor" ? r.inicial : 0, sel: r.tipo === "elegir" ? r.filas.map(() => -1) : [], checked: false };
  const [state, setState] = useNotebookState(spec.id, inicial, (raw: unknown): State => {
    const s = (raw ?? {}) as Partial<State>;
    const v = r.tipo === "valor" && enRango(s.v, r.min, r.max, r.paso) ? s.v! : inicial.v;
    const sel = Array.isArray(s.sel) && s.sel.length === inicial.sel.length && s.sel.every((x) => Number.isInteger(x) && x >= -1 && r.tipo === "elegir" && x < r.opciones.length) ? s.sel : inicial.sel;
    return { v, sel, checked: s.checked === true };
  });
  const pon = (v: number) => r.tipo === "valor" && setState({ ...state, v: Math.min(r.max, Math.max(r.min, v)), checked: false });
  const pulsa = (k: number) => r.tipo === "elegir" && setState({ ...state, sel: state.sel.map((x, i) => (i === k ? (x + 1) % r.opciones.length : x)), checked: false });
  const dudas: NotebookDoubt[][] = spec.dudas.map(([label, message, detail], k) => [{ id: `${spec.id}-${k}`, label, message, detail: [detail] }]);
  return (
    <Leccion id={spec.id} title={spec.title} level={spec.level} dudas={dudas} onReset={() => setState(inicial)}
      teoria={spec.hojas.map((h) => ({
        titulo: h.titulo,
        eyebrow: h.eyebrow,
        textos: h.textos.map(([texto, tex], k) => (
          <Fragment key={k}>
            <p>{texto}</p>
            {tex && <Formula tex={tex} />}
          </Fragment>
        )),
        figura: h.fig,
      }))}
      calculo={{ titulo: spec.calculo.titulo, lead: spec.calculo.lead, caption: spec.calculo.caption, steps: spec.calculo.steps.map(([tex, reason]) => ({ tex, reason })) }}
      reto={{
        titulo: r.titulo,
        lead: r.lead,
        caption: r.tipo === "valor" ? "Cambia el valor con los botones del dibujo." : "Pulsa cada casilla hasta que muestre tu respuesta.",
        result: state.checked ? comprueba(spec, state) : null,
        onCheck: () => setState({ ...state, checked: true }),
        figura:
          r.tipo === "elegir" ? (
            <Elegir r={r} sel={state.sel} pulsa={pulsa} />
          ) : (
            <div>
              {r.fig(state.v)}
              <svg className="nb-graph" viewBox="0 0 480 44" role="group" aria-label="Cambiar el valor" data-notebook-interactive="true">
                <Boton x={40} y={6} texto="−" label="Bajar el valor" onPress={() => pon(state.v - r.paso)} />
                <T x={240} y={28} size={17} bold>{r.texto(state.v)}</T>
                <Boton x={390} y={6} texto="+" label="Subir el valor" onPress={() => pon(state.v + r.paso)} />
              </svg>
            </div>
          ),
      }}
    />
  );
}
