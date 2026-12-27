"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 5. Modelo estándar. */

/** Reto: montar protón (uud, carga +1) y neutrón (udd, carga 0) con tres quarks cada uno.
 *  Con k quarks u y 3 − k quarks d, la carga es 2k/3 − (3 − k)/3 = k − 1. */
type State = { p: number; n: number; checked: boolean };
const INITIAL: State = { p: 0, n: 0, checked: false };
const intIn = (x: unknown) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x <= 3;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: intIn(s.p) ? (s.p as number) : 0, n: intIn(s.n) ? (s.n as number) : 0, checked: s.checked === true };
};

/** Carga (en unidades de e) de un hadrón con k quarks u y 3 − k quarks d. */
export const charge = (k: number) => k - 1;
export const quarks = (k: number) => "u".repeat(k) + "d".repeat(3 - k);
const signed = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

export function checkHadrons(p: number, n: number) {
  if (p === 2 && n === 1)
    return { ok: true, message: "Conseguido: protón uud, con 2/3 + 2/3 − 1/3 = +1, y neutrón udd, con 2/3 − 1/3 − 1/3 = 0. Los gluones mantienen unidos a los quarks." };
  const bad: string[] = [];
  if (p !== 2) bad.push(`el protón (${quarks(p)}) tiene carga ${signed(charge(p))} y debe tener +1`);
  if (n !== 1) bad.push(`el neutrón (${quarks(n)}) tiene carga ${signed(charge(n))} y debe tener 0`);
  return { ok: false, message: `Aún no: ${bad.join("; ")}.` };
}

function Hadron({ x, y, k, name, color }: { x: number; y: number; k: number; name: string; color: string }) {
  const q = quarks(k).split("");
  return (
    <g>
      <circle cx={x} cy={y} r={54} fill={`${color}18`} stroke={color} strokeWidth={2} />
      {q.map((c, i) => {
        const a = (-90 + i * 120) * (Math.PI / 180);
        const qx = x + 26 * Math.cos(a);
        const qy = y + 26 * Math.sin(a);
        return (
          <g key={i}>
            <circle cx={qx} cy={qy} r={15} fill={c === "u" ? `${C.curve}aa` : `${C.secant}aa`} stroke={C.ink} />
            <text x={qx} y={qy + 5} textAnchor="middle" fontSize={14} fill={C.ink}>{c}</text>
          </g>
        );
      })}
      <text x={x} y={y + 76} textAnchor="middle" fontSize={12} fill={C.ink}>{name}</text>
      <text x={x} y={y - 64} textAnchor="middle" fontSize={13} fill={color}>{`carga ${signed(charge(k))}`}</text>
    </g>
  );
}

const FERMIONS = [
  ["u", "c", "t"],
  ["d", "s", "b"],
  ["e", "μ", "τ"],
  ["νe", "νμ", "ντ"],
];
const BOSONS = [
  { s: "γ", name: "fotón; electromagnética" },
  { s: "g", name: "gluón; fuerte" },
  { s: "W, Z", name: "débil" },
  { s: "H", name: "Higgs; da masa" },
];

export default function L51ModeloEstandar() {
  const [state, setState] = useNotebookState("fis2b-51", INITIAL, validate);
  const result = state.checked ? checkHadrons(state.p, state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Partículas de materia",
      beats: 3,
      tutor: {
        say: ["Toda la materia ordinaria está hecha de quarks u y d y de electrones. El resto de partículas aparecen en aceleradores y rayos cósmicos."],
        doubts: [{ id: "familias", label: "¿Para qué sirven las otras familias?", message: "Son copias más pesadas e inestables de la primera. Se desintegran enseguida en partículas de la primera familia." }],
      },
    },
    {
      title: "Interacciones y bosones",
      beats: 3,
      tutor: {
        say: ["En el modelo estándar, las fuerzas se transmiten intercambiando partículas: los bosones."],
        doubts: [{ id: "gravedad", label: "¿Y la gravedad?", message: "No entra en el modelo estándar. Se ha propuesto un gravitón, pero nadie lo ha detectado ni hay una teoría cuántica de la gravedad comprobada." }],
      },
    },
    {
      title: "Protón y neutrón",
      done: solved,
      tutor: {
        say: ["Monta el protón y el neutrón con tres quarks cada uno hasta que su carga sea la correcta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El quark u tiene carga +2/3 y el d, −1/3. El protón tiene carga +1 y el neutrón, 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-51" title="Modelo estándar" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; quarks y leptones">Partículas de materia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las partículas de materia, los <strong>fermiones</strong>, son de dos tipos: <strong>quarks</strong> y <strong>leptones</strong>, en tres familias.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los quarks tienen carga fraccionaria (u: +2/3; d: −1/3) y nunca aparecen sueltos: forman <strong>hadrones</strong>, como el protón y el neutrón.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los leptones (electrón, muón, tau y sus neutrinos) no sienten la interacción fuerte.</p>
                    <Note tone="blue">Cada partícula tiene su antipartícula, con la misma masa y carga opuesta.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de quarks y leptones en tres familias">
                    {["1.ª", "2.ª", "3.ª"].map((f, j) => (
                      <text key={f} x={170 + j * 80} y={44} textAnchor="middle" fontSize={11} fill={C.muted}>{`${f} familia`}</text>
                    ))}
                    {FERMIONS.map((row, i) => {
                      const show = i < 2 || beat >= 2;
                      const col = i < 2 ? C.curve : C.secant;
                      return show ? (
                        <g key={i}>
                          {row.map((p, j) => (
                            <g key={p}>
                              <rect x={140 + j * 80} y={60 + i * 56} width={60} height={44} rx={8} fill={`${col}${j === 0 ? "44" : "18"}`} stroke={col} />
                              <text x={170 + j * 80} y={88 + i * 56} textAnchor="middle" fontSize={15} fill={C.ink}>{p}</text>
                            </g>
                          ))}
                        </g>
                      ) : null;
                    })}
                    <text x={120} y={116} textAnchor="end" fontSize={12} fill={C.curve}>quarks</text>
                    {beat >= 2 && <text x={120} y={228} textAnchor="end" fontSize={12} fill={C.secant}>leptones</text>}
                    {beat >= 1 && <text x={250} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>la materia ordinaria: u, d y e</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; partículas mensajeras">Interacciones y bosones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Electromagnética</strong>: el fotón. <strong>Fuerte</strong>: los gluones, que unen los quarks.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Débil</strong>: los bosones W y Z, responsables de la desintegración β.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>bosón de Higgs</strong>, detectado en el CERN en 2012, explica por qué las partículas tienen masa.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bosones del modelo estándar y la interacción que transmite cada uno">
                    {BOSONS.map((b, i) => {
                      const show = i < 2 || beat >= i - 1;
                      return show ? (
                        <g key={b.s}>
                          <circle cx={110} cy={60 + i * 64} r={24} fill={`${C.point}33`} stroke={C.point} />
                          <text x={110} y={66 + i * 64} textAnchor="middle" fontSize={15} fill={C.ink}>{b.s}</text>
                          <text x={150} y={65 + i * 64} fontSize={13} fill={C.ink}>{b.name}</text>
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Protón y neutrón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cada hadrón lleva tres quarks, u o d. Elige cuántos son u en el protón y en el neutrón hasta que los dos tengan su carga.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas; los quarks que no son u son d.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: quarks del protón y del neutrón">
                  <Hadron x={140} y={120} k={state.p} name="protón" color={solved || charge(state.p) === 1 ? C.tangent : C.point} />
                  <Hadron x={340} y={120} k={state.n} name="neutrón" color={solved || charge(state.n) === 0 ? C.tangent : C.point} />
                  <text x={240} y={236} textAnchor="middle" fontSize={11} fill={C.muted}>u: +2/3; d: −1/3</text>
                  <Scale x0={200} y={264} width={140} min={0} max={3} step={1} value={state.p} label="u en el protón" unit="" color={C.curve} onChange={(v) => setState((s) => (s.p === v ? s : { ...s, p: v, checked: false }))} />
                  <Scale x0={200} y={300} width={140} min={0} max={3} step={1} value={state.n} label="u en el neutrón" unit="" color={C.secant} onChange={(v) => setState((s) => (s.n === v ? s : { ...s, n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
