"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { SvgToggle } from "../fis2b/ondas";

/** Química 2.º Bachillerato · 8 Reacciones redox · 3. Pilas galvánicas y potenciales de reducción. */

/** Potenciales estándar de reducción (V) de algunos metales. */
export const METALS = [
  { sym: "Mg", ion: "Mg²⁺", e: -2.37, color: "#94a3b8" },
  { sym: "Zn", ion: "Zn²⁺", e: -0.76, color: "#a1a1aa" },
  { sym: "Fe", ion: "Fe²⁺", e: -0.44, color: "#57534e" },
  { sym: "Cu", ion: "Cu²⁺", e: 0.34, color: "#b45309" },
  { sym: "Ag", ion: "Ag⁺", e: 0.8, color: "#cbd5e1" },
];
/** Reto: una pila de 1,10 V → ánodo Zn, cátodo Cu (pila Daniell). */
export const TARGET = { anode: 1, cathode: 3 };

type State = { anode: number; cathode: number; checked: boolean };
const INITIAL: State = { anode: 2, cathode: 2, checked: false };
const idx = (x: unknown) => typeof x === "number" && Number.isInteger(x) && x >= 0 && x < METALS.length;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { anode: idx(s.anode) ? (s.anode as number) : 2, cathode: idx(s.cathode) ? (s.cathode as number) : 2, checked: s.checked === true };
};

/** Voltaje con dos decimales y coma: «1,10». */
export const volts = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2).replace(".", ",")}`;

export const cellEmf = (anode: number, cathode: number) => Math.round((METALS[cathode].e - METALS[anode].e) * 100) / 100;

export function checkCell(anode: number, cathode: number) {
  const emf = cellEmf(anode, cathode);
  if (anode === TARGET.anode && cathode === TARGET.cathode)
    return { ok: true, message: "Conseguido: la pila Daniell. E = 0,34 − (−0,76) = 1,10 V. El cinc se oxida en el ánodo (−) y el Cu²⁺ se reduce en el cátodo (+); los electrones van del cinc al cobre por el hilo." };
  if (emf <= 0) return { ok: false, message: `E = ${volts(emf)} V: así no funciona. En el cátodo debe ir el metal de mayor potencial de reducción, que es el que se reduce.` };
  return { ok: false, message: `Esta pila da ${volts(emf)} V, no 1,10 V. Busca dos metales cuyos potenciales se diferencien en 1,10 V.` };
}

function Electrode({ x, m, label }: { x: number; m: (typeof METALS)[number]; label: string }) {
  return (
    <g>
      <path d={`M${x - 60},110 V250 H${x + 60} V110`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 58} y={150} width={116} height={98} fill="#3b82f6" opacity={0.12} />
      <rect x={x - 12} y={80} width={24} height={140} fill={m.color} stroke={C.ink} />
      <text x={x} y={74} textAnchor="middle" fontSize={13} fill={C.ink}>{m.sym}</text>
      <text x={x} y={238} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub(m.ion)}</text>
      <text x={x} y={270} textAnchor="middle" fontSize={11} fill={C.muted}>{label}</text>
    </g>
  );
}

export default function L36Pilas() {
  const [state, setState] = useNotebookState("qui2b-36", INITIAL, validate);
  const result = state.checked ? checkCell(state.anode, state.cathode) : null;
  const solved = result?.ok === true;
  const emf = cellEmf(state.anode, state.cathode);
  const color = solved ? C.tangent : emf > 0 ? C.point : C.curve;
  const A = METALS[state.anode];
  const K = METALS[state.cathode];

  const pages: NotebookPage[] = [
    {
      title: "La pila Daniell",
      beats: 3,
      tutor: {
        say: ["Si la oxidación y la reducción ocurren en recipientes separados, los electrones tienen que viajar por un hilo: eso es una corriente."],
        doubts: [{ id: "puente", label: "¿Para qué sirve el puente salino?", message: "Cierra el circuito dejando pasar iones, y mantiene neutras las dos disoluciones. Sin él, la pila se para enseguida." }],
      },
    },
    {
      title: "Potenciales de reducción",
      beats: 3,
      tutor: {
        say: ["Cada semirreacción tiene un potencial de reducción medido frente al electrodo de hidrógeno."],
        doubts: [{ id: "multiplicar", label: "¿Se multiplica E° por los coeficientes?", message: "No. El potencial es una propiedad intensiva: al multiplicar una semirreacción por 2, E° no cambia." }],
      },
    },
    {
      title: "Construir una pila de 1,10 V",
      done: solved,
      tutor: {
        say: ["Elige el metal del ánodo y el del cátodo para que el voltímetro marque 1,10 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "E = E°(cátodo) − E°(ánodo). En el cátodo va el de potencial más alto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-36" title="Pilas y potenciales" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; electrones por un hilo">La pila Daniell</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una lámina de cinc en Zn²⁺ y otra de cobre en Cu²⁺, unidas por un hilo y un puente salino.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Ánodo</strong> (−): el cinc se oxida. <strong>Cátodo</strong> (+): el Cu²⁺ se reduce.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Zn}\,|\,\text{Zn}^{2+}\,\|\,\text{Cu}^{2+}\,|\,\text{Cu}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema de la pila Daniell">
                    <Electrode x={120} m={METALS[1]} label={beat >= 1 ? "ánodo (−)" : ""} />
                    <Electrode x={360} m={METALS[3]} label={beat >= 1 ? "cátodo (+)" : ""} />
                    <path d="M150,160 V130 Q240,100 330,130 V160" fill="none" stroke={C.muted} strokeWidth={10} opacity={0.4} />
                    <text x={240} y={100} textAnchor="middle" fontSize={10} fill={C.muted}>puente salino</text>
                    <path d="M120,80 V40 H360 V80" fill="none" stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={240} cy={40} r={16} fill="#fff" stroke={C.ink} />
                    <text x={240} y={45} textAnchor="middle" fontSize={11} fill={C.ink}>V</text>
                    {beat >= 1 && <text x={180} y={30} textAnchor="middle" fontSize={11} fill={C.secant}>e⁻ →</text>}
                    {beat >= 2 && <text x={300} y={30} textAnchor="middle" fontSize={12} fill={C.point}>1,10 V</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; la escala de potenciales">Potenciales de reducción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuanto mayor es E°, más tiende la especie a reducirse: es mejor oxidante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="E^\circ_{\text{pila}} = E^\circ_{\text{cátodo}} - E^\circ_{\text{ánodo}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Una reacción redox es espontánea si E &gt; 0, porque ΔG° = −nFE°.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de potenciales de reducción">
                    <line x1={200} y1={30} x2={200} y2={290} stroke={C.muted} strokeWidth={2} />
                    {METALS.map((m) => {
                      const y = Math.round(130 - m.e * 60);
                      return (
                        <g key={m.sym}>
                          <line x1={194} y1={y} x2={206} y2={y} stroke={C.ink} />
                          <text x={190} y={y + 4} textAnchor="end" fontSize={11} fill={C.muted}>{`${volts(m.e)} V`}</text>
                          <text x={214} y={y + 4} fontSize={12} fill={C.ink}>{hsub(`${m.ion}/${m.sym}`)}</text>
                        </g>
                      );
                    })}
                    <line x1={194} y1={130} x2={206} y2={130} stroke={C.ink} strokeWidth={2} />
                    <text x={190} y={134} textAnchor="end" fontSize={11} fill={C.muted}>0 V</text>
                    <text x={214} y={134} fontSize={12} fill={C.muted}>{hsub("H⁺/H₂")}</text>
                    {beat >= 1 && (
                      <g>
                        <path d="M320,110 H330 V176 H320" fill="none" stroke={C.point} strokeWidth={2} />
                        <text x={338} y={147} fontSize={12} fill={C.point}>1,10 V</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construir una pila de 1,10 V</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay láminas de Mg, Zn, Fe, Cu y Ag, cada una con su disolución. Monta una pila que marque 1,10 V.</p>
                <p className="nb-caption">Pulsa los botones para cambiar el metal de cada electrodo. Potenciales: Mg −2,37; Zn −0,76; Fe −0,44; Cu +0,34; Ag +0,80 V.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pila con dos metales">
                  <Electrode x={120} m={A} label="" />
                  <Electrode x={360} m={K} label="" />
                  <path d="M150,160 V130 Q240,100 330,130 V160" fill="none" stroke={C.muted} strokeWidth={10} opacity={0.4} />
                  <path d="M120,80 V40 H360 V80" fill="none" stroke={C.ink} strokeWidth={1.6} />
                  <rect x={200} y={22} width={80} height={36} rx={6} fill="#fff" stroke={color} strokeWidth={2} />
                  <text x={240} y={46} textAnchor="middle" fontSize={15} fill={color}>{`${volts(emf)} V`}</text>
                  <SvgToggle x={120} y={290} label="ánodo" value={A.sym} text={`${A.sym} →`} color={C.secant} onToggle={() => setState((s) => ({ ...s, anode: (s.anode + 1) % METALS.length, checked: false }))} />
                  <SvgToggle x={360} y={290} label="cátodo" value={K.sym} text={`${K.sym} →`} color={C.curve} onToggle={() => setState((s) => ({ ...s, cathode: (s.cathode + 1) % METALS.length, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
