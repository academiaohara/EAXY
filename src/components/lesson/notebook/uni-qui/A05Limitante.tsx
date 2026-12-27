"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { LEVEL, OPCIONES_R5, R5, checkR5 } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";
import { Caja, Contador, Molecula, Q } from "./tema1-piezas";

/** Química; Tema 1; 5. Reactivo limitante y rendimiento. */

type State = { veces: number; limitante: string; checked: boolean };
const INITIAL: State = { veces: 0, limitante: "?", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.veces, 0, R5.max, 1) && (OPCIONES_R5 as readonly string[]).includes(s.limitante!) ? { veces: s.veces!, limitante: s.limitante!, checked: s.checked === true } : INITIAL;
};

function MezclaFigure({ beat }: { beat: number }) {
  const veces = beat >= 1 ? 2 : 0;
  return (
    <Hoja label="Cinco moléculas de H2 y cuatro de O2: tras reaccionar quedan 4 de agua, 1 H2 y 2 O2">
      <Q x={240} y={34} size={22} bold>2 H2 + O2 → 2 H2O</Q>
      <Caja x={16} y={54} w={448} h={206} />
      {Array.from({ length: 5 - 2 * veces }, (_, k) => <Molecula key={k} x={62 + k * 70} y={96} tipo="H2" />)}
      {Array.from({ length: 4 - veces }, (_, k) => <Molecula key={k} x={62 + k * 70} y={156} tipo="O2" />)}
      {Array.from({ length: 2 * veces }, (_, k) => <Molecula key={k} x={70 + k * 94} y={216} tipo="H2O" />)}
      <Q x={240} y={296} size={20} bold color={CAL.p}>{beat >= 1 ? "se acaba antes el H2; sobra 1 H2 y 2 O2" : "antes: 5 de H2 y 4 de O2"}</Q>
    </Hoja>
  );
}

function CompararFigure({ beat }: { beat: number }) {
  const barra = (y: number, nombre: string, veces: number, color: string, tint: string, cuenta: string) => (
    <g>
      <Q x={24} y={y + 30} size={21} bold anchor="start">{nombre}</Q>
      <rect x={80} y={y} width={veces * 90} height={46} fill={tint} stroke={color} strokeWidth={2} />
      <Q x={90} y={y + 30} size={19} anchor="start">{cuenta}</Q>
    </g>
  );
  return (
    <Hoja label="Moles de cada reactivo divididos entre su coeficiente: el menor cociente es el limitante">
      <Q x={240} y={40} size={22} bold>5 mol de H2 y 4 mol de O2</Q>
      {barra(78, "H2", 2.5, CAL.bad, CAL.badTint, "5 : 2 = 2,5")}
      {barra(158, "O2", 4, CAL.f, CAL.fTint, "4 : 1 = 4")}
      {beat >= 1 && (
        <g>
          <path d="M 305 66 V 226" stroke={CAL.p} strokeWidth={2.4} strokeDasharray="6 5" />
          <Q x={240} y={270} size={22} bold color={CAL.bad}>el cociente menor manda: limitante H2</Q>
        </g>
      )}
    </Hoja>
  );
}

function RendimientoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Lo que se obtiene de verdad es menos que lo teórico">
      <rect x={90} y={60} width={100} height={200} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <Q x={140} y={290} size={20} bold>teórico</Q>
      <Q x={140} y={48} size={20}>50 g</Q>
      {beat >= 1 && (
        <g>
          <rect x={290} y={100} width={100} height={160} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={2} />
          <Q x={340} y={290} size={20} bold>obtenido</Q>
          <Q x={340} y={88} size={20}>40 g</Q>
        </g>
      )}
      {beat >= 2 && <Q x={240} y={28} size={22} bold color={CAL.p}>rendimiento: 40 / 50 = 80 %</Q>}
    </Hoja>
  );
}

export default function A05Limitante() {
  const [state, setState] = useNotebookState("qca1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.veces, state.limitante) : null;
  const v = state.veces;
  return (
    <Leccion
      id="qca1-05"
      title="Reactivo limitante y rendimiento"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Uno se acaba antes",
          eyebrow: "reactivo limitante",
          figura: (beat) => <MezclaFigure beat={beat} />,
          textos: [
            <p key="a">Casi nunca se mezclan los reactivos en la proporción justa de la ecuación.</p>,
            <p key="b">El que se agota primero es el <strong>limitante</strong>: decide cuánto producto sale. De los demás sobra una parte, están en <strong>exceso</strong>.</p>,
          ],
        },
        {
          titulo: "Cómo saber cuál es",
          eyebrow: "moles entre coeficiente",
          figura: (beat) => <CompararFigure beat={beat} />,
          textos: [
            <p key="a">Divide los moles de cada reactivo entre su coeficiente.</p>,
            <div key="b">
              <p>El cociente más pequeño señala al limitante. Todo lo demás se calcula a partir de él.</p>
              <Note tone="red">No vale comparar gramos, ni siquiera moles sin dividir.</Note>
            </div>,
          ],
        },
        {
          titulo: "Rendimiento",
          eyebrow: "lo que de verdad se obtiene",
          figura: (beat) => <RendimientoFigure beat={beat} />,
          textos: [
            <p key="a">El cálculo con el limitante da la masa <strong>teórica</strong>: la máxima posible.</p>,
            <p key="b">En el laboratorio sale menos.</p>,
            <p key="c">El <strong>rendimiento</strong> es lo obtenido entre lo teórico, en porcentaje.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Reacción a A + b B → c C, con las masas de A y de B.",
        caption: "Sobra de B: sus moles menos los que gasta A, que son n_A · b / a.",
        steps: [
          { tex: String.raw`\dfrac{n_A}{a} < \dfrac{n_B}{b}`, reason: "Con los dos en moles, el menor cociente es el limitante; aquí, A." },
          { tex: String.raw`m_C = n_A \cdot \dfrac{c}{a} \cdot M_C`, reason: "El producto teórico sale del limitante." },
          { tex: String.raw`\eta = \dfrac{m_{obtenida}}{m_C} \cdot 100`, reason: "Rendimiento." },
        ],
      }}
      reto={{
        titulo: "Reto: fabrica amoniaco",
        lead: "N₂ + 3 H₂ → 2 NH₃. Haz que la reacción ocurra todas las veces posibles y señala el limitante.",
        caption: "Sube las veces y pulsa la ficha del limitante.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: moléculas de N2 y H2 que se convierten en NH3" interactive>
            <Caja x={10} y={16} w={220} h={206} />
            <Caja x={250} y={16} w={220} h={206} />
            <Q x={120} y={42} size={18} bold>quedan</Q>
            <Q x={360} y={42} size={18} bold>producto</Q>
            {Array.from({ length: R5.n2 - v }, (_, k) => <Molecula key={k} x={50 + k * 70} y={76} tipo="N2" />)}
            {Array.from({ length: Math.max(0, R5.h2 - 3 * v) }, (_, k) => <Molecula key={k} x={50 + (k % 3) * 70} y={132 + Math.floor(k / 3) * 52} tipo="H2" />)}
            {Array.from({ length: Math.min(2 * v, 4) }, (_, k) => <Molecula key={k} x={305 + (k % 2) * 110} y={86 + Math.floor(k / 2) * 74} tipo="NH3" />)}
            {v === 3 && <Q x={360} y={212} size={18} bold color={CAL.bad}>falta H2</Q>}
            <Flecha x1={232} y1={119} x2={248} y2={119} color={CAL.ink} />
            <Q x={150} y={258} size={19} anchor="end">veces:</Q>
            <Contador x={222} y={234} nombre="veces" valor={v} min={0} max={R5.max} onChange={(veces) => setState((s) => ({ ...s, veces, checked: false }))} />
            <Q x={150} y={302} size={19} anchor="end">limitante:</Q>
            <BotonSvg x={166} y={280} w={112} h={32} label="Reactivo limitante" text={state.limitante} onPress={() => setState((s) => ({ ...s, limitante: OPCIONES_R5[(OPCIONES_R5.indexOf(s.limitante as "?") + 1) % 3]!, checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
