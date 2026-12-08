"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 2. Disoluciones y concentración. */

/** Reto: 180 g de agua; se añade sal de 5 en 5 g hasta que la disolución tenga un 10 % en masa. */
export const WATER = 180;
type State = { salt: number; checked: boolean };
const INITIAL: State = { salt: 45, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v = typeof s.salt === "number" && Number.isFinite(s.salt) ? Math.max(0, Math.min(60, Math.round(s.salt / 5) * 5)) : 45;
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

/** Vaso con agua y granos de sal; los granos se reparten por el líquido. */
function Vaso({ x, salt, liters = 1, color = C.secant }: { x: number; salt: number; liters?: number; color?: string }) {
  const h = 60 + liters * 90;
  const grains = Math.round(salt * 1.2);
  return (
    <g>
      <rect x={x} y={250 - h} width={150} height={h} fill={`${C.curve}33`} />
      <path d={`M${x},70 V250 H${x + 150} V70`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      {Array.from({ length: grains }, (_, i) => (
        <rect key={i} x={x + 8 + ((i * 37) % 134)} y={246 - ((i * 53) % Math.max(10, h - 10))} width={4} height={4} fill={color} />
      ))}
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
    <Notebook lessonId="fq2-12" title="Disoluciones y concentración" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · quién disuelve a quién">Soluto y disolvente</PageHeading>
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
                    <Vaso x={160} salt={beat >= 1 ? 20 : 0} />
                    {beat === 0 && <path d="M200,236 q35,-24 70,0 z" fill={C.secant} />}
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
              <PageHeading eyebrow="Explicar · gramos en cada 100 g">Porcentaje en masa</PageHeading>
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
              <PageHeading eyebrow="Explicar · masa entre volumen">Gramos por litro</PageHeading>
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
        const scale = (g: number) => 260 - g * 3;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Prepara una disolución al 10 %</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el vaso hay 180 g de agua. Echa la sal necesaria para que la disolución tenga un 10 % de sal.</p>
                <p className="nb-caption">Arrastra el punto morado del montón de sal: sube o baja de 5 en 5 g.</p>
                <Formula tex={`\\dfrac{${state.salt}}{${state.salt} + 180} \\cdot 100 ${percent(state.salt) === 10 ? "=" : "\\approx"} ${decimalNumber(percent(state.salt), 1).tex}\\,\\%`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: añadir sal a 180 gramos de agua">
                  <Vaso x={60} salt={state.salt} color={solved ? C.tangent : C.secant} />
                  <line x1={330} x2={330} y1={scale(0)} y2={scale(60)} stroke={C.ink} strokeWidth={1.4} />
                  {[0, 20, 40, 60].map((g) => (
                    <g key={g}>
                      <line x1={324} x2={336} y1={scale(g)} y2={scale(g)} stroke={C.ink} />
                      <text x={344} y={scale(g) + 4} fontSize={12} fill={C.muted}>
                        {`${g} g`}
                      </text>
                    </g>
                  ))}
                  <rect x={300} y={scale(state.salt)} width={22} height={scale(0) - scale(state.salt)} fill={`${C.secant}88`} />
                  <DraggablePoint
                    x={311}
                    y={scale(state.salt)}
                    label={`Sal: ${state.salt} gramos`}
                    color={solved ? C.tangent : C.point}
                    step={15}
                    onMove={(_, my) => {
                      const g = Math.max(0, Math.min(60, Math.round((260 - my) / 3 / 5) * 5));
                      setState((s) => (s.salt === g ? s : { salt: g, checked: false }));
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
