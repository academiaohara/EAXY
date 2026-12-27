"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, Conductor, EM, EspiraRect, Vec } from "./espira";
import { F01_DOUBTS } from "./tema6-dudas";
import { LEVEL, R1, checkR1, num } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 1. Flujo magnético. */

type State = { ang: number; checked: boolean };
const INITIAL: State = { ang: R1.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ang: enRango(s.ang, R1.min, R1.max, R1.paso) ? s.ang! : R1.inicial, checked: s.checked === true };
};

const C = [220, 170] as const;
const pol = (ang: number, r: number) => [q(C[0] + r * Math.cos((ang * Math.PI) / 180)), q(C[1] - r * Math.sin((ang * Math.PI) / 180))] as const;

/** Espira vista de canto con su normal, en un campo hacia la derecha. */
function Canto({ ang, normal = true, color = EM.I }: { ang: number; normal?: boolean; color?: string }) {
  const [a, b] = [pol(ang + 90, 90), pol(ang - 90, 90)];
  const n = pol(ang, 110);
  return (
    <g>
      {[60, 115, 225, 280].map((y) => (
        <Vec key={y} x1={50} y1={y} x2={390} y2={y} color={EM.B} width={2.4} />
      ))}
      <T x={410} y={66} size={21} bold color={EM.B}>B</T>
      <Conductor d={`M${a} L${b}`} w={10} />
      {normal && <Vec x1={C[0]} y1={C[1]} x2={n[0]} y2={n[1]} color={color} label="n" />}
      {normal && ang > 0 && (
        <>
          <line x1={C[0]} y1={C[1]} x2={C[0] + 130} y2={C[1]} stroke={CAL.muted} strokeDasharray="6 5" strokeWidth={1.6} />
          <path d={`M${C[0] + 52},${C[1]} A52,52 0 0 0 ${pol(ang, 52)}`} fill="none" stroke={CAL.ink} strokeWidth={1.8} />
          <T x={pol(ang / 2, 72)[0]} y={pol(ang / 2, 72)[1] + 6} size={20} bold>θ</T>
        </>
      )}
    </g>
  );
}

function AnguloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Espira vista de canto en un campo uniforme, con su vector normal">
      <Canto ang={beat ? 45 : 0} />
      <T x={220} y={308} size={18} color={CAL.muted}>espira vista de canto</T>
    </Lienzo>
  );
}

function SignoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Sentido de recorrido de la espira y normal asociada según la mano derecha">
      <Campo x={90} y={50} w={300} h={210} sentido="saliente" paso={50} />
      <EspiraRect x={130} y={80} w={220} h={150} corriente="antihoraria" />
      <T x={240} y={32} size={19} bold color={EM.I}>recorrido antihorario</T>
      {beat >= 1 && (
        <>
          <rect x={162} y={134} width={156} height={42} rx={8} fill={CAL.card} stroke={CAL.ink} />
          <T x={240} y={161} size={19} bold>n saliente</T>
          <T x={240} y={290} size={20} bold color={EM.B}>B saliente: Φ &gt; 0</T>
        </>
      )}
    </Lienzo>
  );
}

function SolenoideFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Espira cuadrada más grande que la sección del solenoide: solo cuenta el círculo con campo">
      <circle cx={220} cy={160} r={78} fill={beat ? CAL.gTint : CAL.fTint} stroke={EM.B} strokeWidth={2.4} />
      <Campo x={168} y={108} w={104} h={104} sentido="entrante" paso={34} />
      <EspiraRect x={95} y={45} w={250} h={230} />
      <T x={220} y={74} size={18} bold>espira</T>
      <T x={220} y={260} size={18} bold color={EM.B}>solenoide visto de frente</T>
      {beat >= 1 && (
        <>
          <line x1={272} y1={130} x2={362} y2={100} stroke={CAL.ink} strokeWidth={1.6} />
          <T x={366} y={96} size={19} bold color={CAL.g} anchor="start">S del</T>
          <T x={366} y={120} size={19} bold color={CAL.g} anchor="start">solenoide</T>
          <T x={366} y={200} size={18} color={CAL.muted} anchor="start">fuera: B = 0</T>
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ ang, solved, onChange }: { ang: number; solved: boolean; onChange: (v: number) => void }) {
  const p = pol(ang, 110);
  return (
    <Lienzo label="Reto: girar la normal de la espira" interactive>
      <Canto ang={ang} color={solved ? CAL.ok : CAL.p} />
      <Lectura x={300} y={132} w={150} lines={[`θ = ${num(ang)}°`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={p[0]}
        y={p[1]}
        label={`Normal de la espira: ${ang} grados`}
        color={solved ? CAL.ok : CAL.p}
        step={30}
        onMove={(mx, my) => {
          // Arrastre: ángulo del puntero. Teclado: izquierda y arriba aumentan.
          const dx = mx - p[0];
          const dy = my - p[1];
          const tecla = (Math.abs(dx) === 30 && dy === 0) || (Math.abs(dy) === 30 && dx === 0);
          const bruto = tecla ? ang + (dx < 0 || dy < 0 ? R1.paso : -R1.paso) : (Math.atan2(C[1] - my, mx - C[0]) * 180) / Math.PI;
          const v = Math.min(R1.max, Math.max(R1.min, Math.round(bruto / R1.paso) * R1.paso));
          if (v !== ang) onChange(v);
        }}
      />
    </Lienzo>
  );
}

export default function F01Flujo() {
  const [state, setState] = useNotebookState("oye6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.ang) : null;
  return (
    <Leccion
      id="oye6-01"
      title="Flujo magnético"
      level={LEVEL}
      dudas={F01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cuánto campo atraviesa",
          eyebrow: "campo, área y ángulo",
          textos: [
            <Fragment key={0}>
              <p>El flujo mide cuánto campo atraviesa la espira. Con la normal en la dirección de B, pasa el máximo:</p>
              <Formula tex={String.raw`\Phi = B\,S`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Si la normal forma un ángulo θ con B:</p>
              <Formula tex={String.raw`\Phi = B\,S\cos\theta`} />
              <Note tone="red">θ se mide desde la normal, no desde el plano de la espira.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AnguloFigure beat={beat} />,
        },
        {
          titulo: "El signo del flujo",
          eyebrow: "la normal y el recorrido",
          textos: [
            <Fragment key={0}>
              <p>Se elige un sentido de recorrido en la espira. La mano derecha da la normal: con los dedos según el recorrido, el pulgar es n.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Φ es positivo si B va como n y negativo si va al revés. La unidad es el weber, Wb.</p>
              <Note>Elegida la normal, ya tienes el sentido positivo de la fem y de la corriente.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SignoFigure beat={beat} />,
        },
        {
          titulo: "Espira más grande que el campo",
          eyebrow: "qué área se usa",
          textos: [
            <Fragment key={0}>
              <p>Un solenoide largo tiene campo dentro y casi nada fuera. Lo rodea una espira más grande.</p>
              <Formula tex={String.raw`B = \mu_0\,n\,I`} />
            </Fragment>,
            <Fragment key={1}>
              <p>El área que cuenta es la del solenoide, no la de la espira. Con N espiras, el flujo se suma N veces:</p>
              <Formula tex={String.raw`\Phi_{total} = N\,B\,S_{sol}`} />
            </Fragment>,
          ],
          figura: (beat) => <SolenoideFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un flujo",
        lead: "Se conoce el campo y la geometría de la espira o de la bobina. Se pide el flujo.",
        caption: "Antes de multiplicar, mira dónde hay campo de verdad.",
        steps: [
          { tex: String.raw`\Phi = \int \vec{B}\cdot d\vec{S}`, reason: "La definición; la normal se elige al principio." },
          { tex: String.raw`\Phi = B\,S\cos\theta`, reason: "Si B es igual en toda la superficie." },
          { tex: String.raw`S = S_{campo}`, reason: "Solo la parte de la espira donde hay campo." },
          { tex: String.raw`\Phi_{total} = N\,\Phi`, reason: "Una bobina de N espiras recoge N veces el flujo." },
        ],
      }}
      reto={{
        titulo: "Reto: la mitad del flujo",
        lead: <>Gira la espira hasta que la atraviese <strong>la mitad</strong> del flujo máximo.</>,
        caption: "Arrastra la punta de la normal (de 15° en 15°).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure ang={state.ang} solved={result?.ok === true} onChange={(ang) => setState({ ang, checked: false })} />,
      }}
    />
  );
}
