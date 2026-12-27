"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, EspiraRect, Franjas, Hilo } from "./espira";
import { F05_DOUBTS } from "./tema6-dudas";
import { LEVEL, R5, checkR5, num } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 5. Flujo de un hilo sobre una espira. */

type State = { d: number; checked: boolean };
const INITIAL: State = { d: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d: enRango(s.d, R5.min, R5.max, R5.paso) ? s.d! : R5.inicial, checked: s.checked === true };
};

const HX = 70;

function HiloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo de un hilo recto: entrante a su derecha y más débil cuanto más lejos">
      <Hilo x1={HX} y1={290} x2={HX} y2={30} label="I" lx={44} ly={60} />
      {[
        { x: 95, paso: 28 },
        { x: 190, paso: 44 },
        { x: 320, paso: 72 },
      ].map((z, k) => (
        <Campo key={k} x={z.x} y={60} w={k === 2 ? 144 : 90} h={216} sentido="entrante" paso={z.paso} />
      ))}
      {beat >= 1 && <T x={270} y={38} size={20} bold color={EM.B}>B entrante; decrece con r</T>}
    </Lienzo>
  );
}

function FranjaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La espira se divide en franjas finas paralelas al hilo">
      <Hilo x1={HX} y1={290} x2={HX} y2={30} label="I" lx={44} ly={60} />
      <Franjas x={160} y={80} w={220} h={160} xHilo={HX} n={10} marcada={beat ? 3 : undefined} />
      <EspiraRect x={160} y={80} w={220} h={160} />
      <line x1={HX} y1={262} x2={160} y2={262} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={115} y={284} size={20} bold>d</T>
      <line x1={160} y1={262} x2={380} y2={262} stroke={CAL.ink} strokeWidth={1.6} />
      <line x1={160} y1={254} x2={160} y2={270} stroke={CAL.ink} strokeWidth={1.6} />
      <line x1={380} y1={254} x2={380} y2={270} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={270} y={284} size={20} bold>b</T>
      <T x={405} y={166} size={20} bold>c</T>
      {beat >= 1 && (
        <>
          <line x1={237} y1={88} x2={270} y2={48} stroke={CAL.ink} strokeWidth={1.4} />
          <T x={276} y={46} size={19} bold color={CAL.g} anchor="start">dS = c dr</T>
        </>
      )}
    </Lienzo>
  );
}

function LogFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos espiras iguales: la que está cerca del hilo recoge más flujo">
      <Hilo x1={HX} y1={290} x2={HX} y2={30} label="I" lx={44} ly={60} />
      <Franjas x={110} y={90} w={100} h={140} xHilo={HX} n={6} />
      <EspiraRect x={110} y={90} w={100} h={140} />
      <T x={160} y={260} size={19} bold color={EM.I}>más flujo</T>
      {beat >= 1 && (
        <>
          <Franjas x={320} y={90} w={100} h={140} xHilo={HX} n={6} />
          <EspiraRect x={320} y={90} w={100} h={140} />
          <T x={370} y={260} size={19} bold color={EM.B}>menos flujo</T>
        </>
      )}
    </Lienzo>
  );
}

const PX = 52; // píxeles por centímetro
function RetoFigure({ d, solved, onChange }: { d: number; solved: boolean; onChange: (v: number) => void }) {
  const x = HX + d * PX;
  return (
    <Lienzo label="Reto: distancia de la espira al hilo" interactive>
      <Hilo x1={HX} y1={270} x2={HX} y2={20} label="I" lx={44} ly={50} />
      <Franjas x={x} y={70} w={R5.b * PX} h={140} xHilo={HX} n={8} />
      <EspiraRect x={x} y={70} w={R5.b * PX} h={140} color={solved ? CAL.ok : EM.cobre} />
      <line x1={HX} y1={240} x2={q(x)} y2={240} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={q(x + PX)} y={56} size={19} bold>b = 2 cm</T>
      <Lectura x={170} y={266} w={160} lines={[`d = ${num(d)} cm`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={q(x)}
        y={140}
        label={`Espira a ${d} centímetros del hilo`}
        color={solved ? CAL.ok : EM.v}
        step={PX / 2}
        onMove={(mx) => {
          const v = Math.min(R5.max, Math.max(R5.min, Math.round((mx - HX) / (PX / 2)) / 2));
          if (v !== d) onChange(v);
        }}
      />
    </Lienzo>
  );
}

export default function F05Franjas() {
  const [state, setState] = useNotebookState("oye6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.d) : null;
  return (
    <Leccion
      id="oye6-05"
      title="Flujo de un hilo sobre una espira"
      level={LEVEL}
      dudas={F05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un campo que no es uniforme",
          eyebrow: "el hilo recto",
          textos: [
            <Fragment key={0}>
              <p>Un hilo recto muy largo crea a distancia r:</p>
              <Formula tex={String.raw`B(r) = \frac{\mu_0 I}{2\pi r}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>A la derecha de un hilo que lleva la corriente hacia arriba, B es entrante. No se puede multiplicar B por el área: B cambia de un lado al otro de la espira.</p>
            </Fragment>,
          ],
          figura: (beat) => <HiloFigure beat={beat} />,
        },
        {
          titulo: "Dividir en franjas",
          eyebrow: "integrar el flujo",
          textos: [
            <Fragment key={0}>
              <p>Se cortan franjas <strong>paralelas al hilo</strong>: en cada una, r es el mismo y B también.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Cada franja mide c de largo y dr de ancho:</p>
              <Formula tex={String.raw`d\Phi = \frac{\mu_0 I}{2\pi r}\,c\,dr`} />
              <Formula tex={String.raw`\Phi = \frac{\mu_0 I c}{2\pi}\,\ln\frac{d+b}{d}`} />
            </Fragment>,
          ],
          figura: (beat) => <FranjaFigure beat={beat} />,
        },
        {
          titulo: "Leer el logaritmo",
          eyebrow: "cerca y lejos",
          textos: [
            <p key={0}>d es la distancia del lado <strong>más cercano</strong> y d + b la del más lejano. El logaritmo es del lejano entre el cercano.</p>,
            <Fragment key={1}>
              <p>Al alejar la espira, el cociente se acerca a 1 y el flujo disminuye.</p>
              <Note tone="red">b es el lado perpendicular al hilo; c, el paralelo. No los cambies.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LogFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: flujo junto a un hilo",
        lead: "Se conocen la corriente, los lados de la espira y su distancia al hilo. Se pide el flujo.",
        caption: "Con dos hilos se calcula el flujo de cada uno y se suman con su signo.",
        steps: [
          { tex: String.raw`B(r) = \dfrac{\mu_0 I}{2\pi r}`, reason: "El campo y su sentido en la zona de la espira." },
          { tex: String.raw`dS = c\,dr`, reason: "Franja paralela al hilo." },
          { tex: String.raw`\Phi = \int_{d}^{d+b} B(r)\,c\,dr`, reason: "Del lado cercano al lejano." },
          { tex: String.raw`\Phi = \dfrac{\mu_0 I c}{2\pi}\,\ln\dfrac{d+b}{d}`, reason: "La integral de dr / r es un logaritmo." },
        ],
      }}
      reto={{
        titulo: "Reto: el flujo con ln 2",
        lead: <>Coloca la espira donde su flujo sea exactamente <strong>(μ₀ I c / 2π) ln 2</strong>.</>,
        caption: "Arrastra el lado izquierdo de la espira (de medio en medio centímetro).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure d={state.d} solved={result?.ok === true} onChange={(d) => setState({ d, checked: false })} />,
      }}
    />
  );
}
