"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL, R4, checkR4 } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";

/** Química; Tema 5; 4. Entropía. */

type State = { v: number[]; checked: boolean };
const INITIAL: State = { v: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === 4 && s.v.every((x) => x === 0 || x === 1 || x === -1);
  return { v: ok ? s.v! : INITIAL.v, checked: s.checked === true };
};

const SOLIDO = [0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => [34 + i * 26, 190 + j * 26]));
const LIQUIDO = [[192, 232], [218, 240], [244, 228], [270, 242], [200, 206], [228, 214], [256, 200], [282, 214], [186, 178], [214, 184], [244, 172], [274, 180]];
const GASEOSO = [[350, 80], [420, 70], [380, 130], [450, 140], [344, 190], [410, 180], [438, 232], [368, 244], [390, 60], [454, 96], [342, 128], [404, 246]];

function EstadosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Partículas en sólido, líquido y gas">
      {[{ x: 18, t: "sólido", p: SOLIDO, c: CAL.f }, { x: 172, t: "líquido", p: LIQUIDO, c: CAL.ok }, { x: 326, t: "gas", p: GASEOSO, c: CAL.g }].slice(0, beat + 1).map((e) => (
        <g key={e.t}>
          <rect x={e.x} y={44} width={140} height={220} rx={8} fill="#ffffff" stroke={CAL.axis} strokeWidth={2} />
          {e.p.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={10} fill={e.c} />)}
          <T x={e.x + 70} y={292} size={19} bold color={e.c}>{e.t}</T>
        </g>
      ))}
      <T x={240} y={28} size={18} bold>S sólido {"<"} S líquido ≪ S gas</T>
    </Lienzo>
  );
}

function GasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Moles de gas antes y después">
      <T x={240} y={46} size={21} bold>N₂(g) + 3 H₂(g) → 2 NH₃(g)</T>
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={60 + (k % 2) * 60} cy={120 + Math.floor(k / 2) * 60} r={22} fill={k ? CAL.fTint : CAL.f} stroke={CAL.f} strokeWidth={2.4} />)}
      <T x={90} y={250} size={19} bold>4 mol de gas</T>
      {beat >= 1 && (<>
        {[0, 1].map((k) => <circle key={k} cx={390} cy={120 + k * 60} r={22} fill={CAL.ok} />)}
        <T x={390} y={250} size={19} bold>2 mol de gas</T>
        <T x={240} y={296} size={21} bold color={CAL.bad}>ΔS {"<"} 0</T>
      </>)}
    </Lienzo>
  );
}

function TablaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Entropía absoluta y entalpía de formación del oxígeno">
      <line x1={60} x2={440} y1={250} y2={250} stroke={CAL.axis} strokeWidth={2} />
      <T x={46} y={256} size={18} anchor="end">0</T>
      <rect x={110} y={90} width={90} height={160} rx={4} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2.4} />
      <T x={155} y={76} size={19} bold color={CAL.p}>205 J/(mol·K)</T>
      <T x={155} y={282} size={18} bold>S° del O₂</T>
      {beat >= 1 && (<>
        <line x1={300} x2={390} y1={250} y2={250} stroke={CAL.ok} strokeWidth={7} />
        <T x={345} y={232} size={19} bold color={CAL.ok}>0</T>
        <T x={345} y={282} size={18} bold>ΔH_f del O₂</T>
      </>)}
    </Lienzo>
  );
}

export default function E04Entropia() {
  const [state, setState] = useNotebookState("qca5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.v) : null;
  const texto = (v: number) => (v === 1 ? "ΔS > 0" : v === -1 ? "ΔS < 0" : "¿?");
  return (
    <Leccion id="qca5-04" title="Entropía" level={LEVEL} dudas={E04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Más libertad, más entropía", eyebrow: "estados",
          textos: [
            <p key="a">La entropía S mide el desorden. En un sólido cada partícula tiene su sitio.</p>,
            <p key="b">Al fundir se pueden mover: S aumenta.</p>,
            <p key="c">En un gas ocupan todo el recipiente. Fundir, evaporar y sublimar tienen ΔS positivo.</p>,
          ],
          figura: (beat) => <EstadosFigure beat={beat} />,
        },
        {
          titulo: "El signo en una reacción", eyebrow: "moles de gas",
          textos: [
            <p key="a">Para predecir el signo, mira primero los gases.</p>,
            <p key="b">Si hay menos moles de gas en los productos, la entropía baja. Si hay más, sube.</p>,
          ],
          figura: (beat) => <GasFigure beat={beat} />,
        },
        {
          titulo: "Calcular ΔS°", eyebrow: "entropías absolutas",
          textos: [
            <Fragment key="a"><p>Las tablas dan S°, la entropía de cada sustancia.</p><Formula tex={String.raw`\begin{aligned} \Delta S^\circ &= \sum \nu S^\circ (\text{prod}) \\ &- \sum \nu S^\circ (\text{reac}) \end{aligned}`} /></Fragment>,
            <Fragment key="b"><p>Los elementos también cuentan.</p><Note tone="red">A 298 K la S° del O₂ no es cero. Su entalpía de formación sí.</Note></Fragment>,
          ],
          figura: (beat) => <TablaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ΔS°", lead: "Ajusta y anota los estados.", caption: "ΔS suele ir en J/K y ΔH en kJ.",
        steps: [
          { tex: String.raw`\Delta n_{gas} = n_{gas} (\text{prod}) - n_{gas} (\text{reac})`, reason: "Adelanta el signo." },
          { tex: String.raw`\Delta S^\circ = \sum \nu S^\circ (\text{prod}) - \sum \nu S^\circ (\text{reac})`, reason: "Se calcula con la tabla, sin olvidar los elementos." },
          { tex: String.raw`\Delta n_{gas} > 0 \Rightarrow \Delta S^\circ > 0`, reason: "El resultado debe cuadrar con lo previsto." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿sube o baja?",
        lead: "Decide el signo de ΔS en los cuatro procesos.",
        caption: "Pulsa cada botón para cambiar el signo.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: signo de la entropía" interactive>
            {R4.map((r, i) => (
              <g key={r.texto}>
                <T x={20} y={52 + i * 70} size={18} bold anchor="start">{`${i + 1}. ${r.texto}`}</T>
                <BotonSvg x={350} y={28 + i * 70} w={110} h={38} label={`Proceso ${i + 1}: ${texto(state.v[i]!)}`} text={texto(state.v[i]!)}
                  onPress={() => setState((s) => ({ v: s.v.map((x, k) => (k === i ? (x === 1 ? -1 : 1) : x)), checked: false }))} />
              </g>
            ))}
          </Lienzo>
        ),
      }}
    />
  );
}
