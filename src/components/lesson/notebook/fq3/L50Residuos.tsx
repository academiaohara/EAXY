"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 3.º ESO · 10 Química y sociedad · 5. Residuos, reciclaje y sostenibilidad. */

/** Reto: de 70 kg de papel y cartón al año, se reciclan 28 kg. Marcar el porcentaje reciclado. */
export const PAPER = 70;
export const RECYCLED = 28;

type State = { pct: number; checked: boolean };
const INITIAL: State = { pct: 70, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pct === "number" && Number.isInteger(s.pct / 5) && s.pct >= 0 && s.pct <= 100;
  return { pct: ok ? (s.pct as number) : 70, checked: s.checked === true };
};

/** kg reciclados si se recicla el pct % de 70 kg. */
export const recycledKg = (pct: number) => (PAPER * pct) / 100;

export function checkRecycling(pct: number) {
  const kg = recycledKg(pct);
  if (kg === RECYCLED) return { ok: true, message: "Conseguido: 28 / 70 = 0,4, un 40 %. Los otros 42 kg acaban en el vertedero o en la incineradora." };
  return { ok: false, message: `Un ${pct} % de 70 kg son ${String(kg).replace(".", ",")} kg; se reciclan 28 kg. ${kg > RECYCLED ? "Es menos porcentaje." : "Es más porcentaje."}` };
}

const BIN: [string, string, string][] = [
  ["amarillo", "#e2b93b", "envases, latas, briks"],
  ["azul", "#3d6fb7", "papel y cartón"],
  ["verde", "#3c9d5b", "vidrio"],
  ["marrón", "#8a5a3c", "restos orgánicos"],
];

const BX = (pct: number) => 60 + pct * 3.6;

export default function L50Residuos() {
  const [state, setState] = useNotebookState("fq3-50", INITIAL, validate);
  const result = state.checked ? checkRecycling(state.pct) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Residuos y las tres R",
      beats: 3,
      tutor: {
        say: ["Un residuo es cualquier material que se desecha. Acaba en un vertedero, en una incineradora o, si se recicla, como materia prima nueva."],
        doubts: [{ id: "orden", label: "¿Cuál es la mejor de las tres?", message: "Reducir: el residuo que no se genera no hay que gestionarlo. Después, reutilizar; y por último, reciclar." }],
      },
    },
    {
      title: "Contenedores y materias primas",
      beats: 2,
      tutor: {
        say: ["Cada residuo tiene su contenedor; lo que no cabe en ninguno va al punto limpio."],
        doubts: [{ id: "aluminio", label: "¿Cuánto se ahorra reciclando?", message: "Mucho: una lata de aluminio reciclado necesita un 95 % menos de energía que una nueva." }],
      },
    },
    {
      title: "Marca lo que se recicla",
      done: solved,
      tutor: {
        say: ["Una persona tira al año 70 kg de papel y cartón y recicla 28 kg. Marca en la barra qué porcentaje es."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Porcentaje = parte / total · 100 = 28 / 70 · 100." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-50" title="Residuos, reciclaje y sostenibilidad" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · reducir, reutilizar, reciclar">Residuos y las tres R</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Reducir</strong>: consumir menos y evitar envases innecesarios.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Reutilizar</strong>: dar otro uso a bolsas, botes o ropa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Reciclar</strong>: convertir el residuo en materia prima nueva.</p>
                    <Note tone="green">Economía circular: que los materiales vuelvan al ciclo en vez de acabar en el vertedero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres R">
                    {["reducir", "reutilizar", "reciclar"].map((r, i) => (
                      <g key={r} opacity={beat >= i ? 1 : 0.15}>
                        <circle cx={120 + i * 120} cy={150} r={48} fill={`${C.tangent}${i === 0 ? "55" : i === 1 ? "38" : "22"}`} stroke={C.tangent} strokeWidth={2} />
                        <text x={120 + i * 120} y={155} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {r}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada cosa en su sitio">Contenedores y materias primas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Amarillo: envases, latas y briks. Azul: papel y cartón. Verde: vidrio. Marrón: restos de comida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Reciclar ahorra materias primas (mineral, petróleo, madera), energía y agua, y reduce las emisiones.</p>
                    <Note tone="blue">Pilas, aceites, pinturas y aparatos eléctricos: al punto limpio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contenedores de reciclaje">
                    {BIN.map(([name, color, what], i) => (
                      <g key={name}>
                        <rect x={30 + i * 110} y={110} width={90} height={110} rx={8} fill={`${color}cc`} stroke={C.ink} />
                        <rect x={26 + i * 110} y={100} width={98} height={14} rx={4} fill={color} stroke={C.ink} />
                        <text x={75 + i * 110} y={245} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {name}
                        </text>
                        {beat >= 1 && (
                          <text x={75 + i * 110} y={265} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {what}
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Marca lo que se recicla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona tira al año 70 kg de papel y cartón, y recicla 28 kg. ¿Qué porcentaje recicla?</p>
                <p className="nb-caption">Arrastra la separación de la barra: la parte azul va al contenedor de papel; la gris, al vertedero.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: porcentaje de papel reciclado">
                  <rect x={BX(0)} y={120} width={BX(state.pct) - BX(0)} height={40} fill={solved ? `${C.tangent}aa` : "#3d6fb7aa"} />
                  <rect x={BX(state.pct)} y={120} width={BX(100) - BX(state.pct)} height={40} fill={`${C.muted}55`} />
                  <rect x={BX(0)} y={120} width={360} height={40} fill="none" stroke={C.ink} />
                  {[0, 25, 50, 75, 100].map((p) => (
                    <text key={p} x={BX(p)} y={180} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {`${p} %`}
                    </text>
                  ))}
                  <text x={BX(state.pct / 2)} y={105} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : "#3d6fb7"}>
                    {`${state.pct} %`}
                  </text>
                  <text x={240} y={230} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    papel y cartón del año: 70 kg
                  </text>
                  <DraggablePoint
                    x={BX(state.pct)}
                    y={140}
                    label={`Reciclado: ${state.pct} %`}
                    color={C.point}
                    step={18}
                    onMove={(mx) => {
                      const pct = Math.max(0, Math.min(100, Math.round((mx - BX(0)) / 18) * 5));
                      setState((s) => (s.pct === pct ? s : { pct, checked: false }));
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
