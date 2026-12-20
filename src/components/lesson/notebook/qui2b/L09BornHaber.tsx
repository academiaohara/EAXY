"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 3 Enlace químico · 1. Ciclo de Born-Haber y energía reticular. */

/** Ciclo del NaCl (kJ/mol), datos redondeados. */
export const STEPS = [
  { key: "sub", label: "sublimación del Na", dh: 108, to: "Na(g) + ½ Cl₂(g)" },
  { key: "dis", label: "½ disociación del Cl₂", dh: 121, to: "Na(g) + Cl(g)" },
  { key: "ei", label: "ionización del Na", dh: 496, to: "Na⁺(g) + Cl(g) + e⁻" },
  { key: "ae", label: "afinidad del Cl", dh: -350, to: "Na⁺(g) + Cl⁻(g)" },
] as const;
export const DHF = -410;
/** Reto: la energía reticular que cierra el ciclo: U = ΔH_f − (108 + 121 + 496 − 350) = −785 kJ/mol. */
export const levels = () => STEPS.reduce<number[]>((acc, s) => [...acc, acc[acc.length - 1] + s.dh], [0]);
export const latticeEnergy = () => DHF - levels()[STEPS.length];

type State = { u: number; checked: boolean };
const INITIAL: State = { u: -700, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.u === "number" && s.u >= -900 && s.u <= -700 && s.u % 5 === 0;
  return { u: ok ? (s.u as number) : -700, checked: s.checked === true };
};

export function checkCycle(u: number) {
  const end = levels()[STEPS.length] + u;
  if (end === DHF)
    return { ok: true, message: `Conseguido: U = ${num(u, 0)} kJ/mol. Formar la red desde los iones gaseosos desprende tanta energía que compensa con creces lo que costó ionizar el sodio: por eso el NaCl es tan estable.` };
  return { ok: false, message: `El ciclo termina en ${num(end, 0)} kJ/mol y el NaCl(s) está en ${DHF}. ${end > DHF ? "La red debe desprender más energía." : "Te has pasado: la red desprende menos."}` };
}

const Y = (e: number) => 266 - (e + 410) * 0.2;

/** Escalones del ciclo hasta el paso `upto`, con el de U al final si se pasa. */
function Cycle({ upto, u, color }: { upto: number; u: number | null; color: string }) {
  const lv = levels();
  const xs = [96, 136, 176, 216];
  return (
    <g>
      <line x1={40} y1={Y(0)} x2={120} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />
      <text x={40} y={Y(0) - 6} fontSize={10} fill={C.ink}>{hsub("Na(s) + ½ Cl₂(g)")}</text>
      <line x1={40} y1={Y(DHF)} x2={340} y2={Y(DHF)} stroke={C.ink} strokeWidth={1.6} />
      <text x={346} y={Y(DHF) + 4} fontSize={10} fill={C.ink}>NaCl(s)</text>
      <path d={`M60,${Y(0)} V${Y(DHF) - 4} m-4,-6 l4,6 l4,-6`} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <text x={56} y={(Y(0) + Y(DHF)) / 2} textAnchor="end" fontSize={10} fill={C.muted}>{hsub("ΔH_f = −410")}</text>
      {STEPS.slice(0, upto).map((s, i) => {
        const a = Y(lv[i]);
        const b = Y(lv[i + 1]);
        const up = s.dh > 0;
        return (
          <g key={s.key}>
            <path d={`M${xs[i]},${a} V${up ? b + 4 : b - 4} m-4,${up ? 6 : -6} l4,${up ? -6 : 6} l4,${up ? 6 : -6}`} fill="none" stroke={up ? C.curve : C.secant} strokeWidth={2} />
            <line x1={xs[i] - 14} y1={b} x2={i >= 2 ? 340 : xs[i] + 54} y2={b} stroke={C.ink} strokeWidth={1.2} />
            <text x={xs[i] + 6} y={(a + b) / 2 + 4} fontSize={10} fill={C.ink}>{s.dh > 0 ? `+${s.dh}` : `−${-s.dh}`}</text>
            {i >= 2 && <text x={346} y={b + 4} fontSize={10} fill={C.ink}>{hsub(s.to)}</text>}
          </g>
        );
      })}
      {u !== null && (
        <g>
          <path d={`M300,${Y(lv[4])} V${Y(lv[4] + u) - 4} m-4,-6 l4,6 l4,-6`} fill="none" stroke={color} strokeWidth={2.6} />
          <text x={294} y={(Y(lv[4]) + Y(lv[4] + u)) / 2} textAnchor="end" fontSize={12} fill={color}>{`U = ${num(u, 0)}`}</text>
          <line x1={282} y1={Y(lv[4] + u)} x2={340} y2={Y(lv[4] + u)} stroke={color} strokeWidth={2} />
        </g>
      )}
    </g>
  );
}

export default function L09BornHaber() {
  const [state, setState] = useNotebookState("qui2b-09", INITIAL, validate);
  const result = state.checked ? checkCycle(state.u) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Energía reticular",
      beats: 3,
      tutor: {
        say: ["La energía reticular es la que se desprende al formar un mol de cristal a partir de sus iones en estado gaseoso."],
        doubts: [{ id: "medir", label: "¿Por qué no se mide directamente?", message: "No hay forma de juntar iones gaseosos en el laboratorio y medir el calor. Se calcula de forma indirecta, con un ciclo de etapas que sí se pueden medir." }],
      },
    },
    {
      title: "El ciclo de Born-Haber",
      beats: 3,
      tutor: {
        say: ["Por la ley de Hess, ir directamente de los elementos al cristal cuesta lo mismo que dar el rodeo por los iones gaseosos."],
        doubts: [{ id: "signos", label: "¿Por qué unas flechas suben y otras bajan?", message: "Las que suben cuestan energía (endotérmicas): sublimar, disociar e ionizar. Las que bajan la desprenden: captar el electrón y formar la red." }],
      },
    },
    {
      title: "Cerrar el ciclo del NaCl",
      done: solved,
      tutor: {
        say: ["Alarga la flecha de la energía reticular hasta que el ciclo termine justo en el NaCl sólido."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los iones gaseosos están 375 kJ/mol por encima de los elementos, y el NaCl(s), 410 por debajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-09" title="Ciclo de Born-Haber y energía reticular" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; iones que se atraen">Energía reticular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{Na}^+(g) + \text{Cl}^-(g) \to \text{NaCl}(s);\quad \Delta H = U" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Como la fuerza de Coulomb, crece con la carga de los iones y disminuye con su distancia:</p>
                    <Formula tex="|U| \propto \dfrac{q_+\,q_-}{r_+ + r_-}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cuanto mayor es |U|, más alto el punto de fusión y más duro el cristal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energías reticulares del cloruro de sodio y del óxido de magnesio">
                    <line x1={60} y1={60} x2={420} y2={60} stroke={C.muted} />
                    {[
                      { f: "NaCl", u: 787, q: "+1 · −1", tf: "801 °C" },
                      { f: "MgO", u: 3791, q: "+2 · −2", tf: "2852 °C" },
                    ].map((c, i) =>
                      i === 0 || beat >= 1 ? (
                        <g key={c.f}>
                          <rect x={120 + i * 160} y={60} width={60} height={(c.u / 3800) * 200} fill={i ? C.secant : C.point} />
                          <text x={150 + i * 160} y={50} textAnchor="middle" fontSize={13} fill={C.ink}>{c.f}</text>
                          <text x={150 + i * 160} y={76 + (c.u / 3800) * 200} textAnchor="middle" fontSize={11} fill={C.ink}>{`U = −${c.u} kJ/mol`}</text>
                          <text x={150 + i * 160} y={92 + (c.u / 3800) * 200} textAnchor="middle" fontSize={10} fill={C.muted}>{`cargas ${c.q}`}</text>
                          {beat >= 2 && <text x={150 + i * 160} y={108 + (c.u / 3800) * 200} textAnchor="middle" fontSize={10} fill={C.curve}>{`funde a ${c.tf}`}</text>}
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; ley de Hess">El ciclo de Born-Haber</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Del sodio sólido y el cloro gaseoso se pasa a átomos gaseosos: sublimar el Na y romper medio mol de Cl₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después, iones: ionizar el Na (cuesta) y que el Cl capte el electrón (desprende).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\Delta H_f = \Delta H_{sub} + \tfrac12 D + EI + AE + U" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Etapas del ciclo de Born-Haber del cloruro de sodio">
                    <Cycle upto={beat >= 1 ? 4 : 2} u={beat >= 2 ? latticeEnergy() : null} color={C.tangent} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cerrar el ciclo del NaCl</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Las cuatro primeras etapas ya están medidas. Ajusta la energía reticular para que el ciclo acabe justo en el NaCl sólido, cuya entalpía de formación es −410 kJ/mol.</p>
                <p className="nb-caption">Arrastra el punto de la escala de U.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía reticular que cierra el ciclo">
                  <Cycle upto={4} u={state.u} color={color} />
                  <Scale x0={200} y={306} width={160} min={-900} max={-700} step={5} value={state.u} label="U" unit="kJ/mol" color={C.point} onChange={(u) => setState((s) => (s.u === u ? s : { u, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
