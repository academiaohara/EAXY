"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { SvgToggle } from "../fis2b/ondas";

/** Química 2.º Bachillerato · 8 Reacciones redox · 5. Corrosión y protección de metales. */

export const E_FE = -0.44;
export const BLOCKS = [
  { sym: "Cu", e: 0.34, color: "#b45309" },
  { sym: "Sn", e: -0.14, color: "#9ca3af" },
  { sym: "Ag", e: 0.8, color: "#cbd5e1" },
  { sym: "Zn", e: -0.76, color: "#a1a1aa" },
];
/** Reto: el bloque que protege el casco de acero es el de cinc (índice 3). */
export const TARGET = 3;

type State = { block: number; checked: boolean };
const INITIAL: State = { block: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.block === "number" && Number.isInteger(s.block) && s.block >= 0 && s.block < BLOCKS.length;
  return { block: ok ? (s.block as number) : 0, checked: s.checked === true };
};

/** El bloque protege si se oxida antes que el hierro: potencial de reducción menor. */
export const protects = (block: number) => BLOCKS[block].e < E_FE;

export function checkBlock(block: number) {
  const b = BLOCKS[block];
  if (protects(block))
    return { ok: true, message: "Conseguido: el cinc (−0,76 V) se oxida antes que el hierro (−0,44 V) y le cede electrones. Es un ánodo de sacrificio: se gasta él y el casco queda como cátodo." };
  return { ok: false, message: `El ${b.sym} (${num(b.e, 2)} V) tiene mayor potencial que el hierro: el casco sería el ánodo y se corroería antes.` };
}

export default function L38Corrosion() {
  const [state, setState] = useNotebookState("qui2b-38", INITIAL, validate);
  const result = state.checked ? checkBlock(state.block) : null;
  const solved = result?.ok === true;
  const b = BLOCKS[state.block];
  const ok = protects(state.block);

  const pages: NotebookPage[] = [
    {
      title: "Una pila que no queremos",
      beats: 3,
      tutor: {
        say: ["La corrosión del hierro es una pila: una zona de la pieza hace de ánodo y otra de cátodo, con el agua como electrolito."],
        doubts: [{ id: "sal", label: "¿Por qué se oxida más junto al mar?", message: "El agua salada conduce mucho mejor: cierra el circuito de la pila y la corrosión se acelera." }],
      },
    },
    {
      title: "Cómo se protege",
      beats: 3,
      tutor: {
        say: ["Se puede aislar el metal, unirle uno más reductor que se sacrifique o empujarle electrones con una fuente."],
        doubts: [{ id: "estano", label: "¿Por qué la hojalata se oxida si se raya?", message: "El estaño es menos reductor que el hierro. Si la capa se rompe, el hierro hace de ánodo y se corroe incluso más rápido." }],
      },
    },
    {
      title: "Proteger el casco",
      done: solved,
      tutor: {
        say: ["Elige el metal que hay que atornillar al casco de acero para que no se oxide."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Se oxida primero el de menor potencial de reducción. El hierro tiene −0,44 V." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-38" title="Corrosión y protección" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; una gota sobre el hierro">Una pila que no queremos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Bajo una gota de agua, el centro del hierro se oxida y el borde, con más oxígeno, hace de cátodo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Fe} \to \text{Fe}^{2+} + 2e^-" />
                    <Formula tex="\text{O}_2 + 2\,\text{H}_2\text{O} + 4e^- \to 4\,\text{OH}^-" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El Fe²⁺ y el OH⁻ acaban formando herrumbre, Fe₂O₃ · <em>x</em> H₂O.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gota de agua sobre una placa de hierro">
                    <rect x={40} y={200} width={400} height={50} fill="#9ca3af" stroke={C.ink} />
                    <path d="M110,200 Q240,90 370,200 Z" fill="#3b82f6" opacity={0.2} stroke="#3b82f6" />
                    <text x={240} y={272} textAnchor="middle" fontSize={12} fill={C.ink}>hierro</text>
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={168} textAnchor="middle" fontSize={11} fill={C.curve}>{hsub("ánodo: Fe → Fe²⁺")}</text>
                        <text x={140} y={120} textAnchor="middle" fontSize={11} fill={C.secant}>{hsub("cátodo: O₂ → OH⁻")}</text>
                        <text x={340} y={120} textAnchor="middle" fontSize={11} fill={C.secant}>{hsub("cátodo: O₂ → OH⁻")}</text>
                        <path d="M224,226 H150 L158,222 M150,226 L158,230 M256,226 H330 L322,222 M330,226 L322,230" fill="none" stroke={C.secant} strokeWidth={1.4} />
                        <text x={240} y={230} textAnchor="middle" fontSize={11} fill={C.secant}>e⁻</text>
                      </g>
                    )}
                    {beat >= 2 && <ellipse cx={240} cy={200} rx={40} ry={6} fill="#9a3412" opacity={0.7} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; tres maneras">Cómo se protege</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Recubrimientos</strong>: pintura, plástico o una capa de otro metal (galvanizado con cinc).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Ánodo de sacrificio</strong>: un bloque de un metal más reductor, que se oxida en lugar del hierro.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue"><strong>Corriente impresa</strong>: una fuente convierte la pieza en cátodo, como en una electrólisis.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres métodos de protección">
                    {["recubrimiento", "ánodo de sacrificio", "corriente impresa"].map((t, k) => (
                      <g key={t} opacity={k <= beat ? 1 : 0.2}>
                        <rect x={40 + k * 145} y={150} width={110} height={30} fill="#9ca3af" stroke={C.ink} />
                        {k === 0 && <rect x={36} y={144} width={118} height={42} fill="none" stroke="#2563eb" strokeWidth={4} opacity={0.6} />}
                        {k === 1 && <rect x={250} y={180} width={24} height={22} fill="#a1a1aa" stroke={C.ink} />}
                        {k === 1 && <text x={262} y={218} textAnchor="middle" fontSize={10} fill={C.ink}>Zn</text>}
                        {k === 2 && (
                          <g>
                            <path d="M385,150 V110 H425 V130" fill="none" stroke={C.ink} />
                            <rect x={395} y={100} width={22} height={18} fill="#fff" stroke={C.ink} />
                            <text x={385} y={104} textAnchor="end" fontSize={11} fill={C.ink}>−</text>
                          </g>
                        )}
                        <text x={95 + k * 145} y={250} textAnchor="middle" fontSize={11} fill={C.ink}>{t}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Proteger el casco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El casco de acero de un barco está en agua de mar. Atornilla un bloque que lo proteja.</p>
                <p className="nb-caption">Pulsa el botón para cambiar el metal del bloque. La escala muestra su potencial frente al del hierro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bloque de protección del casco">
                  <rect x={0} y={120} width={300} height={170} fill="#0ea5e9" opacity={0.12} />
                  <path d="M20,60 H280 L250,180 H50 Z" fill="#64748b" stroke={C.ink} strokeWidth={1.6} />
                  <text x={150} y={110} textAnchor="middle" fontSize={12} fill="#fff">acero (Fe)</text>
                  <rect x={136} y={180} width={28} height={22} fill={b.color} stroke={C.ink} />
                  <text x={150} y={222} textAnchor="middle" fontSize={12} fill={C.ink}>{b.sym}</text>
                  {state.checked && !ok && [70, 110, 210, 240].map((cx) => <circle key={cx} cx={cx} cy={170} r={6} fill="#9a3412" opacity={0.8} />)}
                  {ok && <text x={150} y={246} textAnchor="middle" fontSize={11} fill={C.secant}>{hsub(`e⁻ del ${b.sym} al casco`)}</text>}
                  <line x1={380} y1={40} x2={380} y2={260} stroke={C.muted} strokeWidth={2} />
                  {[{ sym: "Fe", e: E_FE }, b].map((m) => {
                    const y = Math.round(150 - m.e * 120);
                    return (
                      <g key={m.sym}>
                        <line x1={372} y1={y} x2={388} y2={y} stroke={m.sym === "Fe" ? C.ink : solved ? C.tangent : C.point} strokeWidth={2} />
                        <text x={394} y={y + 4} fontSize={11} fill={C.ink}>{`${m.sym}: ${num(m.e, 2)} V`}</text>
                      </g>
                    );
                  })}
                  <text x={380} y={30} textAnchor="middle" fontSize={10} fill={C.muted}>E° (V)</text>
                  <SvgToggle x={150} y={300} label="bloque" value={b.sym} text="cambiar" color={C.point} onToggle={() => setState((s) => ({ block: (s.block + 1) % BLOCKS.length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
