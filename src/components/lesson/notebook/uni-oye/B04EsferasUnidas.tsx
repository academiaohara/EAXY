"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE, Signo, polar } from "./capas";
import { LEVEL, R4, checkR4, enQ } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

type State = { q: number; checked: boolean };
const INITIAL: State = { q: R4.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { q: enRango(s.q, 0, R4.total, 1) ? s.q : R4.inicial, checked: s.checked === true };
};

function Esfera({ cx, r, n }: { cx: number; r: number; n: number }) {
  return (
    <g>
      <circle cx={cx} cy={140} r={r} fill={OYE.metal} stroke={OYE.metalBorde} strokeWidth={2} />
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = polar(cx, 140, r - 9, (360 / n) * i + 90);
        return <Signo key={i} x={x} y={y} signo={1} r={5.5} />;
      })}
    </g>
  );
}

function Pareja({ hilo = true, n1, n2 }: { hilo?: boolean; n1: number; n2: number }) {
  return (
    <g>
      {hilo && <path d="M 196 140 H 344" stroke={CAL.p} strokeWidth={3} fill="none" />}
      <Esfera cx={120} r={76} n={n1} />
      <Esfera cx={382} r={38} n={n2} />
      <T x={120} y={146} size={18} bold>2R</T>
      <T x={382} y={146} size={18} bold>R</T>
    </g>
  );
}

function IgualanFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos esferas muy alejadas unidas con un hilo">
      <Pareja hilo={beat >= 1} n1={beat >= 2 ? 12 : 9} n2={beat >= 2 ? 6 : 9} />
      <T x={270} y={122} size={16} color={CAL.muted}>muy lejos</T>
      {beat >= 1 && <T x={240} y={262} size={19} color={OYE.E} bold>mismo potencial</T>}
      {beat >= 2 && <T x={120} y={300} size={19} bold>2Q/3</T>}
      {beat >= 2 && <T x={382} y={300} size={19} bold>Q/3</T>}
    </Lienzo>
  );
}

function CampoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La esfera pequeña tiene más campo en su superficie">
      <Pareja n1={12} n2={6} />
      {beat >= 1 && (
        <g>
          {[[120, 76, 34], [382, 38, 68]].map(([cx, r, L]) => (
            <g key={cx}>
              <line x1={cx} y1={140 - r!} x2={cx} y2={140 - r! - L! + 8} stroke={OYE.E} strokeWidth={3} />
              <path d={`M ${cx} ${140 - r! - L!} l -6 10 h 12 Z`} fill={OYE.E} />
            </g>
          ))}
          <T x={158} y={48} size={19} color={OYE.E} bold>E</T>
          <T x={420} y={52} size={19} color={OYE.E} bold>2E</T>
        </g>
      )}
      <T x={120} y={254} size={18} bold>V = E · 2R</T>
      <T x={382} y={254} size={18} bold>V = 2E · R</T>
    </Lienzo>
  );
}

export default function B04EsferasUnidas() {
  const [state, setState] = useNotebookState("oye2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.q) : null;
  const mover = (d: number) => setState((s) => ({ q: Math.min(R4.total, Math.max(0, s.q + d)), checked: false }));
  return (
    <Leccion id="oye2-04" title="Esferas alejadas unidas" level={LEVEL} dudas={B04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Igualan el potencial", eyebrow: "reparto de carga",
          textos: [
            <p key="a">Dos esferas conductoras muy alejadas: cada una no nota el campo de la otra.</p>,
            <Fragment key="b">
              <p>Al unirlas con un hilo pasa carga hasta que:</p>
              <Formula tex={String.raw`\dfrac{k\,q_1}{R_1} = \dfrac{k\,q_2}{R_2}`} />
            </Fragment>,
            <Fragment key="c">
              <p>La carga total Q se conserva y se reparte en proporción a los radios. Aquí R_1 = 2R y R_2 = R.</p>
              <Note tone="red">No se reparte a partes iguales ni según el área.</Note>
            </Fragment>,
          ],
          figura: (beat) => <IgualanFigure beat={beat} />,
        },
        {
          titulo: "Dónde hay más campo", eyebrow: "junto a la superficie",
          textos: [
            <p key="a">El potencial es el mismo en las dos.</p>,
            <Fragment key="b">
              <p>Junto a cada esfera:</p>
              <Formula tex={String.raw`E = \dfrac{k\,q}{R^2} = \dfrac{V}{R}`} />
              <p>La pequeña, con la mitad de radio, tiene el doble de campo.</p>
            </Fragment>,
          ],
          figura: (beat) => <CampoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: dos esferas unidas",
        lead: "Se conocen los radios y la carga total (o el campo junto a una). Se pide la carga final de cada una.",
        caption: "El hilo se considera sin carga propia.",
        steps: [
          { tex: String.raw`q_1 + q_2 = Q_{total}`, reason: "Se conserva la carga." },
          { tex: String.raw`\dfrac{q_1}{R_1} = \dfrac{q_2}{R_2}`, reason: "Mismo potencial." },
          { tex: String.raw`q_1 = Q_{total}\,\dfrac{R_1}{R_1 + R_2}`, reason: "Se despeja el reparto." },
          { tex: String.raw`E_1 = \dfrac{k\,q_1}{R_1^2}`, reason: "Si el dato es un campo, de aquí sale la carga." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte la carga",
        lead: <>Entre las dos esferas hay <strong>6q</strong>. Pasa carga de una a otra hasta que queden como con el hilo puesto.</>,
        caption: "Cada botón mueve q de una esfera a la otra.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: reparto de carga entre dos esferas" interactive>
            <Pareja n1={state.q * 2} n2={(R4.total - state.q) * 2} />
            <T x={120} y={252} size={21} bold>{enQ(state.q)}</T>
            <T x={382} y={252} size={21} bold>{enQ(R4.total - state.q)}</T>
            <BotonSvg x={170} y={262} w={66} h={34} label="Pasar carga a la grande" text="← q" onPress={() => mover(1)} disabled={state.q >= R4.total} />
            <BotonSvg x={250} y={262} w={66} h={34} label="Pasar carga a la pequeña" text="q →" onPress={() => mover(-1)} disabled={state.q <= 0} />
          </Lienzo>
        ),
      }}
    />
  );
}
