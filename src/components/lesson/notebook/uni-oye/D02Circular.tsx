"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, Punta, Vec } from "./espira";
import { D02_DOUBTS } from "./tema4-dudas";
import { LEVEL, R2, checkR2 } from "./tema4";
import { Carga, Traza, arco } from "./tema4-piezas";

/** Ondas y Electromagnetismo · Tema 4 · 2. Trayectoria circular. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: enRango(s.c, R2.min, R2.max) ? s.c! : R2.inicial, checked: s.checked === true };
};

function GiroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Carga positiva en un campo entrante: la fuerza apunta al centro y la trayectoria es un círculo">
      <Campo x={90} y={25} w={300} h={275} sentido="entrante" paso={50} />
      <Traza d={arco(240, 165, 100, 0, 360)} dashed />
      <Punta x={140} y={165} ang={90} color={CAL.ink} />
      <Vec x1={240} y1={65} x2={150} y2={65} color={EM.v} label="v" lx={132} ly={70} />
      <Vec x1={240} y1={65} x2={240} y2={140} label="F" lx={258} ly={142} />
      <Carga x={240} y={65} />
      {beat >= 1 && (
        <>
          <Vec x1={340} y1={165} x2={340} y2={75} color={EM.v} label="v" lx={358} ly={90} />
          <Vec x1={340} y1={165} x2={265} y2={165} label="F" lx={286} ly={190} />
          <Carga x={340} y={165} />
          <circle cx={240} cy={165} r={4} fill={CAL.ink} />
        </>
      )}
    </Lienzo>
  );
}

function RadioFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="A más masa o velocidad, radio mayor; a más carga o campo, radio menor">
      <Campo x={50} y={20} w={400} h={260} sentido="saliente" paso={50} />
      <Traza d={arco(180, 250, 60, 0, 180)} />
      {beat >= 1 && <Traza d={arco(240, 250, 120, 0, 180)} color={EM.v} />}
      <Carga x={120} y={250} />
      <Vec x1={120} y1={236} x2={120} y2={175} color={CAL.ink} label="v" lx={102} ly={190} width={3} />
      <T x={192} y={232} size={19} bold>r</T>
      {beat >= 1 && <T x={240} y={124} size={19} bold color={EM.v}>2m: radio 2r</T>}
      <line x1={180} y1={250} x2={180} y2={190} stroke={CAL.muted} strokeDasharray="5 5" />
      <T x={240} y={305} size={18}>misma carga, velocidad y campo</T>
    </Lienzo>
  );
}

function PeriodoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Media vuelta de una carga negativa: entra por A y sale por C a una distancia igual al diámetro">
      <Campo x={120} y={20} w={330} h={270} sentido="entrante" paso={52} />
      <Carga x={26} y={80} signo={-1} />
      <Vec x1={41} y1={80} x2={115} y2={80} color={EM.v} label="v" lx={68} ly={66} />
      <Traza d={`M115,80 H150 ${arco(150, 170, 90, 90, -90).replace("M", "L")} H60`} />
      <Punta x={240} y={170} ang={90} color={CAL.ink} />
      <T x={125} y={66} size={20} bold>A</T>
      <T x={125} y={288} size={20} bold>C</T>
      {beat >= 1 && (
        <>
          <line x1={90} y1={82} x2={90} y2={258} stroke={CAL.ink} strokeWidth={1.8} />
          <path d="M84,92 L90,80 L96,92 M84,248 L90,260 L96,248" fill="none" stroke={CAL.ink} strokeWidth={1.8} />
          <T x={66} y={176} size={20} bold>2r</T>
          <T x={330} y={176} size={20} bold color={EM.v}>t = T / 2</T>
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const A = 240;
  const x = A + 40 * c;
  const y = 250;
  return (
    <Lienzo label="Reto: por dónde sale la partícula" interactive>
      <Campo x={40} y={30} w={400} h={200} sentido="entrante" paso={50} />
      <line x1={30} y1={y} x2={450} y2={y} stroke={CAL.ink} strokeWidth={1.6} />
      {Array.from({ length: 11 }, (_, k) => (
        <line key={k} x1={A + 40 * (k - 5)} y1={y - 5} x2={A + 40 * (k - 5)} y2={y + 5} stroke={CAL.ink} strokeWidth={1.4} />
      ))}
      <Traza d={arco(A - 40, y, 40, 0, 180)} color={CAL.muted} dashed />
      <T x={A - 62} y={198} size={17} color={CAL.muted}>protón</T>
      {c !== 0 && <Traza d={arco((A + x) / 2, y, Math.abs(x - A) / 2, c > 0 ? 180 : 0, c > 0 ? 0 : 180)} color={solved ? CAL.ok : EM.v} w={3.2} />}
      <Vec x1={A} y1={y + 45} x2={A} y2={y + 6} color={CAL.ink} width={3} />
      <T x={A + 16} y={y + 40} size={18} bold>A</T>
      <Lectura x={292} y={272} w={180} lines={[c === 0 ? "arrastra la salida" : `salida a ${Math.abs(c)} cuadros`]} tone={solved ? "ok" : "neutral"} />
      <T x={110} y={288} size={17} bold>carga −2e; masa 4 m_p</T>
      <DraggablePoint
        x={x}
        y={y}
        label={`Punto de salida: ${c} cuadros`}
        color={solved ? CAL.ok : EM.v}
        step={40}
        onMove={(mx) => {
          const n = Math.min(R2.max, Math.max(R2.min, Math.round((mx - A) / 40)));
          if (n !== c) onChange(n);
        }}
      />
    </Lienzo>
  );
}

export default function D02Circular() {
  const [state, setState] = useNotebookState("oye4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.c) : null;
  return (
    <Leccion
      id="oye4-02"
      title="Trayectoria circular"
      level={LEVEL}
      dudas={D02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Gira sin frenar",
          eyebrow: "v perpendicular a B",
          textos: [
            <p key={0}>La fuerza es perpendicular a la velocidad: la curva sin cambiar su rapidez.</p>,
            <p key={1}>Como siempre apunta al mismo centro y vale lo mismo, el recorrido es un <strong>círculo</strong>. Aquí, antihorario.</p>,
          ],
          figura: (beat) => <GiroFigure beat={beat} />,
        },
        {
          titulo: "El radio",
          eyebrow: "de qué depende",
          textos: [
            <Fragment key={0}>
              <p>La fuerza magnética es la que curva:</p>
              <Formula tex={String.raw`|q|\,v\,B = \dfrac{m v^2}{r}`} />
              <Formula tex={String.raw`r = \dfrac{m v}{|q| B}`} />
            </Fragment>,
            <p key={1}>Más masa o velocidad: círculo mayor. Más carga o campo: más cerrado.</p>,
          ],
          figura: (beat) => <RadioFigure beat={beat} />,
        },
        {
          titulo: "Tiempo y diámetro",
          eyebrow: "media vuelta",
          textos: [
            <Fragment key={0}>
              <p>El tiempo de una vuelta no depende de la velocidad:</p>
              <Formula tex={String.raw`T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{|q| B}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Si sale tras media vuelta, entrada y salida están separadas un diámetro.</p>
              <Note>Con d = AC: r = d / 2.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PeriodoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el círculo",
        lead: "Se pide el sentido de giro, el radio, el campo que hace falta o el tiempo.",
        caption: "Razona el sentido dibujando la fuerza en el punto de entrada.",
        steps: [
          { tex: String.raw`\vec{F} = q\,\vec{v}\times\vec{B}`, reason: "En la entrada: apunta al centro y fija el sentido de giro." },
          { tex: String.raw`r = \dfrac{m v}{|q| B}`, reason: "Sale de |q| v B = m v² / r. Despeja lo que pidan." },
          { tex: String.raw`t = \dfrac{\theta\, r}{v}`, reason: "Tiempo para girar θ radianes; media vuelta es θ = π." },
        ],
      }}
      reto={{
        titulo: "Reto: dónde sale",
        lead: <>Un protón entra por A y sale a 2 cuadros. Otra partícula, de carga <strong>−2e</strong> y masa <strong>4 veces</strong> la del protón, entra igual. ¿Dónde sale?</>,
        caption: "Arrastra el punto de salida sobre el borde.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure c={state.c} solved={result?.ok === true} onChange={(c) => setState({ c, checked: false })} />,
      }}
    />
  );
}
