"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Curve, Dot, Ejes } from "../ejercicios/ejes";
import { plainRelation } from "../format";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Bicicleta } from "./equipo";
import { Pieza, Coche, Cronometro } from "./instrumentos";

/** Física y Química 3.º ESO · 06 El movimiento · 1. Rapidez, velocidad y MRU: repaso. */

/** Reto: un ciclista recorre un tramo de 1,8 km en exactamente 300 s a velocidad constante. */
export const TRAMO = 1800;
export const TIEMPO = 300;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= 1 && s.v <= 10;
  return { v: ok ? (s.v as number) : 4, checked: s.checked === true };
};

/** Tiempo (s) que tarda en recorrer d metros a v m/s. */
export const timeFor = (d: number, v: number) => d / v;

export function checkSection(v: number) {
  const t = timeFor(TRAMO, v);
  if (t === TIEMPO) return { ok: true, message: "Conseguido: a 6 m/s, 1800 / 6 = 300 s. Son 6 · 3,6 = 21,6 km/h." };
  return { ok: false, message: `A ${v} m/s tarda 1800 / ${v} ${plainRelation(t, 1)} s; tiene que tardar 300 s. ${t > TIEMPO ? "Más deprisa." : "Más despacio."}` };
}

const iniciar = (element: SVGElement | null) => { (element as SVGAnimateElement | null)?.beginElement?.(); };

export default function L25MRU() {
  const [race, restart] = useState(0);
  const [state, setState] = useNotebookState("fq3-25", INITIAL, validate);
  const result = state.checked ? checkSection(state.v) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Describir un movimiento",
      beats: 2,
      tutor: {
        say: ["Un cuerpo se mueve si cambia de posición respecto de un sistema de referencia."],
        doubts: [{ id: "vector", label: "¿Rapidez o velocidad?", message: "La rapidez solo dice cuánto; la velocidad dice además en qué dirección y sentido. Es una magnitud vectorial." }],
      },
    },
    {
      title: "El MRU",
      beats: 2,
      tutor: {
        say: ["En el movimiento rectilíneo uniforme, el móvil recorre distancias iguales en tiempos iguales."],
        doubts: [{ id: "unidades", label: "¿Cómo paso de km/h a m/s?", message: "Se divide entre 3,6: 72 km/h son 20 m/s. Al revés, se multiplica." }],
      },
    },
    {
      title: "Cruza el tramo a tiempo",
      done: solved,
      tutor: {
        say: ["Un ciclista tiene que recorrer un tramo de 1,8 km en exactamente 5 minutos, a velocidad constante."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa todo al SI: 1,8 km son 1800 m y 5 min son 300 s. Luego v = d / t." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-25" title="Rapidez, velocidad y MRU: repaso" level="Física y Química; 3.º ESO" pages={pages} onReset={() => {restart(0);setState(INITIAL);}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; trayectoria, distancia y desplazamiento">Describir un movimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>trayectoria</strong> es la línea que recorre el móvil; la <strong>distancia recorrida</strong>, su longitud.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>desplazamiento</strong> va en línea recta del punto de salida al de llegada. Puede ser mucho más corto que la distancia.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trayectoria curva y desplazamiento recto">
                    {/* Sistema de referencia en la esquina inferior izquierda */}
                    <line x1={28} y1={296} x2={28} y2={256} stroke={C.muted} strokeWidth={1.3} />
                    <line x1={28} y1={296} x2={68} y2={296} stroke={C.muted} strokeWidth={1.3} />
                    <circle cx={28} cy={296} r={2.8} fill={C.muted} />
                    <text x={34} y={310} fontSize={11} fill={C.muted}>
                      O (referencia)
                    </text>

                    {/* Banner superior */}
                    <rect x={84} y={16} width={312} height={28} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={240} y={34} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      distancia recorrida ≥ desplazamiento
                    </text>

                    {/* Trayectoria curva */}
                    <path d="M60,240 C92,100 170,231 234,132 S347,39 420,96" fill="none" stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
                    <rect x={94} y={94} width={118} height={24} rx={8} fill="#fffef7" stroke={C.curve} strokeWidth={1.1} />
                    <text x={153} y={110} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                      trayectoria
                    </text>
                    <g pointerEvents="none">
                      <Bicicleta x={162} y={161} w={48} h={36} rotate={-2} />
                    </g>

                    {/* Salida y llegada */}
                    <circle cx={60} cy={240} r={6} fill={C.ink} />
                    <text x={60} y={260} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      A · salida
                    </text>
                    <line x1={420} y1={96} x2={420} y2={66} stroke={C.ink} strokeWidth={1.8} />
                    <polygon points="420,66 440,73 420,80" fill={C.tangent} stroke={C.ink} strokeWidth={1} />
                    <circle cx={420} cy={96} r={5.5} fill={C.ink} />
                    <text x={420} y={118} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      B · llegada
                    </text>

                    {beat >= 1 && <text x={276} y={194} fontSize={14} textAnchor="middle" fill={C.derivative}>desplazamiento</text>}
                    {beat >= 1 && <Arrow x1={66} y1={237} x2={414} y2={99} color={C.derivative} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; velocidad constante">El MRU</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = x_0 + v \cdot t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La gráfica posición–tiempo es una recta. Su pendiente es la velocidad: a 20 m/s, en 30 s recorre 600 m.</p>
                    <Note tone="blue">1 m/s = 3,6 km/h</Note>
                  </Reveal>
                </div>
                <div>
                  <Ejes x0={0} x1={30} y0={0} y1={600} sx={5} sy={100} label="Gráfica posición-tiempo de un MRU a 20 metros por segundo">
                    {(a) => (
                      <>
                        <Curve a={a} f={(t) => 20 * t} from={0} to={30} color={C.curve} />
                        {[0, 10, 20].map((t) => (
                          <Dot key={t} a={a} x={t} y={20 * t} color={C.curve} />
                        ))}
                        <path d={`M${a.X(10)},${a.Y(200)} H${a.X(20)} V${a.Y(400)}`} fill="none" stroke={C.secant} strokeWidth={1.8} strokeDasharray="4 3" />
                        <text x={a.X(15)} y={a.Y(200) + 15} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.secant}>
                          +10 s
                        </text>
                        <text x={a.X(20) + 6} y={a.Y(300)} fontSize={11.5} fontWeight={600} fill={C.secant}>
                          +200 m
                        </text>
                        <text x={a.X(1.5)} y={a.Y(570)} fontSize={12} fill={C.muted}>
                          x (m)
                        </text>
                        <text x={a.X(29)} y={a.Y(24)} textAnchor="end" fontSize={12} fill={C.muted}>
                          t (s)
                        </text>
                        {beat >= 1 && (
                          <>
                            <Dot a={a} x={30} y={600} color={C.tangent} />
                            <text x={a.X(29.5)} y={a.Y(520)} textAnchor="end" fontSize={13} fill={C.tangent}>600 m</text>
                            <rect x={a.X(1.5)} y={a.Y(515)} width={174} height={26} rx={8} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                            <text x={a.X(2.5)} y={a.Y(474)} fontSize={12} fontWeight={600} fill={C.curve}>
                              pendiente = 20 m/s = 72 km/h
                            </text>
                            <g pointerEvents="none">
                              <Coche x={a.X(24)} y={a.Y(115)} w={68} h={46} />
                            </g>
                          </>
                        )}
                      </>
                    )}
                  </Ejes>
                </div>
              </div>
            </>
          );
        const t = timeFor(TRAMO, state.v);
        const carX = 40 + Math.min(1, (state.v * TIEMPO) / TRAMO) * 400;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cruza el tramo a tiempo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ciclista tiene que recorrer un tramo de 1,8 km en exactamente 5 minutos, a velocidad constante. ¿A qué velocidad va?</p>
                <p className="nb-caption">Elige una velocidad y sigue al ciclista durante cinco minutos simulados. El reloj marca el ritmo objetivo. Intenta que ambos lleguen juntos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: velocidad para recorrer 1800 metros en 300 segundos">
                  <rect x={12} y={8} width={456} height={125} rx={14} fill="#eaf4fb" />
                  <path d="M22 65L92 23L146 64L198 39L254 67L342 28L453 66Z" fill="#c5e0dc" />
                  <path d="M22 67H454V113H22Z" fill="#d0dce5" />
                  <path d="M22 89H454" stroke="white" strokeWidth={2} strokeDasharray="9 7" />
                  <path d="M440 20V113" stroke={C.ink} strokeWidth={2} />
                  <path d="M440 19h19v13h-19z" fill={C.derivative} />
                  <text x={428} y={26} textAnchor="end" fill={C.ink} fontSize={14} fontWeight={700}>1800 m</text>
                  <g key={race}>
                    <g transform={`translate(${carX} 0)`}>
                      {race>0 && <animateTransform ref={iniciar} attributeName="transform" type="translate"
                        from="40 0" to={`${carX} 0`} begin="indefinite" dur={`${Math.min(t,TIEMPO)/75}s`} fill="freeze" />}
                      <Bicicleta x={0} y={56} w={64} h={48} />
                    </g>
                    <g transform="translate(440 0)">
                      {race>0 && <animateTransform ref={iniciar} attributeName="transform" type="translate"
                        from="40 0" to="440 0" begin="indefinite" dur="4s" fill="freeze" />}
                      <Cronometro x={0} y={103} w={36} />
                    </g>
                  </g>
                  <text x={26} y={158} fill={C.ink} fontSize={16} fontWeight={700}>{state.v} m/s = {num(state.v*3.6)} km/h</text>
                  <text x={454} y={158} textAnchor="end" fill={solved ? C.tangent : C.ink} fontWeight={700} fontSize={17}>
                    {`Llegada · t ${plainRelation(t,1)} s`}
                  </text>
                  <text x={240} y={187} textAnchor="middle" fill={C.muted} fontSize={15}>
                    {t > TIEMPO ? `A los 300 s faltan ${TRAMO-state.v*TIEMPO} m` : t===TIEMPO ? "Llegan juntos a los 300 s" : `Ventaja · Δt ${plainRelation(TIEMPO-t,1)} s`}
                  </text>
                  {Array.from({length:10},(_,i) => {
                    const v = i+1;
                    const active = v===state.v;
                    return (
                      <Pieza key={v} label={`Pedalear a ${v} m/s`} pressed={active}
                        onPress={() => {restart(n => n+1);setState({v,checked:false});}}>
                        <g transform={`translate(${16+i%5*91} ${205+Math.floor(i/5)*54})`}>
                          <rect width={83} height={46} rx={12} stroke={active ? C.curve : "#b2c7d7"} fill={active ? C.curve : "#f7fbff"} />
                          <text x={41} y={29} textAnchor="middle" fontSize={16} fontWeight={700} fill={active ? "white" : C.ink}>{v} m/s</text>
                        </g>
                      </Pieza>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
