"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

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
  if (Math.abs(gap - PHOTON_EV) < 0.05) return { ok: true, message: `Conseguido: la banda prohibida del silicio mide unos 1,1 eV, lo que da un fotón de 1100 nm (1240 / 1100 ${plainRelation(PHOTON_EV)} eV). Es un semiconductor: con luz o calor algunos electrones saltan a la banda de conducción.` };
  if (gap > PHOTON_EV) return { ok: false, message: `Con ${num(gap, 1)} eV de banda prohibida, un fotón de 1100 nm (${plainRelation(PHOTON_EV)} eV) no basta para subir un electrón: haría falta luz más energética. Estrecha la banda.` };
  return { ok: false, message: `Con ${num(gap, 1)} eV también absorbería luz de más de 1100 nm, que tiene menos energía. Ensancha la banda hasta lo justo para el fotón.` };
}

/** Diagrama de bandas: 30 px por eV; la banda de valencia acaba en y = 220. */
const PXE = 30;
const VTOP = 220;

function Bands({ x, gap, w = 90, color = C.curve }: { x: number; gap: number; w?: number; color?: string }) {
  const cBottom = VTOP - gap * PXE;
  return (
    <g>
      <rect x={x} y={VTOP} width={w} height={40} fill={`${color}66`} stroke={color} />
      <rect x={x} y={cBottom - 40} width={w} height={40} fill="#fffef7" stroke={color} />
      {gap === 0 && <rect x={x} y={VTOP - 12} width={w} height={12} fill={`${color}66`} />}
    </g>
  );
}

export default function L12Metalico() {
  const [state, setState] = useNotebookState("fq1b-12", INITIAL, validate);
  const result = state.checked ? checkGap(state.gap) : null;
  const solved = result?.ok === true;
  const g = state.gap;

  const pages: NotebookPage[] = [
    {
      title: "El mar de electrones",
      beats: 2,
      tutor: {
        say: ["En un metal, los electrones de valencia no pertenecen a ningún átomo: se mueven por toda la red."],
        doubts: [{ id: "maleable", label: "¿Por qué se puede laminar un metal?", message: "Al deslizar una capa de cationes, el mar de electrones sigue uniéndolos. En un cristal iónico se enfrentarían cargas iguales y se rompería." }],
      },
    },
    {
      title: "Bandas y tipos de sólidos",
      beats: 2,
      tutor: {
        say: ["La teoría de bandas explica por qué unos sólidos conducen la electricidad y otros no."],
        doubts: [{ id: "calor", label: "¿Por qué el silicio conduce mejor en caliente?", message: "Con más temperatura, más electrones saltan la banda prohibida. En un metal pasa al revés: la red vibra más y frena a los electrones." }],
      },
    },
    {
      title: "Ajusta las bandas del silicio",
      done: solved,
      tutor: {
        say: ["El silicio empieza a conducir cuando absorbe luz de 1100 nm o menos. Ajusta la banda prohibida a la energía de ese fotón."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Como en el átomo de hidrógeno: E = h · c / λ = 1240 / 1100 eV. Iguala la flecha del fotón con el hueco entre bandas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-12" title="Enlace metálico y propiedades de las sustancias" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cationes y electrones libres">El mar de electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los metales tienen pocos electrones de valencia y los pierden con facilidad. Quedan cationes ordenados en una red, rodeados por un mar de electrones deslocalizados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso conducen el calor y la electricidad, tienen brillo y son maleables y dúctiles.</p>
                    <Note tone="blue">Más electrones de valencia y menos radio, enlace más fuerte: el Na funde a 98 °C y el W a 3422 °C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Red de cationes metálicos en un mar de electrones">
                    <rect x={70} y={50} width={340} height={220} rx={14} fill={beat >= 1 ? `${C.secant}18` : "none"} stroke={C.muted} strokeDasharray="4 4" />
                    {Array.from({ length: 15 }, (_, k) => {
                      const x = 120 + (k % 5) * 60;
                      const y = 100 + Math.floor(k / 5) * 60;
                      return (
                        <g key={k}>
                          <circle cx={x} cy={y} r={18} fill={`${C.curve}44`} stroke={C.curve} />
                          <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                            +
                          </text>
                        </g>
                      );
                    })}
                    {Array.from({ length: 18 }, (_, k) => (
                      <circle key={k} cx={92 + ((k * 53) % 300)} cy={72 + ((k * 37) % 180)} r={3.5} fill={C.secant} />
                    ))}
                    {beat >= 1 && <Arrow x1={130} y1={290} x2={350} y2={290} color={C.secant} label="e⁻" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · teoría de bandas">Bandas y tipos de sólidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un sólido, los niveles de los átomos se juntan en bandas. Si la banda de valencia toca la de conducción, los electrones se mueven libres: es un metal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si entre ellas hay una banda prohibida pequeña, el sólido es semiconductor (Si, Ge); si es grande, aislante (diamante, 5,5 eV).</p>
                    <Note tone="blue">Solo metales y grafito conducen en estado sólido; los iónicos, fundidos o disueltos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bandas de un metal, un semiconductor y un aislante">
                    {[
                      { x: 60, gap: 0, name: "metal" },
                      { x: 195, gap: 1.1, name: "semiconductor" },
                      { x: 330, gap: 3.6, name: "aislante" },
                    ]
                      .filter((b) => b.gap === 0 || beat >= 1)
                      .map((b) => (
                        <g key={b.name}>
                          <Bands x={b.x} gap={b.gap} />
                          <text x={b.x + 45} y={285} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {b.name}
                          </text>
                        </g>
                      ))}
                    <text x={20} y={240} fontSize={10} fill={C.muted} transform="rotate(-90 20 240)">
                      energía →
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta las bandas del silicio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El silicio empieza a conducir al absorber luz de 1100 nm o menos. ¿Cuánto mide su banda prohibida? (h · c = 1240 eV · nm)</p>
                <p className="nb-caption">Arrastra el punto de la escala: la banda de conducción sube o baja. La flecha de la derecha es la energía del fotón de 1100 nm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: banda prohibida del silicio">
                  <Bands x={120} gap={g} w={160} color={solved ? C.tangent : C.curve} />
                  <text x={200} y={VTOP + 25} textAnchor="middle" fontSize={12} fill={C.ink}>
                    banda de valencia
                  </text>
                  <text x={200} y={VTOP - g * PXE - 15} textAnchor="middle" fontSize={12} fill={C.ink}>
                    banda de conducción
                  </text>
                  <Arrow x1={320} y1={VTOP} x2={320} y2={VTOP - PHOTON_EV * PXE} color={C.secant} width={2} />
                  <text x={330} y={VTOP - PHOTON_EV * PXE / 2 + 4} fontSize={11} fill={C.secant}>
                    {`fotón de ${LAMBDA} nm`}
                  </text>
                  <text x={400} y={60} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {kindOf(g)}
                  </text>
                  <Scale
                    x0={170}
                    y={300}
                    width={200}
                    min={0}
                    max={G_MAX}
                    step={G_STEP}
                    value={g}
                    label="banda prohibida"
                    unit="eV"
                    color={C.point}
                    onChange={(v) => {
                      const t = Math.round(v * 10) / 10;
                      setState((s) => (s.gap === t ? s : { gap: t, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
