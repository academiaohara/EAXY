"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BarraCalor } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { Piston } from "./gas";
import { F04_DOUBTS } from "./tema6-dudas";
import { LEVEL, R4, checkR4 } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 4. Calores molares y relación de Mayer. */

type State = { W: number; checked: boolean };
const INITIAL: State = { W: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { W: enRango(s.W, R4.min, R4.max, R4.step) ? s.W : R4.initial, checked: s.checked === true };
};

function DosCalentarFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El mismo gas calentado con el pistón fijo y con el pistón libre">
      <Piston x={60} y={50} w={120} h={180} nivel={0.5} color={beat ? "#fee2e2" : "#e0f2fe"} fijo vastago={20} />
      <Piston x={300} y={50} w={120} h={180} nivel={beat ? 0.72 : 0.5} color={beat ? "#fee2e2" : "#e0f2fe"} vastago={20} />
      <T x={120} y={30} size={19} bold color={CAL.ok}>V constante</T>
      <T x={360} y={30} size={19} bold color={CAL.f}>p constante</T>
      <FlechaPx x1={120} y1={292} x2={120} y2={beat ? 242 : 250} color={CAL.bad} width={5} />
      <FlechaPx x1={360} y1={292} x2={360} y2={beat ? 242 : 250} color={CAL.bad} width={beat ? 8 : 5} />
      <T x={136} y={284} size={20} bold color={CAL.bad} anchor="start">{beat ? "Q_V" : "Q"}</T>
      <T x={378} y={284} size={20} bold color={CAL.bad} anchor="start">{beat ? "Q_p" : "Q"}</T>
      {beat >= 1 && <T x={240} y={150} size={19} bold color={CAL.muted}>igual ΔT</T>}
    </Lienzo>
  );
}

function MayerFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="A presión constante el calor paga la energía interna y el trabajo">
      <BarraCalor x={40} y={80} px={56} h={52} partes={[{ v: 5, label: "ΔU = n c_V ΔT", color: CAL.f }]} titulo="V constante: Q_V" />
      <BarraCalor x={40} y={190} px={56} h={52} partes={[{ v: 5, label: "ΔU = n c_V ΔT", color: CAL.f }, { v: 2, label: beat ? "W = n R ΔT" : "W", color: CAL.g }]} titulo="p constante: Q_p" />
      <Linea a={[320, 66]} b={[320, 256]} />
      {beat >= 1 && <T x={240} y={290} size={20} bold color={CAL.p}>c_p = c_V + R</T>}
    </Lienzo>
  );
}

function TablaFigure({ beat }: { beat: number }) {
  const F = [
    { t: "c_V", a: "3R/2", b: "5R/2", y: 120 },
    { t: "c_p", a: "5R/2", b: "7R/2", y: 176 },
    { t: "γ", a: "5/3 ≈ 1,67", b: "7/5 = 1,4", y: 232 },
  ];
  return (
    <Lienzo label="Calores molares y coeficiente adiabático de los gases monoatómicos y diatómicos">
      <T x={200} y={66} size={19} bold color={CAL.f}>monoatómico</T>
      <T x={370} y={66} size={19} bold color={CAL.g}>diatómico</T>
      <Linea a={[40, 84]} b={[450, 84]} dashed={false} color={CAL.axis} />
      {F.slice(0, beat ? 3 : 2).map((f) => (
        <g key={f.t}>
          <T x={72} y={f.y} size={22} bold>{f.t}</T>
          <T x={200} y={f.y} size={21} bold color={CAL.f}>{f.a}</T>
          <T x={370} y={f.y} size={21} bold color={CAL.g}>{f.b}</T>
          <Linea a={[40, f.y + 20]} b={[450, f.y + 20]} dashed={false} color={CAL.grid} />
        </g>
      ))}
    </Lienzo>
  );
}

const X0 = 50;
const ANCHO = 380;

function RetoFigure({ W, solved, onChange }: { W: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const px = ANCHO / R4.Q;
  const x = X0 + ANCHO - W * px;
  return (
    <Lienzo label="Reto: reparto del calor a presión constante entre energía interna y trabajo" interactive>
      <T x={X0 + ANCHO / 2} y={76} size={19} bold color={CAL.bad}>Q = 2800 J; p constante; diatómico</T>
      <Linea a={[X0, 96]} b={[X0 + ANCHO, 96]} dashed={false} color={CAL.bad} width={2.4} />
      <rect x={X0} y={120} width={q(x - X0)} height={70} fill={CAL.f} fillOpacity={0.22} stroke={CAL.f} strokeWidth={1.8} />
      <rect x={q(x)} y={120} width={q(X0 + ANCHO - x)} height={70} fill={CAL.g} fillOpacity={0.22} stroke={CAL.g} strokeWidth={1.8} />
      <Lectura x={X0} y={216} w={150} lines={[`ΔU = ${R4.Q - W} J`]} tone={solved ? "ok" : "neutral"} />
      <Lectura x={X0 + ANCHO - 150} y={216} w={150} lines={[`W = ${W} J`]} tone={solved ? "ok" : "neutral"} />
      {W < 2400 && <T x={(X0 + x) / 2} y={161} size={20} bold color={CAL.f}>ΔU</T>}
      {W > 300 && <T x={(x + X0 + ANCHO) / 2} y={161} size={20} bold color={CAL.g}>W</T>}
      <DraggablePoint
        x={q(x)}
        y={155}
        label={`Separación entre energía interna y trabajo: ${W} julios de trabajo`}
        color={color}
        step={R4.step * px}
        onMove={(mx) => {
          const next = Math.min(R4.max, Math.max(R4.min, Math.round((X0 + ANCHO - mx) / px / R4.step) * R4.step));
          if (next !== W) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function F04Calores() {
  const [state, setState] = useNotebookState("myt6-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.W) : null;
  return (
    <Leccion
      id="myt6-04"
      title="Calores molares y relación de Mayer"
      level={LEVEL}
      dudas={F04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos maneras de calentar",
          eyebrow: "con el pistón fijo o libre",
          textos: [
            <Fragment key={0}>
              <p>Se calienta el mismo gas de dos maneras: con el pistón <strong>fijo</strong>, a volumen constante, y con el pistón <strong>libre</strong>, a presión constante.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Para la misma subida de temperatura, el segundo necesita más calor: además de calentarse, se expande y trabaja.</p>
              <Formula tex={String.raw`Q_V = n\,c_V\,\Delta T`} />
              <Formula tex={String.raw`Q_p = n\,c_p\,\Delta T`} />
            </Fragment>,
          ],
          figura: (beat) => <DosCalentarFigure beat={beat} />,
        },
        {
          titulo: "La relación de Mayer",
          eyebrow: "cuánto más",
          textos: [
            <Fragment key={0}>
              <p>Las dos veces la energía interna sube lo mismo. A presión constante hay que añadir el trabajo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Ese trabajo es p ΔV = n R ΔT, así que:</p>
              <Formula tex={String.raw`c_p - c_V = R`} />
            </Fragment>,
          ],
          figura: (beat) => <MayerFigure beat={beat} />,
        },
        {
          titulo: "Los valores que se usan",
          eyebrow: "con R delante",
          textos: [
            <Fragment key={0}>
              <p>Con c<sub>V</sub> y la relación de Mayer sale c<sub>p</sub>.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Su cociente es el <strong>coeficiente adiabático</strong>:</p>
              <Formula tex={String.raw`\gamma = \frac{c_p}{c_V}`} />
              <Note tone="blue">Si solo se da γ, c<sub>V</sub> = R/(γ − 1).</Note>
            </Fragment>,
          ],
          figura: (beat) => <TablaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: calor a V o a p constante",
        lead: <>Se calienta o se enfría un gas ideal y se piden el calor, el trabajo y la variación de energía interna.</>,
        caption: "Si no dan los moles, n R ΔT es la variación de p·V.",
        steps: [
          { tex: String.raw`c_V = \tfrac32 R \ \text{o}\ \tfrac52 R;\quad c_p = c_V + R`, reason: "Se escriben los calores molares del gas." },
          { tex: String.raw`\Delta U = n\,c_V\,\Delta T`, reason: "Siempre con el calor molar a volumen constante, sea cual sea el proceso." },
          { tex: String.raw`Q = n\,c_V\,\Delta T;\quad W = 0`, reason: "Si el volumen es constante." },
          { tex: String.raw`Q = n\,c_p\,\Delta T;\quad W = n\,R\,\Delta T`, reason: "Si la presión es constante." },
          { tex: String.raw`\Delta U = Q - W`, reason: "Se comprueba el balance." },
        ],
      }}
      reto={{
        titulo: "Reto: repartir el calor",
        lead: <>Un gas <strong>diatómico</strong> recibe <strong>2800 J</strong> a <strong>presión constante</strong>. Separa la parte que sube su energía interna y la que sale como trabajo.</>,
        caption: "Arrastra la separación (de 100 en 100 J).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure W={state.W} solved={result?.ok === true} onChange={(W) => setState({ W, checked: false })} />,
      }}
    />
  );
}
