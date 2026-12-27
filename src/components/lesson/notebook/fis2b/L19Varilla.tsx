"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { FieldGrid } from "./magnetico";

/** Física 2.º Bachillerato · 4 Inducción electromagnética · 3. Varilla móvil. */

/** Reto: varilla de 40 cm sobre raíles en un campo de 0,5 T. ε = B·L·v = 0,2·v → 1 V con v = 5 m/s. */
export const V_MIN = 0;
export const V_MAX = 10;
export const V_STEP = 0.5;
export const TARGET = 1;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Fem (V) de la varilla a v m/s. */
export const rodEmf = (v: number) => round6(0.5 * 0.4 * v);

export function checkRod(v: number) {
  const e = rodEmf(v);
  if (e === TARGET)
    return { ok: true, message: "Conseguido: a 5 m/s, ε = B·L·v = 0,5 · 0,4 · 5 = 1 V. Cada segundo la varilla barre 2 m² más de circuito: el flujo crece 1 Wb por segundo." };
  return { ok: false, message: `A ${num(v)} m/s, ε = ${num(e)} V: ${e < TARGET ? "muévela más deprisa" : "muévela más despacio"}.` };
}

export default function L19Varilla() {
  const [state, setState] = useNotebookState("fis2b-19", INITIAL, validate);
  const result = state.checked ? checkRod(state.v) : null;
  const solved = result?.ok === true;
  const e = rodEmf(state.v);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Fem de movimiento",
      beats: 3,
      tutor: {
        say: ["Una varilla que se mueve en un campo magnético se comporta como una pila."],
        doubts: [{ id: "dos", label: "¿Es lo mismo que la ley de Faraday?", message: "Sí: el área del circuito crece en L·v cada segundo, así que dΦ/dt = B·L·v. Las dos explicaciones dan la misma fem." }],
      },
    },
    {
      title: "La varilla se frena",
      beats: 2,
      tutor: {
        say: ["Si el circuito está cerrado, circula corriente por la varilla, y el campo empuja a esa corriente."],
        doubts: [{ id: "freno", label: "¿Dónde se usa este freno?", message: "En los frenos electromagnéticos de trenes y camiones y en algunas atracciones: frenan sin rozamiento." }],
      },
    },
    {
      title: "Mueve la varilla",
      done: solved,
      tutor: {
        say: ["Elige la velocidad de la varilla para que el voltímetro marque 1 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ε = B·L·v con B = 0,5 T y L = 0,4 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-19" title="Varilla móvil" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ε = B·L·v">Fem de movimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al mover la varilla, sus cargas se mueven con ella y sufren la fuerza q·v × B, a lo largo de la varilla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las cargas se separan hasta que el campo eléctrico que crean equilibra esa fuerza. Entre los extremos queda una fem:</p>
                    <Formula tex="\varepsilon = B\,L\,v" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con raíles que cierran el circuito, es la ley de Faraday: el área encerrada crece y el flujo también.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Varilla que se desliza sobre raíles en un campo que entra en el papel">
                    <FieldGrid x={40} y={60} w={400} h={200} />
                    <line x1={60} y1={80} x2={440} y2={80} stroke={C.ink} strokeWidth={3} />
                    <line x1={60} y1={240} x2={440} y2={240} stroke={C.ink} strokeWidth={3} />
                    {beat >= 2 && <line x1={60} y1={80} x2={60} y2={240} stroke={C.ink} strokeWidth={3} />}
                    {beat >= 2 && <rect x={62} y={82} width={186} height={156} fill={`${C.secant}22`} />}
                    <line x1={250} y1={70} x2={250} y2={250} stroke={C.point} strokeWidth={6} />
                    <Arrow x1={262} y1={160} x2={330} y2={160} color={C.point} label="v" labelSide="tip" width={2.5} />
                    {beat >= 1 && <text x={250} y={62} textAnchor="middle" fontSize={14} fill={C.derivative}>+</text>}
                    {beat >= 1 && <text x={250} y={272} textAnchor="middle" fontSize={14} fill={C.curve}>−</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la fuerza frena la varilla">La varilla se frena</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La corriente inducida I recorre la varilla, y el campo ejerce sobre ella una fuerza I·L·B en contra del movimiento (ley de Lenz).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para mantener la velocidad hay que empujar. La potencia que se aporta es la eléctrica que aparece en el circuito:</p>
                    <Formula tex="F\,v = I\,L\,B\,v = \varepsilon\,I" />
                    <Note tone="blue">Es el principio de los generadores: trabajo mecánico convertido en energía eléctrica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza magnética que frena la varilla">
                    <FieldGrid x={40} y={60} w={400} h={200} />
                    <line x1={60} y1={80} x2={440} y2={80} stroke={C.ink} strokeWidth={3} />
                    <line x1={60} y1={240} x2={440} y2={240} stroke={C.ink} strokeWidth={3} />
                    <line x1={60} y1={80} x2={60} y2={240} stroke={C.ink} strokeWidth={3} />
                    <line x1={250} y1={70} x2={250} y2={250} stroke={C.point} strokeWidth={6} />
                    <Arrow x1={262} y1={120} x2={330} y2={120} color={C.point} label="v" labelSide="tip" width={2.5} />
                    <Arrow x1={238} y1={200} x2={170} y2={200} color={C.derivative} label="F" labelSide="tip" width={2.5} />
                    <Arrow x1={270} y1={220} x2={270} y2={100} color={C.secant} label="I" labelSide="right" width={1.5} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mueve la varilla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una varilla de 40 cm se desliza sobre dos raíles en un campo de 0,5 T que entra en el papel. Elige su velocidad para que el voltímetro marque 1 V.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de la varilla para la fem pedida">
                  <FieldGrid x={40} y={50} w={400} h={190} />
                  <line x1={70} y1={70} x2={440} y2={70} stroke={C.ink} strokeWidth={3} />
                  <line x1={70} y1={230} x2={440} y2={230} stroke={C.ink} strokeWidth={3} />
                  <line x1={70} y1={70} x2={70} y2={125} stroke={C.ink} strokeWidth={3} />
                  <line x1={70} y1={175} x2={70} y2={230} stroke={C.ink} strokeWidth={3} />
                  <circle cx={70} cy={150} r={24} fill="#fff" stroke={C.ink} strokeWidth={2} />
                  <text x={70} y={155} textAnchor="middle" fontSize={13} fill={C.ink}>V</text>
                  <line x1={260} y1={60} x2={260} y2={240} stroke={color} strokeWidth={6} />
                  {state.v > 0 && <Arrow x1={272} y1={150} x2={272 + state.v * 15} y2={150} color={color} label="v" labelSide="tip" width={2.5} />}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`ε = ${num(e)} V`}</text>
                  <Scale x0={180} y={300} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="velocidad" unit="m/s" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
