"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 6. Perspectiva caballera. */

/** Reto: caja de 60 × 40 mm de frente y 50 mm de fondo. En caballera, fondo a 45° y reducido a la mitad: 25 mm. */
export const FRONT_W = 60;
export const FRONT_H = 40;
export const DEPTH = 50;

type State = { deg: number; depth: number; checked: boolean };
const INITIAL: State = { deg: 0, depth: 0, checked: false };
const pick = (v: unknown, step: number, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % step === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: pick(s.deg, 15, 90), depth: pick(s.depth, 5, 50), checked: s.checked === true };
};

export function checkCavalier(deg: number, depth: number) {
  const angleOk = deg === 45;
  const depthOk = depth === DEPTH / 2;
  if (angleOk && depthOk) return { ok: true, message: "Conseguido: frente en verdadera magnitud, fondo a 45° y reducido a la mitad, 50 · 0,5 = 25 mm." };
  if (!angleOk && depthOk) return { ok: false, message: `El fondo mide bien, pero va a ${deg}°. El ángulo habitual de la caballera es 45°.` };
  if (depth === DEPTH) return { ok: false, message: "Con los 50 mm completos la caja parece demasiado alargada: en caballera el fondo se reduce a la mitad." };
  return { ok: false, message: `Fondo dibujado: ${depth} mm a ${deg}°. Tiene que ser la mitad de 50 mm, a 45°.` };
}

/** Caja del reto: 2 px por mm, cara frontal con la esquina inferior izquierda en (O.x, O.y). */
const K = 2;
const O = { x: 110, y: 230 };

/** Caja en caballera: cara frontal y trasera, con las aristas ocultas en discontinuo. */
function Box({ deg, depth, color }: { deg: number; depth: number; color: string }) {
  const t = (deg * Math.PI) / 180;
  const dx = depth * K * Math.cos(t);
  const dy = -depth * K * Math.sin(t);
  const w = FRONT_W * K;
  const h = FRONT_H * K;
  const f = [
    [O.x, O.y],
    [O.x + w, O.y],
    [O.x + w, O.y - h],
    [O.x, O.y - h],
  ];
  const b = f.map(([x, y]) => [x + dx, y + dy]);
  return (
    <g>
      <line x1={b[0][0]} y1={b[0][1]} x2={b[1][0]} y2={b[1][1]} stroke={C.muted} strokeDasharray="4 3" />
      <line x1={b[0][0]} y1={b[0][1]} x2={b[3][0]} y2={b[3][1]} stroke={C.muted} strokeDasharray="4 3" />
      <line x1={f[0][0]} y1={f[0][1]} x2={b[0][0]} y2={b[0][1]} stroke={C.muted} strokeDasharray="4 3" />
      <polygon points={[f[3], f[2], b[2], b[3]].map((p) => p.join(",")).join(" ")} fill={`${color}22`} stroke={C.ink} strokeWidth={2} />
      <polygon points={[f[1], b[1], b[2], f[2]].map((p) => p.join(",")).join(" ")} fill={`${color}44`} stroke={C.ink} strokeWidth={2} />
      <polygon points={f.map((p) => p.join(",")).join(" ")} fill={`${color}33`} stroke={C.ink} strokeWidth={2.5} />
    </g>
  );
}

export default function L13Caballera() {
  const [state, setState] = useNotebookState("tec1-13", INITIAL, validate);
  const result = state.checked ? checkCavalier(state.deg, state.depth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La cara frontal no se deforma",
      beats: 2,
      tutor: {
        say: ["La perspectiva dibuja la pieza en volumen, en una sola imagen. La caballera es la más sencilla."],
        doubts: [{ id: "frente", label: "¿Qué cara pongo de frente?", message: "La más complicada, por ejemplo la que tiene agujeros: en la frontal un círculo sigue siendo un círculo." }],
      },
    },
    {
      title: "Fondo a 45° y a la mitad",
      beats: 3,
      tutor: {
        say: ["Las aristas de fondo se dibujan inclinadas, normalmente a 45°, y su medida se reduce a la mitad."],
        doubts: [{ id: "otros", label: "¿Solo se usa 45°?", message: "También 30° o 60°. Lo importante es usar el mismo ángulo en todas las aristas de fondo." }],
      },
    },
    {
      title: "Dibuja la caja",
      done: solved,
      tutor: {
        say: ["Ajusta el ángulo y la longitud de las aristas de fondo para dibujar la caja en caballera."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Coeficiente de reducción 0,5: 50 mm de fondo se dibujan como 25 mm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-13" title="Perspectiva caballera" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · verdadera magnitud de frente">La cara frontal no se deforma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las vistas separan la pieza en dibujos planos. La perspectiva la muestra entera, como se vería.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la caballera, la cara frontal se dibuja con sus medidas y ángulos reales: el agujero del frente sigue siendo una circunferencia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja en caballera con un agujero circular en el frente">
                    <Box deg={45} depth={beat >= 1 ? 25 : 0} color={C.secant} />
                    <circle cx={O.x + FRONT_W} cy={O.y - FRONT_H} r={22} fill="#fff" stroke={C.ink} strokeWidth={2} />
                    {beat >= 1 && (
                      <text x={O.x + FRONT_W} y={O.y + 24} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        frente real
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · coeficiente de reducción 0,5">Fondo a 45° y a la mitad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primero se dibuja la cara frontal en verdadera magnitud.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desde cada esquina salen las aristas de fondo, paralelas y a 45°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se miden a la mitad y se cierra la cara trasera. Las aristas ocultas van en discontinuo.</p>
                    <Note tone="blue">Sin reducir, la caja parecería demasiado alargada.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de una caja en caballera">
                    {beat === 0 && <Box deg={45} depth={0} color={C.secant} />}
                    {beat === 1 && <Box deg={45} depth={0} color={C.secant} />}
                    {beat === 1 &&
                      [
                        [O.x, O.y - FRONT_H * K],
                        [O.x + FRONT_W * K, O.y - FRONT_H * K],
                        [O.x + FRONT_W * K, O.y],
                      ].map(([x, y]) => <line key={`${x}-${y}`} x1={x} y1={y} x2={x + 90} y2={y - 90} stroke={C.derivative} strokeDasharray="5 4" />)}
                    {beat >= 2 && <Box deg={45} depth={25} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja la caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una caja mide 60 × 40 mm de frente y 50 mm de fondo. Ajusta las aristas de fondo para dibujarla en perspectiva caballera.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de ángulo y de fondo dibujado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo y longitud de las aristas de fondo">
                  <Box deg={state.deg} depth={state.depth} color={solved ? C.tangent : C.secant} />
                  <text x={O.x + FRONT_W} y={O.y + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
                    60
                  </text>
                  <text x={O.x - 8} y={O.y - FRONT_H} textAnchor="end" fontSize={11} fill={C.muted}>
                    40
                  </text>
                  <Scale x0={180} y={270} width={180} min={0} max={90} step={15} value={state.deg} label="ángulo del fondo" unit="°" color={C.point} onChange={(v) => setState((s) => (s.deg === v ? s : { ...s, deg: v, checked: false }))} />
                  <Scale x0={180} y={302} width={180} min={0} max={50} step={5} value={state.depth} label="fondo dibujado" unit="mm" color={C.derivative} onChange={(v) => setState((s) => (s.depth === v ? s : { ...s, depth: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
