"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Leccion, enRango } from "../uni-alg/hojas";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { Bloque, Fuerza, Linea, Muelle, PuntoPx, Superficie } from "./escenas";
import { Bola, CotaPx } from "./energia";
import { C08_DOUBTS } from "./tema3-dudas";
import { LEVEL, R8, checkR8 } from "./tema3";

/** Mecánica y Termodinámica · Tema 3 · 8. Problemas encadenados. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R8.min, R8.max, R8.step) ? s.x : R8.initial, checked: s.checked === true };
};

/** Muelle, tramo rugoso y cuarto de pista. `activo` resalta un tramo. */
function Recorrido({ activo }: { activo: number | null }) {
  const c = (k: number) => (activo === null || activo === k ? CAL.ink : CAL.muted);
  return (
    <>
      <Superficie x1={30} y1={150} x2={30} y2={230} />
      <line x1={30} y1={230} x2={150} y2={230} stroke={CAL.axis} strokeWidth={2.4} />
      <Superficie x1={150} y1={230} x2={300} y2={230} />
      <path d="M300,230 A120,120 0 0 0 420,110" fill="none" stroke={CAL.axis} strokeWidth={2.6} />
      <Muelle a={[30, 212]} b={[92, 212]} vueltas={7} />
      <Bloque p={[110, 230]} w={34} h={34} />
      {([["A", 110, 258], ["B", 152, 258], ["C", 300, 258], ["D", 442, 114]] as const).map(([n, x, y]) => <T key={n} x={x} y={y} size={19} bold>{n}</T>)}
      <T x={78} y={180} size={18} bold color={c(0)}>muelle</T>
      <T x={222} y={212} size={18} bold color={c(1)}>rugoso</T>
      <T x={346} y={150} size={18} bold color={c(2)}>pista lisa</T>
    </>
  );
}

function TramosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Recorrido en tres tramos: un muelle, un suelo rugoso y una pista circular lisa">
      <Recorrido activo={null} />
      {beat >= 1 && [[110, 230], [152, 230], [300, 230], [420, 110]].map(([x, y]) => <PuntoPx key={x} p={[x!, y!]} r={6} color={CAL.p} />)}
    </Lienzo>
  );
}

function EcuacionesFigure({ beat }: { beat: number }) {
  const textos = ["½kx² = E_cB", "E_cC = E_cB − μmgd", "E_cC = E_cD + mgh"];
  const colores = [CAL.g, CAL.bad, CAL.ok];
  return (
    <Lienzo label="Ecuación de la energía en cada tramo del recorrido">
      <Recorrido activo={beat} />
      <T x={210} y={46} size={21} bold color={colores[beat]}>{textos[beat]}</T>
      <T x={210} y={76} size={17} bold color={CAL.muted}>{["de A a B", "de B a C", "de C a D"][beat]}</T>
    </Lienzo>
  );
}

function VueloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Al salir de la pista con velocidad inclinada, el bloque sigue un tiro parabólico">
      <Superficie x1={20} y1={260} x2={110} y2={260} />
      <path d="M110,260 A150,150 0 0 0 206,225.4" fill="none" stroke={CAL.axis} strokeWidth={3} />
      <path d="M206,225 Q296,150 330,150 Q390,150 446,260" fill="none" stroke={CAL.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <Bola p={[204, 214]} r={11} />
      <T x={210} y={254} size={19} bold>D</T>
      <Fuerza p={[204, 214]} v={[66, -55]} color={CAL.p} label="v_D" off={[-6, -14]} />
      {beat >= 1 && (
        <>
          <Bola p={[334, 150]} r={11} dashed />
          <FlechaPx x1={346} y1={150} x2={398} y2={150} color={CAL.p} width={3} />
          <T x={420} y={146} size={18} bold color={CAL.p}>v_x</T>
          <Linea a={[60, 150]} b={[320, 150]} />
          <CotaPx a={[76, 150]} b={[76, 260]} label="h" />
        </>
      )}
    </Lienzo>
  );
}

const PX = 1.2;
const XN = 150;

function RetoFigure({ x, solved, onChange }: { x: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const px = XN - x * PX;
    return (
    <Lienzo label="Reto: compresión del muelle para que el bloque llegue a la plataforma" interactive>
      <Superficie x1={30} y1={170} x2={30} y2={260} />
      <line x1={30} y1={260} x2={200} y2={260} stroke={CAL.axis} strokeWidth={2.4} />
      <Superficie x1={200} y1={260} x2={310} y2={260} />
      <path d="M310,260 C366,260 352,110 402,110 L464,110" fill="none" stroke={CAL.axis} strokeWidth={2.6} />
      <CotaPx a={[200, 284]} b={[310, 284]} label="2 m; μ = 0,5" />
      <Linea a={[310, 110]} b={[396, 110]} />
      <CotaPx a={[322, 110]} b={[322, 260]} label="3 m" />
      <Linea a={[XN, 190]} b={[XN, 260]} />
      <T x={XN} y={182} size={16} bold color={CAL.muted}>natural</T>
      <Muelle a={[30, 242]} b={[px, 242]} vueltas={7} color={color} />
      <Bloque p={[px + 18, 260]} w={36} h={36} color={color} />
      <Bloque p={[434, 110]} w={34} h={32} dashed color={CAL.muted} />
      <Lectura x={30} y={22} w={150} lines={["k = 500 N/m; 1 kg", `x = ${x} cm`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={px}
        y={242}
        label={`Compresión del muelle: ${x} cm`}
        color={color}
        step={PX * R8.step}
        onMove={(mx) => {
          const next = Math.min(R8.max, Math.max(R8.min, Math.round((XN - mx) / PX / R8.step) * R8.step));
          if (next !== x) onChange(next || 0);
        }}
      />
    </Lienzo>
  );
}

export default function C08Encadenados() {
  const [state, setState] = useNotebookState("myt3-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.x) : null;
  return (
    <Leccion
      id="myt3-08"
      title="Problemas encadenados"
      level={LEVEL}
      dudas={C08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Partir el recorrido",
          eyebrow: "un punto en cada cambio",
          textos: [
            <p key="a">Un mismo cuerpo pasa por un muelle, un suelo rugoso, una pista… No hay una fórmula para todo el recorrido: se resuelve <strong>por tramos</strong>.</p>,
            <>
              <p>Se marca un punto cada vez que cambia algo: acaba el muelle, empieza el rozamiento, empieza la curva o se pierde el contacto.</p>
              <Note tone="blue">El final de un tramo es el principio del siguiente: la velocidad pasa de uno a otro.</Note>
            </>,
          ],
          figura: (beat) => <TramosFigure beat={beat} />,
        },
        {
          titulo: "Una ecuación por tramo",
          eyebrow: "qué energía cambia en cada uno",
          textos: [
            <p key="a"><strong>Muelle</strong> en un suelo liso: su energía elástica pasa a cinética.</p>,
            <p key="b"><strong>Tramo rugoso</strong> horizontal: se pierde <M tex="\mu mg\,d" />.</p>,
            <>
              <p><strong>Pista lisa</strong>: la energía mecánica se conserva y la cinética pasa a potencial.</p>
              <Note tone="blue">Si no se pide nada en B ni en C, se puede ir de A a D de una vez, con el trabajo del rozamiento de todo el camino.</Note>
            </>,
          ],
          figura: (beat) => <EcuacionesFigure beat={beat} />,
        },
        {
          titulo: "Después de despegar",
          eyebrow: "empieza un tiro parabólico",
          textos: [
            <p key="a">Al salir de la pista solo actúa el peso. La velocidad de salida es <strong>tangente</strong> a la pista: su ángulo es el de la pista en ese punto.</p>,
            <>
              <p>La componente horizontal ya no cambia. En el punto más alto la velocidad no es nula, sino <M tex="v_x" />:</p>
              <Formula tex={String.raw`E_{mD} = mgh + \tfrac12 mv_x^2`} />
              <Note tone="red">Solo si sale en vertical se para arriba.</Note>
            </>,
          ],
          figura: (beat) => <VueloFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un problema por tramos",
        lead: <>El enunciado describe un recorrido con varias partes y pide datos en distintos puntos.</>,
        caption: "Conviene guardar v² y la energía sin redondear: se usan en el tramo siguiente.",
        steps: [
          { tex: String.raw`A \to B \to C \to D`, reason: "Se marcan los puntos en los que cambia algo y qué fuerzas trabajan en cada tramo." },
          { tex: String.raw`E_{m,\text{final}} - E_{m,\text{inicial}} = W_{\text{nc}}`, reason: "Se escribe en cada tramo, o en varios seguidos si no se pide nada en medio." },
          { tex: String.raw`\sum F_n = m\frac{v^2}{R}`, reason: "Si se pide una normal, una aceleración o si se despega, se añade la segunda ley en ese punto." },
          { tex: String.raw`v_x = \text{cte},\quad v_y = v_{0y} - gt`, reason: "Si el cuerpo vuela, sigue un tiro parabólico desde el punto de salida." },
        ],
      }}
      reto={{
        titulo: "Reto: llegar a la plataforma",
        lead: <>El muelle lanza un bloque de 1 kg. Cruza <strong>2 m</strong> de suelo rugoso y sube por una rampa lisa a una plataforma de <strong>3 m</strong>. Comprime el muelle lo justo para que llegue arriba con <strong>velocidad nula</strong>.</>,
        caption: "Arrastra el extremo del muelle (de 10 en 10 cm). Toma g = 10 m/s².",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure x={state.x} solved={result?.ok === true} onChange={(x) => setState({ x, checked: false })} />,
      }}
    />
  );
}
