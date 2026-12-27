"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { FieldGrid } from "./magnetico";

/** Física 2.º Bachillerato · 3 Campo magnético · 1. Fuerza de Lorentz y espectrómetro de masas. */

/** Reto: un ion positivo (q = 1,6 · 10⁻¹⁹ C; m = 2 · 10⁻²⁶ kg) entra a 1 · 10⁵ m/s en el campo.
 *  r = m·v / (q·B) = 0,0125 / B m → con B = 250 mT, r = 5 cm y llega a la rendija, a 10 cm de la entrada. */
export const B_MIN = 50;
export const B_MAX = 500;
export const B_STEP = 50;
export const SLIT = 10;

type State = { b: number; checked: boolean };
const INITIAL: State = { b: B_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.b === "number" && Number.isInteger(s.b / B_STEP) && s.b >= B_MIN && s.b <= B_MAX;
  return { b: ok ? (s.b as number) : B_MIN, checked: s.checked === true };
};

/** Radio de la trayectoria (cm) con B en militeslas. */
export const radius = (bmT: number) => round6(1250 / bmT);

/** Número para un mensaje: «unos 8,33» si se redondea. */
const about = (x: number) => `${plainRelation(x).startsWith("=") ? "" : "unos "}${num(x)}`;

export function checkSlit(bmT: number) {
  const d = round6(2 * radius(bmT));
  if (d === SLIT)
    return { ok: true, message: "Conseguido: con B = 250 mT el radio es r = m·v / (q·B) = 2 · 10⁻²⁶ · 10⁵ / (1,6 · 10⁻¹⁹ · 0,25) = 0,05 m. El ion da media vuelta y cae a 10 cm de la entrada, en la rendija." };
  return { ok: false, message: d > SLIT ? `Con ${bmT} mT el ion cae a ${about(d)} cm: la curva es demasiado abierta, sube B.` : `Con ${bmT} mT el ion cae a ${about(d)} cm, antes de la rendija: baja B.` };
}

/** Dibujo del reto: entrada en (380, 250); 1 cm = 25 px. */
const EX = 380;
const EY = 250;
const PX = 25;

export default function L12Lorentz() {
  const [state, setState] = useNotebookState("fis2b-12", INITIAL, validate);
  const result = state.checked ? checkSlit(state.b) : null;
  const solved = result?.ok === true;
  const r = radius(state.b) * PX;

  const pages: NotebookPage[] = [
    {
      title: "Fuerza de Lorentz",
      beats: 3,
      tutor: {
        say: ["Un campo magnético solo empuja a las cargas que se mueven, y siempre de lado."],
        doubts: [{ id: "regla", label: "¿Cómo sé hacia dónde va la fuerza?", message: "Producto vectorial v × B: gira v hacia B por el camino corto; el tornillo avanza hacia F. Si la carga es negativa, F va al revés." }],
      },
    },
    {
      title: "Trayectoria circular",
      beats: 3,
      tutor: {
        say: ["Si la carga entra perpendicular al campo, la fuerza de Lorentz hace de fuerza centrípeta."],
        doubts: [{ id: "periodo", label: "¿Por qué el período no depende de la velocidad?", message: "Si va más rápida, el círculo es más grande en la misma proporción: T = 2π·r / v = 2π·m / (q·B)." }],
      },
    },
    {
      title: "Ajusta el espectrómetro",
      done: solved,
      tutor: {
        say: ["Ajusta el campo para que el ion, tras media vuelta, caiga justo en la rendija."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La rendija está a un diámetro de la entrada: 2·r = 10 cm. Despeja B de r = m·v / (q·B)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-12" title="Fuerza de Lorentz" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; F = q·v × B">Fuerza de Lorentz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Sobre una carga q que se mueve con velocidad v en un campo magnético B actúa una fuerza:</p>
                    <Formula tex="\vec F = q\,\vec v \times \vec B \qquad F = q\,v\,B\,\sin\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es perpendicular a v y a B. Si la carga está quieta o se mueve paralela a B, no hay fuerza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Como es perpendicular a la velocidad, no hace trabajo: cambia la dirección del movimiento, no la rapidez.</p>
                    <Note tone="blue">B se mide en teslas: 1 T = 1 N / (A·m).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga positiva que se mueve en un campo que entra en el papel">
                    <FieldGrid x={40} y={30} w={400} h={260} />
                    <text x={60} y={300} fontSize={12} fill={C.muted}>B entra en el papel</text>
                    <circle cx={220} cy={180} r={12} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <text x={220} y={185} textAnchor="middle" fontSize={14} fill={C.derivative}>+</text>
                    <Arrow x1={236} y1={180} x2={330} y2={180} color={C.point} label="v" labelSide="tip" width={2.5} />
                    {beat >= 1 && <Arrow x1={220} y1={164} x2={220} y2={84} color={C.derivative} label="F" labelSide="tip" width={2.5} />}
                    {beat >= 2 && <path d="M220,180 A110,110 0 0 0 330,70" fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; r = m·v / (q·B)">Trayectoria circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si v es perpendicular a B, la fuerza tiene módulo constante y apunta al centro: la carga describe una circunferencia.</p>
                    <Formula tex="q\,v\,B = \dfrac{m\,v^2}{r} \;\Rightarrow\; r = \dfrac{m\,v}{q\,B}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El período no depende de la velocidad:</p>
                    <Formula tex="T = \dfrac{2\pi\,m}{q\,B}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Espectrómetro de masas:</strong> iones con la misma carga y velocidad pero distinta masa describen radios distintos y caen en sitios distintos. Así se separan isótopos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos isótopos describen semicircunferencias de distinto radio">
                    <FieldGrid x={40} y={30} w={400} h={220} />
                    <line x1={40} y1={250} x2={440} y2={250} stroke={C.ink} strokeWidth={3} />
                    <Arrow x1={400} y1={300} x2={400} y2={256} color={C.point} label="iones" labelSide="right" width={2} />
                    <path d="M400,250 A100,100 0 0 0 200,250" fill="none" stroke={C.derivative} strokeWidth={2.5} />
                    {beat >= 2 && <path d="M400,250 A130,130 0 0 0 140,250" fill="none" stroke={C.secant} strokeWidth={2.5} />}
                    {beat >= 2 && <text x={200} y={272} textAnchor="middle" fontSize={11} fill={C.derivative}>ligero</text>}
                    {beat >= 2 && <text x={140} y={272} textAnchor="middle" fontSize={11} fill={C.secant}>pesado</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el espectrómetro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un ion positivo (q = 1,6 · 10⁻¹⁹ C; m = 2 · 10⁻²⁶ kg) entra a 1 · 10⁵ m/s en un campo que entra en el papel. Elige B para que caiga en la rendija, a 10 cm de la entrada.</p>
                <p className="nb-caption">Arrastra el punto de la escala del campo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: campo que lleva el ion a la rendija">
                  <defs>
                    <clipPath id="fis2b12-clip">
                      <rect x={40} y={20} width={400} height={230} />
                    </clipPath>
                  </defs>
                  <FieldGrid x={40} y={20} w={400} h={230} />
                  <line x1={40} y1={EY} x2={EX - SLIT * PX - 8} y2={EY} stroke={C.ink} strokeWidth={3} />
                  <line x1={EX - SLIT * PX + 8} y1={EY} x2={EX - 8} y2={EY} stroke={C.ink} strokeWidth={3} />
                  <line x1={EX + 8} y1={EY} x2={440} y2={EY} stroke={C.ink} strokeWidth={3} />
                  <text x={EX - SLIT * PX} y={EY + 20} textAnchor="middle" fontSize={11} fill={C.ink}>rendija</text>
                  <text x={EX} y={EY + 20} textAnchor="middle" fontSize={11} fill={C.ink}>entrada</text>
                  <path d={`M${EX},${EY} A${r},${r} 0 0 0 ${EX - 2 * r},${EY}`} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2.5} clipPath="url(#fis2b12-clip)" />
                  <text x={460} y={14} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`r ${plainRelation(radius(state.b))} cm`}</text>
                  <Scale x0={180} y={300} width={180} min={B_MIN} max={B_MAX} step={B_STEP} value={state.b} label="campo" unit="mT" color={C.point} onChange={(n) => setState((s) => (s.b === n ? s : { b: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
