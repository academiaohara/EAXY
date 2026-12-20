"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 3 Enlace químico · 3. Polaridad de las moléculas. */

/** Cuatro posiciones del C=C (grados de cada enlace): dos en el carbono izquierdo y dos en el derecho. */
export const SLOT_ANGLES = [150, 210, 30, 330];

/** Reto: dicloroeteno C₂H₂Cl₂ apolar → isómero trans (Cl en 150° y 330°). */
type State = { cl: boolean[]; checked: boolean };
const INITIAL: State = { cl: [false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.cl) && s.cl.length === 4 && s.cl.every((b) => typeof b === "boolean");
  return { cl: ok ? (s.cl as boolean[]) : INITIAL.cl, checked: s.checked === true };
};

/** Momento dipolar total, en unidades del dipolo C–Cl (cada C–H se toma como cero). */
export function dipole(cl: boolean[]) {
  let x = 0;
  let y = 0;
  cl.forEach((c, i) => {
    if (!c) return;
    const a = (SLOT_ANGLES[i] * Math.PI) / 180;
    x += Math.cos(a);
    y += Math.sin(a);
  });
  const m = Math.hypot(x, y);
  return { x: Math.abs(x) < 1e-9 ? 0 : x, y: Math.abs(y) < 1e-9 ? 0 : y, m: m < 1e-9 ? 0 : m };
}

export function checkApolar(cl: boolean[]) {
  const n = cl.filter(Boolean).length;
  if (n !== 2) return { ok: false, message: `Hay ${n} cloro${n === 1 ? "" : "s"}. El dicloroeteno, C₂H₂Cl₂, tiene dos.` };
  const d = dipole(cl);
  if (d.m > 0) return { ok: false, message: `Así la molécula es polar: los dos dipolos C–Cl suman ${num(d.m, 2)} veces uno solo. Busca una colocación en la que se anulen.` };
  return { ok: true, message: "Conseguido: el trans-1,2-dicloroeteno. Los dos enlaces C–Cl son polares, pero apuntan en sentidos opuestos y se anulan: la molécula es apolar. El isómero cis es polar y por eso hierve más alto (60 °C frente a 48 °C)." };
}

/** Flecha de dipolo (hacia el extremo negativo, con la cruz en el positivo). */
function Dipole({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - 8 * Math.cos(a);
  const hy = y2 - 8 * Math.sin(a);
  const px = -Math.sin(a) * 5;
  const py = Math.cos(a) * 5;
  const cx = x1 + 8 * Math.cos(a);
  const cy = y1 + 8 * Math.sin(a);
  return (
    <g stroke={color} strokeWidth={2} fill="none">
      <line x1={x1} y1={y1} x2={hx} y2={hy} />
      <path d={`M${hx + px},${hy + py} L${x2},${y2} L${hx - px},${hy - py}`} />
      <line x1={cx + px} y1={cy + py} x2={cx - px} y2={cy - py} />
    </g>
  );
}

function Triatomic({ x, y, angle, center, side, label }: { x: number; y: number; angle: number; center: string; side: string; label: string }) {
  const half = ((180 - angle) / 2) * (Math.PI / 180);
  const L = 62;
  const pts = [-1, 1].map((s) => ({ px: x + s * L * Math.cos(half), py: y + L * Math.sin(half) }));
  return (
    <g>
      {pts.map((p, i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={p.px} y2={p.py} stroke={C.ink} strokeWidth={4} />
          <Dipole x1={x + (p.px - x) * 0.25} y1={y + (p.py - y) * 0.25 - 14} x2={x + (p.px - x) * 0.85} y2={y + (p.py - y) * 0.85 - 14} color={C.secant} />
          <circle cx={p.px} cy={p.py} r={14} fill="#fffef7" stroke={C.ink} />
          <text x={p.px} y={p.py + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{side}</text>
        </g>
      ))}
      <circle cx={x} cy={y} r={15} fill={`${C.point}33`} stroke={C.ink} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{center}</text>
      <text x={x} y={y + 80} textAnchor="middle" fontSize={12} fill={C.ink}>{hsub(label)}</text>
    </g>
  );
}

export default function L11Polaridad() {
  const [state, setState] = useNotebookState("qui2b-11", INITIAL, validate);
  const result = state.checked ? checkApolar(state.cl) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const d = dipole(state.cl);

  const C1 = { x: 196, y: 140 };
  const C2 = { x: 284, y: 140 };

  const pages: NotebookPage[] = [
    {
      title: "Enlaces polares, molécula apolar",
      beats: 3,
      tutor: {
        say: ["Un enlace entre átomos de distinta electronegatividad es polar; la molécula entera puede no serlo."],
        doubts: [{ id: "debye", label: "¿En qué se mide el momento dipolar?", message: "En debyes (D). El del agua es 1,85 D; el del CO₂, 0." }],
      },
    },
    {
      title: "La forma decide",
      beats: 3,
      tutor: {
        say: ["Los momentos dipolares de los enlaces son vectores: se suman según la geometría."],
        doubts: [{ id: "disolver", label: "¿Para qué sirve saberlo?", message: "Las moléculas polares se disuelven bien en agua y hierven más alto que las apolares de tamaño parecido." }],
      },
    },
    {
      title: "Un dicloroeteno apolar",
      done: solved,
      tutor: {
        say: ["Coloca dos átomos de cloro en el eteno de forma que la molécula resultante sea apolar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos dipolos C–Cl tienen que apuntar en sentidos exactamente opuestos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-11" title="Polaridad de las moléculas" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; CO₂ y SO₂">Enlaces polares, molécula apolar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El oxígeno atrae más los electrones que el carbono: cada enlace C=O es un dipolo, con la flecha hacia el O.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El CO₂ es lineal: los dos dipolos son iguales y opuestos. Momento dipolar total, cero.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El SO₂ es angular (tiene un par libre): los dipolos no se anulan y la molécula es polar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dióxido de carbono lineal y dióxido de azufre angular">
                    <Triatomic x={120} y={110} angle={180} center="C" side="O" label={beat >= 1 ? "CO₂; μ = 0" : "CO₂"} />
                    {beat >= 2 && <Triatomic x={350} y={110} angle={119} center="S" side="O" label="SO₂; μ = 1,6 D" />}
                    {beat >= 2 && <Dipole x1={440} y1={90} x2={440} y2={150} color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Comparar; CCl₄ y CHCl₃">La forma decide</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el CCl₄, cuatro dipolos C–Cl iguales apuntan a los vértices de un tetraedro: se anulan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se cambia un Cl por un H (CHCl₃, cloroformo), la simetría se rompe: polar, 1,0 D.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Regla práctica: una molécula es apolar si el átomo central no tiene pares libres y todos sus vecinos son iguales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tetracloruro de carbono apolar y cloroformo polar">
                    {[0, 1].map((m) =>
                      m === 0 || beat >= 1 ? (
                        <g key={m}>
                          {[90, 210, 330, 285].map((a, i) => {
                            const k = i === 3 ? 0.78 : 1;
                            const r = (a * Math.PI) / 180;
                            const cx = 120 + m * 230;
                            const px = cx + 62 * k * Math.cos(r);
                            const py = 150 - 62 * k * Math.sin(r);
                            const isH = m === 1 && i === 0;
                            return (
                              <g key={a}>
                                <line x1={cx} y1={150} x2={px} y2={py} stroke={C.ink} strokeWidth={i === 3 ? 2 : 3} strokeDasharray={i === 3 ? "4 3" : undefined} />
                                <circle cx={px} cy={py} r={isH ? 10 : 14} fill="#fffef7" stroke={C.ink} />
                                <text x={px} y={py + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{isH ? "H" : "Cl"}</text>
                              </g>
                            );
                          })}
                          <circle cx={120 + m * 230} cy={150} r={13} fill={`${C.point}33`} stroke={C.ink} />
                          <text x={120 + m * 230} y={154} textAnchor="middle" fontSize={11} fill={C.ink}>C</text>
                          <text x={120 + m * 230} y={250} textAnchor="middle" fontSize={12} fill={C.ink}>{hsub(m ? "CHCl₃; polar" : "CCl₄; apolar")}</text>
                          {m === 1 && <Dipole x1={440} y1={100} x2={440} y2={180} color={C.curve} />}
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Un dicloroeteno apolar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El eteno tiene cuatro posiciones para sustituyentes. Pon exactamente dos cloros de forma que la molécula C₂H₂Cl₂ sea apolar.</p>
                <p className="nb-caption">Pulsa un átomo para cambiarlo de H a Cl. La flecha gruesa es el momento dipolar total.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de los cloros en el dicloroeteno">
                  <line x1={C1.x} y1={C1.y - 5} x2={C2.x} y2={C2.y - 5} stroke={C.ink} strokeWidth={3} />
                  <line x1={C1.x} y1={C1.y + 5} x2={C2.x} y2={C2.y + 5} stroke={C.ink} strokeWidth={3} />
                  {SLOT_ANGLES.map((a, i) => {
                    const c = i < 2 ? C1 : C2;
                    const r = (a * Math.PI) / 180;
                    const len = state.cl[i] ? 80 : 62;
                    const px = c.x + len * Math.cos(r);
                    const py = c.y - len * Math.sin(r);
                    const isCl = state.cl[i];
                    const toggle = () => setState((s) => ({ cl: s.cl.map((v, k) => (k === i ? !v : v)), checked: false }));
                    return (
                      <g key={i}>
                        <line x1={c.x} y1={c.y} x2={px} y2={py} stroke={C.ink} strokeWidth={3} />
                        {isCl && <Dipole x1={c.x + (px - c.x) * 0.3} y1={c.y + (py - c.y) * 0.3} x2={c.x + (px - c.x) * 0.75} y2={c.y + (py - c.y) * 0.75} color={C.secant} />}
                        <g
                          role="button"
                          tabIndex={0}
                          aria-label={`posición ${i + 1}: ${isCl ? "Cl" : "H"}`}
                          style={{ cursor: "pointer" }}
                          onClick={toggle}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              toggle();
                            }
                          }}
                        >
                          <circle cx={px} cy={py} r={isCl ? 18 : 12} fill={isCl ? `${C.secant}33` : "#fffef7"} stroke={isCl ? C.secant : C.ink} strokeWidth={1.6} />
                          <text x={px} y={py + 4} textAnchor="middle" fontSize={12} fill={C.ink}>{isCl ? "Cl" : "H"}</text>
                        </g>
                      </g>
                    );
                  })}
                  {[C1, C2].map((c, i) => (
                    <g key={i}>
                      <circle cx={c.x} cy={c.y} r={15} fill={`${C.point}33`} stroke={C.ink} />
                      <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize={12} fill={C.ink}>C</text>
                    </g>
                  ))}
                  {d.m > 0 && <Dipole x1={240} y1={250} x2={240 + d.x * 50} y2={250 - d.y * 50} color={C.curve} />}
                  <text x={240} y={296} textAnchor="middle" fontSize={14} fill={color}>{d.m > 0 ? `μ = ${num(d.m, 2)} · μ(C–Cl)` : "μ = 0"}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
