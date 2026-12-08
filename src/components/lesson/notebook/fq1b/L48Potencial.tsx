"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 11 Trabajo, energía y potencia · 3. Fuerzas conservativas y energía potencial. */

/** Reto (g = 10 m/s²): lanzador de muelle vertical, k = 2000 N/m, bola de 0,5 kg. Compresión para que suba 2 m
 *  (medidos desde la posición comprimida): ½·k·x² = m·g·h → x = 0,1 m. */
export const K = 2000;
export const MASS = 0.5;
export const G = 10;
export const TARGET_H = 2;
export const X_MAX = 0.2;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && s.x >= 0 && s.x <= X_MAX && Math.abs(s.x * 100 - Math.round(s.x * 100)) < 1e-9;
  return { x: ok ? (s.x as number) : 0, checked: s.checked === true };
};

export const elasticEnergy = (x: number) => Math.round(0.5 * K * x * x * 1e9) / 1e9;
export const launchHeight = (x: number) => Math.round((elasticEnergy(x) / (MASS * G)) * 1e9) / 1e9;

export function checkLauncher(x: number) {
  const h = launchHeight(x);
  if (h === TARGET_H) return { ok: true, message: "Conseguido: ½ · 2000 · 0,1² = 10 J de energía elástica = 0,5 · 10 · 2 J de potencial en lo alto." };
  return { ok: false, message: `Con ${num(x)} m de compresión el muelle guarda ${num(elasticEnergy(x), 1)} J y la bola sube ${num(h, 2)} m. ${h < TARGET_H ? "Comprime más." : "Te has pasado."}` };
}

/** Altura en el reto: 25 px por metro desde el suelo (y = 270). */
const HY = (h: number) => 270 - h * 25;

export default function L48Potencial() {
  const [state, setState] = useNotebookState("fq1b-48", INITIAL, validate);
  const result = state.checked ? checkLauncher(state.x) : null;
  const solved = result?.ok === true;
  const h = launchHeight(state.x);
  const springTop = 270 - (60 - state.x * 200);
  const coil = Array.from({ length: 8 }, (_, i) => `${i % 2 === 0 ? 180 : 220},${270 - ((i + 1) * (270 - springTop)) / 9}`).join(" ");

  const pages: NotebookPage[] = [
    {
      title: "Fuerzas conservativas",
      beats: 3,
      tutor: {
        say: ["Una fuerza es conservativa si su trabajo entre dos puntos no depende del camino. Entonces se le puede asociar una energía potencial."],
        doubts: [{ id: "cerrado", label: "¿Qué pasa en un camino cerrado?", message: "El trabajo de una fuerza conservativa es cero: subes y bajas, y el peso devuelve lo que quitó." }],
      },
    },
    {
      title: "Energía potencial",
      beats: 2,
      tutor: {
        say: ["La energía potencial es energía guardada por la posición: altura en el caso del peso, deformación en el de un muelle."],
        doubts: [{ id: "cero", label: "¿Dónde está el cero de Ep?", message: "Donde se quiera: solo importan las diferencias de energía potencial." }],
      },
    },
    {
      title: "Carga el lanzador",
      done: solved,
      tutor: {
        say: ["Comprime el muelle del lanzador para que la bola suba justo 2 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La energía elástica del muelle comprimido acaba toda como energía potencial arriba: ½·k·x² = m·g·h." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-48" title="Fuerzas conservativas y energía potencial" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el camino no importa">Fuerzas conservativas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Subir una caja 3 m por la escalera o por una rampa: el peso hace el mismo trabajo, −m·g·3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El peso y la fuerza de un muelle son conservativas: su trabajo solo depende de dónde empiezas y dónde acabas.</p>
                    <Formula tex="W_{\text{cons}} = -\Delta E_p" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El rozamiento no lo es: por la rampa larga se pierde más energía que por un camino corto.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos caminos de igual desnivel">
                    <line x1={40} x2={440} y1={260} y2={260} stroke={C.ink} />
                    <polyline points="80,260 80,220 120,220 120,180 160,180 160,140 200,140 200,100" fill="none" stroke={C.curve} strokeWidth={3} />
                    <line x1={240} y1={260} x2={420} y2={100} stroke={beat >= 2 ? C.derivative : C.curve} strokeWidth={3} />
                    <line x1={60} x2={440} y1={100} y2={100} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={30} y={184} fontSize={12} fill={C.ink}>
                      3 m
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={60} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        W del peso = −m·g·3 por los dos
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={340} y={230} fontSize={12} fill={C.derivative}>
                        más rozamiento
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
              <PageHeading eyebrow="Explicar · altura y deformación">Energía potencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Gravitatoria, cerca de la superficie: crece con la altura sobre el nivel que se tome como cero.</p>
                    <Formula tex="E_p = m g h" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Elástica: crece con el cuadrado de la deformación del muelle.</p>
                    <Formula tex="E_{p,e} = \tfrac12 k x^2" />
                    <Note tone="blue">El doble de compresión guarda cuatro veces más energía.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Libro a cierta altura y muelle comprimido">
                    <line x1={40} x2={440} y1={260} y2={260} stroke={C.ink} />
                    <rect x={100} y={110} width={60} height={20} fill={`${C.secant}44`} stroke={C.ink} />
                    <Arrow x1={80} y1={260} x2={80} y2={130} color={C.curve} label="h" width={2} />
                    <text x={130} y={100} textAnchor="middle" fontSize={13} fill={C.curve}>
                      m·g·h
                    </text>
                    {beat >= 1 && (
                      <g>
                        <polyline points="300,260 280,248 320,236 280,224 320,212 300,200" fill="none" stroke={C.derivative} strokeWidth={2.5} />
                        <rect x={270} y={180} width={60} height={20} fill={`${C.derivative}33`} stroke={C.ink} />
                        <line x1={350} x2={350} y1={140} y2={180} stroke={C.derivative} strokeDasharray="3 3" />
                        <text x={358} y={164} fontSize={13} fill={C.derivative}>
                          x
                        </text>
                        <text x={300} y={130} textAnchor="middle" fontSize={13} fill={C.derivative}>
                          ½·k·x²
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Carga el lanzador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un lanzador vertical tiene un muelle de k = 2000 N/m y dispara una bola de 0,5 kg. Comprímelo para que la bola suba justo 2 m (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de compresión. La línea discontinua marca hasta dónde sube la bola.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: compresión del muelle para que la bola suba 2 metros">
                  <line x1={120} x2={300} y1={270} y2={270} stroke={C.ink} strokeWidth={2} />
                  <polyline points={`200,270 ${coil} 200,${springTop}`} fill="none" stroke={C.derivative} strokeWidth={2.5} />
                  <circle cx={200} cy={springTop - 10} r={10} fill={`${C.curve}55`} stroke={C.curve} />
                  <line x1={240} x2={420} y1={HY(TARGET_H)} y2={HY(TARGET_H)} stroke={C.ink} strokeDasharray="3 4" />
                  <text x={424} y={HY(TARGET_H) + 4} fontSize={12} fill={C.ink}>
                    2 m
                  </text>
                  {h > 0 && <line x1={260} x2={260} y1={270} y2={Math.max(HY(h), 20)} stroke={solved ? C.tangent : C.point} strokeWidth={3} strokeDasharray="6 4" />}
                  {h > 0 && h <= 10 && <circle cx={260} cy={HY(h)} r={6} fill={solved ? C.tangent : C.point} />}
                  <text x={440} y={36} textAnchor="end" fontSize={13} fill={C.ink}>
                    {`Ep elástica ${plainRelation(elasticEnergy(state.x))} J`}
                  </text>
                  <Scale x0={150} y={300} width={200} min={0} max={X_MAX} step={0.01} value={state.x} label="compresión" unit="m" color={C.point} onChange={(v) => setState((s) => { const x = Math.round(v * 100) / 100; return s.x === x ? s : { x, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
