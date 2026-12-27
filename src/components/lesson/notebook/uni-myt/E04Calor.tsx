"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura, q } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento, Vertical } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Resistencia, Termometro, Vaso } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { E04_DOUBTS } from "./tema5-dudas";
import { LEVEL, R4, checkR4 } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 4. Calor y calor específico. */

type State = { T: number; checked: boolean };
const INITIAL: State = { T: R4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { T: enRango(s.T, R4.min, R4.max, R4.step) ? s.T : R4.initial, checked: s.checked === true };
};

function MasaFigure({ beat }: { beat: number }) {
  const vaso = (x: number, w: number, h: number, nivel: number, t: string, m: string) => (
    <g>
      <Vaso x={x} y={236 - h} w={w} h={h} nivel={0.8} color={beat ? CA.tibia : CA.agua} />
      <Termometro x={x + w / 2} y={52} h={150} nivel={beat ? nivel : 0.24} r={9} />
      <T x={x + w / 2 + 16} y={beat ? 208 - nivel * 150 : 194} size={18} bold color={CA.cal} anchor="start">{beat ? t : "20 °C"}</T>
      <FlechaPx x1={x + w / 2} y1={292} x2={x + w / 2} y2={246} color={CA.cal} width={5} />
      <T x={x + w / 2 + 14} y={284} size={19} bold color={CA.cal} anchor="start">Q</T>
      <T x={x + 26} y={226} size={18} bold color={CAL.ink}>{m}</T>
    </g>
  );
  return (
    <Lienzo label="El mismo calor sube más la temperatura del vaso con menos agua">
      {vaso(36, 140, 80, 0.8, "60 °C", "m")}
      {vaso(280, 150, 110, 0.52, "40 °C", "2m")}
    </Lienzo>
  );
}

function MaterialesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Temperatura de tres kilos de materiales distintos según el calor recibido" vista={{ xMin: -0.5, xMax: 10.6, yMin: -8, yMax: 100 }} xLabel="Q" yLabel="t" xMarcas={[]} yMarcas={[{ v: 15, label: "t₀" }]}>
      {(e) => (
        <>
          <Segmento e={e} a={[0, 15]} b={[3.3, 90]} color={CAL.g} width={3} />
          <Rotulo e={e} x={3.5} y={86} size={18} bold color={CAL.g} anchor="start">cobre</Rotulo>
          <Segmento e={e} a={[0, 15]} b={[7.6, 90]} color={CAL.p} width={3} />
          <Rotulo e={e} x={7.7} y={80} size={18} bold color={CAL.p} anchor="start">aluminio</Rotulo>
          <Segmento e={e} a={[0, 15]} b={[10, 36]} color={CAL.f} width={3} />
          <Rotulo e={e} x={9} y={22} size={18} bold color={CAL.f}>agua</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, 60]} b={[5.6, 60]} color={CAL.muted} dashed />
              <Segmento e={e} a={[1.98, 60]} b={[1.98, 0]} color={CAL.g} dashed />
              <Segmento e={e} a={[4.56, 60]} b={[4.56, 0]} color={CAL.p} dashed />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function PotenciaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una resistencia eléctrica calienta el agua de un recipiente aislado">
      <Vaso x={110} y={90} w={190} h={176} nivel={0.78} color={beat ? CA.tibia : CA.agua} doble />
      <Resistencia x={136} y={222} w={90} top={52} />
      <T x={182} y={38} size={19} bold color={CA.cal}>P</T>
      <Termometro x={270} y={64} h={140} nivel={beat ? 0.76 : 0.4} r={9} />
      <T x={182} y={192} size={18} bold>m, c</T>
      <T x={332} y={184} size={18} bold color={CAL.muted} anchor="start">aislado</T>
      {beat >= 1 && <T x={332} y={122} size={19} bold color={CA.cal} anchor="start">E = P t</T>}
    </Lienzo>
  );
}

function RetoFigure({ T: temp, solved, onChange }: { T: number; solved: boolean; onChange: (v: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: temperatura del aluminio a los 2 minutos"
      vista={{ xMin: -0.25, xMax: 2.9, yMin: -8, yMax: 134 }}
      xLabel="min"
      yLabel="°C"
      xMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]}
      yMarcas={[20, 40, 60, 80, 100, 120].map((v) => ({ v, label: String(v) }))}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={366} y={230} w={92} lines={[`${temp} °C`]} tone={solved ? "ok" : "neutral"} />
          <DraggablePoint
            x={q(e.X(R4.tiempo))}
            y={q(e.Y(temp))}
            label={`Temperatura a los 2 minutos: ${temp} °C`}
            color={color}
            step={e.Y(0) - e.Y(R4.step)}
            onMove={(_, my) => {
              const next = Math.min(R4.max, Math.max(R4.min, Math.round(e.unY(my) / R4.step) * R4.step));
              if (next !== temp) onChange(next);
            }}
          />
        </>
      )}
    >
      {(e) => (
        <>
          <Vertical e={e} x={R4.tiempo} color={CAL.muted} />
          <Segmento e={e} a={[0, R4.t0]} b={[R4.tiempo, temp]} color={color} width={3} />
          <Punto e={e} x={0} y={R4.t0} color={CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function E04Calor() {
  const [state, setState] = useNotebookState("myt5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.T) : null;
  return (
    <Leccion
      id="myt5-04"
      title="Calor y calor específico"
      level={LEVEL}
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Calor no es temperatura",
          eyebrow: "cuánta energía hace falta",
          textos: [
            <Fragment key={0}>
              <p>Con el mismo calor, un vaso con el doble de agua se calienta la mitad. La temperatura dice lo caliente que está un cuerpo; el calor, la energía que ha recibido.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El calor necesario es proporcional a la masa y al salto de temperatura:</p>
              <Formula tex={String.raw`Q = m\,c\,(T_f - T_i)`} />
              <Note tone="blue">Q {">"} 0 si el cuerpo recibe calor y Q {"<"} 0 si lo cede.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MasaFigure beat={beat} />,
        },
        {
          titulo: "Calor específico",
          eyebrow: "cada material, el suyo",
          textos: [
            <Fragment key={0}>
              <p>La constante c es el <strong>calor específico</strong>: el calor que sube un grado un kilo de material. El agua tiene uno de los más altos.</p>
              <Formula tex={String.raw`c_{\text{agua}} = 4186\ \frac{\mathrm{J}}{\mathrm{kg\cdot K}} = 1\ \frac{\mathrm{kcal}}{\mathrm{kg\cdot °C}}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Para la misma subida, el que tiene más calor específico pide más calor. La <strong>capacidad calorífica</strong> es la del cuerpo entero:</p>
              <Formula tex={String.raw`C = m\,c,\quad Q = C\,\Delta T`} />
              <Note tone="red">1 kcal = 4186 J. No mezcles las dos unidades en una cuenta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MaterialesFigure beat={beat} />,
        },
        {
          titulo: "Calentar con una potencia",
          eyebrow: "energía por tiempo",
          textos: [
            <Fragment key={0}>
              <p>Una resistencia, un motor o el rozamiento también pueden dar la energía. Una resistencia entrega siempre la misma en cada segundo: su potencia, P.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Si el recipiente está aislado, toda esa energía calienta el contenido:</p>
              <Formula tex={String.raw`P\,t = m\,c\,\Delta T`} />
              <p>La temperatura sube entonces en línea recta con el tiempo.</p>
            </Fragment>,
          ],
          figura: (beat) => <PotenciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: calentar un cuerpo",
        lead: <>Se da una potencia, un calor o un trabajo que se transforma en calor, y se pide la temperatura final o el tiempo.</>,
        caption: "Solo vale si no hay cambio de fase por el camino.",
        steps: [
          { tex: String.raw`Q = P\,t`, reason: "Se halla la energía que recibe el cuerpo. El tiempo, en segundos." },
          { tex: String.raw`C = m\,c`, reason: "Capacidad calorífica del cuerpo. Si son varios juntos, se suman las de todos." },
          { tex: String.raw`\Delta T = \frac{Q}{C}`, reason: "Lo que sube la temperatura." },
          { tex: String.raw`T_f = T_i + \Delta T`, reason: "Se suma a la inicial." },
        ],
      }}
      reto={{
        titulo: "Reto: la recta del calentamiento",
        lead: <>Un bloque de aluminio de <strong>2 kg</strong> está a <strong>20 °C</strong>. Se calienta con <strong>600 W</strong> durante 2 minutos, sin pérdidas. Coloca su temperatura final. Toma c = 900 J/(kg °C).</>,
        caption: "Arrastra el extremo de la recta (de 10 en 10 °C).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure T={state.T} solved={result?.ok === true} onChange={(T) => setState({ T, checked: false })} />,
      }}
    />
  );
}
