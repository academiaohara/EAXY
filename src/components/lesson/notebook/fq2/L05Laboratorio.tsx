"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 01 La actividad científica · 5. El laboratorio: instrumentos y seguridad. */

/** Probeta del reto: de 30 a 50 mL, con el fondo del menisco en 42 mL. */
export const LEVEL = 42;
const ML0 = 30;
const ML1 = 50;
const PY = (ml: number) => 270 - (ml - ML0) * 11;

type State = { read: number; checked: boolean };
const INITIAL: State = { read: 47, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.read === "number" && Number.isInteger(s.read) && s.read >= ML0 && s.read <= ML1 ? s.read : 47;
  return { read: r, checked: s.checked === true };
};

export function checkMeniscus(read: number) {
  if (read === LEVEL) return { ok: true, message: "Conseguido: 42 mL. Se lee en la parte baja del menisco, con los ojos a su altura." };
  if (read === LEVEL + 1) return { ok: false, message: "Estás leyendo el borde de arriba, donde el agua sube por el vidrio. Se lee en la parte baja de la curva." };
  return { ok: false, message: `Tu lectura, ${read} mL, está ${Math.abs(read - LEVEL)} divisiones ${read > LEVEL ? "por encima" : "por debajo"} del menisco.` };
}

/** Probeta con su escala y el líquido; el menisco es una curva hacia abajo. */
function Probeta({ x, w, level, ticks }: { x: number; w: number; level: number; ticks: boolean }) {
  const top = PY(level);
  return (
    <g>
      {/* El punto medio de la curva coincide con la división leída. */}
      <path d={`M${x},${top - 11} Q${x + w / 2},${top + 11} ${x + w},${top - 11} V270 H${x} Z`} fill={`${C.curve}44`} />
      <path d={`M${x},${top - 11} Q${x + w / 2},${top + 11} ${x + w},${top - 11}`} fill="none" stroke={C.curve} strokeWidth={2} />
      <path d={`M${x},40 V272 H${x + w} V40`} fill="none" stroke={C.ink} strokeWidth={2.4} />
      <path d={`M${x - 16},272 h${w + 32}`} stroke={C.ink} strokeWidth={4} />
      {ticks &&
        Array.from({ length: ML1 - ML0 + 1 }, (_, i) => {
          const ml = ML0 + i;
          const big = ml % 5 === 0;
          return (
            <g key={ml}>
              <line x1={x + w} x2={x + w - (big ? 18 : 9)} y1={PY(ml)} y2={PY(ml)} stroke={C.ink} strokeWidth={big ? 1.4 : 0.8} />
              {big && (
                <text x={x + w + 8} y={PY(ml) + 4} fontSize={12} fill={C.muted}>
                  {ml}
                </text>
              )}
            </g>
          );
        })}
    </g>
  );
}

export default function L05Laboratorio() {
  const [state, setState] = useNotebookState("fq2-05", INITIAL, validate);
  const result = state.checked ? checkMeniscus(state.read) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cada magnitud, su instrumento",
      beats: 3,
      tutor: {
        say: ["Cada instrumento mide una magnitud: la probeta, volúmenes; la balanza, masas; el termómetro, temperaturas."],
        doubts: [{ id: "vaso", label: "¿Y el vaso de precipitados?", message: "Sirve para mezclar y calentar; sus marcas son orientativas, no para medir con precisión." }],
      },
    },
    {
      title: "Resolución",
      beats: 2,
      tutor: {
        say: ["La resolución es la división más pequeña que distingue un instrumento."],
        doubts: [{ id: "elegir", label: "¿Cómo elijo el instrumento?", message: "Uno cuya resolución sea igual o menor que el error que puedes admitir." }],
      },
    },
    {
      title: "Leer y pesar bien",
      beats: 2,
      tutor: {
        say: ["Una lectura bien hecha: los ojos a la altura del líquido y la balanza tarada."],
        doubts: [{ id: "paralaje", label: "¿Qué es el paralaje?", message: "El error de mirar una escala de lado: la marca parece estar en otro sitio. Se evita mirando de frente." }],
      },
    },
    {
      title: "Normas de seguridad",
      beats: 2,
      tutor: {
        say: ["En el laboratorio, primero la seguridad: bata, gafas y leer las etiquetas."],
        doubts: [{ id: "oler", label: "¿Cómo se huele un producto?", message: "Nunca acercando la nariz: si hace falta, se abanican los vapores con la mano, con cuidado." }],
      },
    },
    {
      title: "Lee el menisco",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca la línea de lectura donde se lee el volumen de la probeta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El agua sube un poco por el vidrio y forma una curva: se lee en su parte más baja." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-05" title="El laboratorio: instrumentos y seguridad" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el instrumento adecuado">Cada magnitud, su instrumento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Volumen:</strong> la probeta, o la pipeta si hace falta más precisión.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Masa:</strong> la balanza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Temperatura:</strong> el termómetro. Para la longitud, regla o calibre; para el tiempo, cronómetro.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Probeta, balanza y termómetro">
                    <g opacity={beat >= 0 ? 1 : 0.2}>
                      <path d="M70 115 Q90 125 110 115 V240 H70 Z" fill={`${C.curve}33`} />
                      {Array.from({ length: 16 }, (_, i) => (
                        <path key={i} d={`M110 ${72 + 10 * i} h${i % 5 ? -7 : -15}`} stroke={C.ink} strokeWidth={1.4} />
                      ))}
                      <path d="M64 54 L70 60 H110 L114 55" stroke={C.ink} strokeWidth={2} fill="none" />
                      <path d="M70,60 V240 H110 V60" fill="none" stroke={C.ink} strokeWidth={2.2} />
                      <path d="M58,240 h64" stroke={C.ink} strokeWidth={4} />
                      <text x={90} y={272} textAnchor="middle" fontSize={14} fill={C.curve}>
                        probeta
                      </text>
                    </g>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={180} y={200} width={120} height={40} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <rect x={200} y={208} width={50} height={22} fill={`${C.tangent}33`} stroke={C.tangent} />
                      <text x={225} y={224} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        150 g
                      </text>
                      <rect x={196} y={190} width={88} height={10} rx={3} fill={C.muted} />
                      <path d="M214 190 V157 Q214 150 232 147 V137 H248 V147 Q266 150 266 157 V190 Z" fill={`${C.tangent}33`} stroke={C.ink} strokeWidth={2} />
                      <rect x={228} y={130} width={24} height={9} rx={3} fill={C.ink} />
                      <circle cx={275} cy={220} r={7} fill={C.tangent} />
                      <text x={240} y={272} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        balanza
                      </text>
                    </g>
                    <g opacity={beat >= 2 ? 1 : 0.2}>
                      <rect x={384} y={60} width={16} height={160} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <rect x={388} y={130} width={8} height={90} fill={C.derivative} />
                      {Array.from({ length: 13 }, (_, i) => (
                        <path key={i} d={`M404 ${78 + i * 10} h${i % 3 ? 6 : 13}`} stroke={C.ink} strokeWidth={1.5} />
                      ))}
                      <circle cx={392} cy={226} r={14} fill={C.derivative} stroke={C.ink} strokeWidth={2} />
                      <text x={392} y={272} textAnchor="middle" fontSize={14} fill={C.derivative}>
                        termómetro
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
              <PageHeading eyebrow="Explicar; la división más pequeña">Resolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Esta probeta tiene una raya cada mililitro: su resolución es <strong>1 mL</strong>. Distingue 42 mL de 43 mL.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si quieres medir 50 mL con un error de 2 mL como mucho, la probeta sirve: 1 mL es menor que 2 mL.</p>
                    <Note tone="blue">Un vaso de precipitados con marcas cada 50 mL no serviría.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Probeta graduada de mililitro en mililitro">
                    <Probeta x={190} w={70} level={LEVEL} ticks />
                    {beat >= 1 && (
                      <>
                        <line x1={270} x2={330} y1={PY(42)} y2={PY(42)} stroke={C.secant} strokeWidth={1.6} />
                        <line x1={270} x2={330} y1={PY(43)} y2={PY(43)} stroke={C.secant} strokeWidth={1.6} />
                        <text x={336} y={PY(42.5) + 5} fontSize={14} fill={C.secant}>
                          1 mL
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; evitar errores de lectura">Leer y pesar bien</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una probeta, el agua sube un poco por el vidrio y forma una curva, el <strong>menisco</strong>. Se lee en su parte más baja, con los ojos a la misma altura.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Antes de pesar se <strong>tara</strong> la balanza: se pone a cero con el vaso encima. Si no, se resta su masa.</p>
                    <Formula tex="195\ \text{g} - 45\ \text{g} = 150\ \text{g de agua}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Menisco de una probeta visto a la altura de los ojos">
                    <Probeta x={150} w={90} level={LEVEL} ticks />
                    <g transform={`translate(0 ${PY(LEVEL) - 160})`}>
                      <ellipse cx={360} cy={160} rx={22} ry={13} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                      <circle cx={354} cy={160} r={6} fill={C.ink} />
                    </g>
                    <line x1={195} x2={340} y1={PY(LEVEL)} y2={PY(LEVEL)} stroke={C.tangent} strokeWidth={1.6} strokeDasharray="5 4" />
                    <circle cx={195} cy={PY(LEVEL)} r={3} fill={C.tangent} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; primero, la seguridad">Normas de seguridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Bata y gafas; el pelo recogido. No se prueban ni se huelen los productos, y no se come ni se bebe en el laboratorio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se leen las etiquetas y sus <strong>pictogramas</strong>. Al calentar, el tubo apunta a un lugar seguro. Ante cualquier accidente, se avisa al profesor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pictogramas de peligro: inflamable e irritante">
                    {[
                      { x: 150, t: "inflamable", at: 1 },
                      { x: 330, t: "irritante", at: 1 },
                    ].map((p, i) => (
                      <g key={p.t} opacity={beat >= p.at ? 1 : 0.2}>
                        <rect x={p.x - 50} y={90} width={100} height={100} transform={`rotate(45 ${p.x} 140)`} fill="#fffef7" stroke={C.derivative} strokeWidth={5} />
                        {i === 0 ? (
                          <path d={`M${p.x},110 q26,30 8,56 q-8,10 -16,0 q-18,-26 8,-56 z`} fill={C.ink} />
                        ) : (
                          <>
                            <rect x={p.x - 5} y={108} width={10} height={40} rx={3} fill={C.ink} />
                            <circle cx={p.x} cy={164} r={6} fill={C.ink} />
                          </>
                        )}
                        <text x={p.x} y={240} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          {p.t}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lee el menisco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Qué volumen de agua hay en la probeta? Lleva la línea de lectura a su sitio.</p>
                <p className="nb-caption">Arrastra el punto morado: la línea salta de raya en raya, de mililitro en mililitro.</p>
                <Formula tex={`V = ${state.read}\\ \\text{mL}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: leer el volumen en una probeta">
                  <Probeta x={170} w={110} level={LEVEL} ticks />
                  <line x1={130} x2={320} y1={PY(state.read)} y2={PY(state.read)} stroke={solved ? C.tangent : C.point} strokeWidth={2} strokeDasharray="6 4" />
                  <DraggablePoint
                    x={120}
                    y={PY(state.read)}
                    label={`Línea de lectura en ${state.read} mL`}
                    color={solved ? C.tangent : C.point}
                    step={11}
                    onMove={(_, my) => {
                      const r = Math.max(ML0, Math.min(ML1, Math.round(ML0 + (270 - my) / 11)));
                      setState((s) => (s.read === r ? s : { read: r, checked: false }));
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
