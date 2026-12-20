"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { SvgToggle } from "../fis2b/ondas";

/** Química 2.º Bachillerato · 9 Química orgánica · 3. Polímeros de adición y de condensación. */

export const MONOMERS = [
  { name: "eteno", formula: "CH₂=CH₂", unit: "–CH₂–CH₂–", mass: 28, polymer: "polietileno", color: "#64748b" },
  { name: "cloruro de vinilo", formula: "CH₂=CHCl", unit: "–CH₂–CHCl–", mass: 62.5, polymer: "PVC", color: "#16a34a" },
  { name: "estireno", formula: "CH₂=CH–C₆H₅", unit: "–CH₂–CH(C₆H₅)–", mass: 104, polymer: "poliestireno", color: "#ea580c" },
];
/** Reto: una cadena de PVC de 62 500 g/mol → cloruro de vinilo y n = 1000. */
export const TARGET = { monomer: 1, n: 1000 };

type State = { monomer: number; n: number; checked: boolean };
const INITIAL: State = { monomer: 0, n: 500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = typeof s.monomer === "number" && Number.isInteger(s.monomer) && s.monomer >= 0 && s.monomer < MONOMERS.length ? s.monomer : 0;
  const n = typeof s.n === "number" && s.n >= 200 && s.n <= 2000 ? Math.round(s.n / 100) * 100 : 500;
  return { monomer: m, n, checked: s.checked === true };
};

export const chainMass = (monomer: number, n: number) => MONOMERS[monomer].mass * n;
/** Masa molar con separador de miles: «62 500». */
export const grams = (m: number) => Math.round(m).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export function checkPolymer(monomer: number, n: number) {
  if (monomer !== TARGET.monomer) return { ok: false, message: `Con ${MONOMERS[monomer].name} se obtiene ${MONOMERS[monomer].polymer}, no PVC.` };
  if (n !== TARGET.n) return { ok: false, message: `${n} unidades de 62,5 g/mol dan ${grams(chainMass(monomer, n))} g/mol. Hacen falta 62 500.` };
  return { ok: true, message: "Conseguido: 1000 unidades de cloruro de vinilo (62,5 g/mol) dan 62 500 g/mol. Es un polímero de adición: se abre el doble enlace y no se pierde ningún átomo." };
}

export default function L41Polimeros() {
  const [state, setState] = useNotebookState("qui2b-41", INITIAL, validate);
  const result = state.checked ? checkPolymer(state.monomer, state.n) : null;
  const solved = result?.ok === true;
  const m = MONOMERS[state.monomer];
  const mass = chainMass(state.monomer, state.n);
  const shown = Math.min(8, Math.round(state.n / 250));
  const color = solved ? C.tangent : C.point;
  const x0 = 240 - (shown * 54 - 10) / 2;

  const pages: NotebookPage[] = [
    {
      title: "Polímeros de adición",
      beats: 3,
      tutor: {
        say: ["Un polímero es una molécula enorme hecha de muchas unidades iguales, los monómeros."],
        doubts: [{ id: "n", label: "¿Todas las cadenas son iguales?", message: "No: en una muestra hay cadenas de distintas longitudes. Por eso se habla de masa molar media." }],
      },
    },
    {
      title: "Polímeros de condensación",
      beats: 3,
      tutor: {
        say: ["Si los monómeros tienen dos grupos funcionales, se unen por los extremos y sueltan agua en cada enlace."],
        doubts: [{ id: "naturales", label: "¿Hay polímeros naturales?", message: "Sí: las proteínas son poliamidas de aminoácidos, y la celulosa y el almidón son polímeros de glucosa." }],
      },
    },
    {
      title: "Fabricar una cadena de PVC",
      done: solved,
      tutor: {
        say: ["Elige el monómero y el número de unidades para obtener una cadena de PVC de 62 500 g/mol."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El cloruro de vinilo, CH₂=CHCl, tiene 62,5 g/mol. Divide la masa de la cadena entre la del monómero." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-41" title="Polímeros" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; abrir dobles enlaces">Polímeros de adición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada molécula de eteno abre su doble enlace y se engancha a la siguiente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="n\,\text{CH}_2{=}\text{CH}_2 \to (\text{–CH}_2\text{–CH}_2\text{–})_n" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">No se pierde ningún átomo: la masa del polímero es <em>n</em> veces la del monómero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moléculas de eteno que se unen en polietileno">
                    {[0, 1, 2, 3].map((k) => (
                      <g key={k}>
                        <circle cx={90 + k * 100} cy={110} r={14} fill="#94a3b8" stroke={C.ink} />
                        <circle cx={130 + k * 100} cy={110} r={14} fill="#94a3b8" stroke={C.ink} />
                        {beat < 1 ? (
                          <g>
                            <line x1={104} y1={106} x2={116} y2={106} stroke={C.ink} strokeWidth={2} transform={`translate(${k * 100},0)`} />
                            <line x1={104} y1={114} x2={116} y2={114} stroke={C.ink} strokeWidth={2} transform={`translate(${k * 100},0)`} />
                          </g>
                        ) : (
                          <line x1={104 + k * 100} y1={110} x2={116 + k * 100} y2={110} stroke={C.ink} strokeWidth={2} />
                        )}
                        {beat >= 1 && k < 3 && <line x1={144 + k * 100} y1={110} x2={176 + k * 100} y2={110} stroke={C.point} strokeWidth={3} />}
                      </g>
                    ))}
                    <text x={240} y={160} textAnchor="middle" fontSize={12} fill={C.muted}>{beat >= 1 ? "polietileno" : "eteno"}</text>
                    {beat >= 2 &&
                      MONOMERS.map((mm, k) => (
                        <text key={mm.name} x={240} y={210 + k * 26} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {hsub(`${mm.formula} → ${mm.polymer}`)}
                        </text>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; unir por los extremos">Polímeros de condensación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un diácido y un dialcohol forman un <strong>poliéster</strong>, como el PET de las botellas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un diácido y una diamina forman una <strong>poliamida</strong>, como el nailon.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cada enlace nuevo libera una molécula de agua, así que el polímero pesa menos que la suma de los monómeros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condensación: poliéster y poliamida">
                    {[
                      { y: 70, partner: "dialcohol", name: "poliéster (PET)", at: 0 },
                      { y: 190, partner: "diamina", name: "poliamida (nailon)", at: 1 },
                    ].map((row) =>
                      beat >= row.at ? (
                        <g key={row.name}>
                          {[0, 1, 2, 3].map((k) => {
                            const x = 50 + k * 105;
                            const acid = k % 2 === 0;
                            return (
                              <g key={k}>
                                <rect x={x} y={row.y} width={70} height={30} rx={6} fill={acid ? "#fde68a" : "#bfdbfe"} stroke={C.ink} />
                                <text x={x + 35} y={row.y + 20} textAnchor="middle" fontSize={11} fill={C.ink}>{acid ? "diácido" : row.partner}</text>
                                {k < 3 && <line x1={x + 70} y1={row.y + 15} x2={x + 105} y2={row.y + 15} stroke={C.point} strokeWidth={3} />}
                                {k < 3 && beat >= 2 && <line x1={x + 88} y1={row.y + 20} x2={x + 88} y2={row.y + 46} stroke={C.curve} strokeDasharray="3 3" />}
                                {k < 3 && beat >= 2 && <text x={x + 88} y={row.y + 60} textAnchor="middle" fontSize={11} fill={C.curve}>{hsub("H₂O")}</text>}
                              </g>
                            );
                          })}
                          <text x={240} y={row.y - 10} textAnchor="middle" fontSize={12} fill={C.muted}>{row.name}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Fabricar una cadena de PVC</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para un tubo hace falta PVC con cadenas de 62 500 g/mol. Elige el monómero y cuántas unidades se encadenan.</p>
                <p className="nb-caption">Pulsa el botón para cambiar de monómero y arrastra el punto de la escala de unidades.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cadena de polímero">
                  <text x={240} y={40} textAnchor="middle" fontSize={14} fill={C.ink}>{hsub(`${m.formula}  (${num(m.mass, 1)} g/mol)`)}</text>
                  {Array.from({ length: shown }, (_, k) => (
                    <g key={k}>
                      <rect x={x0 + k * 54} y={90} width={44} height={30} rx={6} fill={`${m.color}55`} stroke={m.color} />
                      {k < shown - 1 && <line x1={x0 + 44 + k * 54} y1={105} x2={x0 + 54 + k * 54} y2={105} stroke={C.ink} strokeWidth={2} />}
                    </g>
                  ))}
                  <text x={240} y={150} textAnchor="middle" fontSize={11} fill={C.muted}>{`${m.polymer}; cada bloque, unas 250 unidades`}</text>
                  <text x={240} y={200} textAnchor="middle" fontSize={18} fill={color}>{`M = ${grams(mass)} g/mol`}</text>
                  <text x={240} y={224} textAnchor="middle" fontSize={11} fill={C.muted}>{`${state.n} × ${num(m.mass, 1)} g/mol`}</text>
                  <Scale x0={100} y={280} width={200} min={200} max={2000} step={100} value={state.n} label="unidades" unit="" color={C.point} onChange={(v) => setState((s) => { const n = Math.round(v / 100) * 100; return s.n === n ? s : { ...s, n, checked: false }; })} />
                  <SvgToggle x={410} y={280} label="monómero" value={m.name} text="cambiar" color={m.color} onToggle={() => setState((s) => ({ ...s, monomer: (s.monomer + 1) % MONOMERS.length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
