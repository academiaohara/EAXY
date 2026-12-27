"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL } from "../uni-calc/dibujo";
import { Leccion } from "../uni-alg/hojas";
import { Exponentes, FlechaPx, Lienzo, T, Termino } from "./dibujo";
import { A01_DOUBTS } from "./tema1-dudas";
import { LEVEL, R1, checkR1, dimG, type Dim } from "./tema1";

/** Mecánica y Termodinámica · Tema 1 · 1. Magnitudes, dimensiones, homogeneidad y cambio de unidades. */

type State = { barras: Dim; checked: boolean };
const INITIAL: State = { barras: R1.resto, checked: false };
const esDim = (v: unknown): v is Dim => Array.isArray(v) && v.length === 3 && v.every((c) => Number.isInteger(c) && c >= R1.min && c <= R1.max);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { barras: esDim(s.barras) ? s.barras : R1.resto, checked: s.checked === true };
};

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵" };
/** L³M⁻¹T⁻², o 1 si no tiene dimensiones. */
export const dimTexto = (d: Dim) =>
  ["L", "M", "T"].map((b, k) => (d[k] === 0 ? "" : d[k] === 1 ? b : b + [...String(d[k])].map((c) => SUP[c]).join(""))).join("") || "1";

function MagnitudesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Exponentes de L, M y T de la velocidad, la aceleración y la fuerza">
      <Exponentes
        grupos={[
          { nombre: "velocidad", dim: [1, 0, -1] },
          { nombre: "aceleración", dim: beat >= 1 ? [1, 0, -2] : [0, 0, 0], color: CAL.g },
          { nombre: "fuerza", dim: beat >= 1 ? [1, 1, -2] : [0, 0, 0], color: CAL.ok },
        ]}
      />
    </Lienzo>
  );
}

function HomogeneaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada término de una suma tiene las mismas dimensiones, y el exponente de una exponencial no tiene dimensiones">
      <Termino x={14} y={30} w={76} titulo="x" dim="L" tone={CAL.ok} />
      <T x={106} y={74} size={22}>=</T>
      <Termino x={122} y={30} w={82} titulo="x₀" dim="L" />
      <T x={218} y={74} size={22}>+</T>
      <Termino x={232} y={30} w={102} titulo="v₀t" dim="LT⁻¹ · T" />
      <T x={348} y={74} size={22}>+</T>
      <Termino x={362} y={30} w={104} titulo="½at²" dim="LT⁻² · T²" />
      {beat >= 1 && (
        <>
          <Termino x={60} y={186} w={130} titulo="qs" dim="exponente" tone={CAL.p} />
          <FlechaPx x1={200} y1={224} x2={246} y2={224} color={CAL.axis} />
          <Termino x={256} y={186} w={170} titulo="[q] · L = 1" dim="[q] = L⁻¹" tone={CAL.p} />
        </>
      )}
    </Lienzo>
  );
}

function UnidadesFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un kilómetro son 1000 metros y una hora son 3600 segundos">
      {[
        { y: 50, a: "1 km", b: "1000 m", color: CAL.f },
        { y: 132, a: "1 h", b: "3600 s", color: CAL.g },
      ].map((f) => (
        <g key={f.a}>
          <rect x={90} y={f.y} width={300} height={24} rx={4} fill={f.color} fillOpacity={0.16} stroke={f.color} strokeWidth={1.6} />
          {Array.from({ length: 9 }, (_, k) => (
            <line key={k} x1={120 + k * 30} y1={f.y} x2={120 + k * 30} y2={f.y + 9} stroke={f.color} strokeWidth={1.2} />
          ))}
          <T x={78} y={f.y + 19} size={19} bold anchor="end" color={f.color}>{f.a}</T>
          <T x={402} y={f.y + 19} size={19} bold anchor="start" color={f.color}>{f.b}</T>
        </g>
      ))}
      {beat >= 1 && (
        <>
          <rect x={90} y={214} width={300} height={66} rx={10} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.6} />
          <T x={240} y={242} size={19} bold color={CAL.ok}>1 km/h = 1000 m / 3600 s</T>
          <T x={240} y={268} size={19} color={CAL.ok}>72 km/h = 20 m/s</T>
        </>
      )}
    </Lienzo>
  );
}

function RetoFigure({ barras, solved, onChange }: { barras: Dim; solved: boolean; onChange: (d: Dim) => void }) {
  return (
    <Lienzo label="Reto: igualar los exponentes de los dos miembros de la ley de la gravitación" interactive>
      <Exponentes
        grupos={[
          { nombre: "F", dim: R1.fuerza, color: CAL.f },
          { nombre: "G m₁m₂ / r²", dim: barras, color: solved ? CAL.ok : CAL.p, onChange },
        ]}
      />
      <T x={352} y={52} size={17} color={solved ? CAL.ok : CAL.ink}>{`[G] = ${dimTexto(dimG(barras))}`}</T>
    </Lienzo>
  );
}

export default function A01Dimensiones() {
  const [state, setState] = useNotebookState("myt1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.barras) : null;
  return (
    <Leccion
      id="myt1-01"
      title="Magnitudes, dimensiones y unidades"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dimensiones de una magnitud",
          eyebrow: "todo sale de longitud, masa y tiempo",
          textos: [
            <>
              <p>En mecánica bastan tres magnitudes fundamentales: longitud (L), masa (M) y tiempo (T). Las demás son <strong>derivadas</strong>, y su definición da sus dimensiones:</p>
              <Formula tex={String.raw`[v] = \frac{[x]}{[t]} = L\,T^{-1}`} />
            </>,
            <>
              <p>La <strong>ecuación de dimensiones</strong> se escribe con corchetes. De cada ley se saca la siguiente:</p>
              <Formula tex={String.raw`[a] = L\,T^{-2} \qquad [F] = [m][a] = L\,M\,T^{-2}`} />
              <Note tone="blue">Las constantes numéricas, como 1/2 o π, no tienen dimensiones.</Note>
            </>,
          ],
          figura: (beat) => <MagnitudesFigure beat={beat} />,
        },
        {
          titulo: "Homogeneidad",
          eyebrow: "solo se suma lo que es del mismo tipo",
          textos: [
            <>
              <p>En una ecuación física, <strong>todos los sumandos de los dos miembros tienen las mismas dimensiones</strong>. Así se detectan errores y se averiguan las dimensiones de una constante.</p>
              <Formula tex={String.raw`x = x_0 + v_0 t + \tfrac12 a t^2`} />
            </>,
            <>
              <p>El argumento de una exponencial, un logaritmo, un seno o un coseno <strong>no tiene dimensiones</strong>. Por ejemplo, en</p>
              <Formula tex={String.raw`v = p\,e^{-qs} \;\Rightarrow\; [q][s] = 1`} />
              <p>y p tiene las dimensiones de v, porque la exponencial es un número.</p>
            </>,
          ],
          figura: (beat) => <HomogeneaFigure beat={beat} />,
        },
        {
          titulo: "Cambio de unidades",
          eyebrow: "se sustituye cada unidad por su valor",
          textos: [
            <>
              <p>En el SI, longitud en metros, masa en kilogramos y tiempo en segundos. Para cambiar de unidad, se escribe cada una en función de la otra y se simplifica.</p>
            </>,
            <>
              <p>En una ecuación se cambian las <strong>variables</strong>. Si X está en km y t′ en h, entonces x = 1000 X y t = 3600 t′, y se sustituye:</p>
              <Formula tex={String.raw`x = f(t) \;\Rightarrow\; X = \frac{f(3600\,t')}{1000}`} />
              <Note tone="red">Error frecuente: multiplicar al revés. Una hora tiene más segundos que horas, así que t es el número grande.</Note>
            </>,
          ],
          figura: (beat) => <UnidadesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: dimensiones de una constante",
        lead: <>Se da una ley con constantes, por ejemplo <M tex="v^2 + Ax^2 = B\ln C" />, y se piden las dimensiones de cada una.</>,
        caption: "Es el primer apartado de muchas cuestiones de cinemática.",
        steps: [
          { tex: String.raw`[v^2] = L^2T^{-2}`, reason: "Se busca un sumando sin constantes: da las dimensiones que deben tener todos los demás." },
          { tex: String.raw`[A][x]^2 = L^2T^{-2} \Rightarrow [A] = T^{-2}`, reason: "Se iguala cada sumando a esas dimensiones y se despeja la constante." },
          { tex: String.raw`[C] = 1`, reason: "Lo que va dentro de un logaritmo, una exponencial o un seno no tiene dimensiones." },
          { tex: String.raw`[B] = L^2T^{-2}`, reason: "El logaritmo es un número: B lleva todas las dimensiones del segundo miembro." },
        ],
      }}
      reto={{
        titulo: "Reto: las dimensiones de G",
        lead: <>La ley de la gravitación es <M tex="F = G\,\dfrac{m_1 m_2}{r^2}" />. Haz homogénea la ecuación: lleva las barras del segundo miembro hasta las de la fuerza.</>,
        caption: "Arrastra la punta de cada barra morada. Lo que cambias son los exponentes que aporta G.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure barras={state.barras} solved={result?.ok === true} onChange={(barras) => setState({ barras, checked: false })} />,
      }}
    />
  );
}
