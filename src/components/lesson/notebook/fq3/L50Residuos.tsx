"use client";

import { Paper, Material, Reuse, restoreMask, countSelected } from "./sociedad";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 10 Química y sociedad · 5. Residuos, reciclaje y sostenibilidad. */

/** Reto: de 70 kg de papel y cartón al año, se reciclan 28 kg. Marcar el porcentaje reciclado. */
export const PAPER = 70;
export const RECYCLED = 28;

type State = { mask: number; pct: number; checked: boolean };
const INITIAL: State = { mask: 0, pct: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pct === "number" && Number.isInteger(s.pct / 5) && s.pct >= 0 && s.pct <= 100;
  const pct = ok ? s.pct as number : 0;
  return { mask: restoreMask(s.mask, pct / 5, 20), pct, checked: s.checked === true };
};

/** kg reciclados si se recicla el pct % de 70 kg. */
export const recycledKg = (pct: number) => (PAPER * pct) / 100;

export function checkRecycling(pct: number) {
  const kg = recycledKg(pct);
  if (kg === RECYCLED) return { ok: true, message: "Conseguido: 28 / 70 = 0,4, un 40 %. Los otros 42 kg acaban en el vertedero o en la incineradora." };
  return { ok: false, message: `Un ${pct} % de 70 kg son ${String(kg).replace(".", ",")} kg; se reciclan 28 kg. ${kg > RECYCLED ? "Es menos porcentaje." : "Es más porcentaje."}` };
}

const BIN: [string, string, string, string][] = [
  ["amarillo", "#e2b93b", "envases, latas", "briks"],
  ["azul", "#3d6fb7", "papel", "y cartón"],
  ["verde", "#3c9d5b", "vidrio", "(botellas)"],
  ["marrón", "#8a5a3c", "restos", "orgánicos"],
];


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
        say: ["Cada residuo tiene su contenedor; algunos requieren un punto limpio."],
        doubts: [{ id: "aluminio", label: "¿Cuánto se ahorra reciclando?", message: "Mucho: una lata de aluminio reciclado necesita un 95 % menos de energía que una nueva." }],
      },
    },
    {
      title: "Marca lo que se recicla",
      done: solved,
      tutor: {
        say: ["Una persona tira al año 70 kg de papel y cartón y recicla 28 kg. Separa los paquetes reciclados y averigua qué porcentaje representan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Porcentaje = parte / total · 100 = 28 / 70 · 100." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-50" title="Residuos, reciclaje y sostenibilidad" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reducir, reutilizar, reciclar">Residuos y las tres R</PageHeading>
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
                    <text x={240} y={44} textAnchor="middle" fill={C.tangent} fontSize={18} fontWeight={700}>Las tres R en orden de prioridad</text>
                    {[
                      { label: "1. reducir", cx: 96, r: 52, alpha: "48" },
                      { label: "2. reutilizar", cx: 242, r: 44, alpha: "30" },
                      { label: "3. reciclar", cx: 382, r: 38, alpha: "1a" },
                    ].map((item, i) => (
                      <g key={item.label} opacity={beat >= i ? 1 : 0.15}>
                        {i > 0 && <Arrow x1={i === 1 ? 154 : 292} y1={154} x2={i === 1 ? 190 : 336} y2={154} color={C.tangent} width={2.2} />}
                        <circle cx={item.cx} cy={154} r={item.r} fill={`${C.tangent}${item.alpha}`} stroke={C.tangent} strokeWidth={2} />
                        <g transform={`translate(${item.cx} 154)`}><Reuse index={i} /></g>
                        <text x={item.cx} y={230} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          {item.label}
                        </text>
                      </g>
                    ))}
                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <rect x={44} y={252} width={392} height={32} rx={9} fill="#fffef7" stroke={C.tangent} strokeWidth={1.2} />
                      <text x={240} y={272} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                        Economía circular: priorizar reducir antes que reciclar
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
              <PageHeading eyebrow="Explicar; cada cosa en su sitio">Contenedores y materias primas</PageHeading>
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
                    {BIN.map(([name, color, line1, line2], i) => {
                      const x = 28 + i * 110;
                      const cx = x + 44;
                      return (
                        <g key={name}>
                          <rect x={x + 28} y={62} width={32} height={8} rx={3} fill={color} stroke={C.ink} strokeWidth={1.2} />
                          <rect x={x - 4} y={70} width={96} height={14} rx={4} fill={color} stroke={C.ink} strokeWidth={1.4} />
                          <rect x={x} y={84} width={88} height={106} rx={8} fill={`${color}cc`} stroke={C.ink} strokeWidth={1.4} />
                          <rect x={cx - 18} y={110} width={36} height={36} rx={8} fill="#fffef7" fillOpacity={0.9} />
                          <g transform={`translate(${cx} 128)`}><Material index={i} /></g>
                          <text x={cx} y={212} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                            {name}
                          </text>
                          {beat >= 1 && (
                            <>
                              <text x={cx} y={230} textAnchor="middle" fontSize={11} fill={C.muted}>
                                {line1}
                              </text>
                              <text x={cx} y={244} textAnchor="middle" fontSize={11} fill={C.muted}>
                                {line2}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={40} y={266} width={400} height={30} rx={9} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
                      <text x={240} y={285} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        Punto limpio: pilas, aceites, pinturas y aparatos eléctricos
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const kg = recycledKg(state.pct);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Marca lo que se recicla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una persona tira al año 70 kg de papel y cartón, y recicla 28 kg. ¿Qué porcentaje recicla?</p>
                <p className="nb-caption">Selecciona los paquetes que van al contenedor azul. Pulsa de nuevo para sacarlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: porcentaje de papel reciclado" data-notebook-interactive>
                  <Paper mask={state.mask} pct={state.pct} kg={kg} toggle={(i) => setState((s) => {
                    const mask = s.mask ^ (1 << i);
                    return { mask, pct: countSelected(mask) * 5, checked: false };
                  })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
