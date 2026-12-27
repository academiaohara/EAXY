"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { BotonSvg, CAL, q } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Signo, OYE, Capas } from "./capas";
import { Vector } from "./campo";
import { LEVEL, R6, camposLaminas, checkR6 } from "./tema1";
import { A06_DOUBTS } from "./tema1-dudas";

type State = { s2: number; checked: boolean };
const INITIAL: State = { s2: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { s2: enRango(s.s2, R6.min, R6.max) ? s.s2! : INITIAL.s2, checked: s.checked === true };
};

/** Lámina vertical vista de canto, con sus signos. */
function Lamina({ x, signo, y0 = 50, y1 = 250, n = 7 }: { x: number; signo: 1 | -1 | 0; y0?: number; y1?: number; n?: number }) {
  return (
    <g>
      <rect x={x - 3} y={y0} width={6} height={y1 - y0} rx={3} fill={OYE.metalBorde} />
      {signo !== 0 && Array.from({ length: n }, (_, i) => <Signo key={i} x={x} y={q(y0 + ((y1 - y0) * (i + 0.5)) / n)} signo={signo} r={7} />)}
    </g>
  );
}

function CilindroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cilindro cargado visto de frente y de perfil, con un cilindro de Gauss coaxial">
      <rect x={40} y={118} width={240} height={64} rx={4} fill={OYE.aislante} stroke={OYE.metalBorde} strokeWidth={1.8} />
      <rect x={80} y={84} width={160} height={132} rx={8} fill="none" stroke={CAL.p} strokeWidth={2.4} strokeDasharray="7 5" />
      {beat >= 1 && [110, 160, 210].map((x) => <g key={x}><Vector x={x} y={84} vx={0} vy={40} /><Vector x={x} y={216} vx={0} vy={-40} /></g>)}
      <line x1={80} y1={262} x2={240} y2={262} stroke={CAL.ink} strokeWidth={1.6} />
      <T x={160} y={286} size={20} bold>L</T>
      <Capas cx={385} cy={150} escala={30} capas={[{ a: 1.1, tipo: "aislante" }]} gauss={{ r: 2.2 }} />
      <T x={385} y={262} size={18} color={CAL.muted}>de frente</T>
    </Lienzo>
  );
}

function LaminaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Lámina infinita cargada: campo igual a los dos lados, a cualquier distancia">
      <Lamina x={240} signo={1} />
      {[90, 160, 230].map((y) => (
        <g key={y}>
          <Vector x={256} y={y} vx={70} vy={0} />
          <Vector x={224} y={y} vx={-70} vy={0} />
          {beat >= 1 && <Vector x={370} y={y} vx={70} vy={0} />}
          {beat >= 1 && <Vector x={110} y={y} vx={-70} vy={0} />}
        </g>
      ))}
      <T x={240} y={30} size={20} bold color={OYE.mas}>σ</T>
      <T x={240} y={296} size={19} bold color={OYE.E}>{beat ? "lejos vale lo mismo que cerca" : "E = σ/(2ε₀)"}</T>
    </Lienzo>
  );
}

function DosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos láminas con cargas opuestas: campo entre ellas y nulo fuera">
      <Lamina x={160} signo={1} />
      <Lamina x={320} signo={-1} />
      {[110, 200].map((y) => (
        <g key={y}>
          <Vector x={174} y={y} vx={62} vy={0} color={OYE.mas} />
          <Vector x={246} y={y + 22} vx={60} vy={0} color={OYE.menos} />
          {beat >= 1 && <Vector x={146} y={y} vx={-62} vy={0} color={OYE.mas} />}
          {beat >= 1 && <Vector x={78} y={y + 22} vx={60} vy={0} color={OYE.menos} />}
        </g>
      ))}
      <T x={240} y={292} size={19} bold color={OYE.E}>entre ellas: σ/ε₀</T>
      {beat >= 1 && <T x={80} y={292} size={19} bold color={CAL.muted}>fuera: 0</T>}
      {beat >= 1 && <T x={400} y={292} size={19} bold color={CAL.muted}>fuera: 0</T>}
    </Lienzo>
  );
}

const txt = (v: number) => String(v).replace("-", "−");

export default function A06Laminas() {
  const [state, setState] = useNotebookState("oye1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.s2) : null;
  const c = camposLaminas(R6.s1, state.s2);
  const cambia = (d: number) => setState({ s2: Math.min(R6.max, Math.max(R6.min, state.s2 + d)), checked: false });
  return (
    <Leccion
      id="oye1-06"
      title="Gauss en cilindros y láminas"
      level={LEVEL}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cilindros e hilos",
          eyebrow: "superficie coaxial",
          textos: [
            <Fragment key={0}>
              <p>La superficie es otro cilindro de radio r y largo L.</p>
              <Formula tex={String.raw`E\,2\pi r L = \dfrac{Q_{int}}{\varepsilon_0}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>El flujo sale solo por el lateral. Fuera de un hilo o de un cilindro:</p>
              <Formula tex={String.raw`E = \dfrac{\lambda}{2\pi\varepsilon_0\,r}`} />
              <p>Dentro de un cilindro macizo uniforme:</p>
              <Formula tex={String.raw`E = \dfrac{\rho\,r}{2\,\varepsilon_0}`} />
            </Fragment>,
          ],
          figura: (beat) => <CilindroFigure beat={beat} />,
        },
        {
          titulo: "Una lámina",
          eyebrow: "campo uniforme",
          textos: [
            <Fragment key={0}>
              <p>Una lámina muy grande con densidad σ empuja igual a los dos lados:</p>
              <Formula tex={String.raw`E = \dfrac{\sigma}{2\,\varepsilon_0}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>No depende de la distancia.</p>
              <Note tone="blue">Lámina gruesa de espesor e: fuera, σ = ρe. Dentro, a distancia x del plano central, E = ρx/ε₀.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LaminaFigure beat={beat} />,
        },
        {
          titulo: "Dos láminas",
          eyebrow: "superponer",
          textos: [
            <p key={0}>Cada lámina crea su campo en todo el espacio. Entre dos de signo contrario, los dos apuntan igual y se suman.</p>,
            <Fragment key={1}>
              <p>Fuera apuntan en sentidos opuestos y se anulan.</p>
              <Note tone="red">La fuerza sobre una carga puesta allí es F = qE.</Note>
            </Fragment>,
          ],
          figura: (beat) => <DosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: hilos, cilindros y láminas",
        lead: <>Se conocen λ, ρ o σ. Se pide el campo, o la fuerza sobre una carga, en una o varias regiones.</>,
        caption: "Si hay varias distribuciones, se calcula cada una y se suman los vectores.",
        steps: [
          { tex: String.raw`Q_{int} = \lambda L = \rho\,\pi r^2 L`, reason: "Cilindro: la carga dentro del radio r." },
          { tex: String.raw`E = \dfrac{Q_{int}}{2\pi\varepsilon_0\,r L}`, reason: "Radial; L se cancela." },
          { tex: String.raw`E_{lam} = \dfrac{\sigma}{2\varepsilon_0}`, reason: "Cada plano, hacia fuera si es positivo." },
          { tex: String.raw`\vec F = q \sum \vec E_i`, reason: "Se superpone y se multiplica por la carga." },
        ],
      }}
      reto={{
        titulo: "Reto: elige la segunda lámina",
        lead: <>La lámina 1 lleva <strong>+3σ</strong>. Elige la carga de la lámina 2 para que el campo entre ellas sea <strong>4</strong> y a la derecha <strong>2</strong>, los dos hacia la derecha.</>,
        caption: "Campos en unidades de σ/(2ε₀).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: carga de la segunda lámina" interactive>
            <Lamina x={150} signo={1} y0={60} y1={220} n={6} />
            <Lamina x={310} signo={Math.sign(state.s2) as 1 | -1 | 0} y0={60} y1={220} n={Math.max(1, Math.abs(state.s2) * 2)} />
            <T x={150} y={42} size={19} bold color={OYE.mas}>+3σ</T>
            <T x={310} y={42} size={19} bold color={state.s2 < 0 ? OYE.menos : OYE.mas}>{`${state.s2 > 0 ? "+" : ""}${txt(state.s2)}σ`}</T>
            {([[76, c.izq], [230, c.entre], [400, c.der]] as const).map(([x, v]) => (
              <g key={x}>
                <Vector x={x - v * 9} y={140} vx={v * 18} vy={0} />
                <T x={x} y={112} size={20} bold color={OYE.E}>{v === 0 ? "0" : `${Math.abs(v)} ${v > 0 ? "→" : "←"}`}</T>
              </g>
            ))}
            <BotonSvg x={232} y={252} w={74} h={40} label="Bajar la carga de la lámina 2" text="−σ" onPress={() => cambia(-1)} disabled={state.s2 <= R6.min} />
            <BotonSvg x={316} y={252} w={74} h={40} label="Subir la carga de la lámina 2" text="+σ" onPress={() => cambia(1)} disabled={state.s2 >= R6.max} />
            <T x={214} y={278} size={17} color={CAL.muted} anchor="end">lámina 2</T>
          </Lienzo>
        ),
      }}
    />
  );
}
