"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, Railes, Vec } from "./espira";
import { F03_DOUBTS } from "./tema6-dudas";
import { LEVEL, R3, checkR3, num } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 3. Varilla que se mueve. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, R3.min, R3.max) ? s.v! : R3.inicial, checked: s.checked === true };
};

function AreaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Varilla sobre raíles: al avanzar crece el área con campo">
      <Campo x={70} y={45} w={380} h={220} sentido="entrante" paso={48} />
      <Railes x0={90} x1={440} y0={80} y1={230} xv={beat ? 310 : 220} relleno="rgba(225,164,0,0.2)" />
      <Vec x1={(beat ? 310 : 220) + 8} y1={155} x2={(beat ? 310 : 220) + 78} y2={155} color={EM.v} label="v" />
      <line x1={90} y1={266} x2={beat ? 310 : 220} y2={266} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={beat ? 200 : 155} y={290} size={20} bold>x = v t</T>
      <line x1={424} y1={82} x2={424} y2={228} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={446} y={162} size={20} bold>L</T>
      <T x={240} y={28} size={19} bold color={EM.B}>B entrante</T>
    </Lienzo>
  );
}

function PilaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Varilla que va a la derecha: la corriente sube por ella y el extremo de arriba queda a más potencial">
      <Campo x={70} y={45} w={380} h={220} sentido="entrante" paso={48} />
      <Railes x0={90} x1={440} y0={80} y1={230} xv={270} corriente={beat ? "antihoraria" : null} />
      <Vec x1={278} y1={120} x2={350} y2={120} color={EM.v} label="v" />
      <Vec x1={292} y1={215} x2={292} y2={150} color={CAL.ink} label="v × B" lx={330} ly={188} width={3} />
      {beat >= 1 && (
        <>
          <T x={270} y={52} size={28} bold color={EM.I}>+</T>
          <T x={270} y={272} size={28} bold color={EM.B}>−</T>
          <T x={180} y={162} size={19} bold color={EM.I}>i antihoraria</T>
        </>
      )}
    </Lienzo>
  );
}

function FrenoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La fuerza magnética sobre la varilla se opone a su movimiento">
      <Campo x={70} y={45} w={380} h={220} sentido="entrante" paso={48} />
      <Railes x0={90} x1={440} y0={80} y1={230} xv={270} corriente="antihoraria" />
      <Vec x1={278} y1={125} x2={360} y2={125} color={EM.v} label="v" />
      <Vec x1={262} y1={175} x2={180} y2={175} label="F" lx={168} ly={181} />
      {beat >= 1 && (
        <>
          <Vec x1={278} y1={185} x2={360} y2={185} color={CAL.ink} label="F_ext" lx={395} ly={191} />
          <T x={260} y={298} size={19} bold>a velocidad constante, F_ext = F</T>
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ v, solved, onChange }: { v: number; solved: boolean; onChange: (v: number) => void }) {
  const x = 270;
  const punta = x + v * 34;
  return (
    <Lienzo label="Reto: velocidad de la varilla" interactive>
      <Campo x={70} y={45} w={380} h={200} sentido="entrante" paso={48} />
      <Railes x0={90} x1={450} y0={70} y1={220} xv={x} corriente={v === 0 ? null : v > 0 ? "antihoraria" : "horaria"} />
      {v !== 0 && <Vec x1={x} y1={145} x2={punta} y2={145} color={solved ? CAL.ok : EM.v} />}
      <Lectura x={130} y={262} w={270} lines={[v === 0 ? "v = 0" : `v = ${num(Math.abs(v))} m/s hacia la ${v > 0 ? "derecha" : "izquierda"}`]} tone={solved ? "ok" : "neutral"} />
      <T x={240} y={30} size={18} bold color={EM.B}>B = 2 T; L = 0,5 m</T>
      <DraggablePoint
        x={q(punta)}
        y={145}
        label={`Velocidad de la varilla: ${v} metros por segundo`}
        color={solved ? CAL.ok : EM.v}
        step={34}
        onMove={(mx) => {
          const n = Math.min(R3.max, Math.max(R3.min, Math.round((mx - x) / 34)));
          if (n !== v) onChange(n);
        }}
      />
    </Lienzo>
  );
}

export default function F03Varilla() {
  const [state, setState] = useNotebookState("oye6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.v) : null;
  return (
    <Leccion
      id="oye6-03"
      title="Varilla que se mueve"
      level={LEVEL}
      dudas={F03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El área crece",
          eyebrow: "fem de movimiento",
          textos: [
            <Fragment key={0}>
              <p>La varilla cierra un circuito sobre dos raíles. El área encerrada es L·x.</p>
              <Formula tex={String.raw`\Phi = B\,L\,x`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Como x crece a velocidad v:</p>
              <Formula tex={String.raw`|\varepsilon| = B\,L\,v`} />
              <Note>Vale con v, B y la varilla perpendiculares entre sí.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AreaFigure beat={beat} />,
        },
        {
          titulo: "La varilla es una pila",
          eyebrow: "sentido y potencial",
          textos: [
            <Fragment key={0}>
              <p>Sobre una carga positiva de la varilla actúa una fuerza según v × B. Aquí, hacia arriba.</p>
              <Formula tex={String.raw`\vec{F} = q\,\vec{v}\times\vec{B}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>La corriente sale por ese extremo: es el <strong>de más potencial</strong> (+). Sin circuito cerrado hay la misma diferencia de potencial, pero no corriente.</p>
            </Fragment>,
          ],
          figura: (beat) => <PilaFigure beat={beat} />,
        },
        {
          titulo: "Frena: fuerza y potencia",
          eyebrow: "lo que cuesta moverla",
          textos: [
            <Fragment key={0}>
              <p>Con corriente, el campo empuja la varilla en contra del movimiento:</p>
              <Formula tex={String.raw`F = i\,L\,B = \frac{B^2 L^2 v}{R}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Para que siga igual de rápida hay que tirar con la misma fuerza. Lo que se gasta tirando se disipa en R:</p>
              <Formula tex={String.raw`P = F\,v = i^2 R`} />
            </Fragment>,
          ],
          figura: (beat) => <FrenoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una varilla",
        lead: "Se conocen B, la longitud, la velocidad y la resistencia. Se piden fem, corriente, fuerza y potencia.",
        caption: "La longitud que cuenta es el tramo de varilla entre los contactos.",
        steps: [
          { tex: String.raw`|\varepsilon| = B\,L\,v`, reason: "Si L depende del tiempo, pon L(t)." },
          { tex: String.raw`i = \dfrac{B\,L\,v}{R}`, reason: "Sentido: el de v × B dentro de la varilla." },
          { tex: String.raw`\vec{F} = i\,\vec{L}\times\vec{B}`, reason: "Sale siempre contra la velocidad." },
          { tex: String.raw`P = i^2 R = \dfrac{B^2 L^2 v^2}{R}`, reason: "La potencia disipada en la resistencia." },
        ],
      }}
      reto={{
        titulo: "Reto: 3 V y abajo el positivo",
        lead: <>Consigue una fem de <strong>3 V</strong> con el extremo <strong>de abajo</strong> de la varilla a más potencial.</>,
        caption: "Arrastra la punta de la velocidad desde la varilla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
