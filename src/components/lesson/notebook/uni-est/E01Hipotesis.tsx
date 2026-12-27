"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Pulsador } from "../uni-inf/hardware";
import { Tabla } from "../uni-inf/dibujo";
import { siguiente } from "../uni-emp/tema4";
import { T } from "../uni-myt/dibujo";
import { CurvaDist } from "./distribucion";
import { normal } from "./distribuciones";
import { LEVEL, OPS_DEC, OPS_H0, OPS_H1, checkR1 } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";
import { Hipotesis } from "./tema5-piezas";

/** Estadística; Tema 5; 1. Hipótesis, errores y p-valor. */

const r = String.raw;
type State = { h0: string; h1: string; dec: string; checked: boolean };
const INITIAL: State = { h0: "?", h1: "?", dec: "?", checked: false };
const de = (lista: readonly string[], v: unknown) => (typeof v === "string" && lista.includes(v) ? v : "?");
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h0: de(OPS_H0, s.h0), h1: de(OPS_H1, s.h1), dec: de(OPS_DEC, s.dec), checked: s.checked === true };
};

function ErroresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla de decisiones y errores de un contraste">
      <Tabla x={15} y={60} rh={56} size={17} headSize={17} cols={[{ w: 150, head: "Decisión" }, { w: 150, head: "H₀ es cierta" }, { w: 150, head: "H₀ es falsa" }]}
        filas={[["Rechazo H₀", beat >= 1 ? "Error I (α)" : "?", "Acierto"], ["No rechazo H₀", "Acierto", beat >= 2 ? "Error II (β)" : "?"]]}
        tono={(i, j) => ((i === 0 && j === 1 && beat >= 1) || (i === 1 && j === 2 && beat >= 2) ? { fill: CAL.badTint, color: CAL.bad } : undefined)} />
      {beat >= 1 && <Lectura x={60} y={250} w={360} lines={["α = P(rechazar H₀ siendo cierta)"]} tone="p" />}
    </Hoja>
  );
}

function PFigure({ beat }: { beat: number }) {
  const zona = beat === 0 ? undefined : beat === 1 ? ({ tipo: "derecha", x: 1.645 } as const) : ({ tipo: "derecha", x: 2.2 } as const);
  return (
    <CurvaDist label="El p-valor como área más allá del estadístico observado" dist={normal()} variable="Z" zona={zona} color={beat >= 2 ? CAL.p : CAL.f}
      texto={beat === 0 ? "si H₀ fuera cierta" : beat === 1 ? "rechazo; α = 0,05" : "p-valor = 0,014 < 0,05"} />
  );
}

export default function E01Hipotesis() {
  const [state, setState] = useNotebookState("est5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.h0, state.h1, state.dec) : null;
  const filas = [
    { nombre: "H0", clave: "h0", ops: OPS_H0, y: 92 },
    { nombre: "H1", clave: "h1", ops: OPS_H1, y: 148 },
    { nombre: "Decisión", clave: "dec", ops: OPS_DEC, y: 228 },
  ] as const;
  return (
    <Leccion
      id="est5-01"
      title="Hipótesis, errores y p-valor"
      level={LEVEL}
      dudas={E01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos hipótesis",
          eyebrow: "qué va en cada una",
          figura: (beat) => (
            <Hoja label="Hipótesis nula e hipótesis alternativa">
              <Hipotesis h0={[beat >= 2 ? "μ ≥ 4" : "nula", "se da por buena"]} h1={[beat >= 1 ? "μ < 4" : "alternativa", "se quiere probar"]} pie={beat >= 2 ? "El igual va siempre en H₀" : undefined} />
            </Hoja>
          ),
          textos: [
            <p key="a">Un <strong>contraste</strong> enfrenta dos afirmaciones sobre la población: la nula H₀ y la alternativa H₁.</p>,
            <p key="b">En H₁ va lo que se quiere <strong>probar</strong>. Si preguntan «¿el tiempo medio es menor que 4 horas?», H₁ es μ &lt; 4.</p>,
            <p key="c">H₀ es lo contrario y se queda con el igual: ≥, ≤ o =.</p>,
          ],
        },
        {
          titulo: "Dos errores",
          eyebrow: "tipo I y tipo II",
          figura: (beat) => <ErroresFigure beat={beat} />,
          textos: [
            <p key="a">Se decide con una muestra, así que se puede fallar de dos maneras.</p>,
            <p key="b">El <strong>error de tipo I</strong> es rechazar una H₀ cierta. Su probabilidad es el <strong>nivel de significación</strong> α, que se fija antes (0,05 si no dicen otra).</p>,
            <p key="c">El <strong>error de tipo II</strong> es no rechazar una H₀ falsa.</p>,
          ],
        },
        {
          titulo: "El p-valor",
          eyebrow: "cuánto extraña la muestra",
          figura: (beat) => <PFigure beat={beat} />,
          textos: [
            <p key="a">De la muestra sale un número, el <strong>estadístico</strong>. Su distribución se conoce suponiendo H₀ cierta.</p>,
            <p key="b">La <strong>región de rechazo</strong> son los valores más raros, con área α, en el lado que señala H₁.</p>,
            <Fragment key="c">
              <p>El <strong>p-valor</strong> es la probabilidad de un resultado tan extremo como el observado, o más. Cuanto menor, más en contra de H₀.</p>
              <Note tone="red">No se escribe «acepto H₀», sino «no se rechaza H₀».</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se plantea, se compara y se contesta a la pregunta con una frase.",
        caption: "La conclusión escrita con las palabras del enunciado es parte de la respuesta.",
        steps: [
          { tex: r`H_1 : \text{lo que se quiere probar}`, reason: "H0 es lo contrario y lleva el igual." },
          { tex: r`p < \alpha \Rightarrow \text{se rechaza } H_0`, reason: "Hay evidencia suficiente a favor de H1." },
          { tex: r`p \ge \alpha \Rightarrow \text{no se rechaza } H_0`, reason: "No hay evidencia suficiente; no demuestra que H0 sea cierta." },
        ],
      }}
      reto={{
        titulo: "Reto: monta el contraste",
        lead: "Se quiere probar que el tiempo medio es menor que 4 horas. El p-valor es 0,03 y α = 0,05.",
        caption: "Pulsa cada ficha hasta dejarla como quieras.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: montar las hipótesis y la decisión" interactive>
            <T x={240} y={50} size={19} bold>p-valor = 0,03; α = 0,05</T>
            {filas.map((f) => (
              <g key={f.clave}>
                <T x={150} y={f.y + 25} size={20} bold anchor="end">{f.nombre === "H0" ? "H_0" : f.nombre === "H1" ? "H_1" : f.nombre}</T>
                <Pulsador x={170} y={f.y} w={210} h={40} size={20} label={f.nombre} texto={state[f.clave]} ok={result?.ok}
                  onPress={() => setState((s) => ({ ...s, [f.clave]: siguiente(f.ops as readonly string[], s[f.clave]), checked: false }))} />
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
