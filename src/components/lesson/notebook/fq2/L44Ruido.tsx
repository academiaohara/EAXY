"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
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

/** Escala de decibelios horizontal de 40 a 130 dB, de x = 60 a x = 420, con la línea base en y. */
const dbX = (db: number) => 60 + ((db - 40) / 90) * 360;

function DbScale({ y, marks, zones }: { y: number; marks: { db: number; label: string; color?: string }[]; zones: boolean }) {
  return (
    <g>
      {zones && (
        <>
          <rect x={dbX(55)} y={y - 12} width={dbX(85) - dbX(55)} height={24} fill={`${C.secant}33`} />
          <rect x={dbX(85)} y={y - 12} width={dbX(120) - dbX(85)} height={24} fill={`${C.derivative}44`} />
          <rect x={dbX(120)} y={y - 12} width={dbX(130) - dbX(120)} height={24} fill={`${C.derivative}99`} />
        </>
      )}
      <line x1={dbX(40)} x2={dbX(130)} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
      {[40, 55, 70, 85, 100, 120].map((db) => (
        <g key={db}>
          <line x1={dbX(db)} x2={dbX(db)} y1={y - 5} y2={y + 5} stroke={C.ink} />
          <text x={dbX(db)} y={y + 22} textAnchor="middle" fontSize={11} fill={C.muted}>
            {db}
          </text>
        </g>
      ))}
      <text x={dbX(130) + 8} y={y + 4} fontSize={12} fill={C.muted}>
        dB
      </text>
      {marks.map((m, i) => (
        <g key={m.label}>
          <line x1={dbX(m.db)} x2={dbX(m.db)} y1={y - 12} y2={y - 26 - (i % 2) * 22} stroke={m.color ?? C.curve} />
          <text x={dbX(m.db)} y={y - 30 - (i % 2) * 22} textAnchor="middle" fontSize={12} fill={m.color ?? C.curve}>
            {m.label}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Altavoz de la obra en (x, y). */
function Source({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 20},${y - 12} h14 l20,-18 v60 l-20,-18 h-14 z`} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={1.6} />;
}

const LX = (k: number) => 100 + k * 66;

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
    <Notebook lessonId="fq2-44" title="Contaminación acústica" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el sonómetro">Ruido y decibelios</PageHeading>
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
                      y={190}
                      zones={beat >= 1}
                      marks={[
                        { db: 60, label: "conversación" },
                        { db: 80, label: "tráfico" },
                        { db: 100, label: "discoteca" },
                        { db: 120, label: "avión" },
                      ]}
                    />
                    {beat >= 1 && (
                      <g>
                        <text x={(dbX(55) + dbX(85)) / 2} y={250} textAnchor="middle" fontSize={12} fill={C.secant}>
                          molesto
                        </text>
                        <text x={(dbX(85) + dbX(120)) / 2} y={250} textAnchor="middle" fontSize={12} fill={C.derivative}>
                          daña el oído
                        </text>
                        <text x={dbX(125)} y={270} textAnchor="middle" fontSize={12} fill={C.derivative}>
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
              <PageHeading eyebrow="Explicar · fuente, camino y receptor">Cómo reducir el ruido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la <strong>fuente</strong>: motores más silenciosos. En el <strong>camino</strong>: pantallas acústicas, doble cristal. En el <strong>receptor</strong>: tapones, menos volumen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alejarse también funciona: cada vez que se <strong>duplica la distancia</strong>, el nivel baja unos 6 dB.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La fuente, una pantalla acústica y el receptor">
                    <Source x={70} y={140} />
                    <text x={60} y={200} textAnchor="middle" fontSize={13} fill={C.ink}>
                      fuente
                    </text>
                    <rect x={232} y={80} width={16} height={120} fill={`${C.tangent}55`} stroke={C.tangent} />
                    <text x={240} y={220} textAnchor="middle" fontSize={13} fill={C.ink}>
                      camino
                    </text>
                    <circle cx={410} cy={140} r={14} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <text x={410} y={200} textAnchor="middle" fontSize={13} fill={C.ink}>
                      receptor
                    </text>
                    <Arrow x1={100} y1={140} x2={224} y2={140} color={C.derivative} />
                    {beat >= 1 && (
                      <g>
                        <line x1={70} x2={410} y1={270} y2={270} stroke={C.muted} />
                        {[0, 1, 2].map((i) => (
                          <text key={i} x={[100, 200, 400][i]} y={260} textAnchor="middle" fontSize={12} fill={C.curve}>
                            {["1 m · 90 dB", "2 m · 84 dB", "4 m · 78 dB"][i]}
                          </text>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Aléjate de la obra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una obra produce 90 dB a 1 m. ¿A qué distancia tienes que ponerte para que el sonómetro marque 72 dB?</p>
                <p className="nb-caption">Arrastra el sonómetro por el camino. Cada marca duplica la distancia a la anterior.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia a la obra para medir 72 decibelios">
                  <DbScale y={80} zones marks={[{ db: level(state.k), label: `${level(state.k)} dB`, color: solved ? C.tangent : C.ink }]} />
                  <Source x={50} y={210} />
                  <line x1={LX(0)} x2={LX(5)} y1={250} y2={250} stroke={C.muted} />
                  {[0, 1, 2, 3, 4, 5].map((k) => (
                    <g key={k}>
                      <line x1={LX(k)} x2={LX(k)} y1={244} y2={256} stroke={C.muted} />
                      <text x={LX(k)} y={275} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {`${distance(k)} m`}
                      </text>
                    </g>
                  ))}
                  <rect x={LX(state.k) - 16} y={180} width={32} height={44} rx={5} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={1.6} />
                  <text x={LX(state.k)} y={207} textAnchor="middle" fontSize={11} fill={solved ? C.tangent : C.ink}>
                    {level(state.k)}
                  </text>
                  <DraggablePoint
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
