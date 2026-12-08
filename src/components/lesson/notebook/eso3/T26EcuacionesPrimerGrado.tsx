"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

export type FirstDegreeSnap = {
  expanded: boolean;
  reduced: boolean;
  lx: number;
  lc: number;
  rx: number;
  rc: number;
};

type State = FirstDegreeSnap & {
  history: FirstDegreeSnap[];
  actionError: string | null;
  checked: boolean;
};

const START: FirstDegreeSnap = {
  expanded: false,
  reduced: false,
  lx: 2,
  lc: -6,
  rx: 1,
  rc: -3,
};

const INITIAL: State = {
  ...START,
  history: [],
  actionError: null,
  checked: false,
};

const validSnap = (s: unknown): FirstDegreeSnap | null => {
  if (!s || typeof s !== "object") return null;
  const o = s as Partial<FirstDegreeSnap>;
  if (typeof o.expanded !== "boolean" || typeof o.reduced !== "boolean") return null;
  const lx = num(o.lx, 99, 0, 10);
  const lc = num(o.lc, 99, -20, 20);
  const rx = num(o.rx, 99, 0, 10);
  const rc = num(o.rc, 99, -20, 20);
  if ([lx, lc, rx, rc].some((v) => !Number.isInteger(v))) return null;
  return { expanded: o.expanded, reduced: o.reduced, lx, lc, rx, rc };
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const snap = validSnap(s) ?? START;
  const history = Array.isArray(s.history)
    ? s.history.map(validSnap).filter((item): item is FirstDegreeSnap => item !== null).slice(-12)
    : [];
  return {
    ...snap,
    history,
    actionError: typeof s.actionError === "string" ? s.actionError : null,
    checked: s.checked === true,
  };
};

const fmtSide = (x: number, c: number) => {
  const parts: string[] = [];
  if (x !== 0) parts.push(x === 1 ? "x" : `${x}x`);
  if (c !== 0 || parts.length === 0) {
    if (parts.length === 0) {
      parts.push(c < 0 ? `−${Math.abs(c)}` : String(c));
    } else if (c > 0) {
      parts.push(`+ ${c}`);
    } else {
      parts.push(`− ${Math.abs(c)}`);
    }
  }
  return parts.join(" ");
};

export function formatFirstDegreeEq(s: FirstDegreeSnap) {
  if (!s.expanded) return "4(x − 1) − 2(x + 1) = x − 3";
  if (!s.reduced) return "4x − 4 − 2x − 2 = x − 3";
  return `${fmtSide(s.lx, s.lc)} = ${fmtSide(s.rx, s.rc)}`;
}

/**
 * Validador puro del reto de 1.º grado:
 *   4(x − 1) − 2(x + 1) = x − 3
 * Paso a paso hasta x = 3.
 */
export function checkFirstDegree(snap: FirstDegreeSnap) {
  const eq = formatFirstDegreeEq(snap);
  if (!snap.expanded) {
    return {
      ok: false,
      message: `Todavía quedan paréntesis (${eq}). Quita primero los paréntesis multiplicando con su signo.`,
    };
  }
  if (!snap.reduced) {
    return {
      ok: false,
      message: `Reduce antes los términos semejantes del primer miembro (${eq}).`,
    };
  }
  if (snap.lx > 0 && snap.rx > 0) {
    return {
      ok: false,
      message: `Aún hay x en los dos miembros (${eq}). Resta x en ambos lados para agruparlas.`,
    };
  }
  if (snap.lc !== 0) {
    return {
      ok: false,
      message: `El término ${snap.lc < 0 ? `−${Math.abs(snap.lc)}` : `+${snap.lc}`} sigue junto a la x (${eq}). Suma 6 en ambos miembros para despejar x.`,
    };
  }
  if (snap.lx !== 1 || snap.rx !== 0 || snap.rc !== 3) {
    return {
      ok: false,
      message: `Tienes ${eq}. Deja una x sola en un miembro y su valor en el otro.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 4(x − 1) − 2(x + 1) = x − 3 → 4x − 4 − 2x − 2 = x − 3 → 2x − 6 = x − 3 → x = 3.",
  };
}

export default function T26EcuacionesPrimerGrado() {
  const [state, setState] = useNotebookState("n3e-26", INITIAL, validate);
  const currentSnap: FirstDegreeSnap = {
    expanded: state.expanded,
    reduced: state.reduced,
    lx: state.lx,
    lc: state.lc,
    rx: state.rx,
    rc: state.rc,
  };
  const result = state.checked ? checkFirstDegree(currentSnap) : null;
  const solved = result?.ok === true;

  const pushSnap = (next: FirstDegreeSnap) =>
    setState((s) => ({
      ...next,
      history: [...s.history, currentSnap].slice(-12),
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
    if (state.expanded) return failAction("Los paréntesis ya están desarrollados.");
    pushSnap({ ...currentSnap, expanded: true, reduced: false });
  };

  const onReduce = () => {
    if (!state.expanded) return failAction("Quita primero los paréntesis multiplicando cada término.");
    if (state.reduced) return failAction("Cada miembro ya está reducido.");
    pushSnap({ ...currentSnap, reduced: true, lx: 2, lc: -6, rx: 1, rc: -3 });
  };

  const onSubX = () => {
    if (!state.expanded || !state.reduced) return failAction("Primero quita los paréntesis y reduce los términos semejantes.");
    if (state.lx < 1 || state.rx < 1) return failAction("Para restar x de ambos lados debe haber x en los dos miembros.");
    pushSnap({ ...currentSnap, lx: state.lx - 1, rx: state.rx - 1 });
  };

  const onAdd6 = () => {
    if (!state.expanded || !state.reduced) return failAction("Primero quita los paréntesis y reduce los términos semejantes.");
    if (state.lc === 0) return failAction("La x ya no lleva término numérico acompañándola.");
    pushSnap({ ...currentSnap, lc: state.lc + 6, rc: state.rc + 6 });
  };

  const pages: NotebookPage[] = [
    {
      title: "Transformaciones equivalentes",
      beats: 3,
      tutor: {
        say: ["Dos ecuaciones equivalentes tienen las mismas soluciones: haz la misma operación en ambos miembros."],
        doubts: [
          {
            id: "axb",
            label: "¿Por qué a ≠ 0 en ax + b = 0?",
            message: "Si a fuese 0 desaparecería la incógnita x y ya no sería una ecuación de primer grado.",
          },
        ],
      },
    },
    {
      title: "Paréntesis y signos",
      beats: 3,
      tutor: {
        say: ["Un signo menos delante del paréntesis cambia el signo de todos los términos de su interior."],
        doubts: [
          {
            id: "signo",
            label: "¿Por qué −2(x + 3) da −2x − 6?",
            message: "Multiplicas −2 por +x (−2x) y −2 por +3 (−6). Los dos términos cambian de signo.",
          },
        ],
      },
    },
    {
      title: "Sin solución o infinitas soluciones",
      beats: 2,
      tutor: {
        say: ["Si al simplificar desaparece la x, queda 0 · x = k: imposible si k ≠ 0, o identidad si k = 0."],
        doubts: [
          {
            id: "rectas",
            label: "¿Cómo se ve en la gráfica?",
            message: "Dos miembros paralelos que nunca se cortan no tienen solución; si coinciden siempre, hay infinitas.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve 4(x − 1) − 2(x + 1) = x − 3",
      done: solved,
      tutor: {
        say: ["Quita los paréntesis, reduce términos, agrupa las x y despeja."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "4(x − 1) − 2(x + 1) = 4x − 4 − 2x − 2 = 2x − 6.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-26"
      title="Ecuaciones de primer grado"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ecuaciones equivalentes">Transformaciones equivalentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Toda ecuación de <strong>primer grado</strong> se reduce a <strong>ax + b = 0</strong> (con <strong>a ≠ 0</strong>) y tiene una única solución: <strong>x = −b/a</strong>.
                  </p>
                  <Formula tex="2x + 3 = 11" />
                  <Reveal at={1} beat={beat}>
                    <p>Restamos 3 en ambos miembros (lo que suma pasa restando):</p>
                    <Formula tex="2x = 11 - 3 = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Dividimos ambos miembros entre 2 (lo que multiplica pasa dividiendo):</p>
                    <Formula tex="x = \dfrac{8}{2} = 4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza paso a paso de 2x + 3 = 11">
                    <path d="M240,94 L216,282 H264 Z" fill="#264e8218" stroke={C.ink} strokeWidth={1.5} />
                    <line x1={88} y1={94} x2={392} y2={94} stroke={beat >= 2 ? C.tangent : C.ink} strokeWidth={5} strokeLinecap="round" />
                    <circle cx={240} cy={94} r={6} fill={C.ink} />

                    {[88, 392].map((px, idx) => (
                      <g key={idx}>
                        <line x1={px} y1={94} x2={px - 62} y2={208} stroke={C.muted} strokeWidth={1.3} />
                        <line x1={px} y1={94} x2={px + 62} y2={208} stroke={C.muted} strokeWidth={1.3} />
                        <path d={`M${px - 72},208 Q${px},226 ${px + 72},208 Z`} fill="#264e821c" stroke={C.ink} strokeWidth={1.5} />
                      </g>
                    ))}

                    <text x={88} y={182} textAnchor="middle" fontSize={20} fontWeight={700} fill={beat >= 2 ? C.tangent : C.curve}>
                      {beat === 0 ? "2x + 3" : beat === 1 ? "2x" : "x"}
                    </text>
                    <text x={392} y={182} textAnchor="middle" fontSize={20} fontWeight={700} fill={beat >= 2 ? C.tangent : C.point}>
                      {beat === 0 ? "11" : beat === 1 ? "8" : "4"}
                    </text>

                    <text x={240} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={beat >= 2 ? C.tangent : C.muted}>
                      {beat === 0
                        ? "Equilibrio inicial: 2x + 3 = 11"
                        : beat === 1
                          ? "Restamos 3 en los dos platos: 2x = 8"
                          : "Dividimos entre 2: x = 4"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · propiedad distributiva">Paréntesis y signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para quitar paréntesis, multiplica el número de delante <strong>con su signo</strong> por cada término de dentro.
                  </p>
                  <Formula tex="3x - 2(x + 3) = x - 3(x + 1)" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x - 2x - 6 = x - 3x - 3 \;\Rightarrow\; x - 6 = -2x - 3" />
                    <Note tone="red">−2(x + 3) = −2x − 6 y −3(x + 1) = −3x − 3: el signo menos cambia los dos signos.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x + 2x = -3 + 6 \;\Rightarrow\; 3x = 3 \;\Rightarrow\; x = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Desarrollo de paréntesis con signo menos">
                    <rect x={24} y={48} width={196} height={190} rx={10} fill="#f8f9ff" stroke={C.curve} strokeWidth={1.6} />
                    <rect x={260} y={48} width={196} height={190} rx={10} fill="#f8f9ff" stroke={C.point} strokeWidth={1.6} />
                    <text x={240} y={148} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink}>
                      =
                    </text>
                    <text x={122} y={36} textAnchor="middle" fontSize={13} fill={C.curve}>
                      1.º miembro
                    </text>
                    <text x={358} y={36} textAnchor="middle" fontSize={13} fill={C.point}>
                      2.º miembro
                    </text>

                    {beat === 0 && (
                      <g>
                        <text x={122} y={114} textAnchor="middle" fontSize={18} fill={C.curve}>
                          3x − 2(x + 3)
                        </text>
                        <text x={358} y={114} textAnchor="middle" fontSize={18} fill={C.point}>
                          x − 3(x + 1)
                        </text>
                        <text x={122} y={168} textAnchor="middle" fontSize={13} fill={INK.red}>
                          −2 multiplica a x y a +3
                        </text>
                        <text x={358} y={168} textAnchor="middle" fontSize={13} fill={INK.red}>
                          −3 multiplica a x y a +1
                        </text>
                      </g>
                    )}

                    {beat === 1 && (
                      <g>
                        <text x={122} y={106} textAnchor="middle" fontSize={16} fill={C.curve}>
                          3x − 2x − 6
                        </text>
                        <text x={122} y={154} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.curve}>
                          x − 6
                        </text>
                        <text x={358} y={106} textAnchor="middle" fontSize={16} fill={C.point}>
                          x − 3x − 3
                        </text>
                        <text x={358} y={154} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.point}>
                          −2x − 3
                        </text>
                        <text x={240} y={214} textAnchor="middle" fontSize={13} fill={INK.red}>
                          Ambos signos interiores cambiaron
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={122} y={136} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                          3x
                        </text>
                        <text x={358} y={136} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent}>
                          3
                        </text>
                        <text x={240} y={276} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          x = 1 · Comprobación: 3 − 8 = 1 − 6 (−5 = −5)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando desaparece la x">Sin solución o infinitas soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Sin solución:</strong> al reducir queda una igualdad imposible (rectas paralelas que no se cortan).
                    </p>
                    <Formula tex="4x - 6 = 4(x + 3) \;\Rightarrow\; 0 \cdot x = 18" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Infinitas soluciones:</strong> queda una identidad (los dos miembros coinciden para todo x).
                    </p>
                    <Formula tex="4x - 6 = 4(x - 2) + 2 \;\Rightarrow\; 0 \cdot x = 0" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Interpretación gráfica de ecuaciones sin solución o con infinitas"
                    xMin={-3}
                    xMax={4}
                    yMin={-10}
                    yMax={18}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 4 * x - 6} color={C.curve} />
                        <Curve plot={plot} f={(x) => 4 * x + 12} color={INK.red} dashed />
                        <text x={plot.x(-1.2)} y={plot.y(11)} fontSize={13} fill={INK.red}>
                          4x + 12 (paralela: nunca corta)
                        </text>
                        <text x={plot.x(0.8)} y={plot.y(-6)} fontSize={13} fill={C.curve}>
                          4x − 6
                        </text>
                        {beat >= 1 && (
                          <text x={plot.x(0.2)} y={plot.y(15.5)} fontSize={13} fontWeight={600} fill={C.tangent}>
                            4(x − 2) + 2 coincide con 4x − 6 → ∞ soluciones
                          </text>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const eqLabel = formatFirstDegreeEq(currentSnap);
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Resuelve 4(x − 1) − 2(x + 1) = x − 3</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Aplica las transformaciones paso a paso hasta dejar una sola <strong>x</strong> despejada.
                </p>
                <div className="nb-controls" data-notebook-interactive="true" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                  <button type="button" onClick={onExpand} disabled={state.expanded || solved}>
                    Quitar paréntesis
                  </button>
                  <button type="button" onClick={onReduce} disabled={!state.expanded || state.reduced || solved}>
                    Reducir términos semejantes
                  </button>
                  <button type="button" onClick={onSubX} disabled={solved}>
                    Restar x en ambos lados
                  </button>
                  <button type="button" onClick={onAdd6} disabled={solved}>
                    Sumar 6 en ambos lados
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
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: resolución paso a paso de 4(x − 1) − 2(x + 1) = x − 3">
                  <text x={240} y={38} textAnchor="middle" fontSize={19} fontWeight={700} fill={col} pointerEvents="none">
                    {eqLabel}
                  </text>

                  <rect x={24} y={62} width={196} height={198} rx={10} fill="#f8f9ff" stroke={col} strokeWidth={1.8} pointerEvents="none" />
                  <text x={122} y={84} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    1.º miembro
                  </text>

                  <text x={240} y={168} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink} pointerEvents="none">
                    =
                  </text>

                  <rect x={260} y={62} width={196} height={198} rx={10} fill="#f8f9ff" stroke={C.curve} strokeWidth={1.8} pointerEvents="none" />
                  <text x={358} y={84} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    2.º miembro
                  </text>

                  {!state.expanded ? (
                    <g pointerEvents="none">
                      <rect x={40} y={102} width={164} height={46} rx={7} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.4} />
                      <text x={122} y={130} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                        4(x − 1)
                      </text>
                      <rect x={40} y={162} width={164} height={46} rx={7} fill={`${INK.red}16`} stroke={INK.red} strokeWidth={1.4} />
                      <text x={122} y={190} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                        −2(x + 1)
                      </text>
                      <text x={358} y={162} textAnchor="middle" fontSize={19} fontWeight={600} fill={C.curve}>
                        x − 3
                      </text>
                    </g>
                  ) : !state.reduced ? (
                    <g pointerEvents="none">
                      <text x={122} y={134} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                        4x − 4
                      </text>
                      <text x={122} y={176} textAnchor="middle" fontSize={17} fontWeight={600} fill={INK.red}>
                        − 2x − 2
                      </text>
                      <text x={358} y={162} textAnchor="middle" fontSize={19} fontWeight={600} fill={C.curve}>
                        x − 3
                      </text>
                    </g>
                  ) : (
                    <g pointerEvents="none">
                      <text x={122} y={162} textAnchor="middle" fontSize={22} fontWeight={700} fill={col}>
                        {fmtSide(state.lx, state.lc)}
                      </text>
                      <text x={358} y={162} textAnchor="middle" fontSize={22} fontWeight={700} fill={solved ? C.tangent : C.curve}>
                        {fmtSide(state.rx, state.rc)}
                      </text>
                    </g>
                  )}

                  <text x={240} y={294} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Pasos realizados: {es(state.history.length)}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
