"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { EquationScale, type PanContent } from "./E33Ecuaciones";

const SOBRE_SRC = "/lesson/notebook/ecuaciones-2eso/sobre-x.png";
const PESA_SRC = "/lesson/notebook/ecuaciones-2eso/pesa.png";

function SobreChip({ x, y, color = C.point }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <rect x={x - 13} y={y - 10} width={26} height={20} rx={3} fill={`${color}26`} stroke={color} strokeWidth={1.6} />
      <path d={`M${x - 13},${y - 9} L${x},${y + 1} L${x + 13},${y - 9}`} fill="none" stroke={color} strokeWidth={1.3} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>
        x
      </text>
    </g>
  );
}

function PesaChip({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 6},${y - 5} H${x + 6} L${x + 7},${y + 7} H${x - 7} Z`} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.4} />
      <circle cx={x} cy={y - 7} r={2.2} fill="none" stroke={C.secant} strokeWidth={1.3} />
    </g>
  );
}

export type EqSnapshot = {
  expanded: boolean;
  lx: number;
  lu: number;
  rx: number;
  ru: number;
};

type State = EqSnapshot & {
  history: EqSnapshot[];
  actionError: string | null;
  checked: boolean;
};

const START: EqSnapshot = { expanded: false, lx: 3, lu: 1, rx: 1, ru: 9 };
const INITIAL: State = { ...START, history: [], actionError: null, checked: false };

const validSnap = (s: unknown): EqSnapshot | null => {
  if (!s || typeof s !== "object") return null;
  const o = s as Partial<EqSnapshot>;
  if (typeof o.expanded !== "boolean") return null;
  const lx = num(o.lx, -1, 0, 12);
  const lu = num(o.lu, -1, 0, 20);
  const rx = num(o.rx, -1, 0, 12);
  const ru = num(o.ru, -1, 0, 20);
  if ([lx, lu, rx, ru].some((v) => !Number.isInteger(v) || v < 0)) return null;
  return { expanded: o.expanded, lx, lu, rx, ru };
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const snap = validSnap(s) ?? START;
  const history = Array.isArray(s.history)
    ? s.history.map(validSnap).filter((item): item is EqSnapshot => item !== null).slice(-12)
    : [];
  return {
    ...snap,
    history,
    actionError: typeof s.actionError === "string" ? s.actionError : null,
    checked: s.checked === true,
  };
};

const fmtSide = (x: number, u: number) => {
  const parts: string[] = [];
  if (x > 0) parts.push(x === 1 ? "x" : `${x}x`);
  if (u > 0 || x === 0) parts.push(String(u));
  return parts.join(" + ");
};

export const formatChallengeEq = (s: EqSnapshot) =>
  s.expanded ? `${fmtSide(s.lx, s.lu)} = ${fmtSide(s.rx, s.ru)}` : `3(x + 1) = ${fmtSide(s.rx, s.ru)}`;

/** Validador puro del reto de resolución paso a paso: 3(x + 1) = x + 9. */
export function checkLinearResolution(snap: EqSnapshot) {
  const eqLabel = formatChallengeEq(snap);
  if (!snap.expanded) {
    return {
      ok: false,
      message: `Todavía tienes el paréntesis (${eqLabel}). Aplica primero la propiedad distributiva multiplicando por 3.`,
    };
  }
  if (snap.lx > 0 && snap.rx > 0) {
    return {
      ok: false,
      message: `Quedan x en los dos miembros (${eqLabel}). Quita x de ambos lados para juntarlas en uno solo.`,
    };
  }
  if (snap.lu > 0) {
    return {
      ok: false,
      message: `Aún acompañan ${snap.lu} unidades a la incógnita (${eqLabel}). Quita unidades de los dos miembros hasta despejar ${snap.lx === 1 ? "x" : `${snap.lx}x`}.`,
    };
  }
  if (snap.lx !== 1 || snap.rx !== 0 || snap.ru !== 3) {
    return {
      ok: false,
      message: `Tienes ${eqLabel}. Divide los dos miembros entre ${snap.lx} para dejar una sola x.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 3(x + 1) = x + 9 → 3x + 3 = x + 9 → 2x = 6 → x = 3.",
  };
}

export default function E34ResolucionEcuaciones() {
  const [state, setState] = useNotebookState("n2e-34", INITIAL, validate);
  const currentSnap: EqSnapshot = {
    expanded: state.expanded,
    lx: state.lx,
    lu: state.lu,
    rx: state.rx,
    ru: state.ru,
  };
  const result = state.checked ? checkLinearResolution(currentSnap) : null;
  const solved = result?.ok === true;

  const pushSnap = (next: EqSnapshot) =>
    setState((s) => ({
      ...next,
      history: [...s.history, { expanded: s.expanded, lx: s.lx, lu: s.lu, rx: s.rx, ru: s.ru }].slice(-12),
      actionError: null,
      checked: false,
    }));

  const failAction = (msg: string) =>
    setState((s) => ({
      ...s,
      actionError: msg,
      checked: false,
    }));

  const onExpand = () => {
    if (state.expanded) return failAction("El paréntesis ya está abierto.");
    pushSnap({ ...currentSnap, expanded: true, lx: 3, lu: 3 });
  };

  const onSubX = () => {
    if (!state.expanded) return failAction("Abre antes el paréntesis multiplicando 3 · (x + 1).");
    if (state.lx < 1 || state.rx < 1) return failAction("Para quitar una x de ambos lados, tiene que haber x en los dos miembros.");
    pushSnap({ ...currentSnap, lx: state.lx - 1, rx: state.rx - 1 });
  };

  const onSub1 = () => {
    if (!state.expanded) return failAction("Abre antes el paréntesis para liberar las 3 unidades.");
    if (state.lu < 1 || state.ru < 1) return failAction("Para quitar 1 de ambos lados, ambos miembros necesitan unidades sueltas.");
    pushSnap({ ...currentSnap, lu: state.lu - 1, ru: state.ru - 1 });
  };

  const onDivX = () => {
    if (!state.expanded) return failAction("Primero quita el paréntesis y reduce los miembros.");
    if (state.rx > 0) return failAction("Aún hay x en los dos lados: quita x antes de repartir.");
    if (state.lu > 0) return failAction("Quita primero las unidades que acompañan a las x.");
    if (state.lx < 2) return failAction("Ya hay una sola x: no hace falta dividir.");
    if (state.ru % state.lx !== 0) return failAction(`No se puede repartir ${state.ru} en ${state.lx} grupos exactos.`);
    pushSnap({ ...currentSnap, lx: 1, ru: state.ru / state.lx });
  };

  const pages: NotebookPage[] = [
    {
      title: "Reducir y transponer",
      beats: 4,
      tutor: {
        say: ["Reduce términos semejantes en cada miembro y transpón las x a un lado y los números al otro."],
        doubts: [
          {
            id: "orden",
            label: "¿Qué hago primero, reducir o transponer?",
            message: "Conviene reducir cada miembro antes de mover términos: así mueves menos piezas.",
          },
        ],
      },
    },
    {
      title: "Con paréntesis",
      beats: 3,
      tutor: {
        say: ["Multiplica el factor por todos los términos de dentro del paréntesis, cada uno con su signo."],
        doubts: [
          {
            id: "menos",
            label: "¿Y si hay un signo menos delante?",
            message: "Un menos delante del paréntesis equivale a multiplicar por −1: cambia el signo de cada término interior.",
          },
        ],
      },
    },
    {
      title: "Infinitas soluciones y sin solución",
      beats: 2,
      tutor: {
        say: ["Si la incógnita desaparece al reducir, queda una igualdad numérica siempre cierta (0 = 0) o imposible (1 = 5)."],
        doubts: [
          {
            id: "cero",
            label: "¿Y si la solución es x = 0?",
            message: "Eso sí es solución única (por ejemplo 3x = 0 → x = 0). No la confundas con 0x = 5.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve 3(x + 1) = x + 9",
      done: solved,
      tutor: {
        say: ["Abre el paréntesis, junta las x en un lado, quita las unidades sobrantes y divide."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "3(x + 1) = 3x + 3. Después quita una x y tres unidades de los dos miembros.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-34"
      title="Resolución de ecuaciones"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page <= 1) {
          const lead = page === 0 ? "x + 2x - 3 = x + 9" : "3(x - 2) = 2x + 1";
          const steps: [string, string, PanContent, PanContent][] =
            page === 0
              ? [
                  [String.raw`3x - 3 = x + 9`, "Se reduce el primer miembro: x + 2x = 3x.", { x: 3, g: 3 }, { x: 1, u: 9 }],
                  [String.raw`3x - x - 3 = 9 \;\to\; 2x - 3 = 9`, "La x del segundo miembro pasa restando: se quita un sobre de cada plato.", { x: 3, g: 3, fadeX: 1 }, { x: 1, u: 9, fadeX: 1 }],
                  [String.raw`2x = 9 + 3 = 12`, "El −3 pasa sumando: tres pesas en cada plato anulan los globos.", { x: 2, g: 3, u: 3, newU: 3 }, { u: 12, newU: 3 }],
                  [String.raw`x = 12 : 2 = 6`, "El 2 que multiplica pasa dividiendo: cada plato se reparte en 2 grupos.", { x: 2, fadeX: 1 }, { u: 12, fadeU: 6 }],
                ]
              : [
                  [String.raw`3x - 6 = 2x + 1`, "El 3 multiplica a los dos términos del paréntesis: tres sobres y seis globos.", { x: 3, g: 6 }, { x: 2, u: 1 }],
                  [String.raw`3x - 2x - 6 = 1 \;\to\; x - 6 = 1`, "Se quitan dos sobres de cada plato.", { x: 3, g: 6, fadeX: 2 }, { x: 2, u: 1, fadeX: 2 }],
                  [String.raw`x = 1 + 6 = 7`, "Seis pesas en cada plato anulan los globos.", { x: 1, g: 6, u: 6, newU: 6 }, { u: 7, newU: 6 }],
                ];
          const [, , left, right] = steps[Math.min(beat, steps.length - 1)]!;
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · ecuaciones equivalentes" : "Explicar · propiedad distributiva"}>
                {page === 0 ? "Reducir y transponer" : "Con paréntesis"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    {page === 0 ? (
                      <>
                        <strong>Reducir</strong> junta los términos semejantes de un miembro. <strong>Transponer</strong> pasa un término al otro miembro con la operación contraria.
                      </>
                    ) : (
                      <>
                        El paréntesis se quita multiplicando el factor por <strong>cada término</strong> de dentro, con su signo.
                      </>
                    )}
                  </p>
                  <Formula tex={lead} />
                  {steps.map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={page === 0 ? "Balanza de x + 2x − 3 = x + 9 en cada paso" : "Balanza de 3(x − 2) = 2x + 1 en cada paso"}>
                    <EquationScale left={left} right={right} tilt={0} />
                  </svg>
                  <p className="nb-caption">Lo tenue es lo que se quita; lo verde, lo que se añade.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando desaparece la x">Infinitas soluciones y sin solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Infinitas soluciones:</strong> al reducir queda 0x = 0. Se cumple con cualquier x.
                    </p>
                    <Formula tex="2x + 3 = 2x + 3 \;\to\; 0x = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Sin solución:</strong> queda 0x = k, con k ≠ 0. No se cumple nunca.
                    </p>
                    <Formula tex="2x + 1 = 2x + 5 \;\to\; 0x = 4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat === 0 ? "Balanza de 2x + 3 = 2x + 3" : "Balanza de 2x + 1 = 2x + 5"}>
                    {beat === 0 ? (
                      <EquationScale left={{ x: 2, u: 3, fadeX: 2 }} right={{ x: 2, u: 3, fadeX: 2 }} tilt={0} />
                    ) : (
                      <EquationScale left={{ x: 2, u: 1, fadeX: 2 }} right={{ x: 2, u: 5, fadeX: 2 }} tilt={0.6} />
                    )}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Sin los sobres quedan 3 pesas frente a 3: equilibrio, pese lo que pese x."
                      : "Sin los sobres queda 1 pesa frente a 5: la balanza nunca se equilibra."}
                  </p>
                </div>
              </div>
            </>
          );
        }

        const eqString = formatChallengeEq(currentSnap);
        const sideColor = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Resuelve 3(x + 1) = x + 9</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Transforma la ecuación haciendo las mismas operaciones en ambos miembros hasta dejar una <strong>x</strong> sola en un lado.
                </p>
                <div className="nb-controls" data-notebook-interactive="true" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                  <button type="button" onClick={onExpand} disabled={state.expanded || solved}>
                    Quitar paréntesis (×3)
                  </button>
                  <button type="button" onClick={onSubX} disabled={solved}>
                    Quitar una x de ambos lados
                  </button>
                  <button type="button" onClick={onSub1} disabled={solved}>
                    Quitar 1 unidad de ambos lados
                  </button>
                  <button type="button" onClick={onDivX} disabled={solved}>
                    Dividir ambos lados entre las x
                  </button>
                  <div style={{ display: "flex", gap: "0.5em", flexWrap: "wrap" }}>
                    <button type="button" onClick={() => setState((s) => ({ ...s, checked: true, actionError: null }))}>
                      Comprobar construcción
                    </button>
                    {state.history.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setState((s) => {
                            const prev = s.history[s.history.length - 1];
                            if (!prev) return s;
                            return { ...prev, history: s.history.slice(0, -1), actionError: null, checked: false };
                          })
                        }
                      >
                        Deshacer
                      </button>
                    )}
                  </div>
                </div>
                {state.actionError && <Note tone="red">{state.actionError}</Note>}
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: platos de la ecuación 3(x + 1) = x + 9">
                  <text x={240} y={36} textAnchor="middle" fontSize={20} fontWeight={700} fill={sideColor} pointerEvents="none">
                    {eqString}
                  </text>

                  {/* Primer miembro */}
                  <rect x={24} y={56} width={196} height={214} rx={10} fill="#f8f9ff" stroke={sideColor} strokeWidth={1.8} pointerEvents="none" />
                  <text x={122} y={78} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    1.º miembro
                  </text>

                  {!state.expanded ? (
                    <g pointerEvents="none">
                      {[0, 1, 2].map((g) => (
                        <g key={g}>
                          <rect x={42} y={92 + g * 56} width={160} height={44} rx={7} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.4} strokeDasharray="4 3" />
                          <Sketch src={SOBRE_SRC} x={82} y={114 + g * 56} w={26} h={20} fallback={<SobreChip x={82} y={114 + g * 56} color={C.curve} />} />
                          <text x={118} y={119 + g * 56} fontSize={14} fill={C.ink}>
                            +
                          </text>
                          <Sketch src={PESA_SRC} x={156} y={114 + g * 56} w={16} h={16} fallback={<PesaChip x={156} y={114 + g * 56} />} />
                        </g>
                      ))}
                    </g>
                  ) : (
                    <g pointerEvents="none">
                      {Array.from({ length: state.lx }, (_, i) => (
                        <Sketch
                          key={`lx-${i}`}
                          src={SOBRE_SRC}
                          x={68 + i * 54}
                          y={122}
                          w={30}
                          h={24}
                          fallback={<SobreChip x={68 + i * 54} y={122} color={sideColor} />}
                        />
                      ))}
                      {Array.from({ length: state.lu }, (_, i) => (
                        <Sketch
                          key={`lu-${i}`}
                          src={PESA_SRC}
                          x={66 + (i % 5) * 28}
                          y={184 + Math.floor(i / 5) * 28}
                          w={18}
                          h={18}
                          fallback={<PesaChip x={66 + (i % 5) * 28} y={184 + Math.floor(i / 5) * 28} />}
                        />
                      ))}
                    </g>
                  )}

                  <text x={240} y={168} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink} pointerEvents="none">
                    =
                  </text>

                  {/* Segundo miembro */}
                  <rect x={260} y={56} width={196} height={214} rx={10} fill="#f8f9ff" stroke={C.curve} strokeWidth={1.8} pointerEvents="none" />
                  <text x={358} y={78} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    2.º miembro
                  </text>
                  <g pointerEvents="none">
                    {Array.from({ length: state.rx }, (_, i) => (
                      <Sketch
                        key={`rx-${i}`}
                        src={SOBRE_SRC}
                        x={304 + i * 54}
                        y={122}
                        w={30}
                        h={24}
                        fallback={<SobreChip x={304 + i * 54} y={122} color={C.curve} />}
                      />
                    ))}
                    {Array.from({ length: state.ru }, (_, i) => (
                      <Sketch
                        key={`ru-${i}`}
                        src={PESA_SRC}
                        x={292 + (i % 5) * 30}
                        y={184 + Math.floor(i / 5) * 28}
                        w={18}
                        h={18}
                        fallback={<PesaChip x={292 + (i % 5) * 30} y={184 + Math.floor(i / 5) * 28} />}
                      />
                    ))}
                  </g>

                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
