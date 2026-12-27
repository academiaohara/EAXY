"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "./fuerzas";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 5. Contaminación acústica. */

/** Obra que produce 90 dB a 1 m; cada vez que se duplica la distancia, el nivel baja 6 dB. */
export const SOURCE_DB = 90;
export const DROP = 6;
export const TARGET_DB = 72;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= 5;
  return { k: ok ? (s.k as number) : 1, checked: s.checked === true };
};

/** Distancia (m) tras duplicar k veces desde 1 m, y nivel sonoro (dB) a esa distancia. */
export const distance = (k: number) => 2 ** k;
export const level = (k: number) => SOURCE_DB - DROP * k;

export function checkNoise(k: number) {
  const l = level(k);
  if (l === TARGET_DB) return { ok: true, message: "Conseguido: de 1 m a 8 m la distancia se duplica tres veces, y 90 − 6 · 3 = 72 dB." };
  return { ok: false, message: `A ${distance(k)} m la distancia se ha duplicado ${k} ${k === 1 ? "vez" : "veces"}: 90 − 6 · ${k} = ${l} dB. Tiene que marcar 72 dB.` };
}

/** Escala de decibelios horizontal de 40 a 130 dB, de x = 56 a x = 416, con la línea base en y. */
const dbX = (db: number) => 56 + ((db - 40) / 90) * 360;

function DbScale({ y, marks, zones }: { y: number; marks: { db: number; label: string; color?: string }[]; zones: boolean }) {
  return (
    <g>
      {zones && (
        <g>
          <rect x={dbX(40)} y={y - 10} width={dbX(55) - dbX(40)} height={20} rx={4} fill={`${C.tangent}28`} />
          <rect x={dbX(55)} y={y - 10} width={dbX(85) - dbX(55)} height={20} fill={`${C.secant}33`} />
          <rect x={dbX(85)} y={y - 10} width={dbX(120) - dbX(85)} height={20} fill={`${C.derivative}38`} />
          <rect x={dbX(120)} y={y - 10} width={dbX(130) - dbX(120)} height={20} rx={4} fill={`${C.derivative}77`} />
        </g>
      )}
      <line x1={dbX(40)} x2={dbX(130)} y1={y} y2={y} stroke={C.ink} strokeWidth={1.8} />
      {[40, 55, 70, 85, 100, 120].map((db) => (
        <g key={db}>
          <line x1={dbX(db)} x2={dbX(db)} y1={y - 6} y2={y + 6} stroke={C.ink} strokeWidth={1.4} />
          <text x={dbX(db)} y={y + 22} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
            {db}
          </text>
        </g>
      ))}
      <text x={dbX(130) + 8} y={y + 4} fontSize={12} fontWeight={600} fill={C.muted}>
        dB
      </text>
      {marks.map((m, i) => {
        const stem = y - 28 - (i % 2) * 32;
        return (
          <g key={m.label}>
            <line x1={dbX(m.db)} x2={dbX(m.db)} y1={y - 10} y2={stem} stroke={m.color ?? C.curve} strokeWidth={1.6} />
            <circle cx={dbX(m.db)} cy={y} r={4} fill={m.color ?? C.curve} />
            <rect x={dbX(m.db) - 42} y={stem - 22} width={84} height={20} rx={6} fill="#fffef7" stroke={`${m.color ?? C.curve}77`} />
            <text x={dbX(m.db)} y={stem - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={m.color ?? C.curve}>
              {m.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Martillo neumático, centrado en (x, y). */
function Source({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-3 10 V25 L0 33 L3 25 V10" fill="#809caf" />
      <rect x={-23} y={-28} width={46} height={7} rx={3} fill="#42637d" />
      <path d="M-13 -23 H13 V-6 L8 0 V12 H-8 V0 L-13 -6 Z" fill="#ffb535" />
      <path d="M-9 -16 H1 M-9 -11 H-1 M-8 6 H8" />
      <path d="M-12 -14 C-31 -8 -13 15 -31 17" fill="none" strokeWidth={3} />
      <path d="M-22 33 H22 M-8 28 l-6 -5 M8 28 l6 -5" fill="none" />
      <path d="M21 -11 q8 11 0 22 M27 -17 q12 17 0 34" fill="none" stroke={C.derivative} />
    </g>
  );
}

const LX = (k: number) => 104 + k * 66;

export default function L44Ruido() {
  const [state, setState] = useNotebookState("fq2-44", INITIAL, validate);
  const result = state.checked ? checkNoise(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ruido y decibelios",
      beats: 2,
      tutor: {
        say: ["El ruido es un sonido no deseado. Su nivel se mide en decibelios con un sonómetro."],
        doubts: [{ id: "log", label: "¿Por qué +10 dB es tanto?", message: "La escala de decibelios es logarítmica: cada 10 dB más, la intensidad se multiplica por 10. De 60 a 80 dB, por 100." }],
      },
    },
    {
      title: "Cómo reducir el ruido",
      beats: 2,
      tutor: {
        say: ["Se puede actuar en la fuente, en el camino del sonido o en quien lo recibe."],
        doubts: [{ id: "auriculares", label: "¿Los auriculares cuentan?", message: "Sí: el volumen alto mantenido muchas horas es una de las causas más comunes de pérdida de audición." }],
      },
    },
    {
      title: "Aléjate de la obra",
      done: solved,
      tutor: {
        say: ["Una obra produce 90 dB a 1 m. Colócate donde el sonómetro marque 72 dB."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay que bajar 18 dB, y cada duplicación de la distancia baja 6 dB." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-44" title="Contaminación acústica" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el sonómetro">Ruido y decibelios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>contaminación acústica</strong> es el exceso de ruido: tráfico, obras, industria, ocio. Se mide en <strong>decibelios (dB)</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A partir de unos 55 dB el ruido molesta; mantenido por encima de 85 dB daña el oído; hacia 120 dB duele.</p>
                    <Note tone="red">Los umbrales son orientativos: cuenta también el tiempo de exposición.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de decibelios con ejemplos y umbrales">
                    <DbScale
                      y={168}
                      zones={beat >= 1}
                      marks={[
                        { db: 60, label: "charla", color: C.secant },
                        { db: 80, label: "tráfico", color: C.curve },
                        { db: 100, label: "discoteca", color: C.derivative },
                        { db: 120, label: "avión", color: C.derivative },
                      ]}
                    />

                    {beat >= 1 && (
                      <g>
                        {/* Leyendas de las 4 bandas sin solape */}
                        <rect x={dbX(40) - 6} y={248} width={84} height={26} rx={7} fill="#f4fbf6" stroke={`${C.tangent}77`} />
                        <text x={dbX(40) + 36} y={265} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                          tranquilo
                        </text>

                        <rect x={dbX(55) + 4} y={210} width={dbX(85) - dbX(55) - 8} height={26} rx={7} fill="#fffef7" stroke={`${C.secant}77`} />
                        <text x={(dbX(55) + dbX(85)) / 2} y={227} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                          molesto
                        </text>

                        <rect x={dbX(85) + 4} y={210} width={dbX(120) - dbX(85) - 8} height={26} rx={7} fill="#fffef7" stroke={`${C.derivative}77`} />
                        <text x={(dbX(85) + dbX(120)) / 2} y={227} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                          daña el oído
                        </text>

                        <rect x={dbX(120) - 20} y={248} width={64} height={26} rx={7} fill="#fdf2f0" stroke={C.derivative} />
                        <text x={dbX(120) + 12} y={265} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                          dolor
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuente, camino y receptor">Cómo reducir el ruido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la <strong>fuente</strong>: motores más silenciosos. En el <strong>camino</strong>: pantallas acústicas, doble cristal. En el <strong>receptor</strong>: tapones, menos volumen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En campo abierto, si la fuente es puntual, cada vez que se <strong>duplica la distancia</strong>, el nivel baja unos 6 dB.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La fuente, una pantalla acústica y el receptor">
                    <text x={240} y={28} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      Tres puntos donde frenar el ruido
                    </text>

                    {/* 1. Fuente */}
                    <Source x={70} y={110} />
                    <text x={70} y={166} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                      1. Fuente
                    </text>
                    <text x={70} y={182} textAnchor="middle" fontSize={11} fill={C.muted}>
                      máquina más silenciosa
                    </text>

                    {/* 2. Camino (pantalla acústica) */}
                    <Arrow x1={112} y1={110} x2={216} y2={110} color={C.derivative} width={2.8} />
                    <rect x={226} y={62} width={22} height={86} rx={4} fill="#e7f5ec" stroke={C.tangent} strokeWidth={1.8} />
                    <text x={237} y={166} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                      2. Camino
                    </text>
                    <text x={237} y={182} textAnchor="middle" fontSize={11} fill={C.muted}>
                      pantalla / aislante
                    </text>

                    {/* Ondas atenuadas tras la pantalla hacia el receptor */}
                    {[282, 312, 342].map((ox, k) => (
                      <path key={k} d={`M${ox},${102 + k * 2} q6,${8 - k * 2} 0,${16 - k * 4}`} fill="none" stroke={C.tangent} strokeWidth={1.5} strokeOpacity={0.8 - k * 0.2} strokeLinecap="round" />
                    ))}

                    {/* 3. Receptor */}
                    <g transform="translate(404 110)" stroke={C.ink} strokeWidth={2}>
                      <path d="M-22 7 V-7 A22 22 0 0 1 22 -7 V7" fill="none" strokeWidth={6} />
                      {[-1, 1].map(side => (
                        <g key={side} transform={`scale(${side} 1)`}>
                          <rect x={12} y={-5} width={16} height={27} rx={7} fill="#f3a83c" />
                          <rect x={9} y={-6} width={7} height={29} rx={3} fill="#415973" />
                        </g>
                      ))}
                    </g>
                    <text x={404} y={166} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      3. Receptor
                    </text>
                    <text x={404} y={182} textAnchor="middle" fontSize={11} fill={C.muted}>
                      orejeras / distancia
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={26} y={204} width={428} height={96} rx={12} fill="#eef5fc" stroke={`${C.curve}55`} />
                        <text x={240} y={224} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                          Cada vez que duplicas la distancia, baja 6 dB
                        </text>
                        <line x1={80} x2={400} y1={264} y2={264} stroke={C.muted} />

                        {/* Arcos de salto ×2 → −6 dB */}
                        <path d="M96,260 Q168,236 236,260" fill="none" stroke={C.derivative} strokeWidth={1.5} />
                        <text x={166} y={244} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                          ×2 → −6 dB
                        </text>
                        <path d="M244,260 Q312,236 380,260" fill="none" stroke={C.derivative} strokeWidth={1.5} />
                        <text x={312} y={244} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                          ×2 → −6 dB
                        </text>

                        {[
                          [96, "1 m · 90 dB"],
                          [240, "2 m · 84 dB"],
                          [384, "4 m · 78 dB"],
                        ].map(([px, txt]) => (
                          <g key={txt as string}>
                            <circle cx={px as number} cy={264} r={4} fill={C.curve} />
                            <text x={px as number} y={286} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                              {txt}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Aléjate de la obra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En este modelo, una máquina produce 90 dB a 1 m. ¿A qué distancia colocarías el sensor para que el sonómetro marque 72 dB?</p>
                <p className="nb-caption">Arrastra el sonómetro por el camino. Cada marca duplica la distancia a la anterior.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia a la obra para medir 72 decibelios">
                  <DbScale y={84} zones marks={[{ db: level(state.k), label: `${level(state.k)} dB`, color: solved ? C.tangent : C.ink }]} />

                  <Source x={44} y={200} />
                  <text x={44} y={248} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                    obra
                  </text>

                  {/* Ondas sonoras atenuándose hacia la derecha */}
                  {[0, 1, 2].map((w) => (
                    <path
                      key={w}
                      d={`M${96 + w * 24},${186 - w * 2} q8,${14 + w * 2} 0,${28 + w * 4}`}
                      fill="none"
                      stroke={C.derivative}
                      strokeOpacity={0.45 - w * 0.12}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                    />
                  ))}

                  {/* Carril de distancias */}
                  <line x1={LX(0)} x2={LX(5)} y1={250} y2={250} stroke={C.muted} strokeWidth={1.6} />
                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <g key={k}>
                      <line x1={LX(k)} x2={LX(k)} y1={244} y2={256} stroke={C.muted} strokeWidth={1.5} />
                      <text x={LX(k)} y={276} textAnchor="middle" fontSize={12} fontWeight={state.k === k ? 700 : 400} fill={state.k === k ? C.ink : C.muted}>
                        {`${distance(k)} m`}
                      </text>
                    </g>
                  ))}
                  <text x={269} y={302} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    Cada marca duplica la distancia anterior (−6 dB)
                  </text>

                  {/* Sonómetro */}
                  <g transform={`translate(${LX(state.k)} 0)`}>
                    <rect x={-5} y={167} width={10} height={18} rx={3} fill="#95aec3" stroke={C.ink} />
                    <circle cy={161} r={11} fill="#294357" stroke={C.ink} strokeWidth={1.5} />
                    <path d="M-6 160 Q-5 155 0 155" fill="none" stroke="#7193ab" strokeWidth={2} strokeLinecap="round" />
                  </g>
                  <line x1={LX(state.k)} x2={LX(state.k)} y1={172} y2={184} stroke={C.ink} strokeWidth={2} />
                  <rect x={LX(state.k) - 22} y={184} width={44} height={46} rx={7} fill={solved ? "#e7f5ec" : "#ffe1a3"} stroke={solved ? C.tangent : C.ink} strokeWidth={1.7} />
                  <rect x={LX(state.k) - 16} y={190} width={32} height={22} rx={3} fill="#eef5fc" stroke={`${C.ink}44`} />
                  <text x={LX(state.k)} y={206} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`${level(state.k)}`}
                  </text>
                  <text x={LX(state.k)} y={223} textAnchor="middle" fontSize={9.5} fill={C.muted}>
                    dB
                  </text>

                  <DraggablePoint
                    hitArea={{ x: LX(state.k) - 23, y: 149, width: 46, height: 83 }}
                    x={LX(state.k)}
                    y={250}
                    label={`Sonómetro a ${distance(state.k)} m de la obra`}
                    color={C.point}
                    step={66}
                    onMove={(mx) => {
                      const k = Math.max(0, Math.min(5, Math.round((mx - LX(0)) / 66)));
                      setState((s) => (s.k === k ? s : { k, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
