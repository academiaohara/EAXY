"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Exp, Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { Bolita, Cota, Ejes, Trazo, ex, ey, type Eje } from "./onda";
import { LEVEL, R2, checkR2 } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";

const E: Eje = { x0: 60, x1: 430, cy: 165, h: 112, max: 4, A: 1 };
const amort = (g: number) => (t: number) => Math.exp(-g * t) * Math.cos(2 * Math.PI * t);

function FluidoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Masa colgada de un muelle que oscila dentro de un líquido">
      <rect x={150} y={30} width={140} height={14} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2} />
      <path d="M220 44 V60 L240 70 L200 84 L240 98 L200 112 L240 126 L220 136 V165" fill="none" stroke={CAL.muted} strokeWidth={3} />
      <path d="M140 120 V285 H300 V120" fill="none" stroke={CAL.ink} strokeWidth={2.5} />
      <rect x={142} y={148} width={156} height={135} fill="#bfdbfe" opacity={0.55} />
      <rect x={188} y={165} width={64} height={52} rx={6} fill="#dbeafe" stroke={CAL.f} strokeWidth={2.5} />
      <T x={220} y={198} size={20} bold color={CAL.f}>m</T>
      <T x={320} y={265} size={18} color={CAL.muted} anchor="start">fluido</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={270} y1={222} x2={270} y2={162} color={CAL.p} width={4} />
          <T x={282} y={170} size={18} bold color={CAL.p} anchor="start">v</T>
          <FlechaPx x1={170} y1={172} x2={170} y2={232} color={CAL.ok} width={4} />
          <T x={130} y={240} size={18} bold color={CAL.ok} anchor="end">F = −bv</T>
        </>
      )}
    </Lienzo>
  );
}

function EnvolventeFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Oscilación que se apaga dentro de su envolvente exponencial">
      <Ejes e={E} x="t" y="x" />
      <Trazo e={E} f={amort(0.55)} />
      {beat >= 1 && (
        <>
          <Trazo e={E} f={(t) => Math.exp(-0.55 * t)} color={CAL.g} dashed />
          <Trazo e={E} f={(t) => -Math.exp(-0.55 * t)} color={CAL.g} dashed />
          <T x={300} y={70} size={18} bold color={CAL.g}><Exp antes="envolvente A " exponente="−γt" /></T>
          <Cota x0={ex(E, 1)} x1={ex(E, 2)} y={300} color={CAL.p}>T</Cota>
        </>
      )}
    </Lienzo>
  );
}

function CriticoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con poco amortiguamiento oscila; en el crítico vuelve sin oscilar">
      <Ejes e={E} x="t" y="x" />
      <Trazo e={E} f={amort(0.55)} />
      <T x={330} y={70} size={18} bold color={CAL.f} anchor="start">γ &lt; ω₀</T>
      {beat >= 1 && (
        <>
          <Trazo e={E} f={(t) => (1 + 5 * t) * Math.exp(-5 * t)} color={CAL.bad} />
          <T x={330} y={98} size={18} bold color={CAL.bad} anchor="start">γ = ω₀</T>
        </>
      )}
    </Lienzo>
  );
}

type State = { a: number; checked: boolean };
const INITIAL: State = { a: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: enRango(s.a, R2.min, R2.max) ? s.a : R2.inicial, checked: s.checked === true };
};
const G: Eje = { x0: 60, x1: 430, cy: 170, h: 120, max: 2.5, A: 8 };

export default function G02Amortiguado() {
  const [state, setState] = useNotebookState("oye7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.a) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="oye7-02"
      title="Oscilador amortiguado"
      level={LEVEL}
      dudas={G02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Con rozamiento viscoso", eyebrow: "una fuerza que frena",
          textos: [
            <p key="a">La masa oscila dentro de un fluido.</p>,
            <Fragment key="b">
              <p>El fluido frena con una fuerza proporcional a la velocidad y contraria a ella.</p>
              <Formula tex={String.raw`\gamma = \dfrac{b}{2m} ; \quad \omega_0 = \sqrt{\dfrac{k}{m}}`} />
            </Fragment>,
          ],
          figura: (beat) => <FluidoFigure beat={beat} />,
        },
        {
          titulo: "Se apaga poco a poco", eyebrow: "la envolvente",
          textos: [
            <p key="a">Sigue oscilando, con crestas cada vez más bajas.</p>,
            <Fragment key="b">
              <Formula tex={String.raw`x = A\,e^{-\gamma t}\,\operatorname{sen}(\omega t + \varphi)`} />
              <Formula tex={String.raw`\omega = \sqrt{\omega_0^2 - \gamma^2} = \dfrac{2\pi}{T}`} />
            </Fragment>,
          ],
          figura: (beat) => <EnvolventeFigure beat={beat} />,
        },
        {
          titulo: "Amortiguamiento crítico", eyebrow: "cuando ya no oscila",
          textos: [
            <p key="a">Con γ menor que ω₀ hay oscilaciones.</p>,
            <Fragment key="b">
              <p>Si γ llega a ω₀, vuelve al equilibrio sin oscilar:</p>
              <Formula tex={String.raw`b_c = 2m\,\omega_0 = 2\sqrt{k\,m}`} />
              <Note tone="red">γ va en s⁻¹ y b en kg/s: no los confundas.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CriticoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: γ, b y ω",
        lead: "Se conocen k, m y el periodo o cuánto baja la amplitud en un tiempo.",
        caption: "Decide primero qué te dan: un periodo o una relación de amplitudes.",
        steps: [
          { tex: String.raw`\gamma = \sqrt{\omega_0^2 - \left(\dfrac{2\pi}{T}\right)^2}`, reason: "Con el periodo amortiguado; ω₀ es la raíz de k/m." },
          { tex: String.raw`\dfrac{A(t)}{A_0} = e^{-\gamma t} \Rightarrow \gamma = \dfrac{1}{t}\ln\dfrac{A_0}{A(t)}`, reason: "Si te dan cuánto baja la amplitud." },
          { tex: String.raw`b = 2m\,\gamma \quad\text{y}\quad \omega = \sqrt{\omega_0^2 - \gamma^2}`, reason: "Lo que falte sale de estas dos." },
        ],
      }}
      reto={{
        titulo: "Reto: dos periodos después",
        lead: <>La amplitud empieza en <strong>8 cm</strong> y al cabo de un periodo es de <strong>4 cm</strong>. Coloca la cresta del segundo periodo.</>,
        caption: "Arrastra el punto arriba o abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: altura de la cresta tras dos periodos" interactive>
            <Ejes e={G} x="t" y="x (cm)" marcas={[{ v: 1, label: "T" }, { v: 2, label: "2T" }]} marcasY={[2, 4, 6, 8].map((v) => ({ v, label: String(v) }))} />
            <Trazo e={G} f={(t) => 8 * Math.pow(0.5, t) * Math.cos(2 * Math.PI * t)} hasta={1.5} />
            <Bolita e={G} x={0} y={8} color={CAL.f} />
            <Bolita e={G} x={1} y={4} color={CAL.f} />
            <line x1={ex(G, 2)} y1={ey(G, 8)} x2={ex(G, 2)} y2={G.cy} stroke={CAL.muted} strokeWidth={1.5} strokeDasharray="6 5" />
            <DraggablePoint
              x={ex(G, 2)} y={ey(G, state.a)} step={15} color={color}
              label={`Cresta tras dos periodos: ${state.a} centímetros`}
              onMove={(_, my) => setState({ a: Math.min(R2.max, Math.max(R2.min, Math.round((G.cy - my) / 15))), checked: false })}
            />
          </Lienzo>
        ),
      }}
    />
  );
}
