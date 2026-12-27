"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Rotulo, Vertical } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R5, checkR5, dG } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 5. Energía de Gibbs y temperatura. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: enRango(s.t, R5.min, R5.max, R5.paso) ? s.t : R5.inicial, checked: s.checked === true };
};

const f = (T: number) => dG(R5.dH, R5.dS, T);
const VISTA = { xMin: 0, xMax: 760, yMin: -36, yMax: 46 };
const MARCAS = [200, 400, 600].map((v) => ({ v, label: String(v) }));

function SentidoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El signo de ΔG decide el sentido">
      {[
        { y: 40, t: "ΔG < 0", s: "espontánea hacia los productos", c: CAL.ok, fill: CAL.okTint },
        { y: 130, t: "ΔG = 0", s: "equilibrio", c: CAL.g, fill: CAL.gTint },
        { y: 220, t: "ΔG > 0", s: "no espontánea; sí la inversa", c: CAL.bad, fill: CAL.badTint },
      ].slice(0, beat + 1).map((r) => (
        <g key={r.t}>
          <rect x={30} y={r.y} width={420} height={66} rx={10} fill={r.fill} stroke={r.c} strokeWidth={2} />
          <T x={104} y={r.y + 40} size={21} bold color={r.c}>{r.t}</T>
          <T x={305} y={r.y + 39} size={18}>{r.s}</T>
        </g>
      ))}
    </Lienzo>
  );
}

const CASOS = [
  { x: 110, y: 60, t: "ΔH < 0; ΔS > 0", s: "siempre", c: CAL.ok },
  { x: 290, y: 60, t: "ΔH > 0; ΔS < 0", s: "nunca", c: CAL.bad },
  { x: 110, y: 190, t: "ΔH < 0; ΔS < 0", s: "a T baja", c: CAL.f },
  { x: 290, y: 190, t: "ΔH > 0; ΔS > 0", s: "a T alta", c: CAL.g },
];

function CasosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Los cuatro casos según los signos">
      {CASOS.slice(0, beat >= 1 ? 4 : 2).map((c) => (
        <g key={c.t}>
          <rect x={c.x - 70} y={c.y - 20} width={160} height={100} rx={10} fill="#ffffff" stroke={c.c} strokeWidth={2.4} />
          <T x={c.x + 10} y={c.y + 14} size={17} bold>{c.t}</T>
          <T x={c.x + 10} y={c.y + 56} size={22} bold color={c.c}>{c.s}</T>
        </g>
      ))}
    </Lienzo>
  );
}

function RectaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="ΔG frente a la temperatura" vista={VISTA} xLabel="T (K)" yLabel="ΔG (kJ)" xMarcas={MARCAS} yMarcas={[{ v: 40, label: "ΔH" }]}>
      {(e) => (<>
        <Curva e={e} f={f} width={3} from={0} to={700} />
        <Rotulo e={e} x={560} y={8} size={17} bold>pendiente −ΔS</Rotulo>
        {beat >= 1 && (<>
          <Punto e={e} x={400} y={0} color={CAL.p} />
          <Rotulo e={e} x={400} y={16} size={18} bold color={CAL.p}>T = ΔH / ΔS</Rotulo>
          <Rotulo e={e} x={490} y={-24} size={17} bold color={CAL.ok}>espontánea</Rotulo>
        </>)}
      </>)}
    </Grafica>
  );
}

export default function E05Gibbs() {
  const [state, setState] = useNotebookState("qca5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.t) : null;
  return (
    <Leccion id="qca5-05" title="Energía de Gibbs y temperatura" level={LEVEL} dudas={E05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Quién decide", eyebrow: "energía de Gibbs",
          textos: [
            <Fragment key="a"><p>A presión y temperatura constantes decide la energía de Gibbs.</p><Formula tex={String.raw`\Delta G = \Delta H - T \Delta S`} /></Fragment>,
            <p key="b">Si es cero, el sistema está en equilibrio: es lo que pasa en un cambio de fase.</p>,
            <p key="c">Si es positiva, ocurre la reacción contraria. Con las sustancias en estado estándar se escribe ΔG°.</p>,
          ],
          figura: (beat) => <SentidoFigure beat={beat} />,
        },
        {
          titulo: "Los cuatro casos", eyebrow: "signos",
          textos: [
            <p key="a">Si los dos efectos empujan igual, la temperatura no importa.</p>,
            <Fragment key="b"><p>Si se oponen, la temperatura decide cuál gana.</p><Note tone="red">No basta con ΔH o con ΔS: hacen falta los dos y la temperatura.</Note></Fragment>,
          ],
          figura: (beat) => <CasosFigure beat={beat} />,
        },
        {
          titulo: "La temperatura de cambio", eyebrow: "ΔG = 0",
          textos: [
            <p key="a">Si ΔH y ΔS no cambian con T, ΔG es una recta.</p>,
            <p key="b">Donde cruza el cero cambia la espontaneidad. Aquí, con los dos positivos, es espontánea por encima.</p>,
          ],
          figura: (beat) => <RectaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: intervalo de temperaturas", lead: "Con ΔH° y ΔS° ya calculadas.", caption: "ΔH y TΔS en la misma unidad; T en kelvin.",
        steps: [
          { tex: String.raw`\Delta G^\circ = \Delta H^\circ - T \Delta S^\circ`, reason: "A la temperatura pedida." },
          { tex: String.raw`0 = \Delta H^\circ - T \Delta S^\circ`, reason: "En el cambio de sentido." },
          { tex: String.raw`T = \dfrac{\Delta H^\circ}{\Delta S^\circ}`, reason: "Se despeja." },
          { tex: String.raw`\Delta S^\circ > 0 \Rightarrow \Delta G^\circ < 0 \ \text{si} \ T \ \text{es alta}`, reason: "Se dice a qué lado es espontánea." },
        ],
      }}
      reto={{
        titulo: "Reto: busca el cambio",
        lead: "Una reacción tiene ΔH = 40 kJ y ΔS = 100 J/K. ¿A qué temperatura está en equilibrio?",
        caption: "Arrastra el punto por la recta.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: temperatura de equilibrio" interactive vista={VISTA} xLabel="T (K)" yLabel="ΔG (kJ)" xMarcas={MARCAS} yMarcas={[{ v: 40, label: "40" }, { v: -30, label: "−30" }]}
            overlay={(e) => (
              <ArrastreX e={e} x={state.t} f={f} min={R5.min} max={R5.max} paso={R5.paso} color={result?.ok ? CAL.ok : CAL.p}
                label={`Temperatura: ${state.t} K`} onChange={(t) => setState({ t, checked: false })} />
            )}>
            {(e) => (<>
              <Curva e={e} f={f} width={3} from={0} to={700} />
              <Vertical e={e} x={state.t} />
              <Rotulo e={e} x={520} y={34} size={18} bold>{`T = ${state.t} K`}</Rotulo>
            </>)}
          </Grafica>
        ),
      }}
    />
  );
}
