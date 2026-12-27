"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Chamber, Cup, Interactions, PhaseCell, temperatures } from "./enlaces";
import { hsub } from "../svg-sub";

/** Física y Química 4.º ESO · 03 Enlace químico · 4. Fuerzas intermoleculares. */

/** Tres sustancias con fuerzas intermoleculares distintas; punto de ebullición en °C. */
export const SUBSTANCES = [
  { name: "CH₄", force: "London", mp: -182.5, bp: -162, color: C.muted },
  { name: "HCl", force: "dipolo-dipolo", mp: -114, bp: -85, color: C.secant },
  { name: "H₂O", force: "enlace de hidrógeno", mp: 0, bp: 100, color: C.curve },
];

type State = { T: number; checked: boolean };
const INITIAL: State = { T: -180, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && temperatures.includes(s.T);
  return { T: ok ? (s.T as number) : -180, checked: ok && s.checked === true };
};

/** ¿Está en estado gaseoso a T °C (a 1 atm)? */
export const isGas = (bp: number, T: number) => T >= bp;

/** Temperatura con signo menos tipográfico. */
const deg = (T: number) => (T < 0 ? `−${-T}` : String(T));

export function phaseAt({ mp, bp }: {mp: number; bp: number}, T: number) {
  if (T === mp) return "Fusión";
  if (T === bp) return "Ebullición";
  return T < mp ? "Sólido" : isGas(bp,T) ? "Gas" : "Líquido";
}

export function checkBoiling(T: number) {
  const [ch4, hcl, water] = SUBSTANCES.map(s => phaseAt(s,T));
  const start = `A ${deg(T)} °C`;
  if (water === "Gas" || water === "Ebullición") return {ok:false, message:`${start} el agua ya alcanza o supera su punto de ebullición. Busca una temperatura inferior a 100 °C.`};
  if (ch4 !== "Gas") return {ok:false, message:`${start} el metano todavía no es gas y el agua sigue sólida. Prueba una temperatura más alta.`};
  if (hcl !== "Gas") return {ok:false, message:`${start} el metano es gas, pero el HCl ${hcl === "Líquido" ? "sigue líquido" : "aún no es gas"}. Sube la temperatura.`};
  if (water !== "Líquido") return {ok:false, message:`${start} el metano y el HCl ya son gases. Para fundir todo el hielo, supera los 0 °C.`};
  return {ok:true, message:`Conseguido. A ${deg(T)} °C el metano y el HCl son gases y el agua es líquida. A 1 atm, cualquier temperatura entre 0 °C y 100 °C, sin incluir los extremos, cumple el reto.`};
}

export default function L10Intermoleculares() {
  const [state, setState] = useNotebookState("fq4-10", INITIAL, validate);
  const result = state.checked ? checkBoiling(state.T) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Entre moléculas",
      beats: 2,
      tutor: {
        say: ["Las moléculas de una sustancia covalente se atraen entre sí con fuerzas intermoleculares, mucho más débiles que los enlaces."],
        doubts: [{ id: "hervir", label: "¿Al hervir el agua se rompen las moléculas?", message: "No: se vencen las fuerzas entre moléculas. El vapor sigue siendo H₂O." }],
      },
    },
    {
      title: "Tipos de fuerzas",
      beats: 3,
      tutor: {
        say: ["Compara la dispersión de London, la atracción entre dipolos permanentes y los puentes de hidrógeno."],
        doubts: [{ id: "hielo", label: "¿Por qué flota el hielo?", message: "En el sólido, los enlaces de hidrógeno forman una red abierta, menos densa que el agua líquida." }],
      },
    },
    {
      title: "Haz hervir dos de tres",
      done: solved,
      tutor: {
        say: ["Compara tres sustancias a 1 atm. CH₄, HCl y H₂O. Elige una temperatura a la que el metano y el HCl ya sean gases, pero el agua siga líquida."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto más fuertes son las fuerzas intermoleculares, más alto es el punto de ebullición. El agua tiene enlaces de hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-10" title="Fuerzas intermoleculares" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuerzas débiles">Entre moléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro de cada molécula, los átomos están unidos por enlaces covalentes, fuertes. Entre una molécula y otra hay fuerzas mucho más débiles.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al fundir o hervir se vencen esas fuerzas intermoleculares. Para moléculas similares, una atracción más intensa suele elevar el punto de ebullición.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Enlaces dentro de las moléculas y fuerzas entre ellas">
                    <rect x={14} y={12} width={452} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={24} width={310} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={183} y={39} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      ENLACE INTERNO (fuerte) VS FUERZA ENTRE MOLÉCULAS
                    </text>

                    {[0, 1].map((k) => {
                      const ox = 136 + k * 206;
                      const oy = 148;
                      return (
                        <g key={k}>
                          <line x1={ox} y1={oy} x2={ox - 34} y2={oy + 34} stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
                          <line x1={ox} y1={oy} x2={ox + 34} y2={oy + 34} stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
                          <circle cx={ox} cy={oy} r={20} fill="#fffef7" />
                          <circle cx={ox} cy={oy} r={20} fill={`${C.derivative}34`} stroke={C.derivative} strokeWidth={1.8} />
                          <text x={ox} y={oy + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                            O
                          </text>
                          <circle cx={ox - 34} cy={oy + 34} r={12} fill="#fffef7" />
                          <circle cx={ox - 34} cy={oy + 34} r={12} fill={`${C.muted}30`} stroke={C.ink} strokeWidth={1.4} />
                          <text x={ox - 34} y={oy + 38} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                            H
                          </text>
                          <circle cx={ox + 34} cy={oy + 34} r={12} fill="#fffef7" />
                          <circle cx={ox + 34} cy={oy + 34} r={12} fill={`${C.muted}30`} stroke={C.ink} strokeWidth={1.4} />
                          <text x={ox + 34} y={oy + 38} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                            H
                          </text>
                        </g>
                      );
                    })}

                    <text x={98} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                      enlace covalente (fuerte)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={184} x2={318} y1={182} y2={150} stroke={C.curve} strokeWidth={2.5} strokeDasharray="6 4" />
                        <rect x={164} y={84} width={162} height={24} rx={8} fill={`${C.curve}1c`} stroke={C.curve} />
                        <text x={245} y={100} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          fuerza intermolecular (débil)
                        </text>
                        <line x1={245} x2={250} y1={108} y2={162} stroke={C.curve} strokeOpacity={0.5} strokeDasharray="2 2" />

                        <rect x={28} y={236} width={424} height={56} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                        <Cup />
                        <text x={262} y={268} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          {hsub("Al hervir se vencen estas fuerzas; cada H₂O sigue intacta.")}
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
              <PageHeading eyebrow="Explicar; London, dipolos y puentes de H">Tipos de fuerzas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>London</strong>: en todas las moléculas, por dipolos instantáneos. Crecen con la masa y el tamaño.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Dipolo-dipolo</strong>: entre moléculas polares (HCl): el extremo δ+ de una atrae al δ− de otra.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Enlace de hidrógeno</strong>: un H unido a F, O o N atrae un par solitario de otra molécula. En el agua, estos enlaces elevan la temperatura de ebullición.</p>
                    <Note tone="blue">Sin él, el agua (masa 18) sería un gas, como el H₂S (masa 34), que hierve a −60 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Atracciones entre moléculas y temperaturas de ebullición a 1 atm">
                    <Interactions beat={beat} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Haz hervir dos de tres</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A 1 atm, compara el metano (CH₄), el cloruro de hidrógeno (HCl) y el agua (H₂O). Busca una temperatura a la que solo el agua sea líquida y las otras dos sustancias sean gases.</p>
                <p className="nb-caption">Pulsa una temperatura de ensayo. Observa si las partículas están ordenadas, juntas y desordenadas o dispersas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: dos gases y agua líquida a una atmósfera">
                  <Chamber T={state.T} setT={(T) => setState({T, checked:false})} />
                  {SUBSTANCES.map((s,i) => <PhaseCell key={s.name} x={88+152*i} name={s.name} color={s.color} phase={phaseAt(s,state.T)} />)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
