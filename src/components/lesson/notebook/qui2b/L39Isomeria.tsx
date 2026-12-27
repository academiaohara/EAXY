"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Química 2.º Bachillerato · 9 Química orgánica · 1. Isomería espacial: geométrica y óptica. */

/** 2-cloro-3-metilpentano: CH₃–CHCl–CH(CH₃)–CH₂–CH₃. Son quirales C2 y C3. */
export const CARBONS = [
  { label: "CH₃", why: "tiene tres hidrógenos iguales" },
  { label: "CHCl", why: "" },
  { label: "CH", why: "" },
  { label: "CH₂", why: "tiene dos hidrógenos iguales" },
  { label: "CH₃", why: "tiene tres hidrógenos iguales" },
];
export const TARGET = [false, true, true, false, false];

type State = { marks: boolean[]; checked: boolean };
const INITIAL: State = { marks: [false, false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.marks) && s.marks.length === 5 && s.marks.every((m) => typeof m === "boolean");
  return { marks: ok ? (s.marks as boolean[]) : INITIAL.marks, checked: s.checked === true };
};

export function checkChiral(marks: boolean[]) {
  for (let k = 0; k < 5; k += 1) {
    if (marks[k] && !TARGET[k]) return { ok: false, message: `El C${k + 1} no es quiral: ${CARBONS[k].why}.` };
  }
  const missing = TARGET.findIndex((t, k) => t && !marks[k]);
  if (missing >= 0) return { ok: false, message: `Falta un carbono quiral. Mira el C${missing + 1}: ¿sus cuatro sustituyentes son distintos?` };
  return { ok: true, message: "Conseguido: el C2 (H, Cl, CH₃ y el resto de la cadena) y el C3 (H, CH₃, C₂H₅ y CHClCH₃) son quirales. Con dos centros quirales hay hasta 2² = 4 estereoisómeros." };
}

const XS = [70, 150, 230, 310, 390];
const YS = [170, 130, 170, 130, 170];
/** Posición del rótulo C1…C5, al lado contrario de su sustituyente. */
const NUM_DY = [34, 34, -26, -26, 34];

export default function L39Isomeria() {
  const [state, setState] = useNotebookState("qui2b-39", INITIAL, validate);
  const result = state.checked ? checkChiral(state.marks) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Isomería geométrica",
      beats: 3,
      tutor: {
        say: ["El doble enlace no gira: los grupos de cada carbono quedan fijos a un lado o al otro."],
        doubts: [{ id: "condicion", label: "¿Cuándo hay isómeros cis y trans?", message: "Cuando cada carbono del doble enlace tiene dos sustituyentes distintos. El propeno, con dos H en un carbono, no tiene." }],
      },
    },
    {
      title: "Isomería óptica",
      beats: 3,
      tutor: {
        say: ["Un carbono con cuatro sustituyentes distintos es quiral: la molécula y su imagen en el espejo no se superponen."],
        doubts: [{ id: "luz", label: "¿Por qué se llama óptica?", message: "Los dos enantiómeros giran el plano de la luz polarizada el mismo ángulo, pero en sentidos opuestos." }],
      },
    },
    {
      title: "Buscar los carbonos quirales",
      done: solved,
      tutor: {
        say: ["Marca todos los carbonos quirales del 2-cloro-3-metilpentano."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un carbono con dos o tres H iguales nunca es quiral. Mira los que solo tienen un H." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-39" title="Isomería espacial" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; el but-2-eno">Isomería geométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hay dos but-2-enos con la misma fórmula y los mismos enlaces, pero distintos puntos de ebullición.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cis</strong>: los dos CH₃ al mismo lado del doble enlace. <strong>Trans</strong>: en lados opuestos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Para pasar de uno a otro habría que romper el enlace π.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="cis- y trans-but-2-eno">
                    {[0, 1].map((k) => {
                      const ox = 40 + k * 230;
                      const trans = k === 1;
                      return (
                        <g key={k}>
                          <line x1={ox + 60} y1={158} x2={ox + 130} y2={158} stroke={C.ink} strokeWidth={2} />
                          <line x1={ox + 60} y1={166} x2={ox + 130} y2={166} stroke={C.ink} strokeWidth={2} />
                          <text x={ox + 52} y={166} textAnchor="end" fontSize={15} fill={C.ink}>C</text>
                          <text x={ox + 138} y={166} fontSize={15} fill={C.ink}>C</text>
                          <line x1={ox + 40} y1={150} x2={ox + 20} y2={110} stroke={C.ink} />
                          <line x1={ox + 40} y1={172} x2={ox + 20} y2={212} stroke={C.ink} />
                          <line x1={ox + 150} y1={150} x2={ox + 170} y2={110} stroke={C.ink} />
                          <line x1={ox + 150} y1={172} x2={ox + 170} y2={212} stroke={C.ink} />
                          <text x={ox + 18} y={102} textAnchor="middle" fontSize={13} fill={C.point}>{hsub("CH₃")}</text>
                          <text x={ox + 18} y={230} textAnchor="middle" fontSize={13} fill={C.muted}>H</text>
                          <text x={ox + 172} y={trans ? 230 : 102} textAnchor="middle" fontSize={13} fill={C.point}>{hsub("CH₃")}</text>
                          <text x={ox + 172} y={trans ? 102 : 230} textAnchor="middle" fontSize={13} fill={C.muted}>H</text>
                          {beat >= 1 && <text x={ox + 95} y={270} textAnchor="middle" fontSize={14} fill={C.ink}>{trans ? "trans" : "cis"}</text>}
                          {beat >= 1 && <text x={ox + 95} y={292} textAnchor="middle" fontSize={11} fill={C.muted}>{trans ? "ebulle a 1 °C" : "ebulle a 4 °C"}</text>}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; la molécula y su espejo">Isomería óptica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El C2 del butan-2-ol lleva H, OH, CH₃ y C₂H₅: cuatro grupos distintos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su imagen especular no se puede superponer, como la mano izquierda y la derecha. Son <strong>enantiómeros</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con <em>n</em> carbonos quirales hay como máximo 2<sup>n</sup> estereoisómeros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Butan-2-ol y su imagen especular">
                    {[0, 1].map((k) => {
                      const cx = k === 0 ? 130 : 350;
                      const s = k === 0 ? 1 : -1;
                      if (k === 1 && beat < 1) return null;
                      return (
                        <g key={k}>
                          <text x={cx} y={165} textAnchor="middle" fontSize={16} fill={C.ink}>C*</text>
                          <line x1={cx} y1={145} x2={cx} y2={100} stroke={C.ink} />
                          <text x={cx} y={92} textAnchor="middle" fontSize={13} fill={C.ink}>H</text>
                          <line x1={cx - 14 * s} y1={170} x2={cx - 60 * s} y2={210} stroke={C.ink} />
                          <text x={cx - 72 * s} y={226} textAnchor="middle" fontSize={13} fill={C.curve}>OH</text>
                          <line x1={cx + 14 * s} y1={170} x2={cx + 60 * s} y2={210} stroke={C.ink} strokeWidth={3} />
                          <text x={cx + 72 * s} y={226} textAnchor="middle" fontSize={13} fill={C.point}>{hsub("CH₃")}</text>
                          <line x1={cx} y1={172} x2={cx} y2={240} stroke={C.ink} strokeDasharray="4 3" />
                          <text x={cx} y={258} textAnchor="middle" fontSize={13} fill={C.secant}>{hsub("C₂H₅")}</text>
                        </g>
                      );
                    })}
                    {beat >= 1 && <line x1={240} y1={60} x2={240} y2={280} stroke={C.muted} strokeWidth={2} strokeDasharray="8 4" />}
                    {beat >= 1 && <text x={240} y={50} textAnchor="middle" fontSize={11} fill={C.muted}>espejo</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Buscar los carbonos quirales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Marca todos los carbonos quirales del 2-cloro-3-metilpentano.</p>
                <p className="nb-caption">Pulsa un carbono de la cadena para marcarlo con un asterisco o quitárselo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: 2-cloro-3-metilpentano">
                  {XS.slice(1).map((x, k) => (
                    <line key={x} x1={XS[k]} y1={YS[k]} x2={x} y2={YS[k + 1]} stroke={C.ink} strokeWidth={2} />
                  ))}
                  <line x1={150} y1={130} x2={150} y2={70} stroke={C.ink} strokeWidth={2} />
                  <line x1={230} y1={170} x2={230} y2={230} stroke={C.ink} strokeWidth={2} />
                  {CARBONS.map((c, k) => {
                    const on = state.marks[k];
                    const color = solved && on ? C.tangent : on ? C.point : C.ink;
                    const toggle = () =>
                      setState((s) => ({ marks: s.marks.map((m, j) => (j === k ? !m : m)), checked: false }));
                    return (
                      <g
                        key={k}
                        role="button"
                        tabIndex={0}
                        aria-label={`C${k + 1}: ${on ? "quiral" : "sin marcar"}`}
                        style={{ cursor: "pointer" }}
                        onClick={toggle}
                        onKeyDown={(ev) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            toggle();
                          }
                        }}
                      >
                        <rect x={XS[k] - 30} y={YS[k] - 18} width={60} height={34} rx={10} fill="#fff" />
                        <rect x={XS[k] - 30} y={YS[k] - 18} width={60} height={34} rx={10} fill={on ? `${color}22` : "#fff"} stroke={color} strokeWidth={on ? 2 : 1} />
                        <text x={XS[k]} y={YS[k] + 5} textAnchor="middle" fontSize={14} fill={color}>{hsub(c.label)}{on ? "*" : ""}</text>
                        <text x={XS[k]} y={YS[k] + NUM_DY[k]} textAnchor="middle" fontSize={10} fill={C.muted}>{`C${k + 1}`}</text>
                      </g>
                    );
                  })}
                  <text x={150} y={62} textAnchor="middle" fontSize={13} fill={C.curve}>Cl</text>
                  <text x={230} y={250} textAnchor="middle" fontSize={13} fill={C.ink}>{hsub("CH₃")}</text>
                  <text x={240} y={300} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {`marcados: ${state.marks.filter(Boolean).length}`}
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
