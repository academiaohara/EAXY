"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, checkR1, type Sentido } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 1. Calor, trabajo y ΔU. */

type State = { q: Sentido; w: Sentido; checked: boolean };
const INITIAL: State = { q: 1, w: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { q: s.q === -1 ? -1 : 1, w: s.w === 1 ? 1 : -1, checked: s.checked === true };
};

/** Cilindro con gas; `alto` es la altura del gas. */
function Cilindro({ alto, antes }: { alto: number; antes?: number }) {
  const base = 270;
  const y = base - alto;
  return (
    <g>
      <rect x={180} y={y} width={120} height={alto} fill={CAL.gTint} />
      <path d="M 180 60 V 270 H 300 V 60" fill="none" stroke={CAL.axis} strokeWidth={3} />
      {antes !== undefined && <line x1={182} x2={298} y1={base - antes} y2={base - antes} stroke={CAL.muted} strokeWidth={2} strokeDasharray="6 5" />}
      <rect x={182} y={y - 14} width={116} height={14} rx={3} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={2} />
      <T x={240} y={base - 20} size={19} bold>gas</T>
    </g>
  );
}

/** Flecha horizontal de energía a un lado del cilindro. s = 1 entra; −1 sale. */
function Energia({ lado, s, color, rotulo, sub }: { lado: "izq" | "der"; s: Sentido; color: string; rotulo: string; sub: string }) {
  const [fuera, dentro] = lado === "izq" ? [60, 172] : [420, 308];
  const [x1, x2] = s === 1 ? [fuera, dentro] : [dentro, fuera];
  const cx = (fuera + dentro) / 2;
  return (
    <g>
      <FlechaPx x1={x1} y1={212} x2={x2} y2={212} color={color} width={6} />
      <T x={cx} y={190} size={21} bold color={color}>{rotulo}</T>
      <T x={cx} y={242} size={17} color={color}>{sub}</T>
    </g>
  );
}

function SignosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El sistema intercambia calor y trabajo">
      <Cilindro alto={120} />
      <Energia lado="izq" s={1} color={CAL.bad} rotulo="q > 0" sub="entra calor" />
      {beat >= 1 && <Energia lado="der" s={1} color={CAL.p} rotulo="W > 0" sub="recibe trabajo" />}
      <T x={240} y={302} size={17} color={CAL.muted}>lo que entra suma; lo que sale resta</T>
    </Lienzo>
  );
}

function ExpansionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Trabajo de expansión contra la presión exterior">
      <Cilindro alto={beat >= 1 ? 160 : 90} antes={beat >= 1 ? 90 : undefined} />
      <FlechaPx x1={240} y1={18} x2={240} y2={beat >= 1 ? 90 : 160} color={CAL.f} width={5} />
      <T x={256} y={40} size={18} bold color={CAL.f} anchor="start">p exterior</T>
      {beat >= 1 && (<>
        <T x={390} y={150} size={20} bold color={CAL.g}>ΔV {">"} 0</T>
        <T x={390} y={182} size={20} bold color={CAL.p}>W {"<"} 0</T>
      </>)}
    </Lienzo>
  );
}

function PrimeroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Balance de energía interna">
      {[
        { x: 60, h: 180, t: "q", s: "calor que entra", c: CAL.bad, up: true },
        { x: 200, h: 60, t: "W", s: "trabajo que hace", c: CAL.p, up: false },
        { x: 340, h: 120, t: "ΔU", s: "se queda dentro", c: CAL.ok, up: true },
      ].slice(0, beat + 1).map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={b.up ? 230 - b.h : 50} width={80} height={b.h} rx={4} fill={b.c} fillOpacity={0.25} stroke={b.c} strokeWidth={2.4} />
          <T x={b.x + 40} y={262} size={22} bold color={b.c}>{b.t}</T>
          <T x={b.x + 40} y={288} size={15}>{b.s}</T>
        </g>
      ))}
      {beat >= 1 && <line x1={140} x2={200} y1={50} y2={50} stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="5 4" />}
      {beat >= 2 && <line x1={280} x2={340} y1={110} y2={110} stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="5 4" />}
      <line x1={30} x2={450} y1={230} y2={230} stroke={CAL.axis} strokeWidth={1.6} />
    </Lienzo>
  );
}

export default function E01CalorTrabajo() {
  const [state, setState] = useNotebookState("qca5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.q, state.w) : null;
  return (
    <Leccion id="qca5-01" title="Calor, trabajo y ΔU" level={LEVEL} dudas={E01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Los signos", eyebrow: "sistema y alrededores",
          textos: [
            <p key="a">El sistema es lo que estudiamos. Si recibe calor, q es positivo; si lo cede, negativo.</p>,
            <Fragment key="b"><p>Con el trabajo igual: W es positivo cuando el exterior lo hace sobre el sistema.</p><Note tone="red">En química se usa este convenio. En otras asignaturas verás ΔU = Q − W: allí W es el trabajo que hace el sistema.</Note></Fragment>,
          ],
          figura: (beat) => <SignosFigure beat={beat} />,
        },
        {
          titulo: "Trabajo de un gas", eyebrow: "presión constante",
          textos: [
            <Fragment key="a"><p>Contra una presión exterior constante, el trabajo depende del cambio de volumen.</p><Formula tex={String.raw`W = -p \Delta V`} /></Fragment>,
            <Fragment key="b"><p>Si el gas se expande, W es negativo. Si aparece gas a presión y temperatura constantes:</p><Formula tex={String.raw`W = -\Delta n RT`} /></Fragment>,
          ],
          figura: (beat) => <ExpansionFigure beat={beat} />,
        },
        {
          titulo: "Primer principio", eyebrow: "energía interna",
          textos: [
            <p key="a">La energía no se crea ni se destruye. Aquí el sistema recibe calor.</p>,
            <p key="b">Con parte de esa energía empuja al exterior: W es negativo.</p>,
            <Fragment key="c"><p>Lo que queda dentro es la variación de energía interna.</p><Formula tex={String.raw`\Delta U = q + W`} /></Fragment>,
          ],
          figura: (beat) => <PrimeroFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ΔU", lead: "Te cuentan qué calor y qué trabajo se intercambian.", caption: "Pon los signos antes de sumar; R = 8,314 J/(mol·K).",
        steps: [
          { tex: String.raw`q = m c \Delta T`, reason: "Calor, si hay calentamiento: positivo al calentar." },
          { tex: String.raw`W = -p \Delta V`, reason: "Trabajo de expansión o de compresión." },
          { tex: String.raw`W = -\Delta n RT`, reason: "Si lo que cambia son los moles de gas." },
          { tex: String.raw`\Delta U = q + W`, reason: "Se suman con su signo." },
        ],
      }}
      reto={{
        titulo: "Reto: pon las flechas",
        lead: "El exterior comprime un gas haciendo 500 J de trabajo y el gas cede 200 J de calor.",
        caption: "Pulsa los botones para cambiar el sentido de cada flecha.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: sentido del calor y del trabajo" interactive>
            <Cilindro alto={120} />
            <Energia lado="izq" s={state.q} color={CAL.bad} rotulo="q; 200 J" sub={state.q === 1 ? "entra" : "sale"} />
            <Energia lado="der" s={state.w} color={CAL.p} rotulo="W; 500 J" sub={state.w === 1 ? "entra" : "sale"} />
            <BotonSvg x={56} y={270} w={112} h={34} label={`Cambiar el calor: ${state.q === 1 ? "entra" : "sale"}`} text="girar q" onPress={() => setState((s) => ({ ...s, q: s.q === 1 ? -1 : 1, checked: false }))} />
            <BotonSvg x={312} y={270} w={112} h={34} label={`Cambiar el trabajo: ${state.w === 1 ? "entra" : "sale"}`} text="girar W" onPress={() => setState((s) => ({ ...s, w: s.w === 1 ? -1 : 1, checked: false }))} />
          </Lienzo>
        ),
      }}
    />
  );
}
