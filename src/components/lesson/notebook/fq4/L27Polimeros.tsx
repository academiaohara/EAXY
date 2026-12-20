"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";

import { hsub } from "../svg-sub";
import { HeliceAdnSketch } from "./tema6-sketches";
/** Física y Química 4.º ESO · 06 Química del carbono · 5. Polímeros y biomoléculas. */

/** Reto: un trozo de cadena de polietileno de 280 u. Cada eslabón −CH₂−CH₂− pesa 28 u: 10 eslabones. */
export const MONOMER_U = 28;
export const TARGET_U = 280;
export const MAX_LINKS = 12;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 0 && s.n <= MAX_LINKS;
  return { n: ok ? (s.n as number) : 3, checked: s.checked === true };
};

export const chainMass = (n: number) => n * MONOMER_U;

export function checkChain(n: number) {
  const m = chainMass(n);
  if (m === TARGET_U) return { ok: true, message: "Conseguido: 10 eslabones de etileno · 28 u = 280 u. El grado de polimerización es 10." };
  return { ok: false, message: `${n} eslabones pesan ${n} · 28 = ${m} u. La cadena tiene que pesar 280 u.` };
}

/** Cadena de eslabones (bolas unidas) en dos filas. */
function Links({ n, color, y0 = 90, joined = true }: { n: number; color: string; y0?: number; joined?: boolean }) {
  const per = 6;
  const pos = (i: number) => {
    const row = Math.floor(i / per);
    const col = i % per;
    return { x: 90 + (row % 2 === 0 ? col : per - 1 - col) * 60, y: y0 + row * 60 };
  };
  return (
    <g pointerEvents="none">
      {Array.from({ length: joined ? Math.max(0, n - 1) : 0 }, (_, i) => {
        const a = pos(i);
        const b = pos(i + 1);
        return (
          <g key={`l${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeOpacity={0.22} strokeWidth={8} strokeLinecap="round" />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const p = joined ? pos(i) : { x: 112 + i * 128, y: y0 };
        return (
          <g key={i}>
            <rect
              x={p.x - (joined ? 24 : 48)}
              y={p.y - 13}
              width={joined ? 48 : 96}
              height={26}
              rx={13}
              fill="#fffef7"
              stroke={color}
              strokeWidth={1.6}
            />
            <rect x={p.x - (joined ? 24 : 48)} y={p.y - 13} width={joined ? 48 : 96} height={26} rx={13} fill={`${color}2a`} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.ink}>
              {hsub(joined ? "CH₂−CH₂" : "CH₂=CH₂")}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export default function L27Polimeros() {
  const [state, setState] = useNotebookState("fq4-27", INITIAL, validate);
  const result = state.checked ? checkChain(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Monómeros y polímeros",
      beats: 2,
      tutor: {
        say: ["Un polímero es una molécula gigante formada por la repetición de una unidad pequeña, el monómero."],
        doubts: [
          {
            id: "plasticos",
            label: "¿Todos los plásticos son polímeros?",
            message: "Sí: polietileno, PVC, poliestireno, PET… Cambia el monómero y con él las propiedades.",
          },
        ],
      },
    },
    {
      title: "Biomoléculas",
      beats: 3,
      tutor: {
        say: ["Los seres vivos también están hechos de polímeros naturales."],
        doubts: [
          { id: "adn", label: "¿El ADN también?", message: "Sí: es un polímero de nucleótidos. Su secuencia guarda la información genética." },
        ],
      },
    },
    {
      title: "Alarga la cadena de polietileno",
      done: solved,
      tutor: {
        say: ["Añade eslabones de etileno hasta que el trozo de cadena pese 280 u."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada eslabón C₂H₄ pesa 2 · 12 + 4 · 1 = 28 u." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-27" title="Polímeros y biomoléculas" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; eslabones que se repiten">Monómeros y polímeros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la polimerización del etileno se abre el doble enlace y los monómeros se enganchan uno tras otro.</p>
                    <Formula tex="n\ \text{CH}_2{=}\text{CH}_2 \rightarrow (\text{−CH}_2\text{−CH}_2\text{−})_n" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      n, el <strong>grado de polimerización</strong>, puede ser de miles. La masa de la cadena es n · masa del monómero.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Monómeros de etileno que se unen en cadena">
                    <rect x={24} y={24} width={432} height={268} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <rect x={118} y={40} width={244} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                    <text x={240} y={57} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve} pointerEvents="none">
                      {beat >= 1 ? "9 eslabones unidos → macromolécula" : "3 monómeros de etileno"}
                    </text>
                    <Links n={beat >= 1 ? 9 : 3} color={C.curve} y0={110} joined={beat >= 1} />
                    <rect x={92} y={232} width={296} height={32} rx={16} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                    <text x={240} y={253} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink} pointerEvents="none">
                      {hsub(beat >= 1 ? "polietileno · cadena larga de C₂H₄" : "unidad base: etileno (C₂H₄)")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; polímeros naturales">Biomoléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Glúcidos</strong>: el almidón y la celulosa son cadenas de glucosa.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Proteínas</strong>: cadenas de aminoácidos. Hay 20 tipos distintos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Ácidos nucleicos</strong>: ADN y ARN, cadenas de nucleótidos.
                    </p>
                    <Note tone="blue">Los lípidos pueden tener largas cadenas de carbono sin ser polímeros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polímeros naturales y sus monómeros">
                    {[
                      { poly: "almidón", mono: "glucosa", color: C.curve },
                      { poly: "proteína", mono: "aminoácidos", color: C.derivative },
                      { poly: "ADN", mono: "nucleótidos", color: C.secant },
                    ].map((row, i) => {
                      const y = 24 + i * 94;
                      return (
                        <g key={row.poly} opacity={beat >= i ? 1 : 0.2} pointerEvents="none">
                          <rect
                            x={20}
                            y={y}
                            width={440}
                            height={82}
                            rx={14}
                            fill="#faf6ec"
                            stroke={beat === i ? row.color : "#d9d0be"}
                            strokeWidth={beat === i ? 1.6 : 1.3}
                          />
                          <line x1={48} y1={y + 41} x2={178} y2={y + 41} stroke={C.ink} strokeWidth={2} />
                          {Array.from({ length: 6 }, (_, k) => (
                            <circle key={k} cx={48 + k * 26} cy={y + 41} r={10} fill="#fffef7" stroke={row.color} strokeWidth={1.8} />
                          ))}
                          {Array.from({ length: 6 }, (_, k) => (
                            <circle key={`f${k}`} cx={48 + k * 26} cy={y + 41} r={7.5} fill={`${row.color}44`} />
                          ))}
                          <text x={210} y={y + 36} fontSize={15.5} fontWeight={700} fill={C.ink}>
                            {row.poly}
                          </text>
                          <text x={210} y={y + 56} fontSize={12.5} fill={C.muted}>
                            {`monómero: ${row.mono}`}
                          </text>
                          {row.poly === "ADN" && <HeliceAdnSketch x={418} y={y + 41} w={52} />}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Alarga la cadena de polietileno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un trozo de cadena de polietileno pesa 280 u. ¿Cuántos eslabones de etileno (C₂H₄) tiene? (C = 12 u, H = 1 u)
                </p>
                <p className="nb-caption">
                  Elige una o tres moléculas de etileno para incorporarlas a la cadena. Usa las tijeras para quitar el último eslabón.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: eslabones de una cadena de polietileno de 280 u">
                  <rect x={24} y={16} width={432} height={224} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                  <Links n={state.n} color={solved ? C.tangent : C.curve} y0={60} />
                  <rect
                    x={64}
                    y={176}
                    width={352}
                    height={46}
                    rx={12}
                    fill="#fffef7"
                    stroke={solved ? C.tangent : "#d9d0be"}
                    strokeWidth={1.2}
                    pointerEvents="none"
                  />
                  <text x={240} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {`${state.n} × ${MONOMER_U} u = ${chainMass(state.n)} u`}
                  </text>
                  <rect x={96} y={205} width={288} height={8} rx={4} fill="#efe9da" pointerEvents="none" />
                  <rect
                    x={96}
                    y={205}
                    width={Math.min(288, (chainMass(state.n) / (MAX_LINKS * MONOMER_U)) * 288)}
                    height={8}
                    rx={4}
                    fill={solved ? C.tangent : C.curve}
                    pointerEvents="none"
                  />
                  <line
                    x1={96 + (TARGET_U / (MAX_LINKS * MONOMER_U)) * 288}
                    y1={201}
                    x2={96 + (TARGET_U / (MAX_LINKS * MONOMER_U)) * 288}
                    y2={217}
                    stroke={C.derivative}
                    strokeWidth={2}
                    pointerEvents="none"
                  />
                  {[1, 3, -1].map((delta) => (
                    <Control
                      key={delta}
                      label={delta < 0 ? "Cortar un eslabón" : `Incorporar ${delta} de etileno`}
                      disabled={state.n + delta > MAX_LINKS || state.n + delta < 0}
                      act={() => setState({ n: state.n + delta, checked: false })}
                    >
                      <g transform={`translate(${delta === 1 ? 98 : delta === 3 ? 240 : 382} 277)`}>
                        <rect
                          x="-65"
                          y="-24"
                          width="130"
                          height="48"
                          rx="13"
                          fill={delta < 0 ? "#ffeee2" : "#e2f2fa"}
                          stroke={delta < 0 ? C.derivative : C.curve}
                        />
                        {delta < 0 && (
                          <g stroke={C.ink} fill="none" strokeWidth="2">
                            <circle cx="-43" cy="-7" r="5" />
                            <circle cx="-43" cy="7" r="5" />
                            <path d="M-39 -4L-20 8 M-39 4L-20 -8" />
                          </g>
                        )}
                        <text x={delta < 0 ? 17 : 0} y="5" textAnchor="middle" fontSize="16" fill={C.ink}>
                          {delta < 0 ? "Cortar" : hsub(`+ ${delta} × CH₂=CH₂`)}
                        </text>
                      </g>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
