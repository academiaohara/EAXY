"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 2. Disoluciones y concentración. */

/** Reto: 180 g de agua; se añade sal de 5 en 5 g hasta que la disolución tenga un 10 % en masa. */
export const WATER = 180;
type State = { salt: number; checked: boolean };
const INITIAL: State = { salt: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = typeof s.salt === "number" && Number.isFinite(s.salt) ? Math.max(0, Math.min(60, Math.round(s.salt / 5) * 5)) : 0;
  return { salt: v, checked: s.checked === true };
};
export const percent = (salt: number) => (salt / (salt + WATER)) * 100;

export function checkSolution(salt: number) {
  const p = percent(salt);
  if (salt === 20) return { ok: true, message: "Conseguido: 20 g de sal en 200 g de disolución, un 10 % en masa." };
  return {
    ok: false,
    message: `Con ${salt} g de sal la disolución pesa ${salt + WATER} g y tiene un ${decimalNumber(p, 1).plain} % de sal: ${p > 10 ? "demasiada" : "poca"}.`,
  };
}

/** Vaso con agua y granos de sal (o soluto) disueltos o en el fondo. */
function Vaso({ x, salt, liters = 1, color, mound = false }: { x: number; salt: number; liters?: number; color?: string; mound?: boolean }) {
  const h = liters * 150;
  const grains = Math.round(salt * 1.2);
  const grainFill = color ?? "#ffffff";
  const grainStroke = color ? undefined : "#64748b";
  return (
    <g>
      <rect x={x} y={250 - h} width={150} height={h} fill={`${C.curve}33`} />
      <path d={`M${x},${250 - h} q37.5,-3 75,0 t75,0`} fill="none" stroke={`${C.curve}88`} strokeWidth={1.4} />
      {mound && (
        <g>
          <path d={`M${x + 32},249 Q${x + 75},212 ${x + 118},249 Z`} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.3} strokeLinejoin="round" />
          <path d={`M${x + 48},249 Q${x + 75},224 ${x + 102},249`} fill="none" stroke="#ffffff" strokeWidth={1.6} />
          {[
            [42, 244],
            [56, 238],
            [68, 233],
            [80, 234],
            [92, 240],
            [106, 244],
            [24, 245],
            [123, 245],
          ].map(([dx, cy], i) => (
            <rect key={i} x={x + dx} y={cy} width={3.5} height={3.5} fill="#ffffff" stroke="#94a3b8" strokeWidth={0.7} />
          ))}
        </g>
      )}
      {Array.from({ length: grains }, (_, i) => (
        <rect
          key={i}
          x={x + 8 + ((i * 37) % 134)}
          y={246 - ((i * 53) % Math.max(10, h - 10))}
          width={4}
          height={4}
          fill={grainFill}
          stroke={grainStroke}
          strokeWidth={grainStroke ? 0.7 : undefined}
        />
      ))}
      <path d={`M${x},70 V250 H${x + 150} V70`} fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

export default function L12Concentracion() {
  const [state, setState] = useNotebookState("fq2-12", INITIAL, validate);
  const result = state.checked ? checkSolution(state.salt) : null;

  const pages: NotebookPage[] = [
    {
      title: "Soluto y disolvente",
      beats: 2,
      tutor: {
        say: ["Una disolución es una mezcla homogénea: el soluto se reparte en el disolvente."],
        doubts: [{ id: "cual", label: "¿Cuál es el disolvente?", message: "El que está en mayor cantidad. En el agua con sal, el agua; en el aire, el nitrógeno." }],
      },
    },
    {
      title: "Porcentaje en masa",
      beats: 2,
      tutor: {
        say: ["El porcentaje en masa dice cuántos gramos de soluto hay en cada 100 g de disolución."],
        doubts: [{ id: "suma", label: "¿Por qué sumar el agua?", message: "Porque se divide entre la masa de toda la disolución, no solo del disolvente." }],
      },
    },
    {
      title: "Gramos por litro",
      beats: 2,
      tutor: {
        say: ["En gramos por litro se divide la masa de soluto entre el volumen de disolución."],
        doubts: [{ id: "diluir", label: "¿Qué pasa si añado agua?", message: "El soluto es el mismo pero ocupa más volumen: la concentración baja. La disolución se diluye." }],
      },
    },
    {
      title: "Prepara una disolución al 10 %",
      done: result?.ok === true,
      tutor: {
        say: ["Tienes 180 g de agua. Echa la sal justa para que la disolución tenga un 10 % de sal."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si la disolución tiene x gramos de sal, pesa x + 180. Busca la x que sea el 10 % de ese total." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-12" title="Disoluciones y concentración" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; quién disuelve a quién">Soluto y disolvente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una disolución, el <strong>soluto</strong> es lo que se disuelve, normalmente en menor cantidad. El <strong>disolvente</strong>, lo que lo disuelve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al remover, la sal se reparte por toda el agua y ya no se ve: es una mezcla homogénea.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sal que se disuelve en agua">
                    <Vaso x={160} salt={beat >= 1 ? 20 : 0} mound={beat === 0} />
                    <text x={235} y={280} textAnchor="middle" fontSize={14} fill={C.ink}>
                      {beat === 0 ? "sal en el fondo" : "sal disuelta"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; gramos en cada 100 g">Porcentaje en masa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Disolvemos 20 g de sal en 180 g de agua. La disolución pesa 200 g.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\%\ \text{masa} = \dfrac{m_{\text{soluto}}}{m_{\text{disolución}}} \cdot 100 = \dfrac{20}{200} \cdot 100 = 10\,\%" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de 200 gramos con 20 de sal">
                    <rect x={40} y={140} width={400} height={50} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <rect x={40} y={140} width={40} height={50} fill={`${C.secant}99`} />
                    <text x={60} y={128} textAnchor="middle" fontSize={13} fill={C.secant}>
                      20 g sal
                    </text>
                    <text x={260} y={170} textAnchor="middle" fontSize={15} fill={C.curve}>
                      180 g agua
                    </text>
                    {beat >= 1 && (
                      <>
                        {Array.from({ length: 9 }, (_, i) => (
                          <line key={i} x1={80 + i * 40} x2={80 + i * 40} y1={140} y2={190} stroke={C.curve} strokeOpacity={0.5} />
                        ))}
                        <text x={240} y={226} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          1 de cada 10 partes: 10 %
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
              <PageHeading eyebrow="Explicar; masa entre volumen">Gramos por litro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>15 g de azúcar en agua hasta 0,5 L de disolución:</p>
                    <Formula tex="c = \dfrac{15\ \text{g}}{0{,}5\ \text{L}} = 30\ \text{g/L}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si añadimos agua hasta 1 L, el azúcar es el mismo pero repartido en el doble de volumen:</p>
                    <Formula tex="c = \dfrac{15\ \text{g}}{1\ \text{L}} = 15\ \text{g/L}" />
                    <Note tone="blue">Diluir es añadir disolvente: la concentración baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Disolución antes y después de diluir">
                    <Vaso x={60} salt={15} liters={0.5} color={C.point} />
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Vaso x={270} salt={15} liters={1} color={C.point} />
                    </g>
                    <text x={135} y={280} textAnchor="middle" fontSize={14} fill={C.ink}>
                      0,5 L · 30 g/L
                    </text>
                    <text x={345} y={280} textAnchor="middle" fontSize={14} fill={C.ink} opacity={beat >= 1 ? 1 : 0.2}>
                      1 L · 15 g/L
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara una disolución al 10 %</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el vaso hay 180 g de agua. Echa la sal necesaria para que la disolución tenga un 10 % de sal.</p>
                <p className="nb-caption">Elige sobres de sal y observa la masa total. Si te pasas, prepara otro vaso con agua limpia.</p>
                <Formula tex={`\\dfrac{${state.salt}}{${state.salt} + 180} \\cdot 100 ${(state.salt * 1000) % (state.salt + WATER) === 0 ? "=" : "\\approx"} ${decimalNumber(percent(state.salt), 1).tex}\\,\\%`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <div data-notebook-interactive>
                  <svg className="nb-graph" viewBox="0 0 480 306" role="img" aria-label={`Vaso con 180 g de agua y ${state.salt} g de sal`}>
                    <Vaso x={55} salt={state.salt} color={solved ? C.tangent : undefined} />
                    <rect x={32} y={250} width={196} height={9} rx={4} fill={C.muted} />
                    <rect x={41} y={259} width={178} height={42} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <rect x={82} y={265} width={96} height={29} rx={4} fill={`${C.tangent}20`} />
                    <text x={130} y={286} textAnchor="middle" fill={C.ink} fontSize={19}>{WATER + state.salt} g</text>
                    <text x={130} y={50} textAnchor="middle" fontSize={16} fill={C.muted}>Vaso tarado</text>
                    <text x={342} y={75} textAnchor="middle" fontSize={17} fill={C.ink}>Masa de la disolución</text>
                    <rect x={248} y={100} width={188} height={35} rx={4} fill={`${C.curve}33`} stroke={C.curve} />
                    <rect x={248 + 188 * WATER / (WATER + state.salt)} y={100} width={188 * state.salt / (WATER + state.salt)} height={35} fill={C.secant} />
                    <text x={248} y={168} fill={C.curve} fontSize={17}>Agua · {WATER} g</text>
                    <text x={248} y={198} fill={C.secant} fontSize={17}>Sal · {state.salt} g</text>
                  </svg>
                  <div className="nb-controls">
                    {[5, 10, 15].map((dose) => (
                      <button key={dose} type="button" aria-label={`Añadir un sobre de ${dose} g de sal`}
                        disabled={state.salt + dose > 60}
                        onClick={() => setState((s) => ({ salt: Math.min(60, s.salt + dose), checked: false }))}>
                        <svg width={58} height={54} viewBox="0 0 58 54" aria-hidden="true">
                          <path d="M5 3 H53 L51 12 V42 L53 51 H5 L7 42 V12 Z" fill="#fffef7" stroke={C.secant} strokeWidth={1.6} />
                          <path d="M7 10 H51 M7 44 H51" stroke={C.secant} strokeDasharray="3 2" />
                          <text x={29} y={33} fontSize={16} textAnchor="middle" fill={C.ink}>{dose} g</text>
                        </svg>
                      </button>
                    ))}
                    <button type="button" disabled={!state.salt} onClick={() => setState(INITIAL)}>Otro vaso</button>
                    <span role="status">{state.salt} g de sal · {state.salt + WATER} g en total</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
