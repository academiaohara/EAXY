"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { CotaPx } from "./energia";
import { Linea } from "./escenas";
import { E03_DOUBTS } from "./tema5-dudas";
import { LEVEL, R3, checkR3 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 3. Dilatación de líquidos y termómetros. */

type State = { V: number; checked: boolean };
const INITIAL: State = { V: R3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { V: enRango(s.V, R3.min, R3.max, R3.step) ? s.V : R3.initial, checked: s.checked === true };
};

function MatrazFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un matraz lleno que se calienta: el líquido crece más que el vidrio y rebosa">
      <path d="M96,60 V150 L50,262 Q46,276 60,276 H180 Q194,276 190,262 L144,150 V60 Z" fill={CA.agua} />
      <path d="M96,54 V150 L50,262 Q46,276 60,276 H180 Q194,276 190,262 L144,150 V54" fill="none" stroke={CAL.axis} strokeWidth={2.2} strokeLinejoin="round" />
      <T x={120} y={240} size={19} bold color={CA.frio}>V₀</T>
      <T x={120} y={304} size={18} bold color={CAL.muted}>frío y lleno</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={206} y1={180} x2={262} y2={180} color={CA.cal} width={4} />
          <path d="M334,56 V148 L286,264 Q282,278 296,278 H424 Q438,278 434,264 L386,148 V56 Z" fill={CA.caliente} />
          <path d="M334,54 V148 L286,264 Q282,278 296,278 H424 Q438,278 434,264 L386,148 V54" fill="none" stroke={CAL.axis} strokeWidth={2.2} strokeLinejoin="round" />
          <path d="M334,54 Q360,36 386,54 M388,58 q12,18 8,34 M332,58 q-12,18 -8,34" fill="none" stroke={CA.cal} strokeWidth={3} strokeLinecap="round" />
          <T x={360} y={26} size={18} bold color={CA.cal}>rebosa γ_a V₀ ΔT</T>
          <T x={360} y={306} size={18} bold color={CAL.muted}>caliente</T>
        </>
      )}
    </Lienzo>
  );
}

function CapilarFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Termómetro de líquido: depósito grande y tubo fino">
      <rect x={210} y={30} width={24} height={150} rx={10} fill="#ffffff" stroke={CAL.axis} strokeWidth={2} />
      <rect x={176} y={176} width={92} height={110} rx={22} fill={CA.caliente} stroke={CAL.axis} strokeWidth={2} />
      <rect x={217} y={beat ? 74 : 134} width={10} height={beat ? 106 : 46} fill={CA.cal} />
      <T x={222} y={238} size={20} bold color={CA.cal}>V</T>
      <Linea a={[230, 134]} b={[300, 134]} />
      <T x={306} y={140} size={18} bold anchor="start">T₀</T>
      {beat >= 1 && (
        <>
          <Linea a={[230, 74]} b={[300, 74]} />
          <T x={306} y={80} size={18} bold anchor="start">T₀ + ΔT</T>
          <CotaPx a={[190, 74]} b={[190, 134]} label="Δh" off={[-2, 0]} />
          <T x={98} y={50} size={18} bold color={CAL.p}>sección A</T>
          <Linea a={[140, 44]} b={[214, 44]} color={CAL.p} />
        </>
      )}
    </Lienzo>
  );
}

function GasFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Presión de un gas a volumen constante frente a la temperatura: la recta corta el eje en −273 grados"
      vista={{ xMin: -300, xMax: 140, yMin: -0.16, yMax: 1.7 }}
      xLabel="t (°C)"
      yLabel="p"
      xMarcas={beat ? [{ v: -273, label: "−273" }, { v: 100, label: "100" }] : [{ v: 100, label: "100" }]}
      yMarcas={[]}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[0, 1]} b={[120, 1.44]} color={CAL.f} width={3} />
          <Punto e={e} x={0} y={1} color={CAL.f} />
          <Punto e={e} x={100} y={1.366} color={CAL.f} />
          <Rotulo e={e} x={0} y={1} dx={-12} dy={-8} size={18} bold anchor="end">p₀</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[-273, 0]} b={[0, 1]} color={CAL.f} dashed />
              <Punto e={e} x={-273} y={0} color={CAL.bad} />
              <Rotulo e={e} x={-273} y={0} dx={14} dy={-38} size={19} bold color={CAL.bad} anchor="start">0 K</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const TOPE = 128;
const ALTO = 0.38;

function RetoFigure({ V, solved, onChange }: { V: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const y = TOPE + V * ALTO;
  return (
    <Lienzo label="Reto: volumen del depósito de un termómetro de mercurio" interactive>
      <rect x={192} y={20} width={16} height={TOPE - 16} rx={8} fill="#ffffff" stroke={CAL.axis} strokeWidth={2} />
      <rect x={160} y={TOPE} width={80} height={V * ALTO} rx={8} fill={CA.caliente} stroke={CAL.axis} strokeWidth={2} />
      <rect x={197} y={70} width={6} height={TOPE - 66} fill={CA.cal} />
      <Linea a={[212, 40]} b={[262, 40]} color={CAL.muted} />
      <T x={268} y={46} size={17} bold color={CAL.muted} anchor="start">A = 0,02 mm²</T>
      <T x={268} y={92} size={17} bold color={CAL.muted} anchor="start">γ_a = 1,6 · 10⁻⁴ °C⁻¹</T>
      <Lectura x={300} y={176} w={116} lines={[`V = ${V} mm³`]} tone={solved ? "ok" : "neutral"} />
      <DraggablePoint
        x={200}
        y={q(y)}
        label={`Volumen del depósito: ${V} mm³`}
        color={color}
        step={R3.step * ALTO}
        onMove={(_, my) => {
          const next = Math.min(R3.max, Math.max(R3.min, Math.round((my - TOPE) / ALTO / R3.step) * R3.step));
          if (next !== V) onChange(next);
        }}
      />
    </Lienzo>
  );
}

export default function E03Liquidos() {
  const [state, setState] = useNotebookState("myt5-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.V) : null;
  return (
    <Leccion
      id="myt5-03"
      title="Dilatación de líquidos y termómetros"
      level={LEVEL}
      dudas={E03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dilatación aparente",
          eyebrow: "el recipiente también crece",
          textos: [
            <Fragment key={0}>
              <p>De un líquido solo interesa el volumen:</p>
              <Formula tex={String.raw`V = V_0\,(1 + \gamma\,\Delta T)`} />
              <p>Los líquidos se dilatan bastante más que los sólidos.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Como el recipiente también crece, lo que se ve subir es la diferencia. Es la <strong>dilatación aparente</strong>:</p>
              <Formula tex={String.raw`\gamma_a = \gamma_{\text{líquido}} - \gamma_{\text{recipiente}}`} />
              <Formula tex={String.raw`V_{\text{rebosa}} = \gamma_a\,V_0\,\Delta T`} />
            </Fragment>,
          ],
          figura: (beat) => <MatrazFigure beat={beat} />,
        },
        {
          titulo: "Termómetro de líquido",
          eyebrow: "depósito grande, tubo fino",
          textos: [
            <Fragment key={0}>
              <p>Casi todo el líquido está en un depósito de volumen V. Al calentarse, lo que crece sube por un tubo muy fino, de sección A.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El volumen que entra en el tubo es A Δh. La <strong>sensibilidad</strong> es lo que sube la columna por cada grado:</p>
              <Formula tex={String.raw`S = \frac{\Delta h}{\Delta T} = \frac{\gamma_a\,V}{A}`} />
              <Note tone="blue">Aumenta con más líquido, con un líquido que se dilate más o con un tubo más fino.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CapilarFigure beat={beat} />,
        },
        {
          titulo: "Termómetro de gas",
          eyebrow: "de dónde sale el cero absoluto",
          textos: [
            <Fragment key={0}>
              <p>Un gas encerrado a <strong>volumen constante</strong> aumenta su presión al calentarse, y lo hace en línea recta. Esa presión sirve para medir la temperatura.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Al prolongar la recta, la presión se anula a −273 °C sea cual sea el gas. Ahí está el cero de la escala kelvin, y con ella la relación es una proporción:</p>
              <Formula tex={String.raw`\frac{p}{T} = \frac{p_0}{T_0}`} />
            </Fragment>,
          ],
          figura: (beat) => <GasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un líquido que se calienta",
        lead: <>Un recipiente con líquido cambia de temperatura y se pide lo que rebosa o lo que sube la columna.</>,
        caption: "Del recipiente suele darse α: su volumen interior crece con γ = 3α.",
        steps: [
          { tex: String.raw`\gamma_a = \gamma_l - 3\alpha_r`, reason: "Se resta lo que crece el recipiente. Si no se dilata, se usa solo la del líquido." },
          { tex: String.raw`\Delta V = \gamma_a\,V_0\,\Delta T`, reason: "Volumen que sobresale respecto del recipiente." },
          { tex: String.raw`\Delta h = \frac{\Delta V}{A}`, reason: "En un tubo de sección A, ese volumen ocupa una altura." },
          { tex: String.raw`S = \frac{\Delta h}{\Delta T}`, reason: "Por cada grado, es la sensibilidad del termómetro." },
        ],
      }}
      reto={{
        titulo: "Reto: diseñar un termómetro",
        lead: <>El tubo tiene <strong>0,02 mm²</strong> de sección. Elige el volumen del depósito para que la columna suba <strong>2 mm por cada grado</strong>.</>,
        caption: "Arrastra el fondo del depósito (de 50 en 50 mm³).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure V={state.V} solved={result?.ok === true} onChange={(V) => setState({ V, checked: false })} />,
      }}
    />
  );
}
