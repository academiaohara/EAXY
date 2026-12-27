"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

/** Química 2.º Bachillerato · 9 Química orgánica · 2. Tipos de reacciones orgánicas. */

export const TYPES = ["sustitución", "adición", "eliminación", "condensación"];
const TYPE_COLORS = ["#2563eb", "#16a34a", "#ea580c", "#9333ea"];

export const REACTIONS = [
  { short: "metano + Cl₂", eq: "CH₄ + Cl₂ → CH₃Cl + HCl", type: 0 },
  { short: "eteno + Br₂", eq: "CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br", type: 1 },
  { short: "etanol caliente", eq: "CH₃CH₂OH → CH₂=CH₂ + H₂O", type: 2 },
  { short: "ácido + alcohol", eq: "CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O", type: 3 },
  { short: "bromoetano + OH⁻", eq: "CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻", type: 0 },
];

type State = { types: number[]; checked: boolean };
const INITIAL: State = { types: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.types) && s.types.length === REACTIONS.length && s.types.every((t) => Number.isInteger(t) && t >= 0 && t < 4);
  return { types: ok ? (s.types as number[]) : INITIAL.types, checked: s.checked === true };
};

const HINTS = [
  "un átomo o grupo cambia su sitio con otro",
  "el doble enlace se abre y los dos átomos se suman a la molécula",
  "la molécula pierde H₂O y aparece un doble enlace",
  "dos moléculas se unen y sueltan una pequeña, el agua",
];

export function checkReactions(types: number[]) {
  const wrong = REACTIONS.findIndex((r, k) => types[k] !== r.type);
  if (wrong < 0) return { ok: true, message: "Conseguido: dos sustituciones, una adición al doble enlace, una eliminación (deshidratación del etanol) y una condensación (esterificación)." };
  const r = REACTIONS[wrong];
  return { ok: false, message: `Revisa «${r.short}»: ${HINTS[r.type]}.` };
}

export default function L40Reacciones() {
  const [state, setState] = useNotebookState("qui2b-40", INITIAL, validate);
  const result = state.checked ? checkReactions(state.types) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sustitución y adición",
      beats: 3,
      tutor: {
        say: ["En la sustitución, un grupo cambia su sitio con otro. En la adición, un enlace múltiple se abre y la molécula gana átomos."],
        doubts: [{ id: "markovnikov", label: "¿Dónde va el H al sumar HBr al propeno?", message: "Según la regla de Markovnikov, el H va al carbono del doble enlace que ya tenía más hidrógenos; el Br, al otro." }],
      },
    },
    {
      title: "Eliminación y condensación",
      beats: 3,
      tutor: {
        say: ["La eliminación es la inversa de la adición: la molécula pierde átomos y forma un doble enlace. En la condensación, dos moléculas se unen y sueltan otra pequeña."],
        doubts: [{ id: "ester", label: "¿La esterificación es una condensación?", message: "Sí: el ácido y el alcohol se unen y liberan una molécula de agua." }],
      },
    },
    {
      title: "Clasificar reacciones",
      done: solved,
      tutor: {
        say: ["Asigna a cada reacción su tipo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuenta las moléculas: dos que dan una es adición; una que da dos, eliminación; dos que dan dos, sustitución o condensación." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-40" title="Reacciones orgánicas" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; cambiar y sumar">Sustitución y adición</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A la luz, el cloro sustituye un hidrógeno del metano.</p>
                    <Formula tex="\text{CH}_4 + \text{Cl}_2 \to \text{CH}_3\text{Cl} + \text{HCl}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El bromo se suma al doble enlace del eteno y lo convierte en simple.</p>
                    <Formula tex="\text{CH}_2{=}\text{CH}_2 + \text{Br}_2 \to \text{CH}_2\text{Br–CH}_2\text{Br}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El agua de bromo pierde su color: así se reconocen los dobles enlaces.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustitución en el metano y adición al eteno">
                    <text x={240} y={60} textAnchor="middle" fontSize={13} fill={C.muted}>sustitución</text>
                    <text x={120} y={100} textAnchor="middle" fontSize={16} fill={C.ink}>{hsub("H₃C–H")}</text>
                    <text x={240} y={100} textAnchor="middle" fontSize={16} fill={C.muted}>→</text>
                    <text x={360} y={100} textAnchor="middle" fontSize={16} fill={C.ink}>
                      {hsub("H₃C–")}
                      <tspan fill={C.curve}>Cl</tspan>
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={180} textAnchor="middle" fontSize={13} fill={C.muted}>adición</text>
                        <text x={120} y={220} textAnchor="middle" fontSize={16} fill={C.ink}>{hsub("H₂C=CH₂")}</text>
                        <text x={240} y={220} textAnchor="middle" fontSize={16} fill={C.muted}>→</text>
                        <text x={360} y={220} textAnchor="middle" fontSize={16} fill={C.ink}>
                          <tspan fill={C.secant}>Br</tspan>
                          {hsub("H₂C–CH₂")}
                          <tspan fill={C.secant}>Br</tspan>
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={330} y={250} width={24} height={40} fill="#ea580c" opacity={0.5} stroke={C.ink} />
                        <rect x={380} y={250} width={24} height={40} fill="#fff" stroke={C.ink} />
                        <text x={367} y={276} textAnchor="middle" fontSize={12} fill={C.muted}>→</text>
                        <text x={300} y={276} textAnchor="end" fontSize={11} fill={C.muted}>agua de bromo + eteno</text>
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
              <PageHeading eyebrow="Demostrar; quitar y unir">Eliminación y condensación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con ácido sulfúrico y calor, el etanol pierde agua y da eteno: una <strong>eliminación</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un ácido y un alcohol se unen en un éster y liberan agua: una <strong>condensación</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las condensaciones repetidas forman poliésteres y poliamidas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Eliminación del etanol y esterificación">
                    <text x={240} y={60} textAnchor="middle" fontSize={13} fill={C.muted}>eliminación</text>
                    <text x={120} y={100} textAnchor="middle" fontSize={15} fill={C.ink}>
                      <tspan fill={C.curve}>H</tspan>
                      {hsub("–CH₂–CH₂–")}
                      <tspan fill={C.curve}>OH</tspan>
                    </text>
                    <text x={240} y={100} textAnchor="middle" fontSize={15} fill={C.muted}>→</text>
                    <text x={360} y={100} textAnchor="middle" fontSize={15} fill={C.ink}>
                      {hsub("H₂C=CH₂ + ")}
                      <tspan fill={C.curve}>{hsub("H₂O")}</tspan>
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={180} textAnchor="middle" fontSize={13} fill={C.muted}>condensación</text>
                        <text x={240} y={220} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {hsub("CH₃CO–")}
                          <tspan fill={C.curve}>OH</tspan>
                          {" + "}
                          <tspan fill={C.curve}>H</tspan>
                          {hsub("O–CH₃")}
                        </text>
                        <text x={240} y={256} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {hsub("→ CH₃CO–O–CH₃ + ")}
                          <tspan fill={C.curve}>{hsub("H₂O")}</tspan>
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Clasificar reacciones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Asigna a cada reacción su tipo: sustitución, adición, eliminación o condensación.</p>
                <p className="nb-caption">Pulsa la etiqueta de cada reacción para cambiar de tipo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: clasificar cinco reacciones orgánicas">
                  {REACTIONS.map((r, k) => {
                    const y = 50 + k * 56;
                    const t = state.types[k];
                    const color = solved ? C.tangent : TYPE_COLORS[t];
                    const toggle = () =>
                      setState((s) => ({ types: s.types.map((v, j) => (j === k ? (v + 1) % 4 : v)), checked: false }));
                    return (
                      <g key={r.short}>
                        <text x={10} y={y + 5} fontSize={12} fill={C.ink}>{hsub(r.eq)}</text>
                        <g
                          role="button"
                          tabIndex={0}
                          aria-label={`${r.short}: ${TYPES[t]}`}
                          style={{ cursor: "pointer" }}
                          onClick={toggle}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              toggle();
                            }
                          }}
                        >
                          <rect x={364} y={y - 14} width={108} height={28} rx={14} fill={`${color}1f`} stroke={color} />
                          <text x={418} y={y + 5} textAnchor="middle" fontSize={12} fill={color}>{TYPES[t]}</text>
                        </g>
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
