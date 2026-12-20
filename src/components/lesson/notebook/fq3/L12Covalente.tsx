"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { AtomBall } from "./ciencia";
import { GotaAgua } from "./materiales";
import { hsub } from "../svg-sub";
import { EMPTY_MOLECULE, MoleculeBuilder, bondsOf, missing, moleculeStatus, validMolecule, type Molecule } from "../interactivos/Moleculas";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 3. El enlace covalente. */

/** Enlaces que forma cada átomo para completar su capa. */
export const VALENCE: Record<string, number> = { H: 1, O: 2, N: 3, C: 4, Cl: 1, F: 1 };

const r2 = (n: number) => Math.round(n * 100) / 100;

type State = { mol: Molecule; checked: boolean };
const INITIAL: State = { mol: EMPTY_MOLECULE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  // Lo guardado con el reto anterior (carriles) no es una molécula: se empieza de cero, sin corregir.
  return validMolecule(s.mol) ? { mol: s.mol, checked: s.checked === true } : INITIAL;
};

const plural = (n: number) => `${n} ${n === 1 ? "enlace" : "enlaces"}`;

export function checkCO2(m: Molecule) {
  const st = moleculeStatus(m);
  if (m.atoms.length === 0) return { ok: false, message: "La mesa está vacía: pon los átomos de la molécula desde la bandeja." };
  if (st.formula !== "CO₂") return { ok: false, message: `En la mesa hay ${st.formula}; el CO₂ tiene un átomo de carbono y dos de oxígeno.` };
  if (!st.connected) return { ok: false, message: "Los tres átomos tienen que formar una sola molécula: únelos." };
  const notes = [
    ...new Set([
      ...st.lacking.map((a) => `Al ${a.el} le ${missing(m, a.id) === 1 ? "falta 1 enlace" : `faltan ${missing(m, a.id)} enlaces`}.`),
      ...st.over.map((a) => `Al ${a.el} le sobran enlaces: tiene ${plural(bondsOf(m, a.id))} y necesita ${VALENCE[a.el]}.`),
    ]),
  ];
  if (notes.length > 0) return { ok: false, message: notes.join(" ") };
  return { ok: true, message: "Conseguido: O=C=O. El carbono forma 4 enlaces (dos dobles) y cada oxígeno, 2. Se comparten 4 pares de electrones." };
}

/** Enlace de orden n entre dos puntos horizontales: n rayas paralelas. */
function Bond({ x1, x2, y, n, color = C.ink }: { x1: number; x2: number; y: number; n: number; color?: string }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const dy = (i - (n - 1) / 2) * 9;
        return <line key={i} x1={x1} x2={x2} y1={y + dy} y2={y + dy} stroke={color} strokeWidth={2.8} strokeLinecap="round" />;
      })}
    </g>
  );
}

export default function L12Covalente() {
  const [state, setState] = useNotebookState("fq3-12", INITIAL, validate);
  const result = state.checked ? checkCO2(state.mol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Compartir electrones",
      beats: 2,
      tutor: {
        say: ["Entre no metales nadie cede ni gana: los átomos comparten pares de electrones."],
        doubts: [{ id: "raya", label: "¿Qué significa la raya?", message: "Cada raya es un par de electrones compartido, que cuenta para los dos átomos." }],
      },
    },
    {
      title: "Cuántos enlaces forma cada átomo",
      beats: 2,
      tutor: {
        say: ["Cada átomo forma tantos enlaces como electrones le faltan para completar su capa: 8, o 2 en el hidrógeno."],
        doubts: [{ id: "propiedades", label: "¿Cómo son estas sustancias?", message: "Las moleculares suelen ser gases, líquidos o sólidos blandos con puntos de fusión bajos." }],
      },
    },
    {
      title: "Construye el dióxido de carbono",
      done: solved,
      tutor: {
        say: ["Construye la molécula de CO₂ para que cada átomo forme los enlaces que necesita."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El carbono necesita 4 enlaces y tiene dos vecinos; cada oxígeno necesita 2 y solo tiene un vecino." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-12" title="El enlace covalente" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pares compartidos">Compartir electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos átomos de hidrógeno comparten sus electrones: cada uno «ve» dos, como el helio. Es un <strong>enlace covalente</strong> simple.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la <strong>molécula</strong> de agua, el oxígeno comparte un par con cada hidrógeno y conserva dos pares libres.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moléculas de hidrógeno y de agua">
                    {/* Tarjeta H2 */}
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={132} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.4} strokeWidth={1.3} />
                      <circle cx={124} cy={72} r={34} fill={C.curve} fillOpacity={0.07} stroke={C.curve} strokeOpacity={0.45} strokeDasharray="4 4" />
                      <circle cx={166} cy={72} r={34} fill={C.curve} fillOpacity={0.07} stroke={C.curve} strokeOpacity={0.45} strokeDasharray="4 4" />
                      <AtomBall x={112} y={72} el="H" r={16} />
                      <AtomBall x={178} y={72} el="H" r={16} />
                      <circle cx={145} cy={65} r={3.6} fill={C.curve} />
                      <circle cx={145} cy={79} r={3.6} fill={C.curve} />

                      <line x1={226} y1={72} x2={252} y2={72} stroke={C.muted} strokeWidth={1.5} />
                      <path d={arrowHeadPath(226, 72, 256, 72, 6)} fill={C.muted} />
                      <Bond x1={296} x2={346} y={72} n={1} />
                      <AtomBall x={286} y={72} el="H" r={16} />
                      <AtomBall x={356} y={72} el="H" r={16} />
                      <text x={240} y={128} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                        H–H · 1 par compartido (enlace simple)
                      </text>
                    </g>

                    {/* Tarjeta H2O */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={20} y={160} width={440} height={144} rx={11} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.4} strokeWidth={1.3} />
                        <line x1={196} y1={214} x2={150} y2={258} stroke={C.ink} strokeWidth={2.8} />
                        <line x1={196} y1={214} x2={242} y2={258} stroke={C.ink} strokeWidth={2.8} />
                        <AtomBall x={196} y={214} el="O" r={22} />
                        <AtomBall x={150} y={258} el="H" r={15} />
                        <AtomBall x={242} y={258} el="H" r={15} />
                        {/* Pares compartidos sobre los enlaces y pares solitarios del O */}
                        <circle cx={170} cy={232} r={3.2} fill={C.curve} />
                        <circle cx={176} cy={238} r={3.2} fill={C.curve} />
                        <circle cx={222} cy={232} r={3.2} fill={C.curve} />
                        <circle cx={216} cy={238} r={3.2} fill={C.curve} />
                        {[[169,199],[175,191],[217,191],[223,199]].map(([x,y]) => (
                          <circle key={x} cx={x} cy={y} r={3.3} fill={C.muted} />
                        ))}
                        <text x={97} y={184} fontSize={12} textAnchor="middle" fill={C.muted}>Pares libres</text>
                        <path d="M130 181 H150 L164 194" fill="none" stroke={C.muted} strokeWidth={1.3} />

                        <GotaAgua x={378} y={218} w={34} h={44} />
                        <rect x={286} y={258} width={154} height={28} rx={14} fill={`${C.tangent}18`} />
                        <text x={363} y={277} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                          {hsub("H₂O · 2 pares compartidos")}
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
              <PageHeading eyebrow="Explicar; lo que falta hasta 8">Cuántos enlaces forma cada átomo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>H: 1 enlace · O: 2 · N: 3 · C: 4 · F y Cl: 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si dos átomos comparten dos o tres pares, el enlace es <strong>doble</strong> o <strong>triple</strong>. En el N₂, cada nitrógeno forma sus 3 enlaces con el otro: N≡N.</p>
                    <Note tone="blue">Electrones de valencia + enlaces = 8 (o 2 en el H).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Enlaces de cada átomo y molécula de nitrógeno">
                    {Object.entries(VALENCE)
                      .slice(0, 4)
                      .map(([el, n], i) => {
                        const cx = 72 + i * 112;
                        const cy = 76;
                        return (
                          <g key={el} pointerEvents="none">
                            <rect x={cx - 50} y={16} width={100} height={132} rx={10} fill="#fffef7" stroke="#264e8238" strokeWidth={1.3} />
                            {Array.from({ length: n }, (_, k) => {
                              const ang = ((2 * Math.PI * k) / n) - Math.PI / 2;
                              const ex = r2(cx + 34 * Math.cos(ang));
                              const ey = r2(cy + 34 * Math.sin(ang));
                              return <line key={k} x1={cx} y1={cy} x2={ex} y2={ey} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />;
                            })}
                            <AtomBall x={cx} y={cy} el={el} r={19} />
                            <text x={cx} y={134} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                              {plural(n)}
                            </text>
                          </g>
                        );
                      })}

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={22} y={164} width={208} height={138} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.45} strokeWidth={1.3} />
                        <Bond x1={96} x2={156} y={222} n={2} color={C.derivative} />
                        <AtomBall x={86} y={222} el="O" r={21} />
                        <AtomBall x={166} y={222} el="O" r={21} />
                        <text x={126} y={272} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.derivative}>
                          O=O · enlace doble
                        </text>
                        <text x={126} y={290} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          2 pares compartidos
                        </text>

                        <rect x={250} y={164} width={208} height={138} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.45} strokeWidth={1.3} />
                        <Bond x1={324} x2={384} y={222} n={3} color={C.curve} />
                        <AtomBall x={314} y={222} el="N" r={21} />
                        <AtomBall x={394} y={222} el="N" r={21} />
                        <text x={354} y={272} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                          N≡N · enlace triple
                        </text>
                        <text x={354} y={290} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          3 pares compartidos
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el dióxido de carbono</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de dióxido de carbono, CO₂, de forma que cada átomo tenga los enlaces que necesita.</p>
                <p className="nb-caption">Elige átomos de la bandeja. Pulsa dos para unirlos y repite la pareja para crear un enlace doble o triple. Arrastra un átomo para moverlo o devolverlo a la bandeja.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir la molécula de dióxido de carbono">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol, checked: false })} palette={["C", "O", "H", "N"]} maxAtoms={6} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
