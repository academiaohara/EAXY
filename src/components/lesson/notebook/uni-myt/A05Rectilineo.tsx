"use client";

import { DraggablePoint, Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Coche, FlechaPx, Lienzo, MYT, T } from "./dibujo";
import { A05_DOUBTS } from "./tema1-dudas";
import { LEVEL, R5, checkR5, frenada } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 5. Movimientos rectilíneos: MRU, MRUA, caída libre y encuentros. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, R5.min, R5.max, R5.step) ? s.x : R5.initial, checked: s.checked === true };
};

function MruaFigure({ beat }: { beat: number }) {
  const v = (t: number) => 1 + 0.6 * t;
  return (
    <Grafica label="Velocidad en un MRUA: una recta; el área se reparte en un rectángulo y un triángulo" vista={{ xMin: -0.4, xMax: 5, yMin: -0.5, yMax: 4.4 }} xLabel="t" yLabel="v" xMarcas={[{ v: 4, label: "t" }]} yMarcas={[{ v: 1, label: "v₀" }]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <AreaEntre e={e} f={() => 1} a={0} b={4} color={CAL.f} />
              <AreaEntre e={e} f={v} g={() => 1} a={0} b={4} color={MYT.a} />
              <Rotulo e={e} x={2} y={0.4} size={19} bold color={CAL.f}>v₀t</Rotulo>
              <Rotulo e={e} x={2.9} y={1.55} size={19} bold color={MYT.a}>½at²</Rotulo>
            </>
          )}
          <Curva e={e} f={v} color={MYT.v} from={0} />
          <Rotulo e={e} x={2.2} y={3.2} size={19} bold color={MYT.v}>v = v₀ + at</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function CaidaFigure({ beat }: { beat: number }) {
  const y = (t: number) => 1.2 + 2.4 * t - 0.8 * t * t;
  return (
    <Grafica label="Altura de un cuerpo lanzado hacia arriba: en el punto más alto la velocidad es nula" vista={{ xMin: -0.4, xMax: 4.2, yMin: -0.4, yMax: 3.8 }} xLabel="t" yLabel="y" xMarcas={[]} yMarcas={[{ v: 1.2, label: "h" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => (y(t) >= 0 ? y(t) : NaN)} color={CAL.p} from={0} />
          <Punto e={e} x={0} y={1.2} color={CAL.p} />
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0.8, 3]} b={[2.2, 3]} color={MYT.v} />
              <Punto e={e} x={1.5} y={3} color={MYT.v} />
              <Rotulo e={e} x={1.5} y={3} dy={-14} size={19} bold color={MYT.v}>v = 0</Rotulo>
              <Punto e={e} x={1.5 + Math.sqrt(3 / 0.8)} y={0} color={CAL.ok} />
              <Rotulo e={e} x={1.5 + Math.sqrt(3 / 0.8)} y={0} dx={-28} dy={-10} anchor="end" size={19} bold color={CAL.ok}>y = 0</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function EncuentroFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Posición de dos móviles: se encuentran donde se cortan las gráficas" vista={{ xMin: -0.4, xMax: 5, yMin: -0.4, yMax: 4.6 }} xLabel="t" yLabel="x" xMarcas={beat >= 1 ? [{ v: 4, label: "t_e" }] : []} yMarcas={beat >= 1 ? [{ v: 3.6, label: "x_e" }] : []}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => 0.9 * t} color={CAL.f} from={0} />
          <Rotulo e={e} x={1.7} y={2.1} size={19} bold color={CAL.f}>MRU</Rotulo>
          <Curva e={e} f={(t) => 0.225 * t * t} color={CAL.p} from={0} />
          <Rotulo e={e} x={2.9} y={0.9} size={19} bold color={CAL.p}>MRUA</Rotulo>
          {beat >= 1 && <Punto e={e} x={4} y={3.6} color={CAL.ok} r={6} />}
        </>
      )}
    </Grafica>
  );
}

const PX = (m: number) => 66 + m * 3.7;
const SUELO = 214;

function RetoFigure({ x, checked, solved, onChange }: { x: number; checked: boolean; solved: boolean; onChange: (x: number) => void }) {
  const fin = Math.min(R5.muro, x + frenada(R5.v0, R5.a));
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Lienzo label="Reto: elegir dónde empieza a frenar un coche para parar justo antes del muro" interactive>
      <rect x={0} y={SUELO} width={480} height={26} fill="#cbd5e1" />
      <line x1={0} y1={SUELO} x2={480} y2={SUELO} stroke={CAL.axis} strokeWidth={1.6} />
      {/* Muro de ladrillo */}
      <rect x={PX(100)} y={118} width={26} height={SUELO - 118} fill="#f1c9b4" stroke={CAL.ink} strokeWidth={1.4} />
      {[134, 150, 166, 182, 198].map((y, k) => (
        <path key={y} d={`M${PX(100)},${y} h26 M${PX(100) + (k % 2 ? 9 : 17)},${y} v-16`} stroke={CAL.ink} strokeWidth={0.8} fill="none" />
      ))}
      {[0, 20, 40, 60, 80, 100].map((m) => (
        <g key={m}>
          <line x1={PX(m)} y1={SUELO + 26} x2={PX(m)} y2={SUELO + 34} stroke={CAL.axis} strokeWidth={1.4} />
          <T x={PX(m)} y={SUELO + 52} size={15} color={CAL.muted}>{m === 100 ? "100 m" : String(m)}</T>
        </g>
      ))}
      {checked && (
        <>
          <rect x={q(PX(x))} y={SUELO + 4} width={q(PX(fin) - PX(x))} height={9} fill={solved ? CAL.ok : CAL.bad} opacity={0.75} />
          <T x={Math.min(400, (PX(x) + PX(fin)) / 2)} y={296} size={17} bold color={solved ? CAL.ok : CAL.bad}>
            {x + 50 > R5.muro ? "choca con el muro" : `se para en ${x + 50} m`}
          </T>
        </>
      )}
      <Coche x={PX(x)} y={SUELO} color={CAL.f} />
      <FlechaPx x1={PX(x) - 40} y1={148} x2={PX(x) + 18} y2={148} color={MYT.v} />
      <T x={PX(x) - 14} y={138} size={17} bold color={MYT.v}>20 m/s</T>
      <DraggablePoint
        x={q(PX(x))}
        y={SUELO}
        label={`Empieza a frenar en ${x} m`}
        color={color}
        step={3.7 * R5.step}
        hitArea={{ x: q(PX(x)) - 62, y: SUELO - 42, width: 62, height: 42 }}
        onMove={(mx) => {
          const next = Math.min(R5.max, Math.max(R5.min, Math.round((mx - 66) / 3.7 / R5.step) * R5.step));
          if (next !== x) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function A05Rectilineo() {
  const [state, setState] = useNotebookState("myt1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.x) : null;
  return (
    <Leccion
      id="myt1-05"
      title="Movimientos rectilíneos"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Uniforme y uniformemente acelerado",
          eyebrow: "los dos casos con aceleración constante",
          textos: [
            <>
              <p>En una recta no hay componente normal. Si a = 0 el movimiento es <strong>uniforme</strong>; si a es constante, <strong>uniformemente acelerado</strong>:</p>
              <Formula tex={String.raw`v = v_0 + a t`} />
            </>,
            <>
              <p>La posición es el área bajo la velocidad: un rectángulo y un triángulo.</p>
              <Formula tex={String.raw`x = x_0 + v_0 t + \tfrac12 a t^2`} />
              <p>Eliminando t entre las dos queda la fórmula sin tiempo:</p>
              <Formula tex={String.raw`v^2 = v_0^2 + 2a\,(x - x_0)`} />
              <Note tone="red">Estas fórmulas solo valen con a constante. Si no lo es, hay que integrar.</Note>
            </>,
          ],
          figura: (beat) => <MruaFigure beat={beat} />,
        },
        {
          titulo: "Caída libre y lanzamiento vertical",
          eyebrow: "un MRUA con a = −g",
          textos: [
            <>
              <p>Con el eje y hacia arriba, la aceleración es −g durante todo el movimiento, también al subir:</p>
              <Formula tex={String.raw`v = v_0 - g t \qquad y = h + v_0 t - \tfrac12 g t^2`} />
            </>,
            <>
              <p>En el punto más alto <M tex="v = 0" />. Al llegar al suelo <M tex="y = 0" />.</p>
              <Note tone="red">En el punto más alto la velocidad es nula, pero la aceleración sigue siendo g hacia abajo.</Note>
            </>,
          ],
          figura: (beat) => <CaidaFigure beat={beat} />,
        },
        {
          titulo: "Encuentro de dos móviles",
          eyebrow: "misma posición en el mismo instante",
          textos: [
            <p key="a">Se escribe la posición de cada uno con el <strong>mismo origen y el mismo reloj</strong>. Si uno sale más tarde, su tiempo es <M tex="t - t_0" />.</p>,
            <>
              <p>Se encuentran cuando las posiciones coinciden:</p>
              <Formula tex={String.raw`x_A(t_e) = x_B(t_e)`} />
              <p>De las soluciones se descartan las que no tienen sentido, como un tiempo negativo.</p>
            </>,
          ],
          figura: (beat) => <EncuentroFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: problemas de un MRUA",
        lead: <>Se conocen algunos de los datos <M tex="v_0" />, <M tex="v" />, <M tex="a" />, <M tex="t" /> y <M tex="\Delta x" />, y se piden otros.</>,
        caption: "Conviene pasar todo al SI antes de empezar.",
        steps: [
          { tex: String.raw`x_0,\ v_0,\ a`, reason: "Se elige el origen y el sentido positivo, y se escribe cada dato con su signo. Al frenar, a es contraria a v." },
          { tex: String.raw`v = v_0 + a t`, reason: "Si interviene el tiempo y no la posición." },
          { tex: String.raw`v^2 = v_0^2 + 2a\,\Delta x`, reason: "Si no se da ni se pide el tiempo." },
          { tex: String.raw`0 = v_0^2 - 2a\,d \Rightarrow d = \frac{v_0^2}{2a}`, reason: "Caso típico, la distancia de frenado: velocidad final nula y a en módulo." },
        ],
      }}
      reto={{
        titulo: "Reto: frena a tiempo",
        lead: <>El coche va a 20 m/s y frena con 4 m/s². Colócalo en el <strong>último punto</strong> en el que puede empezar a frenar sin tocar el muro.</>,
        caption: "Arrastra el coche; cuenta la posición del morro. Al comprobar verás los metros que recorre frenando.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure x={state.x} checked={state.checked} solved={result?.ok === true} onChange={(x) => setState({ x, checked: false })} />,
      }}
    />
  );
}
