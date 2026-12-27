"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Campo, EM, EspiraCircular, EspiraRect, Vec } from "./espira";
import { F02_DOUBTS } from "./tema6-dudas";
import { LEVEL, R2, SENTIDOS, checkR2, type Sentido3 } from "./tema6";

/** Ondas y Electromagnetismo · Tema 6 · 2. Faraday y Lenz. */

type State = { v: readonly Sentido3[]; checked: boolean };
const INITIAL: State = { v: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === 4 && s.v.every((x) => SENTIDOS.includes(x));
  return { v: ok ? s.v! : R2.inicial, checked: s.checked === true };
};

const tramos = (t: number) => (t < 2 ? 2 * t : t < 4 ? 4 : 4 - (t - 4));

function PendienteFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Campo que sube, se mantiene y baja: la fem depende de la pendiente" vista={{ xMin: -0.6, xMax: 8.8, yMin: -0.8, yMax: 5.6 }} xLabel="t" yLabel="B" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={tramos} from={0} to={8} width={3.4} />
          {[2, 4].map((t) => (
            <Segmento key={t} e={e} a={[t, 0]} b={[t, 4]} color={CAL.muted} width={1.4} dashed />
          ))}
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={1} y={4.6} size={18} bold color={EM.I}>fem grande</Rotulo>
              <Rotulo e={e} x={3} y={4.6} size={18} bold color={CAL.muted}>fem = 0</Rotulo>
              <Rotulo e={e} x={6.2} y={3.4} size={18} bold color={EM.I}>fem menor</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function LenzFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Campo entrante que aumenta: la corriente inducida crea un campo saliente">
      <Campo x={90} y={55} w={300} h={220} sentido="entrante" paso={50} />
      <T x={240} y={34} size={20} bold color={EM.B}>B entrante que aumenta</T>
      <EspiraRect x={120} y={80} w={240} h={170} corriente={beat >= 2 ? "antihoraria" : null} />
      {beat >= 1 && (
        <>
          <circle cx={240} cy={165} r={30} fill="#fff" stroke={EM.I} strokeWidth={3} />
          <circle cx={240} cy={165} r={7} fill={EM.I} />
          <T x={240} y={220} size={19} bold color={EM.I}>B inducido saliente</T>
        </>
      )}
      {beat >= 2 && <T x={240} y={305} size={20} bold color={EM.I}>i antihoraria</T>}
    </Lienzo>
  );
}

function Iman({ y }: { y: number }) {
  return (
    <g>
      <rect x={210} y={y} width={44} height={44} fill="#dbe4f0" stroke={CAL.ink} strokeWidth={1.8} />
      <rect x={210} y={y + 44} width={44} height={44} fill="#fca5a5" stroke={CAL.ink} strokeWidth={1.8} />
      <T x={232} y={y + 29} size={20} bold>S</T>
      <T x={232} y={y + 73} size={20} bold>N</T>
    </g>
  );
}

function ImanFigure({ beat }: { beat: number }) {
  const y = beat ? 210 : 22;
  return (
    <Lienzo label="Un imán cae a través de una espira: al acercarse y al alejarse la corriente cambia de sentido">
      <ellipse cx={232} cy={160} rx={130} ry={34} fill="none" stroke={CAL.ink} strokeWidth={10} />
      <ellipse cx={232} cy={160} rx={130} ry={34} fill="none" stroke={EM.cobre} strokeWidth={7} />
      <Iman y={y} />
      <Vec x1={290} y1={y + 25} x2={290} y2={y + 75} color={EM.v} label="v" />
      <T x={4} y={110} size={19} bold color={EM.I} anchor="start">{beat ? "se aleja:" : "se acerca:"}</T>
      <T x={4} y={134} size={18} color={CAL.ink} anchor="start">{beat ? "Φ disminuye" : "Φ aumenta"}</T>
      <T x={378} y={230} size={18} color={CAL.ink} anchor="start">visto desde</T>
      <T x={378} y={252} size={18} color={CAL.ink} anchor="start">arriba:</T>
      <T x={378} y={278} size={19} bold color={EM.I} anchor="start">{beat ? "horaria" : "antihoraria"}</T>
    </Lienzo>
  );
}

const POS = [
  [12, 8],
  [246, 8],
  [12, 164],
  [246, 164],
] as const;

function RetoFigure({ v, solved, onPick }: { v: readonly Sentido3[]; solved: boolean; onPick: (k: number) => void }) {
  return (
    <Lienzo label="Reto: sentido de la corriente inducida en cuatro espiras" interactive>
      {R2.casos.map((c, k) => {
        const [x, y] = POS[k]!;
        const s = v[k]!;
        return (
          <g key={k} {...pulsable(`Espira ${k + 1}: B ${c.campo}, ${c.cambio}; corriente ${s}`, () => onPick(k))} style={{ cursor: "pointer" }}>
            <rect x={x} y={y} width={222} height={148} rx={10} fill={CAL.card} stroke={solved ? CAL.ok : CAL.cardBorder} strokeWidth={1.6} />
            <T x={q(x + 111)} y={y + 22} size={17} bold color={EM.B}>{`${k + 1}. ${c.cambio}; ${c.campo}`}</T>
            <Campo x={x + 56} y={y + 36} w={110} h={72} sentido={c.campo} paso={36} />
            <EspiraCircular cx={x + 111} cy={y + 74} r={42} corriente={s === "ninguna" ? null : s} />
            <T x={q(x + 111)} y={y + 140} size={18} bold color={s === "ninguna" ? CAL.muted : EM.I}>{s === "ninguna" ? "sin corriente" : s}</T>
          </g>
        );
      })}
    </Lienzo>
  );
}

export default function F02Lenz() {
  const [state, setState] = useNotebookState("oye6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.v) : null;
  const pick = (k: number) =>
    setState((s) => ({ v: s.v.map((x, i) => (i === k ? SENTIDOS[(SENTIDOS.indexOf(x) + 1) % SENTIDOS.length]! : x)), checked: false }));
  return (
    <Leccion
      id="oye6-02"
      title="Faraday y Lenz"
      level={LEVEL}
      dudas={F02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Solo hay fem si el flujo cambia",
          eyebrow: "ley de Faraday",
          textos: [
            <Fragment key={0}>
              <p>La fem inducida es el ritmo al que cambia el flujo, con N espiras:</p>
              <Formula tex={String.raw`\varepsilon = -N\,\frac{d\Phi}{dt}`} />
              <p>Puede cambiar B, el área o el ángulo.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>En una gráfica de B(t), lo que cuenta es la <strong>pendiente</strong>, no la altura. Tramo plano: no hay fem.</p>
            </Fragment>,
          ],
          figura: (beat) => <PendienteFigure beat={beat} />,
        },
        {
          titulo: "Lenz, en tres pasos",
          eyebrow: "el sentido",
          textos: [
            <p key={0}>Primero: ¿hacia dónde va B a través de la espira, y el flujo crece o decrece?</p>,
            <p key={1}>Segundo: el campo inducido se opone al cambio. Si el flujo crece, va al revés que B; si decrece, a favor.</p>,
            <Fragment key={2}>
              <p>Tercero: con el pulgar según ese campo, los dedos dan la corriente.</p>
              <Note tone="red">Se opone al cambio de flujo, no al campo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LenzFigure beat={beat} />,
        },
        {
          titulo: "Un imán que cae",
          eyebrow: "entra y sale",
          textos: [
            <Fragment key={0}>
              <p>El campo sale del polo N y entra por el S. Con el N por delante, bajando, el campo en la espira apunta hacia abajo y crece.</p>
              <p>La corriente crea campo hacia arriba: antihoraria vista desde arriba.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al alejarse, el campo sigue hacia abajo (entra por el S) pero disminuye: la corriente se invierte.</p>
              <Note>La fuerza sobre el imán siempre frena: lo repele al llegar y lo atrae al irse.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ImanFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: fem y sentido",
        lead: "Se conoce cómo cambia el campo o la espira. Se piden la fem, la corriente y su sentido.",
        caption: "El módulo sale de derivar; el sentido, de Lenz. Trátalos por separado.",
        steps: [
          { tex: String.raw`\Phi(t) = B(t)\,S(t)\cos\theta`, reason: "El flujo en función del tiempo." },
          { tex: String.raw`|\varepsilon| = N|\dfrac{d\Phi}{dt}|`, reason: "Se deriva; el módulo basta." },
          { tex: String.raw`i = \dfrac{|\varepsilon|}{R}`, reason: "La resistencia de toda la espira." },
          { tex: String.raw`\Phi \uparrow: \vec{B}_{ind} \text{ contra } \vec{B}; \; \Phi \downarrow: \text{a favor}`, reason: "Lenz decide el sentido." },
        ],
      }}
      reto={{
        titulo: "Reto: pon las corrientes",
        lead: <>Decide la corriente inducida en cada espira: horaria, antihoraria o ninguna.</>,
        caption: "Pulsa cada espira para cambiar su corriente.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure v={state.v} solved={result?.ok === true} onPick={pick} />,
      }}
    />
  );
}
