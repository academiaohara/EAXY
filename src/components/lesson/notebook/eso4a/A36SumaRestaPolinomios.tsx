"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const PILA_LIBROS_SRC = "/lesson/notebook/algebra-1-4esoa/pila-libros.png";

function PilaLibrosFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 22} y={y + 6} width={44} height={11} rx={2} fill="#bfdbfe" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 20} y={y - 6} width={40} height={11} rx={2} fill="#ddd6fe" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 18} y={y - 18} width={36} height={11} rx={2} fill="#bbf7d0" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

/** Reto: P − Q con P = 2x³ − 3x + 4 (hueco 0x²) y Q = 2x³ − 2x² + x − 1. */
const COLS = [
  { label: "x³", unit: "x³", p: 2, q: 2 },
  { label: "x²", unit: "x²", p: 0, q: -2 },
  { label: "x", unit: "x", p: -3, q: 1 },
  { label: "1", unit: "", p: 4, q: -1 },
] as const;

const TARGET_SIGNS_Q = COLS.map((c) => (c.q >= 0 ? -1 : 1));
const TARGET_RES = COLS.map((c) => c.p - c.q); // [0, 2, -4, 5]

const BAR_ZERO = 222;
const BAR_STEP = 9;
const BAR_MIN = -5;
const BAR_MAX = 6;
const colX = (i: number) => 104 + i * 96;
const yBar = (v: number) => BAR_ZERO - v * BAR_STEP;

export type Sub4State = { signsQ: number[]; res: number[]; checked: boolean };
export const INITIAL_SUB4: Sub4State = {
  signsQ: COLS.map((c) => (c.q >= 0 ? 1 : -1)),
  res: [1, 0, 0, 0],
  checked: false,
};

const validate = (raw: unknown): Sub4State => {
  const s = (raw ?? {}) as Partial<Sub4State>;
  const signsQ =
    Array.isArray(s.signsQ) && s.signsQ.length === 4
      ? s.signsQ.map((v) => (v === -1 ? -1 : 1))
      : INITIAL_SUB4.signsQ;
  const res =
    Array.isArray(s.res) && s.res.length === 4
      ? s.res.map((v) => {
          const n = typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0;
          return Math.max(BAR_MIN, Math.min(BAR_MAX, n));
        })
      : INITIAL_SUB4.res;
  return { signsQ, res, checked: s.checked === true };
};

const fmtSignedTerm = (coef: number, unit: string, first = false) => {
  if (coef === 0) return `0${unit}`;
  const abs = Math.abs(coef);
  const body = unit === "" || abs !== 1 ? `${abs}${unit}` : unit;
  return coef < 0 ? `−${body}` : first ? body : `+${body}`;
};

export function formatPoly4Result(res: number[]): string {
  const parts: string[] = [];
  for (let i = 0; i < COLS.length; i += 1) {
    const c = res[i] ?? 0;
    if (c === 0) continue;
    const abs = Math.abs(c);
    const unit = COLS[i]!.unit;
    const body = unit === "" || abs !== 1 ? `${abs}${unit}` : unit;
    if (parts.length === 0) {
      parts.push(c < 0 ? `−${body}` : body);
    } else {
      parts.push(c < 0 ? `− ${body}` : `+ ${body}`);
    }
  }
  return parts.length > 0 ? parts.join(" ") : "0";
}

export function toggleSignQ4(s: Sub4State, idx: number): Sub4State {
  if (idx < 0 || idx >= 4) return s;
  return {
    ...s,
    signsQ: s.signsQ.map((v, k) => (k === idx ? (v === 1 ? -1 : 1) : v)),
    checked: false,
  };
}

export function checkPolySub4(signsQ: number[], res: number[]) {
  if (signsQ.length !== 4 || res.length !== 4) {
    return { ok: false, message: "Completa los cuatro signos de −Q y las cuatro columnas de P − Q." };
  }
  for (let i = 0; i < 4; i += 1) {
    if (signsQ[i] !== TARGET_SIGNS_Q[i]) {
      const orig = fmtSignedTerm(COLS[i]!.q, COLS[i]!.unit, i === 0);
      return {
        ok: false,
        message: `En −Q, el término ${orig} de Q debe cambiar de signo porque restar es sumar el opuesto.`,
      };
    }
  }
  for (let i = 0; i < 4; i += 1) {
    const col = COLS[i]!;
    const got = res[i]!;
    const want = TARGET_RES[i]!;
    if (got !== want) {
      return {
        ok: false,
        message: `En la columna ${col.label} sumas ${es(col.p)} + (${es(-col.q)}) = ${es(want)}, pero marcas ${es(got)}.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: −Q = −2x³ + 2x² − x + 1, así que P − Q = 2x² − 4x + 5 (el grado baja a 2).",
  };
}

export default function A36SumaRestaPolinomios() {
  const [state, setState] = useNotebookState("n4a-36", INITIAL_SUB4, validate);
  const result = state.checked ? checkPolySub4(state.signsQ, state.res) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar polinomios en columna",
      beats: 3,
      tutor: {
        say: ["Alinea cada grado en su columna y deja un hueco (0) en los grados que falten."],
        doubts: [
          {
            id: "hueco",
            label: "¿Qué hago si en un polinomio falta x?",
            message: "Se deja el hueco o se escribe 0x para no mezclar x² con los términos independientes.",
          },
        ],
      },
    },
    {
      title: "Opuesto y resta de polinomios",
      beats: 3,
      tutor: {
        say: ["Restar un polinomio equivale a sumar su opuesto: cambia el signo de todos sus términos."],
        doubts: [
          {
            id: "error",
            label: "¿Cuál es el error más común al restar?",
            message: "Cambiar solo el primer término tras el paréntesis. El signo menos afecta a todos: −(2x − 3) = −2x + 3.",
          },
        ],
      },
    },
    {
      title: "Bajada de grado y comprobación",
      beats: 3,
      tutor: {
        say: ["Si los términos de mayor grado tienen el mismo coeficiente al restar, se anulan y el grado baja. Puedes comprobar sustituyendo x = 1."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo se comprueba con x = 1?",
            message: "Calcula P(1) y Q(1) por separado; P(1) − Q(1) debe coincidir con el valor del resultado en x = 1.",
          },
        ],
      },
    },
    {
      title: "Reto: resta P − Q en columnas",
      done: solved,
      tutor: {
        say: ["Pulsa los términos de Q para cambiarles el signo y formar −Q; después arrastra cada barra de P − Q hasta su suma."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−Q es −2x³ + 2x² − x + 1. En x³ da 2 − 2 = 0, en x² da 0 + 2 = 2, en x da −3 − 1 = −4 y en 1 da 4 + 1 = 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-36"
      title="Suma y resta de polinomios"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_SUB4)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; columnas con huecos">Sumar: agrupar los semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para <strong>sumar</strong> dos polinomios se alinean los términos del mismo grado en columnas; si falta algún grado, se deja un hueco (0):
                  </p>
                  <Formula tex="(x^2 + 3x + 2) + (2x^2 - 5) = 3x^2 + 3x - 3" />
                  <Reveal at={1} beat={beat}>
                    <p>Con A = 3x³ + 5x² − 2x + 1 y B = 4x² − 5:</p>
                    <Formula tex="A + B = 3x^3 + 9x^2 - 2x - 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Apilar por columnas evita sumar coeficientes de grados distintos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma en columnas de 3x³ + 5x² − 2x + 1 y 4x² − 5">
                    {["x³", "x²", "x", "1"].map((hdr, i) => (
                      <g key={hdr}>
                        <rect x={82 + i * 86} y={26} width={76} height={190} rx={8} fill="#f8fafc" stroke="#e3e5f3" strokeWidth={1.3} />
                        <text x={120 + i * 86} y={48} textAnchor="middle" fontSize={13} fill={C.muted}>
                          col. {hdr}
                        </text>
                      </g>
                    ))}
                    <text x={52} y={84} fontSize={16} fontWeight={600} fill={C.curve}>
                      A
                    </text>
                    {["3x³", "+5x²", "−2x", "+1"].map((t, i) => (
                      <text key={t} x={120 + i * 86} y={84} textAnchor="middle" fontSize={17} fill={C.curve}>
                        {t}
                      </text>
                    ))}

                    <text x={52} y={130} fontSize={16} fontWeight={600} fill={C.point}>
                      +B
                    </text>
                    {["0x³", "+4x²", "0x", "−5"].map((t, i) => (
                      <text key={i} x={120 + i * 86} y={130} textAnchor="middle" fontSize={17} fill={t.startsWith("0") ? C.muted : C.point}>
                        {t}
                      </text>
                    ))}

                    <line x1={46} y1={154} x2={426} y2={154} stroke={C.ink} strokeWidth={2} />

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={192} fontSize={15} fontWeight={700} fill={C.tangent}>
                          A+B
                        </text>
                        {["3x³", "+9x²", "−2x", "−4"].map((t, i) => (
                          <text key={t} x={120 + i * 86} y={192} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                            {t}
                          </text>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={82} y={232} width={344} height={62} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                        <Sketch src={PILA_LIBROS_SRC} x={126} y={263} w={50} h={46} fallback={<PilaLibrosFallback x={126} y={263} />} />
                        <text x={286} y={258} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          Cada grado en su nivel:
                        </text>
                        <text x={286} y={280} textAnchor="middle" fontSize={14} fill={C.ink}>
                          los huecos equivalen a coeficiente 0
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar el opuesto">Restar: cambiar todos los signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>opuesto</strong> de un polinomio se obtiene cambiando el signo de <strong>todos</strong> sus términos:
                  </p>
                  <Formula tex="-(x^3 + 2x^2 - 5x - 11) = -x^3 - 2x^2 + 5x + 11" />
                  <Reveal at={1} beat={beat}>
                    <p>Restar es sumar el opuesto del sustraendo:</p>
                    <Formula tex="(3x + 1) - (2x - 3) = 3x + 1 - 2x + 3 = x + 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      El fallo típico es cambiar solo el primer término: −(2x − 3) es <strong>−2x + 3</strong>, nunca −2x − 3.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cambio de todos los signos para calcular el opuesto y restar">
                    <text x={54} y={44} fontSize={14} fill={C.curve}>
                      Polinomio original Q:
                    </text>
                    {["+x³", "+2x²", "−5x", "−11"].map((t, i) => (
                      <g key={t}>
                        <rect x={54 + i * 94} y={56} width={84} height={44} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={96 + i * 94} y={84} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                          {t}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <text x={54} y={134} fontSize={14} fontWeight={600} fill={C.point}>
                          Opuesto −Q (cambian los cuatro signos):
                        </text>
                        {["−x³", "−2x²", "+5x", "+11"].map((t, i) => (
                          <g key={t}>
                            <rect x={54 + i * 94} y={146} width={84} height={44} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.8} />
                            <text x={96 + i * 94} y={174} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.point}>
                              {t}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={222} width={376} height={64} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={242} y={250} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                          {hsub("(2x² + x − 3) − (x² − 2x + 1) = x² + 3x − 4")}
                        </text>
                        <text x={242} y={272} textAnchor="middle" fontSize={13} fill={C.muted}>
                          −(−2x) = +2x  y  −(+1) = −1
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
              <PageHeading eyebrow="Explicar; anulación de grado y prueba">Bajada de grado y comprobación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al restar dos polinomios del mismo grado, si coinciden sus coeficientes principales, ese término se anula y el <strong>grado baja</strong>:
                  </p>
                  <Formula tex="(3x^3 + 5x^2 - 2x + 1) - (3x^3 + 4x^2 - 5)" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= 0x^3 + x^2 - 2x + 6 = x^2 - 2x + 6 \quad (\text{grado } 2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprueba con x = 1: P(1) = 7, Q(1) = 2 → 7 − 2 = 5, y 1² − 2·1 + 6 = <strong>5</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anulación del término en x³ al restar y comprobación en x = 1">
                    <rect x={54} y={38} width={372} height={54} rx={9} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.7} />
                    <text x={240} y={71} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {hsub("P = 3x³ + 5x² − 2x + 1   |   Q = 3x³ + 4x² − 5")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={118} width={166} height={58} rx={9} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={137} y={145} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                          {hsub("3x³ − 3x³ = 0")}
                        </text>
                        <text x={137} y={165} textAnchor="middle" fontSize={12} fill={C.muted}>
                          el grado baja de 3 a 2
                        </text>

                        <rect x={236} y={118} width={190} height={58} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={331} y={145} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("x² − 2x + 6")}
                        </text>
                        <text x={331} y={165} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          resultado de grado 2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={208} width={372} height={70} rx={10} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.8} />
                        <text x={240} y={236} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          Comprobación con x = 1:
                        </text>
                        <text x={240} y={261} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          P(1) − Q(1) = 7 − 2 = 5  y  (1 − 2 + 6) = 5
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const resText = formatPoly4Result(state.res);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Resta P − Q en columnas</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Calcula <strong>P − Q</strong> con <strong>P = 2x³ − 3x + 4</strong> y <strong>Q = 2x³ − 2x² + x − 1</strong>. Pulsa cada término de <strong>Q</strong> para obtener <strong>−Q</strong> y arrastra las cuatro barras del resultado.
                </p>
                <Note tone="blue">
                  Tu resultado: <strong>{resText}</strong>
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cambiar signos de Q para formar −Q y arrastrar las barras de P − Q">
                  <g pointerEvents="none">
                    <text x={28} y={50} fontSize={15} fontWeight={700} fill={C.curve}>
                      P
                    </text>
                    {COLS.map((c, i) => (
                      <text key={c.label} x={colX(i)} y={50} textAnchor="middle" fontSize={16} fontWeight={600} fill={c.p === 0 ? C.muted : C.curve}>
                        {fmtSignedTerm(c.p, c.unit, i === 0)}
                      </text>
                    ))}
                    <text x={28} y={96} fontSize={14} fontWeight={700} fill={C.point}>
                      −Q
                    </text>
                  </g>

                  <g data-notebook-interactive="true">
                    {COLS.map((c, i) => {
                      const sign = state.signsQ[i]!;
                      const signedVal = sign * Math.abs(c.q);
                      const isOpp = sign === TARGET_SIGNS_Q[i];
                      const col = isOpp ? C.tangent : INK.red;
                      const cx = colX(i);
                      return (
                        <g
                          key={c.label}
                          role="button"
                          tabIndex={0}
                          aria-label={`Cambiar signo en columna ${c.label}: actualmente ${fmtSignedTerm(signedVal, c.unit, i === 0)}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => toggleSignQ4(s, i))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => toggleSignQ4(s, i));
                            }
                          }}
                        >
                          <rect x={cx - 38} y={70} width={76} height={38} rx={7} fill={`${col}1c`} stroke={col} strokeWidth={1.8} />
                          <text x={cx} y={95} textAnchor="middle" fontSize={16} fontWeight={700} fill={col} pointerEvents="none">
                            {fmtSignedTerm(signedVal, c.unit, i === 0)}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <line x1={22} y1={124} x2={446} y2={124} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  <line x1={48} y1={BAR_ZERO} x2={446} y2={BAR_ZERO} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.5} pointerEvents="none" />
                  <text x={40} y={BAR_ZERO + 4} textAnchor="end" fontSize={12} fill={C.muted} pointerEvents="none">
                    0
                  </text>

                  {COLS.map((c, i) => {
                    const cx = colX(i);
                    const val = state.res[i]!;
                    const topY = val >= 0 ? yBar(val) : BAR_ZERO;
                    const h = Math.abs(val) * BAR_STEP;
                    const col = solved ? C.tangent : val < 0 ? INK.red : C.curve;
                    return (
                      <g key={c.label}>
                        <g pointerEvents="none">
                          <line x1={cx} y1={yBar(BAR_MAX)} x2={cx} y2={yBar(BAR_MIN)} stroke="#e3e5f3" strokeWidth={3} />
                          <text x={cx} y={298} textAnchor="middle" fontSize={13} fill={C.muted}>
                            col. {c.label}
                          </text>
                          {h > 0 && (
                            <rect
                              x={cx - 16}
                              y={topY}
                              width={32}
                              height={h}
                              rx={4}
                              fill={`${col}38`}
                              stroke={col}
                              strokeWidth={1.6}
                            />
                          )}
                          <text x={cx + 22} y={yBar(val) + 5} textAnchor="start" fontSize={13} fontWeight={700} fill={col}>
                            {es(val)}
                            {c.unit}
                          </text>
                        </g>
                        <DraggablePoint
                          x={cx}
                          y={yBar(val)}
                          label={`Coeficiente de ${c.label}`}
                          color={solved ? C.tangent : C.point}
                          step={BAR_STEP}
                          onMove={(_, py) => {
                            const nextVal = Math.max(BAR_MIN, Math.min(BAR_MAX, Math.round((BAR_ZERO - py) / BAR_STEP)));
                            setState((s) => ({
                              ...s,
                              res: s.res.map((v, k) => (k === i ? nextVal : v)),
                              checked: false,
                            }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
