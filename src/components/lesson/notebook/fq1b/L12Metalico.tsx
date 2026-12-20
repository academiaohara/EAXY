"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { AtomoSketch, ChipSilicioSketch } from "./tema3-sketches";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 5. Enlace metálico y propiedades de las sustancias. */

/**
 * Reto: el silicio empieza a conducir al absorber luz de 1100 nm o menos. La banda
 * prohibida mide lo que ese fotón: E = 1240 / 1100 ≈ 1,13 eV → en la escala, 1,1 eV.
 */
export const LAMBDA = 1100;
export const PHOTON_EV = 1240 / LAMBDA;
export const G_MAX = 4;
export const G_STEP = 0.1;

export type SolidKind = "conductor" | "semiconductor" | "aislante";
export const kindOf = (gap: number): SolidKind => (gap === 0 ? "conductor" : gap <= 3 ? "semiconductor" : "aislante");

type State = { gap: number; checked: boolean };
const INITIAL: State = { gap: G_MAX, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.gap === "number" && Number.isFinite(s.gap) && s.gap >= 0 && s.gap <= G_MAX;
  return { gap: ok ? Math.round((s.gap as number) * 10) / 10 : G_MAX, checked: s.checked === true };
};

export function checkGap(gap: number) {
  if (gap === 0) return { ok: false, message: "Con las bandas juntas el sólido sería un metal: conduciría también a oscuras." };
  if (Math.abs(gap - PHOTON_EV) < 0.05)
    return {
      ok: true,
      message: `Conseguido: la banda prohibida del silicio mide unos 1,1 eV, lo que da un fotón de 1100 nm (1240 / 1100 ${plainRelation(PHOTON_EV)} eV). Es un semiconductor: con luz o calor algunos electrones saltan a la banda de conducción.`,
    };
  if (gap > PHOTON_EV)
    return {
      ok: false,
      message: `Con ${num(gap, 1)} eV de banda prohibida, un fotón de 1100 nm (${plainRelation(PHOTON_EV)} eV) no basta para subir un electrón: haría falta luz más energética. Estrecha la banda.`,
    };
  return {
    ok: false,
    message: `Con ${num(gap, 1)} eV también absorbería luz de más de 1100 nm, que tiene menos energía. Ensancha la banda hasta lo justo para el fotón.`,
  };
}

/** Diagrama de bandas: 28 px por eV; la banda de valencia acaba en y = 208. */
const PXE = 28;
const VTOP = 208;

function Bands({ x, gap, w = 90, color = C.curve }: { x: number; gap: number; w?: number; color?: string }) {
  const cBottom = VTOP - gap * PXE;
  return (
    <g>
      <rect x={x} y={VTOP} width={w} height={38} rx={4} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
      <rect x={x} y={cBottom - 38} width={w} height={38} rx={4} fill="#fffef7" stroke={color} strokeWidth={1.4} />
      {gap === 0 && <rect x={x} y={VTOP - 10} width={w} height={10} fill={`${color}55`} />}
    </g>
  );
}

export default function L12Metalico() {
  const [state, setState] = useNotebookState("fq1b-12", INITIAL, validate);
  const result = state.checked ? checkGap(state.gap) : null;
  const solved = result?.ok === true;
  const g = state.gap;
  const change = (v: number) => {
    const gap = Math.min(G_MAX, Math.max(0, Math.round(v / G_STEP) / 10));
    setState((s) => (s.gap === gap ? s : { gap, checked: false }));
  };
  const matchesPhoton = Math.abs(g - PHOTON_EV) < 0.05;
  const canJump = g <= PHOTON_EV + 0.05;

  const pages: NotebookPage[] = [
    {
      title: "El mar de electrones",
      beats: 2,
      tutor: {
        say: ["En un metal, los electrones de valencia no pertenecen a ningún átomo: se mueven por toda la red."],
        doubts: [
          {
            id: "maleable",
            label: "¿Por qué se puede laminar un metal?",
            message:
              "Al deslizar una capa de cationes, el mar de electrones sigue uniéndolos. En un cristal iónico se enfrentarían cargas iguales y se rompería.",
          },
        ],
      },
    },
    {
      title: "Bandas y tipos de sólidos",
      beats: 2,
      tutor: {
        say: ["La teoría de bandas explica por qué unos sólidos conducen la electricidad y otros no."],
        doubts: [
          {
            id: "calor",
            label: "¿Por qué el silicio conduce mejor en caliente?",
            message:
              "Con más temperatura, más electrones saltan la banda prohibida. En un metal pasa al revés: la red vibra más y frena a los electrones.",
          },
        ],
      },
    },
    {
      title: "Ajusta las bandas del silicio",
      done: solved,
      tutor: {
        say: ["El silicio empieza a conducir cuando absorbe luz de 1100 nm o menos. Ajusta la banda prohibida a la energía de ese fotón."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Como en el átomo de hidrógeno: E = h · c / λ = 1240 / 1100 eV. Iguala la flecha del fotón con el hueco entre bandas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-12"
      title="Enlace metálico y propiedades de las sustancias"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cationes y electrones libres">El mar de electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los metales tienen pocos electrones de valencia y los pierden con facilidad. Quedan cationes ordenados en una red, rodeados por
                      un mar de electrones deslocalizados.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso conducen el calor y la electricidad, tienen brillo y son maleables y dúctiles.</p>
                    <Note tone="blue">Más electrones de valencia y menos radio, enlace más fuerte: el Na funde a 98 °C y el W a 3422 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Red de cationes metálicos en un mar de electrones">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={220} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={142} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Cationes en un mar de electrones
                    </text>
                    <AtomoSketch x={422} y={48} w={44} />

                    <rect
                      x={68}
                      y={60}
                      width={344}
                      height={198}
                      rx={14}
                      fill={beat >= 1 ? `${C.secant}18` : "#fffef7"}
                      stroke={C.muted}
                      strokeDasharray="4 4"
                    />
                    {Array.from({ length: 15 }, (_, k) => {
                      const x = 120 + (k % 5) * 60;
                      const y = 98 + Math.floor(k / 5) * 58;
                      return (
                        <g key={k}>
                          <circle cx={x} cy={y} r={17} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.5} />
                          <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                            +
                          </text>
                        </g>
                      );
                    })}
                    {Array.from({ length: 18 }, (_, k) => (
                      <circle key={k} cx={92 + ((k * 53) % 300)} cy={78 + ((k * 37) % 164)} r={3.5} fill={C.secant} />
                    ))}
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={120} y1={282} x2={340} y2={282} color={C.secant} />
                        <text x={352} y={286} fontSize={12} fontWeight={700} fill={C.secant}>
                          {hsub("flujo de e⁻")}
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
              <PageHeading eyebrow="Explicar; teoría de bandas">Bandas y tipos de sólidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En un sólido, los niveles de los átomos se juntan en bandas. Si la banda de valencia toca la de conducción, los electrones se
                      mueven libres: es un metal.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si entre ellas hay una banda prohibida pequeña, el sólido es semiconductor (Si, Ge); si es grande, aislante (diamante, 5,5 eV).
                    </p>
                    <Note tone="blue">
                      Los metales y el grafito conducen en estado sólido. En las sales fundidas o disueltas, la carga la transportan los iones.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandas de un metal, un semiconductor y un aislante">
                    {[
                      { x: 52, gap: 0, name: "metal", eg: "0 eV", color: C.tangent },
                      { x: 192, gap: 1.1, name: "semiconductor", eg: "≈ 1,1 eV", color: C.curve },
                      { x: 332, gap: 3.6, name: "aislante", eg: "> 3 eV", color: C.muted },
                    ]
                      .filter((b) => b.gap === 0 || beat >= 1)
                      .map((b) => (
                        <g key={b.name}>
                          <rect x={b.x - 12} y={20} width={118} height={284} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                          {b.name === "semiconductor" && <ChipSilicioSketch x={b.x + 47} y={50} w={42} />}
                          <Bands x={b.x} gap={b.gap} w={94} color={b.color} />
                          {b.gap > 0 && (
                            <g transform={`translate(${b.x + 18} ${VTOP})`}>
                              <path d={`M0 -3V${3 - b.gap * PXE}m-4 5l4 -5 4 5M-4 -8l4 5 4 -5`} fill="none" stroke={b.color} strokeWidth={1.6} />
                              <text x={14} y={4 - (b.gap * PXE) / 2} fontSize={11} fill={C.ink}>
                                brecha
                              </text>
                            </g>
                          )}
                          {[0, 1, 2, 3].map((n) => (
                            <circle key={n} cx={b.x + 17 + n * 20} cy={VTOP + 13} r={3.5} fill={b.color} />
                          ))}
                          <rect x={b.x + 2} y={256} width={90} height={38} rx={8} fill="#fffef7" stroke="#d9d0be" />
                          <text x={b.x + 47} y={273} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                            {b.name}
                          </text>
                          <text x={b.x + 47} y={288} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                            {b.eg}
                          </text>
                        </g>
                      ))}
                    <text x={18} y={230} fontSize={10.5} fontWeight={600} fill={C.muted} transform="rotate(-90 18 230)">
                      energía →
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta las bandas del silicio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El silicio empieza a conducir al absorber luz de 1100 nm o menos. ¿Cuánto mide su banda prohibida? (h · c = 1240 eV · nm)
                </p>
                <p className="nb-caption">
                  Arrastra la banda de conducción hasta que el fotón de 1100 nm tenga justo la energía necesaria para que salte un electrón.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: banda prohibida del silicio">
                  <rect x={14} y={12} width={286} height={256} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <Bands x={54} gap={g} w={132} color={solved ? C.tangent : C.curve} />
                  <text x={120} y={VTOP + 24} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                    banda de valencia
                  </text>
                  <text x={120} y={VTOP - g * PXE - 12} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                    banda de conducción
                  </text>
                  {canJump && (
                    <g>
                      {[84, 120, 156].map((ex) => (
                        <circle key={ex} cx={ex} cy={VTOP - g * PXE - 28} r={3.5} fill={C.derivative} />
                      ))}
                    </g>
                  )}

                  <Arrow x1={214} y1={VTOP} x2={214} y2={VTOP - PHOTON_EV * PXE} color={C.secant} width={2.2} />
                  <text x={224} y={VTOP - (PHOTON_EV * PXE) / 2 + 4} fontSize={11} fontWeight={600} fill={C.secant}>
                    {`${LAMBDA} nm`}
                  </text>

                  <rect x={308} y={12} width={158} height={256} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <ChipSilicioSketch x={387} y={56} w={48} />

                  <rect x={320} y={96} width={134} height={36} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={387} y={118} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {kindOf(g)}
                  </text>

                  <rect x={320} y={142} width={134} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={387} y={159} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    banda prohibida
                  </text>
                  <text x={387} y={176} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                    {`${num(g, 1)} eV`}
                  </text>

                  <rect
                    x={320}
                    y={194}
                    width={134}
                    height={58}
                    rx={9}
                    fill={matchesPhoton ? `${C.tangent}1c` : "#fffef7"}
                    stroke={matchesPhoton ? C.tangent : "#d9d0be"}
                  />
                  <text x={387} y={214} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    fotón ≈ 1,13 eV
                  </text>
                  <text
                    x={387}
                    y={234}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={600}
                    fill={matchesPhoton ? C.tangent : g === 0 ? C.curve : C.ink}
                  >
                    {g === 0 ? "conduce sin luz" : matchesPhoton ? "salto umbral ✓" : g > PHOTON_EV ? "fotón insuficiente" : "energía sobrante"}
                  </text>

                  <g
                    onKeyDownCapture={(e) => {
                      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                        e.stopPropagation();
                        e.preventDefault();
                        change(g + (e.key === "ArrowLeft" ? -G_STEP : G_STEP));
                      }
                    }}
                  >
                    <DraggablePoint
                      x={54}
                      y={VTOP - g * PXE - 19}
                      label={`banda prohibida: ${num(g, 1)} eV`}
                      color={C.point}
                      step={PXE * G_STEP}
                      hitArea={{ x: 54, y: VTOP - g * PXE - 38, width: 132, height: 38 }}
                      onMove={(_, y) => change((VTOP - y - 19) / PXE)}
                    />
                  </g>
                  <line x1={186} x2={214} y1={VTOP - g * PXE} y2={VTOP - g * PXE} stroke={C.point} strokeDasharray="3 3" />
                  <path d="M37 78v104m-5 -98l5 -6 5 6m-10 92l5 6 5 -6" fill="none" stroke={C.point} strokeWidth={1.6} />
                  <rect x={14} y={276} width={452} height={36} rx={10} fill={(canJump ? C.tangent : C.curve) + "14"} />
                  <text x={240} y={299} textAnchor="middle" fontSize={14} fontWeight={650} fill={canJump ? C.tangent : C.curve}>
                    {matchesPhoton
                      ? "Umbral de absorción"
                      : canJump
                        ? "El fotón supera la energía del salto"
                        : "El fotón no alcanza la banda de conducción"}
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
