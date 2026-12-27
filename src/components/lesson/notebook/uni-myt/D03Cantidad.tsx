"use client";

import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bola } from "./energia";
import { Bloque, FZ, Fuerza, Superficie } from "./escenas";
import { CentroMasas } from "./solido";
import { D03_DOUBTS } from "./tema4-dudas";
import { LEVEL, R3, checkR3 } from "./tema4";

/** Mecánica y Termodinámica · Tema 4 · 3. Cantidad de movimiento de un sistema. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, R3.min, R3.max, R3.step) ? s.v : R3.initial, checked: s.checked === true };
};

function SistemaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Sistema de tres partículas con fuerzas interiores, que se anulan por parejas, y una exterior">
      <ellipse cx={230} cy={160} rx={186} ry={128} fill="#f8fafc" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="6 5" />
      <Fuerza p={[140, 188]} v={[52, -40]} color={CAL.muted} />
      <Fuerza p={[250, 104]} v={[-52, 40]} color={CAL.muted} />
      <T x={160} y={132} size={17} bold color={CAL.muted}>interiores</T>
      <Fuerza p={[330, 190]} v={[112, -46]} color={FZ.T} label="F_ext" off={[2, -12]} />
      <Bola p={[130, 196]} r={17} />
      <Bola p={[260, 96]} r={13} />
      <Bola p={[322, 194]} r={20} />
      {beat >= 1 && (
        <>
          <CentroMasas p={[244, 170]} color={CAL.g} />
          <Fuerza p={[252, 176]} v={[24, 58]} color={CAL.p} label="v_C" off={[20, 6]} />
          <T x={222} y={182} size={19} bold color={CAL.g}>C</T>
        </>
      )}
    </Lienzo>
  );
}

function ParabolaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un proyectil estalla en el aire; el centro de masas de los trozos sigue la misma parábola">
      <Superficie x1={20} y1={280} x2={460} y2={280} />
      <path d="M50,280 Q150,20 240,82" fill="none" stroke={CAL.f} strokeWidth={2.2} />
      <Bola p={[50, 270]} r={9} dashed color={CAL.muted} />
      {beat === 0 && (
        <>
          <Bola p={[240, 82]} r={11} />
          <Fuerza p={[240, 94]} v={[0, 60]} color={FZ.P} label="mg" off={[24, 0]} />
        </>
      )}
      {beat >= 1 && (
        <>
          <path d="M240,82 Q335,150 392,280" fill="none" stroke={CAL.g} strokeWidth={2} strokeDasharray="6 5" />
          <path d="M240,82 Q275,110 290,190" fill="none" stroke={CAL.muted} strokeWidth={1.4} />
          <path d="M240,82 Q320,90 360,141" fill="none" stroke={CAL.muted} strokeWidth={1.4} />
          <T x={236} y={66} size={24} bold color={CAL.bad}>✱</T>
          <Bola p={[290, 190]} r={8} />
          <Bola p={[360, 141]} r={8} />
          <line x1={290} y1={190} x2={360} y2={141} stroke={CAL.muted} strokeWidth={1.2} strokeDasharray="4 4" />
          <CentroMasas p={[325, 165]} color={CAL.g} />
          <T x={346} y={184} size={19} bold color={CAL.g}>C</T>
        </>
      )}
    </Lienzo>
  );
}

function ChoqueFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Choque en una recta: antes, dos bloques con velocidades distintas; después, unidos">
      <T x={62} y={52} size={18} bold color={CAL.muted}>antes</T>
      <Superficie x1={30} y1={130} x2={450} y2={130} />
      <Bloque p={[130, 130]} w={64} h={44} label="m₁" />
      <Bloque p={[330, 130]} w={52} h={36} label="m₂" color={CAL.g} />
      <Fuerza p={[104, 74]} v={[72, 0]} color={CAL.p} label="v₁" off={[18, 6]} />
      <Fuerza p={[318, 74]} v={[34, 0]} color={CAL.p} label="v₂" off={[18, 6]} />
      {beat >= 1 && (
        <>
          <T x={70} y={204} size={18} bold color={CAL.muted}>después</T>
          <Superficie x1={30} y1={284} x2={450} y2={284} />
          <Bloque p={[240, 284]} w={64} h={44} label="m₁" />
          <Bloque p={[298, 284]} w={52} h={36} label="m₂" color={CAL.g} />
          <Fuerza p={[240, 226]} v={[54, 0]} color={CAL.p} label="v" off={[14, 6]} />
        </>
      )}
    </Lienzo>
  );
}

const PV = 24;
const X2 = 318;

function RetoFigure({ v, solved, onChange }: { v: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const texto = String(v).replace("-", "−");
  return (
    <Lienzo label="Reto: velocidad del segundo bloque para que, al quedar pegados, sigan a 2 metros por segundo" interactive>
      <Superficie x1={20} y1={140} x2={464} y2={140} />
      <Bloque p={[82, 140]} w={78} h={50} label="3 kg" />
      <Bloque p={[X2, 140]} w={58} h={40} label="1 kg" color={color} />
      <Fuerza p={[60, 70]} v={[4 * PV, 0]} color={CAL.f} label="4 m/s" off={[-20, -14]} />
      <line x1={X2 - 6 * PV} y1={70} x2={X2 + 6 * PV} y2={70} stroke={CAL.grid} strokeWidth={1.4} />
      {Array.from({ length: 13 }, (_, k) => k - 6).map((k) => <line key={k} x1={X2 + k * PV} y1={66} x2={X2 + k * PV} y2={74} stroke={CAL.muted} strokeWidth={1.2} />)}
      {v !== 0 && <FlechaPx x1={X2} y1={70} x2={X2 + v * PV} y2={70} color={color} width={4} />}
      <T x={X2 + v * PV} y={46} size={18} bold color={color}>{`${texto} m/s`}</T>
      <T x={70} y={204} size={17} bold color={CAL.muted}>después</T>
      <Superficie x1={20} y1={284} x2={464} y2={284} />
      <Bloque p={[190, 284]} w={78} h={50} label="3 kg" />
      <Bloque p={[258, 284]} w={58} h={40} label="1 kg" />
      <Fuerza p={[200, 216]} v={[2 * PV, 0]} color={CAL.f} label="2 m/s" off={[36, 6]} />
      <DraggablePoint
        x={X2 + v * PV}
        y={70}
        label={`Velocidad del segundo bloque: ${texto} m/s`}
        color={color}
        step={PV}
        onMove={(mx) => {
          const next = Math.min(R3.max, Math.max(R3.min, Math.round((mx - X2) / PV))) + 0;
          if (next !== v) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function D03Cantidad() {
  const [state, setState] = useNotebookState("myt4-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.v) : null;
  return (
    <Leccion
      id="myt4-03"
      title="Cantidad de movimiento de un sistema"
      level={LEVEL}
      dudas={D03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Todo el sistema en un punto",
          eyebrow: "fuerzas interiores y exteriores",
          textos: [
            <>
              <p>Las fuerzas <strong>interiores</strong>, entre partículas del sistema, se anulan por parejas. Solo cambian el movimiento del conjunto las <strong>exteriores</strong>:</p>
              <Formula tex={String.raw`\sum \vec{F}_{\text{ext}} = \frac{d\vec{p}}{dt}`} />
            </>,
            <>
              <p>La cantidad de movimiento total es la de toda la masa moviéndose con el centro de masas:</p>
              <Formula tex={String.raw`\vec{p} = \sum m_i\,\vec{v}_i = M\,\vec{v}_C`} />
            </>,
          ],
          figura: (beat) => <SistemaFigure beat={beat} />,
        },
        {
          titulo: "Teorema del centro de masas",
          eyebrow: "la segunda ley de un sistema",
          textos: [
            <>
              <p>El centro de masas se mueve como una partícula de masa M sobre la que actuaran todas las fuerzas exteriores:</p>
              <Formula tex={String.raw`\sum \vec{F}_{\text{ext}} = M\,\vec{a}_C`} />
            </>,
            <>
              <p>Si un proyectil estalla en el aire, las fuerzas de la explosión son interiores: C sigue la misma parábola.</p>
              <Note tone="blue">Vale mientras ningún trozo toque el suelo.</Note>
            </>,
          ],
          figura: (beat) => <ParabolaFigure beat={beat} />,
        },
        {
          titulo: "Conservación y choques",
          eyebrow: "si no hay fuerza exterior neta",
          textos: [
            <>
              <p>Si la resultante exterior es nula, la cantidad de movimiento <strong>se conserva</strong>, y C sigue en reposo o a velocidad constante.</p>
              <p>En un choque las fuerzas interiores son tan grandes que las demás se desprecian.</p>
            </>,
            <>
              <p>Si quedan unidos, basta esa ecuación:</p>
              <Formula tex={String.raw`m_1 \vec{v}_1 + m_2 \vec{v}_2 = (m_1 + m_2)\,\vec{v}`} />
              <Note tone="red">La energía cinética no se conserva al quedar unidos. Solo lo hace en un choque elástico.</Note>
            </>,
          ],
          figura: (beat) => <ChoqueFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: conservación de la cantidad de movimiento",
        lead: <>Dos cuerpos chocan, se separan o se empujan entre sí y se pide una velocidad.</>,
        caption: "Es una ecuación vectorial: en el plano se escribe una para cada eje.",
        steps: [
          { tex: String.raw`\sum F_{x,\text{ext}} = 0`, reason: "Se elige el sistema y se comprueba en qué dirección no hay fuerza exterior." },
          { tex: String.raw`p_{\text{antes}} = \sum m_i v_i`, reason: "Se suma la cantidad de movimiento inicial, con el signo de cada velocidad." },
          { tex: String.raw`p_{\text{antes}} = p_{\text{después}}`, reason: "Se iguala a la final. Si quedan unidos, tienen la misma velocidad." },
          { tex: String.raw`\Delta E_c = E_{c2} - E_{c1}`, reason: "Si se pide la energía perdida, se comparan después las energías cinéticas." },
        ],
      }}
      reto={{
        titulo: "Reto: un choque que frena",
        lead: <>Un bloque de <strong>3 kg</strong> va a 4 m/s por un suelo liso. ¿Qué velocidad debe llevar el de <strong>1 kg</strong> para que, al quedar pegados, sigan a <strong>2 m/s</strong>?</>,
        caption: "Arrastra la punta de la velocidad. Cada marca es 1 m/s; hacia la izquierda es negativa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
