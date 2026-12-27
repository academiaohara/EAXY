"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EM, EspiraRect, Hilo, Vec } from "./espira";
import { F06_DOUBTS } from "./tema6-dudas";
import { DIRS, LEVEL, R6, SENTIDOS, checkR6, type Dir, type Estado6 } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 6. Fem en la espira junto al hilo. */

type State = Estado6 & { checked: boolean };
const INITIAL: State = { ...R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    i: s.i && SENTIDOS.includes(s.i) ? s.i : R6.inicial.i,
    f: s.f && DIRS.includes(s.f) ? s.f : R6.inicial.f,
    checked: s.checked === true,
  };
};

function Base({ x = 180 }: { x?: number }) {
  return (
    <>
      <Hilo x1={80} y1={290} x2={80} y2={30} label="I" lx={54} ly={60} />
      <text x={q(x + 70)} y={170} fontSize={17} textAnchor="middle" fill={EM.B} fontWeight={700}>B entrante</text>
    </>
  );
}

function CausasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La fem aparece si cambia la corriente del hilo o si la espira se mueve">
      <Base />
      <EspiraRect x={180} y={90} w={140} h={140} />
      {beat === 0 ? (
        <T x={250} y={60} size={20} bold color={EM.I}>I = I(t)</T>
      ) : (
        <>
          <Vec x1={325} y1={160} x2={405} y2={160} color={EM.v} label="v" />
          <T x={250} y={60} size={20} bold color={EM.v}>d = d(t)</T>
        </>
      )}
    </Lienzo>
  );
}

function SentidoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Espira que se acerca al hilo: la corriente inducida es antihoraria">
      <Base x={190} />
      <EspiraRect x={190} y={90} w={140} h={140} corriente={beat ? "antihoraria" : null} />
      <Vec x1={420} y1={160} x2={340} y2={160} color={EM.v} label="v" lx={432} ly={166} />
      <T x={260} y={60} size={20} bold>se acerca: Φ aumenta</T>
      {beat >= 1 && <T x={260} y={270} size={20} bold color={EM.I}>i antihoraria</T>}
    </Lienzo>
  );
}

function FuerzaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Fuerzas sobre los lados: el cercano al hilo recibe más, y la total aleja la espira">
      <Hilo x1={80} y1={290} x2={80} y2={30} label="I" lx={54} ly={60} />
      <EspiraRect x={200} y={90} w={140} h={140} corriente="antihoraria" />
      <Vec x1={200} y1={130} x2={300} y2={130} label="F_1" lx={300} ly={118} />
      <Vec x1={340} y1={190} x2={295} y2={190} label="F_2" lx={286} ly={214} />
      {beat >= 1 && (
        <>
          <Vec x1={350} y1={160} x2={430} y2={160} color={CAL.ink} width={5} />
          <T x={400} y={145} size={19} bold>total</T>
        </>
      )}
      <T x={270} y={60} size={18} color={CAL.muted}>arriba y abajo se anulan</T>
    </Lienzo>
  );
}

const FIN: Record<Dir, readonly [number, number]> = { arriba: [0, -1], derecha: [1, 0], abajo: [0, 1], izquierda: [-1, 0] };

function RetoFigure({ i, f, solved, onI, onF }: { i: Estado6["i"]; f: Dir; solved: boolean; onI: () => void; onF: () => void }) {
  const [dx, dy] = FIN[f];
  return (
    <Lienzo label="Reto: corriente y fuerza en una espira que se aleja del hilo" interactive>
      <Hilo x1={60} y1={250} x2={60} y2={20} label="I" lx={34} ly={50} />
      <g {...pulsable(`Corriente de la espira: ${i}`, onI)} style={{ cursor: "pointer" }}>
        <rect x={130} y={50} width={160} height={170} fill="transparent" />
        <EspiraRect x={140} y={60} w={140} h={150} corriente={i === "ninguna" ? null : i} color={solved ? CAL.ok : EM.cobre} />
        <T x={210} y={142} size={19} bold color={i === "ninguna" ? CAL.muted : EM.I}>{i === "ninguna" ? "sin corriente" : i}</T>
      </g>
      <Vec x1={286} y1={60} x2={350} y2={60} color={EM.v} label="v" />
      <g {...pulsable(`Fuerza total: hacia ${f}`, onF)} style={{ cursor: "pointer" }}>
        <circle cx={390} cy={160} r={56} fill={CAL.card} stroke={solved ? CAL.ok : CAL.cardBorder} strokeWidth={2} />
        <Vec x1={390 - dx * 40} y1={160 - dy * 40} x2={390 + dx * 40} y2={160 + dy * 40} width={6} />
      </g>
      <T x={390} y={244} size={18} bold color={EM.F}>fuerza total</T>
      <T x={200} y={296} size={19} bold>la espira se aleja del hilo</T>
    </Lienzo>
  );
}

export default function F06EspiraHilo() {
  const [state, setState] = useNotebookState("oye6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state) : null;
  return (
    <Leccion
      id="oye6-06"
      title="Fem en la espira junto al hilo"
      level={LEVEL}
      dudas={F06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos formas de cambiar el flujo",
          eyebrow: "corriente o distancia",
          textos: [
            <Fragment key={0}>
              <p>El flujo que ya sabes calcular:</p>
              <Formula tex={String.raw`\Phi = \frac{\mu_0 I c}{2\pi}\ln\frac{d+b}{d}`} />
              <p>Si cambia la corriente, solo se deriva I(t).</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si la espira se mueve, cambia d(t). Se usa la regla de la cadena:</p>
              <Formula tex={String.raw`|\varepsilon| = \frac{\mu_0 I c}{2\pi}\,\frac{b\,v}{d(d+b)}`} />
            </Fragment>,
          ],
          figura: (beat) => <CausasFigure beat={beat} />,
        },
        {
          titulo: "El sentido",
          eyebrow: "Lenz junto al hilo",
          textos: [
            <p key={0}>Al acercarse, el flujo entrante crece: el campo inducido es saliente.</p>,
            <Fragment key={1}>
              <p>Corriente antihoraria. Si se aleja, o si I disminuye, sale horaria.</p>
              <Note>Di siempre el sentido «visto como en el dibujo».</Note>
            </Fragment>,
          ],
          figura: (beat) => <SentidoFigure beat={beat} />,
        },
        {
          titulo: "La fuerza total",
          eyebrow: "lado a lado",
          textos: [
            <Fragment key={0}>
              <p>B no es igual en los dos lados paralelos al hilo, así que sus fuerzas no se anulan. Los otros dos sí.</p>
            </Fragment>,
            <Fragment key={1}>
              <Formula tex={String.raw`F = i\,c\,\frac{\mu_0 I}{2\pi}\left(\frac{1}{d} - \frac{1}{d+b}\right)`} />
              <Note tone="red">Con B uniforme, la fuerza total sobre una espira cerrada siempre es nula; junto a un hilo, no.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FuerzaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: fem y fuerza junto al hilo",
        lead: "Se conocen la corriente del hilo, la espira, su resistencia y cómo cambia algo en el tiempo.",
        caption: "La fuerza total se opone a lo que causa el cambio: acercarse se frena con repulsión; alejarse, con atracción.",
        steps: [
          { tex: String.raw`\Phi(t) = \dfrac{\mu_0 I(t)\,c}{2\pi}\ln\dfrac{d(t)+b}{d(t)}`, reason: "El flujo en un instante cualquiera." },
          { tex: String.raw`|\varepsilon| = |\dfrac{d\Phi}{dt}|`, reason: "Se deriva lo que dependa de t." },
          { tex: String.raw`i = \dfrac{|\varepsilon|}{R}`, reason: "Sentido por Lenz." },
          { tex: String.raw`F = i\,c\,\left(B(d) - B(d+b)\right)`, reason: "Resta de las fuerzas de los dos lados paralelos." },
        ],
      }}
      reto={{
        titulo: "Reto: la espira se aleja",
        lead: <>La espira se aleja del hilo. Pon la <strong>corriente inducida</strong> y la <strong>fuerza total</strong>.</>,
        caption: "Pulsa la espira y pulsa la flecha para cambiarlas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <RetoFigure
            i={state.i}
            f={state.f}
            solved={result?.ok === true}
            onI={() => setState((s) => ({ ...s, i: SENTIDOS[(SENTIDOS.indexOf(s.i) + 1) % SENTIDOS.length]!, checked: false }))}
            onF={() => setState((s) => ({ ...s, f: DIRS[(DIRS.indexOf(s.f) + 1) % DIRS.length]!, checked: false }))}
          />
        ),
      }}
    />
  );
}
