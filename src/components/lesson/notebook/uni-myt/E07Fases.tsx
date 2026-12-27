"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CA, Cuerpo, Hielo, Termometro, Vaso } from "./calor";
import { FlechaPx, Lienzo, T } from "./dibujo";
import { E07_DOUBTS } from "./tema5-dudas";
import { LEVEL, R7, checkR7, type Tramos } from "./tema5";

/** Mecánica y Termodinámica · Tema 5 · 7. Cambios de fase. */

type State = { q: Tramos; checked: boolean };
const INITIAL: State = { q: R7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.q) && s.q.length === 3 && s.q.every((v, k, a) => enRango(v, R7.min, R7.max) && (k === 0 || v >= a[k - 1]!));
  return { q: ok ? s.q! : R7.initial, checked: s.checked === true };
};

function FasesFigure({ beat }: { beat: number }) {
  const F = [
    { x: 24, t: "sólido", fill: "#e0f2fe", color: CA.hielo },
    { x: 184, t: "líquido", fill: CA.agua, color: CA.frio },
    { x: 344, t: "gas", fill: "#f1f5f9", color: CAL.axis },
  ];
  return (
    <Lienzo label="Cambios de fase entre sólido, líquido y gas">
      {F.map((f) => (
        <Cuerpo key={f.t} x={f.x} y={138} w={112} h={54} fill={f.fill} color={f.color}>{f.t}</Cuerpo>
      ))}
      {[80, 240].map((x) => (
        <g key={x}>
          <FlechaPx x1={x + 14} y1={122} x2={x + 146} y2={122} color={CA.cal} width={3} />
          {beat >= 1 && <FlechaPx x1={x + 146} y1={208} x2={x + 14} y2={208} color={CA.frio} width={3} />}
        </g>
      ))}
      <T x={160} y={108} size={18} bold color={CA.cal}>fusión</T>
      <T x={320} y={108} size={18} bold color={CA.cal}>vaporización</T>
      <path d="M80,134 V60 H400" fill="none" stroke={CA.cal} strokeWidth={3} />
      <FlechaPx x1={400} y1={58} x2={400} y2={134} color={CA.cal} width={3} />
      <T x={240} y={48} size={18} bold color={CA.cal}>sublimación</T>
      <T x={440} y={100} size={18} bold color={CA.cal}>Q {">"} 0</T>
      {beat >= 1 && (
        <>
          <T x={160} y={234} size={18} bold color={CA.frio}>solidificación</T>
          <T x={320} y={234} size={18} bold color={CA.frio}>condensación</T>
          <path d="M400,196 V270 H80" fill="none" stroke={CA.frio} strokeWidth={3} />
          <FlechaPx x1={80} y1={272} x2={80} y2={196} color={CA.frio} width={3} />
          <T x={240} y={296} size={18} bold color={CA.frio}>sublimación inversa</T>
          <T x={440} y={240} size={18} bold color={CA.frio}>Q {"<"} 0</T>
        </>
      )}
    </Lienzo>
  );
}

function LatenteFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El hielo se funde a cero grados: el calor cambia la fase, no la temperatura">
      <Vaso x={70} y={90} w={150} h={150} nivel={beat ? 0.62 : 0.24} />
      {(beat ? [[104, 160]] : [[104, 184], [150, 180], [190, 190], [128, 148], [172, 146]]).map(([x, y], k) => (
        <Hielo key={k} p={[x!, y!]} s={beat ? 30 : 34} />
      ))}
      <Termometro x={270} y={70} h={150} nivel={0.4} r={11} />
      <T x={288} y={166} size={20} bold color={CA.cal} anchor="start">0 °C</T>
      <FlechaPx x1={145} y1={300} x2={145} y2={252} color={CA.cal} width={5} />
      <T x={162} y={292} size={20} bold color={CA.cal} anchor="start">Q</T>
      <T x={400} y={112} size={18} bold color={CAL.muted}>{beat ? "casi todo agua" : "casi todo hielo"}</T>
    </Lienzo>
  );
}

function CurvaFigure({ beat }: { beat: number }) {
  // Anchos no a escala: la vaporización real es 6,7 veces más larga que la fusión.
  const P = [[0, -30], [1, 0], [3.4, 0], [5.4, 100], [9.2, 100], [10, 130]] as const;
  const tr = ["hielo", "se funde", "agua", "hierve", "vapor"];
  const pos = [[0.75, -34], [2.2, 14], [5.05, 48], [7.3, 114], [10.1, 78]] as const;
  return (
    <Grafica label="Curva de calentamiento del agua, del hielo al vapor" vista={{ xMin: -0.6, xMax: 11, yMin: -46, yMax: 150 }} xLabel="Q" yLabel="°C" xMarcas={[]} yMarcas={[{ v: 100, label: "100" }]}>
      {(e) => (
        <>
          {P.slice(1).map((p, k) => (
            <Segmento key={k} e={e} a={[P[k]![0], P[k]![1]]} b={[p[0], p[1]]} color={beat >= 1 && k % 2 ? CAL.bad : CAL.f} width={3.2} />
          ))}
          {tr.map((t, k) => (
            <Rotulo key={t} e={e} x={pos[k]![0]} y={pos[k]![1]} size={18} bold color={k % 2 ? CAL.bad : CAL.f} anchor={k === 0 || k === 2 ? "start" : "middle"}>{t}</Rotulo>
          ))}
          {beat >= 1 && <Rotulo e={e} x={3.1} y={-24} size={18} bold color={CAL.bad}>m L_F</Rotulo>}
          {beat >= 1 && <Rotulo e={e} x={7.3} y={76} size={18} bold color={CAL.bad}>m L_V</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

const ALTURAS = [0, 0, R7.t1] as const;
const NOMBRES = ["Fin del calentamiento del hielo", "Fin de la fusión", "Llegada a 50 °C"] as const;

function RetoFigure({ q: tramos, solved, onChange }: { q: Tramos; solved: boolean; onChange: (v: Tramos) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const P = [[0, R7.t0], ...tramos.map((x, k) => [x, ALTURAS[k]!])] as [number, number][];
  return (
    <Grafica
      label="Reto: curva de calentamiento de 100 gramos de hielo"
      vista={{ xMin: -1.4, xMax: 21.6, yMin: -56, yMax: 74 }}
      xLabel="kcal"
      yLabel="°C"
      xMarcas={[5, 10, 15, 20].map((v) => ({ v, label: String(v) }))}
      yMarcas={[{ v: R7.t0, label: "−40" }, { v: R7.t1, label: "50" }]}
      interactive
      overlay={(e) => (
        <>
          <Lectura x={350} y={218} w={110} lines={[`total: ${tramos[2]} kcal`]} tone={solved ? "ok" : "neutral"} />
          {tramos.map((x, k) => (
            <DraggablePoint
              key={k}
              x={Math.round(e.X(x) * 100) / 100}
              y={Math.round(e.Y(ALTURAS[k]!) * 100) / 100}
              label={`${NOMBRES[k]}: ${x} kcal`}
              color={color}
              step={e.X(1) - e.X(0)}
              onMove={(mx) => {
                const min = k === 0 ? R7.min : tramos[k - 1]!;
                const max = k === 2 ? R7.max : tramos[k + 1]!;
                const next = Math.min(max, Math.max(min, Math.round(e.unX(mx))));
                if (next === x) return;
                const t: Tramos = [...tramos];
                t[k] = next;
                onChange(t);
              }}
            />
          ))}
        </>
      )}
    >
      {(e) => (
        <>
          <Segmento e={e} a={[0, R7.t1]} b={[21.6, R7.t1]} color={CAL.muted} dashed width={1.4} />
          {P.slice(1).map((p, k) => (
            <Segmento key={k} e={e} a={P[k]!} b={p} color={color} width={3} />
          ))}
          <Punto e={e} x={0} y={R7.t0} color={CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function E07Fases() {
  const [state, setState] = useNotebookState("myt5-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.q) : null;
  return (
    <Leccion
      id="myt5-07"
      title="Cambios de fase"
      level={LEVEL}
      dudas={E07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De una fase a otra",
          eyebrow: "sólido, líquido y gas",
          textos: [
            <Fragment key={0}>
              <p>Al recibir calor, un sólido puede <strong>fundirse</strong> y un líquido, <strong>vaporizarse</strong>. También se puede pasar directamente de sólido a gas.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>Los cambios contrarios <strong>ceden</strong> calor: la misma cantidad, con signo negativo.</p>
              <Note tone="blue">A 1 atm, el agua se funde o se congela a 0 °C y hierve o se condensa a 100 °C.</Note>
            </Fragment>,
          ],
          figura: (beat) => <FasesFigure beat={beat} />,
        },
        {
          titulo: "Calor latente",
          eyebrow: "calor sin subir la temperatura",
          textos: [
            <Fragment key={0}>
              <p>Mientras dura el cambio de fase, la temperatura <strong>no varía</strong>. El calor se emplea en romper los enlaces entre moléculas.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El calor necesario es proporcional a la masa que cambia:</p>
              <Formula tex={String.raw`Q = \pm\,m\,L`} />
              <p>L es el <strong>calor latente</strong>. Para el agua:</p>
              <Formula tex={String.raw`L_F \approx 3{,}34\cdot 10^5\ \mathrm{J/kg} = 80\ \mathrm{kcal/kg}`} />
              <Formula tex={String.raw`L_V \approx 2{,}25\cdot 10^6\ \mathrm{J/kg}`} />
            </Fragment>,
          ],
          figura: (beat) => <LatenteFigure beat={beat} />,
        },
        {
          titulo: "Curva de calentamiento",
          eyebrow: "por tramos",
          textos: [
            <Fragment key={0}>
              <p>Al calentar hielo hasta tener vapor hay cinco tramos. En los inclinados sube la temperatura y en los horizontales cambia la fase.</p>
            </Fragment>,
            <Fragment key={1}>
              <p>El calor total es la suma de todos los tramos:</p>
              <Formula tex={String.raw`Q = m c_h \Delta T_h + m L_F + m c_a \Delta T_a + \dots`} />
              <Note tone="red">El hielo y el agua no tienen el mismo calor específico: el del hielo es la mitad.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CurvaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: calentar con cambio de fase",
        lead: <>Se da una sustancia a una temperatura y se pide el calor, o el tiempo, para llevarla a otra pasando por un cambio de fase.</>,
        caption: "Con una potencia constante, el tiempo de cada tramo es su calor entre P.",
        steps: [
          { tex: String.raw`T_i \to 0\ °\mathrm{C} \to T_f`, reason: "Se escribe el camino y se marca dónde cambia de fase." },
          { tex: String.raw`Q_1 = m\,c_h\,(0 - T_i)`, reason: "Tramo inclinado: con el calor específico de la fase en la que está." },
          { tex: String.raw`Q_2 = m\,L_F`, reason: "Tramo horizontal: solo la masa y el calor latente." },
          { tex: String.raw`Q_3 = m\,c_a\,(T_f - 0)`, reason: "Otro tramo inclinado, ya como líquido." },
          { tex: String.raw`t = \frac{Q_1 + Q_2 + Q_3}{P}`, reason: "Se suma todo. Si hay una resistencia, se divide entre su potencia." },
        ],
      }}
      reto={{
        titulo: "Reto: construir la curva",
        lead: <>Se calientan <strong>100 g</strong> de hielo desde <strong>−40 °C</strong> hasta tener agua a <strong>50 °C</strong>. Coloca el final de cada tramo. Datos en kcal/(kg °C): hielo 0,5; agua 1. Fusión: 80 kcal/kg.</>,
        caption: "Arrastra los tres puntos (de 1 en 1 kcal).",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure q={state.q} solved={result?.ok === true} onChange={(q) => setState({ q, checked: false })} />,
      }}
    />
  );
}
