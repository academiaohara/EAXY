"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { Encerrada, EstadoPV, Piston, Proceso } from "./gas";
import { G08_DOUBTS } from "./tema7-dudas";
import { LEVEL, R8, checkR8 } from "./tema7";

/** Mecánica y Termodinámica · Tema 7 · 8. Otto, Brayton, Stirling y Ericsson. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, R8.min, R8.max, R8.step) ? s.V : R8.initial, checked: s.checked === true };
};

type Lado = { a: readonly [number, number]; b: readonly [number, number]; tipo: "V" | "p" | "T" | "S"; off?: readonly [number, number] };

function CicloFigure({ label, estados, lados }: { label: string; estados: { t: string; p: readonly [number, number]; off: readonly [number, number] }[]; lados: Lado[] }) {
  return (
    <Grafica label={label} vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Encerrada e={e} lados={lados} />
          {lados.map((l, k) => <Proceso key={k} e={e} a={l.a} b={l.b} tipo={l.tipo} rotulo={l.off ? true : undefined} off={l.off} />)}
          {estados.map((s) => <EstadoPV key={s.t} e={e} p={s.p} label={s.t} off={s.off} />)}
        </>
      )}
    </Grafica>
  );
}

function OttoFigure({ beat }: { beat: number }) {
  const [A, B, C, D] = [[6, 0.7], [2, 3.259], [2, 6.285], [6, 1.35]] as const;
  return (
    <CicloFigure
      label="Ciclo de Otto: dos adiabáticas y dos isócoras"
      estados={[{ t: "A", p: A, off: [14, 12] }, { t: "B", p: B, off: [-15, 8] }, { t: "C", p: C, off: [-14, -2] }, { t: "D", p: D, off: [14, -6] }]}
      lados={[{ a: A, b: B, tipo: "S" }, { a: B, b: C, tipo: "V", off: beat ? [-34, 6] : undefined }, { a: C, b: D, tipo: "S", off: beat ? [36, -12] : undefined }, { a: D, b: A, tipo: "V" }]}
    />
  );
}

function BraytonFigure({ beat }: { beat: number }) {
  const [A, B, C, D] = [[2.692, 1.5], [1, 6], [2.3, 6], [6.1916, 1.5]] as const;
  return (
    <CicloFigure
      label="Ciclo de Brayton: dos adiabáticas y dos isobaras"
      estados={[{ t: "A", p: A, off: [-10, 20] }, { t: "B", p: B, off: [-14, -2] }, { t: "C", p: C, off: [6, -10] }, { t: "D", p: D, off: [14, 12] }]}
      lados={[{ a: A, b: B, tipo: "S" }, { a: B, b: C, tipo: "p", off: beat ? [0, 22] : undefined }, { a: C, b: D, tipo: "S", off: beat ? [36, -12] : undefined }, { a: D, b: A, tipo: "p" }]}
    />
  );
}

function StirlingFigure({ beat }: { beat: number }) {
  if (beat) {
    const [A, B, C, D] = [[3.7, 1.6216], [1, 6], [2, 6], [7.4, 1.6216]] as const;
    return (
      <CicloFigure
        label="Ciclo de Ericsson: dos isotermas y dos isobaras"
        estados={[{ t: "A", p: A, off: [-10, 20] }, { t: "B", p: B, off: [-14, -2] }, { t: "C", p: C, off: [6, -10] }, { t: "D", p: D, off: [0, 22] }]}
        lados={[{ a: A, b: B, tipo: "T" }, { a: B, b: C, tipo: "p", off: [0, 22] }, { a: C, b: D, tipo: "T", off: [36, -14] }, { a: D, b: A, tipo: "p" }]}
      />
    );
  }
  const [A, B, C, D] = [[5.5, 1.2], [2.2, 3], [2.2, 6], [5.5, 2.4]] as const;
  return (
    <CicloFigure
      label="Ciclo de Stirling: dos isotermas y dos isócoras"
      estados={[{ t: "A", p: A, off: [14, 12] }, { t: "B", p: B, off: [-15, 8] }, { t: "C", p: C, off: [-14, -2] }, { t: "D", p: D, off: [14, -6] }]}
      lados={[{ a: A, b: B, tipo: "T" }, { a: B, b: C, tipo: "V", off: [-34, 6] }, { a: C, b: D, tipo: "T", off: [36, -14] }, { a: D, b: A, tipo: "V" }]}
    />
  );
}

const BASE = 280;
const PX = 0.27;

function RetoFigure({ V, solved, onChange }: { V: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const h = R8.V * PX;
  const top = BASE - V * PX;
  return (
    <Lienzo label="Reto: volumen mínimo de un motor de Otto para un rendimiento dado" interactive>
      <Piston x={90} y={BASE - h - 16} w={130} h={h + 16} nivel={(V * PX) / (h + 16)} color="#fee2e2" vastago={0} />
      <Linea a={[90, BASE - h]} b={[290, BASE - h]} color={CAL.f} />
      <T x={296} y={BASE - h + 6} size={18} bold color={CAL.f} anchor="start">máximo: 800 cm³</T>
      <Linea a={[220, top]} b={[290, top]} color={color} />
      <Lectura x={296} y={q(Math.min(top - 16, 236))} w={150} lines={[`mínimo: ${V} cm³`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={155}
        y={q(top - 7)}
        label={`Volumen mínimo: ${V} centímetros cúbicos`}
        color={color}
        step={R8.step * PX}
        onMove={(_, my) => {
          const next = Math.min(R8.max, Math.max(R8.min, Math.round((BASE - my - 7) / PX / R8.step) * R8.step));
          if (next !== V) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function G08Otros() {
  const [state, setState] = useNotebookState("myt7-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.V) : null;
  return (
    <Leccion
      id="myt7-08"
      title="Otto, Brayton, Stirling y Ericsson"
      level={LEVEL}
      dudas={G08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ciclo de Otto",
          eyebrow: "el motor de gasolina",
          textos: [
            <Fragment key={0}>
              <p>Compresión adiabática AB, explosión BC a volumen constante, expansión adiabática CD y enfriamiento DA a volumen constante.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El calor entra en BC y sale en DA. El rendimiento depende solo de la <strong>relación de compresión</strong>, r = V<sub>A</sub>/V<sub>B</sub>:</p>
              <Formula tex={String.raw`\eta = 1 - \frac{1}{r^{\gamma-1}}`} />
            </Fragment>,
          ],
          figura: (beat) => <OttoFigure beat={beat} />,
        },
        {
          titulo: "Ciclo de Brayton",
          eyebrow: "la turbina de gas",
          textos: [
            <Fragment key={0}>
              <p>Es el de los aviones a reacción. Las adiabáticas son las del compresor (AB) y la turbina (CD).</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El calor entra y sale a <strong>presión constante</strong>. Con la razón de presiones, r = p<sub>B</sub>/p<sub>A</sub>:</p>
              <Formula tex={String.raw`\eta = 1 - \frac{1}{r^{(\gamma-1)/\gamma}}`} />
            </Fragment>,
          ],
          figura: (beat) => <BraytonFigure beat={beat} />,
        },
        {
          titulo: "Stirling y Ericsson",
          eyebrow: "con regenerador",
          textos: [
            <Fragment key={0}>
              <p>El de <strong>Stirling</strong> tiene dos isotermas y dos isócoras. El calor que cede el gas en DA es igual al que necesita en BC.</p>
              <p>Un <strong>regenerador</strong> lo guarda y lo devuelve.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El de <strong>Ericsson</strong> hace lo mismo con dos isobaras. Con un regenerador perfecto, solo se toma calor del foco en la isoterma caliente, y los dos rinden como Carnot:</p>
              <Formula tex={String.raw`\eta = 1 - \frac{T_F}{T_C}`} />
            </Fragment>,
          ],
          figura: (beat) => <StirlingFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el rendimiento de Otto",
        lead: <>Se da la relación de compresión, o los volúmenes, y el tipo de gas. Se pide el rendimiento.</>,
        caption: "En el de Brayton se hace igual, con las presiones en lugar de los volúmenes.",
        steps: [
          { tex: String.raw`Q_C = n\,c_V\,(T_C - T_B);\quad |Q_F| = n\,c_V\,(T_D - T_A)`, reason: "Los dos calores son a volumen constante. En las temperaturas, los subíndices son los estados." },
          { tex: String.raw`\eta = 1 - \frac{T_D - T_A}{T_C - T_B}`, reason: "Se simplifican los moles y el calor molar." },
          { tex: String.raw`\frac{T_B}{T_A} = \frac{T_C}{T_D} = r^{\gamma-1}`, reason: "Las dos adiabáticas van entre los mismos volúmenes." },
          { tex: String.raw`\frac{T_D - T_A}{T_C - T_B} = \frac{1}{r^{\gamma-1}}`, reason: "Si dos cocientes son iguales, el de las diferencias también." },
          { tex: String.raw`\eta = 1 - \frac{1}{r^{\gamma-1}}`, reason: "Depende de r y del gas, no de las temperaturas." },
        ],
      }}
      reto={{
        titulo: "Reto: cuánto hay que comprimir",
        lead: <>Un motor de Otto usa un gas monoatómico, <strong>γ&nbsp;=&nbsp;5/3</strong>, y su volumen máximo es <strong>800&nbsp;cm³</strong>. Ajusta el volumen mínimo para que rinda <strong>0,75</strong>.</>,
        caption: "Arrastra el pistón (de 50 en 50 cm³).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure V={state.V} solved={result?.ok === true} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
