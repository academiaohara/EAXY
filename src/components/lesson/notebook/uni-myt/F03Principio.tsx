"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Curva, Rotulo } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Cuerpo } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Linea } from "./escenas";
import { EstadoPV, Proceso } from "./gas";
import { F03_DOUBTS } from "./tema6-dudas";
import { LEVEL, R3, checkR3 } from "./tema6";

/** Mecánica y Termodinámica · Tema 6 · 3. Primer principio y energía interna. */

type State = { W: number; checked: boolean };
const INITIAL: State = { W: R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { W: enRango(s.W, R3.min, R3.max, R3.step) ? s.W : R3.initial, checked: s.checked === true };
};

function BalanceFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El calor que entra en el gas menos el trabajo que realiza es lo que aumenta su energía interna">
      <Cuerpo x={160} y={110} w={150} h={110} fill="#e0f2fe" color={CAL.f}>{beat ? "ΔU" : "gas"}</Cuerpo>
      <FlechaPx x1={50} y1={165} x2={152} y2={165} color={CAL.bad} width={6} />
      <T x={96} y={146} size={22} bold color={CAL.bad}>Q</T>
      <FlechaPx x1={318} y1={165} x2={420} y2={165} color={CAL.g} width={6} />
      <T x={366} y={146} size={22} bold color={CAL.g}>W</T>
      <T x={96} y={204} size={18} bold color={CAL.muted}>entra</T>
      <T x={370} y={204} size={18} bold color={CAL.muted}>sale</T>
      {beat >= 1 && <T x={235} y={264} size={20} bold color={CAL.f}>lo que se queda dentro</T>}
    </Lienzo>
  );
}

function IsotermasFigure({ beat }: { beat: number }) {
  const [A, B, C] = [[1.4, 3.6], [3, 5.6], [5.4, 3.1111]] as const;
  return (
    <Grafica label="La variación de energía interna depende solo de las temperaturas inicial y final" vista={{ xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 }} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(V) => 5.04 / V} from={0.7} to={7.8} color={CAL.muted} width={1.8} dashed />
          <Curva e={e} f={(V) => 16.8 / V} from={2.3} to={7.8} color={CAL.muted} width={1.8} dashed />
          <Rotulo e={e} x={7.2} y={1.1} size={18} bold color={CAL.muted}>T₁</Rotulo>
          <Rotulo e={e} x={7.2} y={2.8} size={18} bold color={CAL.muted}>T₂</Rotulo>
          <Proceso e={e} a={A} b={B} tipo="r" color={CAL.f} />
          {beat >= 1 && <Proceso e={e} a={A} b={C} tipo="r" color={CAL.g} />}
          <EstadoPV e={e} p={A} label="A" off={[-20, 4]} />
          <EstadoPV e={e} p={B} label="B" off={[14, -8]} />
          {beat >= 1 && <EstadoPV e={e} p={C} label="C" off={[8, -12]} />}
        </>
      )}
    </Grafica>
  );
}

function MoleculasFigure({ beat }: { beat: number }) {
  const bola = (x: number, y: number, color: string) => <circle cx={x} cy={y} r={20} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={2.4} />;
  return (
    <Lienzo label="Molécula monoatómica, que solo se traslada, y molécula diatómica, que además gira">
      {bola(120, 130, CAL.f)}
      <FlechaPx x1={146} y1={130} x2={190} y2={130} color={CAL.f} width={3} />
      <T x={130} y={60} size={20} bold color={CAL.f}>monoatómico</T>
      <T x={130} y={206} size={18} bold color={CAL.muted}>He, Ne, Ar</T>
      <T x={130} y={250} size={21} bold color={CAL.f}>c_V = 3R/2</T>
      {beat >= 1 && (
        <>
          <line x1={330} y1={130} x2={372} y2={130} stroke={CAL.g} strokeWidth={6} />
          {bola(318, 130, CAL.g)}
          {bola(384, 130, CAL.g)}
          <FlechaPx x1={410} y1={130} x2={452} y2={130} color={CAL.g} width={3} />
          <path d="M326,98 Q351,78 376,96" fill="none" stroke={CAL.g} strokeWidth={3} />
          <FlechaPx x1={370} y1={91} x2={382} y2={102} color={CAL.g} width={3} />
          <T x={351} y={60} size={20} bold color={CAL.g}>diatómico</T>
          <T x={351} y={206} size={18} bold color={CAL.muted}>aire, N₂, O₂</T>
          <T x={351} y={250} size={21} bold color={CAL.g}>c_V = 5R/2</T>
        </>
      )}
    </Lienzo>
  );
}

const CERO = 240;
const PX = 0.24;

function RetoFigure({ W, solved, onChange }: { W: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const x = CERO + W * PX;
  return (
    <Lienzo label="Reto: trabajo que realiza un gas que recibe calor y pierde energía interna" interactive>
      <Cuerpo x={176} y={40} w={150} h={86} fill="#e0f2fe" color={CAL.f}>ΔU = −200 J</Cuerpo>
      <FlechaPx x1={70} y1={83} x2={168} y2={83} color={CAL.bad} width={6} />
      <T x={114} y={66} size={19} bold color={CAL.bad}>500 J</T>
      <T x={400} y={90} size={22} bold color={color}>{solved ? "W = 700 J" : "W = ?"}</T>
      <Linea a={[40, 226]} b={[440, 226]} dashed={false} color={CAL.axis} width={1.6} />
      {[-800, -400, 0, 400, 800].map((v) => (
        <g key={v}>
          <Linea a={[CERO + v * PX, 220]} b={[CERO + v * PX, 232]} dashed={false} color={CAL.axis} />
          <T x={CERO + v * PX} y={252} size={16} color={CAL.muted}>{String(v).replace("-", "−")}</T>
        </g>
      ))}
      <rect x={q(Math.min(CERO, x))} y={184} width={q(Math.abs(W) * PX)} height={28} rx={3} fill={color} fillOpacity={0.24} stroke={color} strokeWidth={1.8} />
      <T x={100} y={286} size={17} bold color={CAL.muted}>lo recibe</T>
      <T x={380} y={286} size={17} bold color={CAL.muted}>lo realiza</T>
      <Lectura x={185} y={266} w={110} lines={[`W = ${String(W).replace("-", "−")} J`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={q(x)}
        y={198}
        label={`Trabajo: ${W} julios`}
        color={color}
        step={R3.step * PX}
        onMove={(mx) => {
          const next = Math.min(R3.max, Math.max(R3.min, Math.round((mx - CERO) / PX / R3.step) * R3.step)) + 0;
          if (next !== W) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function F03Principio() {
  const [state, setState] = useNotebookState("myt6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.W) : null;
  return (
    <Leccion
      id="myt6-03"
      title="Primer principio y energía interna"
      level={LEVEL}
      dudas={F03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un balance de energía",
          eyebrow: "lo que entra menos lo que sale",
          textos: [
            <Fragment key={0}>
              <p>Un gas puede recibir calor y realizar trabajo a la vez.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>La diferencia queda dentro, como <strong>energía interna</strong>:</p>
              <Formula tex={String.raw`\Delta U = Q - W`} />
              <Note tone="blue">Q {">"} 0 si el gas recibe calor. W {">"} 0 si el gas se expande.</Note>
            </Fragment>,
          ],
          figura: (beat) => <BalanceFigure beat={beat} />,
        },
        {
          titulo: "La energía interna solo depende de T",
          eyebrow: "función de estado",
          textos: [
            <Fragment key={0}>
              <p>En un gas ideal, U depende solo de la temperatura. En cualquier proceso:</p>
              <Formula tex={String.raw`\Delta U = n\,c_V\,\Delta T`} />
            </Fragment>,
            <Fragment key={1}>
              <p>De A se puede ir a B o a C por caminos distintos. Si B y C están a la misma temperatura, ΔU es la misma.</p>
              <Note tone="red">Q y W sí cambian con el camino. Lo que no cambia es su diferencia.</Note>
            </Fragment>,
          ],
          figura: (beat) => <IsotermasFigure beat={beat} />,
        },
        {
          titulo: "Monoatómicos y diatómicos",
          eyebrow: "cuánto vale el calor molar",
          textos: [
            <Fragment key={0}>
              <p>El calor molar c<sub>V</sub> depende de la molécula. La de un gas <strong>monoatómico</strong> solo se traslada.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>La de un gas <strong>diatómico</strong> también gira: a la misma temperatura guarda más energía.</p>
            </Fragment>,
          ],
          figura: (beat) => <MoleculasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: con el primer principio",
        lead: <>Se conocen dos de las tres cantidades, Q, W y ΔU, y se pide la tercera o la temperatura final.</>,
        caption: "ΔU, Q y W tienen que estar en la misma unidad.",
        steps: [
          { tex: String.raw`Q > 0\ \text{si entra},\quad W > 0\ \text{si se expande}`, reason: "Se pone el signo a cada dato al leerlo." },
          { tex: String.raw`\Delta U = Q - W`, reason: "Se despeja la que falta." },
          { tex: String.raw`c_V = \tfrac32 R \quad\text{o}\quad c_V = \tfrac52 R`, reason: "Según sea monoatómico o diatómico." },
          { tex: String.raw`\Delta T = \frac{\Delta U}{n\,c_V}`, reason: "Con la energía interna se halla cuánto cambia la temperatura." },
          { tex: String.raw`T_2 = T_1 + \Delta T`, reason: "Si ΔU es negativa, el gas se enfría." },
        ],
      }}
      reto={{
        titulo: "Reto: de dónde sale el trabajo",
        lead: <>Un gas recibe <strong>500 J</strong> de calor y su energía interna <strong>baja 200 J</strong>. Coloca el trabajo que realiza, con su signo.</>,
        caption: "Arrastra el extremo de la barra (de 100 en 100 J).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure W={state.W} solved={result?.ok === true} onChange={(W) => setState({ W, checked: false })} />,
      }}
    />
  );
}
