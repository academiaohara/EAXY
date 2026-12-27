"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { Caja, EjeY, escalaY, vallas } from "./caja";
import { LEVEL, R6, checkR6 } from "./tema1";
import { A06_DOUBTS } from "./tema1-dudas";

/** Estadística; Tema 1; 6. Diagrama de caja y atípicos. */

type State = { lo: number; hi: number; checked: boolean };
const INITIAL: State = { lo: R6.q1, hi: R6.q3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.lo, R6.min, R6.q1, 1) && enRango(s.hi, R6.q3, R6.max, 1) ? { lo: s.lo, hi: s.hi, checked: s.checked === true } : INITIAL;
};

const EJEMPLO = { q1: 4, me: 6, q3: 8, lo: 2, hi: 11, atipicos: [15] };
const Y = escalaY(-2, 16, 24, 300);
const MARCAS = [-2, 0, 2, 4, 6, 8, 10, 12, 14, 16];

function Rotulo({ v, n, color = CAL.ink }: { v: number; n: string; color?: string }) {
  return (
    <g>
      <path d={`M 198 ${Y(v)} H 224`} stroke={color} strokeWidth={1.2} strokeDasharray="3 3" />
      <T x={230} y={Y(v) + 6} size={17} bold anchor="start" color={color}>{n}</T>
    </g>
  );
}

function PartesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Partes de un diagrama de caja: cuartiles, mediana y bigotes">
      <EjeY x={60} Y={Y} marcas={MARCAS} />
      <Caja cx={150} w={90} Y={Y} r={EJEMPLO} bigotes={beat >= 1} atipicos={beat >= 2} />
      <Rotulo v={8} n="q3 = 8" />
      <Rotulo v={6} n="mediana = 6" />
      <Rotulo v={4} n="q1 = 4" />
      {beat >= 1 && (
        <g>
          <Rotulo v={11} n="bigote superior: 11" color={CAL.f} />
          <Rotulo v={2} n="bigote inferior: 2" color={CAL.f} />
        </g>
      )}
      {beat >= 2 && <Rotulo v={15} n="atípico: 15" color={CAL.bad} />}
    </Hoja>
  );
}

function VallasFigure({ beat }: { beat: number }) {
  const [a, b] = vallas(EJEMPLO.q1, EJEMPLO.q3);
  return (
    <Hoja label="Las vallas, a 1,5 veces el RIC de la caja, deciden qué datos son atípicos">
      <EjeY x={60} Y={Y} marcas={MARCAS} />
      <Caja cx={150} w={90} Y={Y} r={EJEMPLO} />
      <path d={`M 74 ${Y(b)} H 226 M 74 ${Y(a)} H 226`} stroke={CAL.bad} strokeWidth={2} strokeDasharray="8 5" />
      <T x={236} y={Y(b) + 6} size={17} bold anchor="start" color={CAL.bad}>q3 + 1,5 · RIC = 14</T>
      <T x={236} y={Y(a) + 6} size={17} bold anchor="start" color={CAL.bad}>q1 − 1,5 · RIC = −2</T>
      <T x={350} y={Y(6.5)} size={18}>RIC = 8 − 4 = 4</T>
      {beat >= 1 && <T x={170} y={Y(15) - 4} size={17} bold anchor="start" color={CAL.bad}>15 pasa la valla</T>}
    </Hoja>
  );
}

const UNA = { q1: 6, me: 8, q3: 9, lo: 4, hi: 12 };
const OTRA = { q1: 5, me: 9, q3: 13, lo: 1, hi: 15 };
function CompararFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Dos diagramas de caja sobre el mismo eje">
      <EjeY x={60} Y={Y} marcas={MARCAS} />
      <Caja cx={160} Y={Y} r={UNA} />
      <Caja cx={300} Y={Y} r={OTRA} color={CAL.p} tint={CAL.pTint} />
      <T x={160} y={314} size={19} bold color={CAL.f}>A</T>
      <T x={300} y={314} size={19} bold color={CAL.p}>B</T>
      {beat >= 1 && (
        <g>
          <T x={350} y={Y(9) + 6} size={17} anchor="start" color={CAL.p}>más alta:</T>
          <T x={350} y={Y(9) + 28} size={17} anchor="start" color={CAL.p}>más dispersión</T>
        </g>
      )}
    </Hoja>
  );
}

const RY = escalaY(R6.min, R6.max, 30, 294);
const unidad = RY(0) - RY(1);

export default function A06Caja() {
  const [state, setState] = useNotebookState("est1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.lo, state.hi) : null;
  const valor = (py: number) => Math.round((RY(R6.min) - py) / unidad);
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="est1-06"
      title="Diagrama de caja y atípicos"
      level={LEVEL}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las partes de la caja", eyebrow: "cinco números en un dibujo",
          figura: (beat) => <PartesFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>caja</strong> va de q1 a q3, así que su altura es el RIC. La línea gruesa de dentro es la mediana.</p>,
            <p key="b">Los <strong>bigotes</strong> llegan hasta el menor y el mayor dato que no son atípicos.</p>,
            <div key="c">
              <p>Los <strong>atípicos</strong> se dibujan sueltos.</p>
              <Note tone="red">La media no aparece en un diagrama de caja.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuándo un dato es atípico", eyebrow: "las vallas",
          figura: (beat) => <VallasFigure beat={beat} />,
          textos: [
            <p key="a">Se ponen dos <strong>vallas</strong> a 1,5 veces el RIC de la caja: una por debajo de q1 y otra por encima de q3.</p>,
            <p key="b">Un dato que queda fuera de las vallas es atípico. La valla no es el bigote: el bigote acaba en un dato.</p>,
          ],
        },
        {
          titulo: "Comparar dos cajas", eyebrow: "lo que se ve de un vistazo",
          figura: (beat) => <CompararFigure beat={beat} />,
          textos: [
            <p key="a">Sobre el mismo eje se comparan las medianas: aquí la de B está algo más arriba.</p>,
            <div key="b">
              <p>La caja y los bigotes de B son más largos: sus datos están más dispersos.</p>
              <Note>Una caja sin un bigote significa que el dato no atípico más extremo por ese lado coincide con el cuartil.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja", eyebrow: "Cómo se dibuja; pasos",
        lead: "Con los datos o la salida de R.",
        caption: "Para saber si un valor es atípico basta con los pasos 2 y 3.",
        steps: [
          { tex: String.raw`\text{Caja de } q_1 \text{ a } q_3 \text{ y línea en } Me`, reason: "Se leen los tres cuartiles." },
          { tex: String.raw`RIC = q_3 - q_1`, reason: "La altura de la caja." },
          { tex: String.raw`\left[ q_1 - 1{,}5 \cdot RIC , \; q_3 + 1{,}5 \cdot RIC \right]`, reason: "Las vallas: fuera de ellas, el dato es atípico." },
          { tex: String.raw`\text{Bigotes hasta el último dato dentro de las vallas}`, reason: "Los atípicos se marcan con un punto." },
        ],
      }}
      reto={{
        titulo: "Reto: los bigotes",
        lead: "Datos: 1, 7, 8, 8, 10, 11, 12, 12, 17, 21. Con q1 = 8, mediana = 10,5 y q3 = 12, arrastra el final de cada bigote.",
        caption: "Los puntos rojos aparecen al acertar.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: llevar los bigotes del diagrama de caja a su sitio" interactive>
            <EjeY x={60} Y={RY} marcas={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]} />
            <Caja cx={190} w={100} Y={RY} r={{ q1: R6.q1, me: R6.me, q3: R6.q3, lo: state.lo, hi: state.hi, atipicos: result?.ok ? [1, 21] : [] }} />
            <T x={300} y={70} size={20} bold anchor="start" color={color}>{`superior: ${state.hi}`}</T>
            <T x={300} y={250} size={20} bold anchor="start" color={color}>{`inferior: ${state.lo}`}</T>
            <DraggablePoint x={190} y={RY(state.hi)} step={unidad} color={color} label={`Bigote superior: ${state.hi}`}
              onMove={(_, py) => setState((s) => ({ ...s, hi: Math.min(R6.max, Math.max(R6.q3, valor(py))), checked: false }))} />
            <DraggablePoint x={190} y={RY(state.lo)} step={unidad} color={color} label={`Bigote inferior: ${state.lo}`}
              onMove={(_, py) => setState((s) => ({ ...s, lo: Math.min(R6.q1, Math.max(R6.min, valor(py))), checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
