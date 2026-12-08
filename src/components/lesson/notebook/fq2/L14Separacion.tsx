"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 4. Técnicas de separación de mezclas. */

/** Reto: destilar alcohol (hierve a 78 °C) de una mezcla con agua (100 °C). */
export const ALCOHOL = 78;
export const WATER = 100;
type State = { temp: number; checked: boolean };
const INITIAL: State = { temp: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.temp === "number" && Number.isFinite(s.temp) ? Math.max(40, Math.min(120, Math.round(s.temp / 5) * 5)) : 60;
  return { temp: t, checked: s.checked === true };
};

export function checkDistill(t: number) {
  if (t >= ALCOHOL && t < WATER) return { ok: true, message: `Conseguido: a ${t} °C hierve el alcohol pero no el agua. El vapor de alcohol se enfría en el refrigerante y cae solo, separado.` };
  if (t < ALCOHOL) return { ok: false, message: `A ${t} °C no hierve ninguno de los dos: el alcohol hierve a 78 °C.` };
  return { ok: false, message: `A ${t} °C hierven los dos: el vapor que se recoge vuelve a ser una mezcla de alcohol y agua.` };
}

/** Montaje de destilación: matraz al fuego, refrigerante inclinado y vaso que recoge. */
function Destilacion({ temp, collected }: { temp: number; collected: number }) {
  const boilsA = temp >= ALCOHOL;
  const boilsW = temp >= WATER;
  return (
    <g>
      <circle cx={120} cy={200} r={50} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      <path d="M78,222 A50,50 0 0 0 162,222 Z" fill={`${C.curve}44`} />
      {boilsA && [0, 1, 2].map((i) => <circle key={i} cx={100 + i * 20} cy={214 - i * 4} r={4} fill="#fffef7" stroke={C.curve} />)}
      <rect x={112} y={110} width={16} height={46} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <line x1={128} y1={120} x2={330} y2={200} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      <line x1={128} y1={120} x2={330} y2={200} stroke={C.curve} strokeOpacity={0.35} strokeWidth={22} strokeLinecap="round" />
      {boilsA && <line x1={150} y1={129} x2={150 + 170 * Math.min(1, collected / 30 + 0.3)} y2={129 + 67 * Math.min(1, collected / 30 + 0.3)} stroke={boilsW ? C.point : C.secant} strokeWidth={4} strokeDasharray="6 5" />}
      <path d="M320,214 V280 H400 V214" fill="none" stroke={C.ink} strokeWidth={2} />
      <rect x={321} y={280 - collected} width={78} height={collected} fill={boilsW ? `${C.point}55` : `${C.secant}55`} />
      <rect x={70} y={262} width={100} height={10} rx={3} fill={temp > 40 ? C.derivative : C.muted} />
      <text x={120} y={296} textAnchor="middle" fontSize={13} fill={C.ink}>
        {`${temp} °C`}
      </text>
    </g>
  );
}

export default function L14Separacion() {
  const [state, setState] = useNotebookState("fq2-14", INITIAL, validate);
  const result = state.checked ? checkDistill(state.temp) : null;

  const pages: NotebookPage[] = [
    {
      title: "Filtrar y decantar",
      beats: 2,
      tutor: {
        say: ["Cada técnica aprovecha una propiedad en la que los componentes son distintos."],
        doubts: [{ id: "inmiscible", label: "¿Qué es inmiscible?", message: "Que no se mezcla: el aceite y el agua forman dos capas." }],
      },
    },
    {
      title: "Evaporar y destilar",
      beats: 2,
      tutor: {
        say: ["Para separar algo disuelto se usa el calor."],
        doubts: [{ id: "diferencia", label: "¿Qué diferencia hay?", message: "Al evaporar se pierde el líquido y queda el sólido. Al destilar, el vapor se enfría y el líquido también se recupera." }],
      },
    },
    {
      title: "Imán y cromatografía",
      beats: 2,
      tutor: {
        say: ["Hay técnicas para casos especiales: el imán para metales magnéticos y la cromatografía para tintas."],
        doubts: [{ id: "tinta", label: "¿Por qué se separan los colores?", message: "Cada pigmento avanza por el papel a una velocidad distinta, arrastrado por el disolvente." }],
      },
    },
    {
      title: "Destila el alcohol",
      done: result?.ok === true,
      tutor: {
        say: ["En el matraz hay agua con alcohol. Pon el fuego a una temperatura con la que solo se recoja alcohol."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El alcohol hierve a 78 °C y el agua a 100 °C. Busca una temperatura entre las dos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-14" title="Técnicas de separación de mezclas" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sólidos y líquidos que no se mezclan">Filtrar y decantar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Filtración:</strong> separa un sólido que no se disuelve, como la arena, de un líquido. El papel de filtro retiene el sólido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Decantación:</strong> separa dos líquidos inmiscibles, como agua y aceite. Se deja reposar y se abre la llave del embudo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Embudo de filtración y embudo de decantación">
                    <g opacity={beat >= 0 ? 1 : 0.2}>
                      <path d="M60,80 L180,80 L130,170 V210 H110 V170 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <path d="M80,92 L160,92 L125,150 H115 Z" fill={`${C.secant}88`} />
                      <path d="M90,240 V290 H150 V240" fill="none" stroke={C.ink} strokeWidth={2} />
                      <rect x={91} y={260} width={58} height={30} fill={`${C.curve}44`} />
                      <text x={120} y={70} textAnchor="middle" fontSize={13} fill={C.secant}>
                        arena retenida
                      </text>
                    </g>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <path d="M300,60 Q360,40 420,60 L370,190 V230 H350 V190 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <path d="M312,90 H408 L386,140 H334 Z" fill={`${C.secant}66`} />
                      <path d="M334,140 H386 L370,186 H350 Z" fill={`${C.curve}55`} />
                      <rect x={344} y={200} width={32} height={8} fill={C.ink} />
                      <text x={430} y={110} fontSize={13} fill={C.secant}>
                        aceite
                      </text>
                      <text x={392} y={170} fontSize={13} fill={C.curve}>
                        agua
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · separar con calor">Evaporar y destilar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Evaporación y cristalización:</strong> para la sal disuelta en agua. El agua se evapora y la sal queda en forma de cristales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Destilación:</strong> para líquidos mezclados con distinto punto de ebullición. Hierve antes el de punto más bajo; su vapor se enfría en el refrigerante y se recoge aparte.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Montaje de destilación">
                    <Destilacion temp={beat >= 1 ? 85 : 40} collected={beat >= 1 ? 30 : 0} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · casos especiales">Imán y cromatografía</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Separación magnética:</strong> un imán atrae las limaduras de hierro y las separa de la arena.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cromatografía:</strong> una mancha de tinta en un papel con el borde en agua. Cada colorante sube a una velocidad y se separan.</p>
                    <Note tone="blue">La técnica se elige según la propiedad distinta: tamaño, densidad, punto de ebullición, magnetismo…</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Imán con limaduras y tira de cromatografía">
                    <g opacity={beat >= 0 ? 1 : 0.2}>
                      <path d="M70,80 v60 a40,40 0 0 0 80,0 v-60 h-24 v60 a16,16 0 0 1 -32,0 v-60 z" fill={C.derivative} />
                      {Array.from({ length: 10 }, (_, i) => (
                        <line key={i} x1={78 + (i % 5) * 16} y1={196 + Math.floor(i / 5) * 8} x2={84 + (i % 5) * 16} y2={190 + Math.floor(i / 5) * 8} stroke={C.ink} strokeWidth={2} />
                      ))}
                      <ellipse cx={110} cy={260} rx={60} ry={14} fill={`${C.secant}66`} />
                    </g>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={330} y={50} width={60} height={230} fill="#fffef7" stroke={C.ink} />
                      <rect x={320} y={262} width={80} height={24} fill={`${C.curve}33`} />
                      <circle cx={360} cy={110} r={8} fill={C.point} opacity={0.8} />
                      <circle cx={360} cy={160} r={8} fill={C.curve} opacity={0.8} />
                      <circle cx={360} cy={210} r={8} fill={C.secant} opacity={0.8} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const collected = state.temp >= ALCOHOL ? 30 : 0;
        const TY = (t: number) => 260 - (t - 40) * 2.4;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Destila el alcohol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El alcohol hierve a 78 °C y el agua a 100 °C. Ajusta el fuego para recoger solo alcohol.</p>
                <p className="nb-caption">Arrastra el punto morado del termómetro: la temperatura cambia de 5 en 5 °C.</p>
                <Formula tex={`T = ${state.temp}\\ ^{\\circ}\\text{C}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir la temperatura de destilación">
                  <Destilacion temp={state.temp} collected={collected} />
                  <rect x={436} y={TY(120) - 6} width={14} height={TY(40) - TY(120) + 12} rx={7} fill="#fffef7" stroke={C.ink} />
                  <rect x={440} y={TY(state.temp)} width={6} height={TY(40) - TY(state.temp) + 6} fill={solved ? C.tangent : C.derivative} />
                  {[ALCOHOL, WATER].map((t) => (
                    <g key={t}>
                      <line x1={426} x2={436} y1={TY(t)} y2={TY(t)} stroke={C.ink} />
                      <text x={422} y={TY(t) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                        {t}
                      </text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={443}
                    y={TY(state.temp)}
                    label={`Temperatura del fuego: ${state.temp} grados`}
                    color={solved ? C.tangent : C.point}
                    step={12}
                    onMove={(_, my) => {
                      const t = Math.max(40, Math.min(120, Math.round((40 + (260 - my) / 2.4) / 5) * 5));
                      setState((s) => (s.temp === t ? s : { temp: t, checked: false }));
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
