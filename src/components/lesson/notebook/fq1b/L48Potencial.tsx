"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { MuelleComprimidoSketch, PelotaEnergiaSketch, ReglaAlturaSketch } from "./tema11-sketches";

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

/** Altura en el reto: 22 px por metro desde la base (y = 246). */
const HY = (h: number) => 246 - h * 22;

export default function L48Potencial() {
  const [state, setState] = useNotebookState("fq1b-48", INITIAL, validate);
  const result = state.checked ? checkLauncher(state.x) : null;
  const solved = result?.ok === true;
  const h = launchHeight(state.x);
  const springTop = 246 - (58 - state.x * 190);
  const coil = Array.from({ length: 8 }, (_, i) => `${i % 2 === 0 ? 156 : 196},${246 - ((i + 1) * (246 - springTop)) / 9}`).join(" ");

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
    <Notebook lessonId="fq1b-48" title="Fuerzas conservativas y energía potencial" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el camino no importa">Fuerzas conservativas</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Solo importa el desnivel Δh
                    </text>
                    <ReglaAlturaSketch x={432} y={42} w={40} />
                    <rect x={28} y={56} width={424} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={54} x2={426} y1={250} y2={250} stroke={C.ink} strokeWidth={1.8} />
                    <line x1={54} x2={426} y1={110} y2={110} stroke={C.muted} strokeDasharray="4 4" />
                    <polyline points="84,250 84,215 120,215 120,180 156,180 156,145 192,145 192,110" fill="none" stroke={C.curve} strokeWidth={3} strokeLinejoin="round" />
                    <line x1={236} y1={250} x2={410} y2={110} stroke={beat >= 2 ? C.derivative : C.curve} strokeWidth={3} strokeLinecap="round" />
                    <text x={44} y={184} fontSize={12} fontWeight={700} fill={C.ink}>
                      3 m
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={116} y={70} width={248} height={24} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={240} y={86} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                          W del peso = −m·g·3 por los dos
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={338} y={226} fontSize={12} fontWeight={700} fill={C.derivative}>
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
              <PageHeading eyebrow="Explicar; altura y deformación">Energía potencial</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Energía almacenada por posición
                    </text>
                    <rect x={28} y={58} width={206} height={232} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <line x1={52} x2={212} y1={250} y2={250} stroke={C.ink} strokeWidth={1.8} />
                    <rect x={110} y={120} width={60} height={20} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.5} />
                    <Arrow x1={88} y1={250} x2={88} y2={140} color={C.curve} label="h" width={2.2} />
                    <text x={140} y={96} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.curve}>
                      {hsub("Ep = m·g·h")}
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={246} y={58} width={206} height={232} rx={12} fill="#fffef7" stroke={`${C.derivative}66`} />
                        <MuelleComprimidoSketch x={422} y={86} w={38} />
                        <line x1={270} x2={428} y1={250} y2={250} stroke={C.ink} strokeWidth={1.8} />
                        <polyline points="334,250 314,238 354,226 314,214 354,202 334,190" fill="none" stroke={C.derivative} strokeWidth={2.5} strokeLinejoin="round" />
                        <rect x={304} y={170} width={60} height={20} rx={3} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={1.5} />
                        <line x1={382} x2={382} y1={134} y2={170} stroke={C.derivative} strokeDasharray="3 3" strokeWidth={1.8} />
                        <text x={392} y={156} fontSize={13} fontWeight={700} fill={C.derivative}>
                          x
                        </text>
                        <text x={334} y={96} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.derivative}>
                          {hsub("Ep,e = ½·k·x²")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Carga el lanzador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un lanzador vertical tiene un muelle de k = 2000 N/m y dispara una bola de 0,5 kg. Comprímelo para que la bola suba justo 2 m (g = 10 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de compresión. La línea discontinua marca hasta dónde sube la bola.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: compresión del muelle para que la bola suba 2 metros">
                  <rect x={14} y={6} width={452} height={260} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={13} width={166} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={107} y={28} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    k = 2000 N/m · m = 0,5 kg
                  </text>
                  <rect x={198} y={13} width={210} height={22} rx={8} fill={solved ? `${C.tangent}22` : "#fffef7"} stroke={solved ? C.tangent : "#d8ccb4"} />
                  <text x={303} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`Ep elástica ${plainRelation(elasticEnergy(state.x))} J · h = ${num(h, 2)} m`}
                  </text>
                  <PelotaEnergiaSketch x={432} y={32} w={38} />
                  <rect x={24} y={42} width={432} height={214} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  {[0, 2, 4, 6, 8].map((hm) => (
                    <g key={hm}>
                      <line x1={240} x2={414} y1={HY(hm)} y2={HY(hm)} stroke={hm === TARGET_H ? C.ink : "#efe8d8"} strokeDasharray={hm === TARGET_H ? "4 4" : undefined} />
                      <text x={420} y={HY(hm) + 3.5} fontSize={10.5} fontWeight={hm === TARGET_H ? 700 : 400} fill={hm === TARGET_H ? C.ink : C.muted}>
                        {`${hm} m`}
                      </text>
                    </g>
                  ))}
                  <line x1={96} x2={252} y1={246} y2={246} stroke={C.ink} strokeWidth={2} />
                  <polyline points={`176,246 ${coil} 176,${springTop}`} fill="none" stroke={C.derivative} strokeWidth={2.6} strokeLinejoin="round" />
                  <circle cx={176} cy={springTop - 10} r={10} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.8} />
                  {h > 0 && <line x1={296} x2={296} y1={246} y2={Math.max(HY(h), 50)} stroke={solved ? C.tangent : C.point} strokeWidth={3} strokeDasharray="6 4" />}
                  {h > 0 && h <= 8.5 && <circle cx={296} cy={HY(h)} r={7} fill={solved ? C.tangent : C.point} stroke="#fffef7" strokeWidth={1.5} />}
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
