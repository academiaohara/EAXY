"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "../naturales-1eso/shared";

const X0 = 50,
  W = 380;
/** Reto: 2,6847 redondeado a las décimas (recta de 2 a 3) y a las centésimas (recta de 2,6 a 2,7). */
export const EXACT = 2.6847;
const LINES = [
  { lo: 2, step: 0.1, y: 110, label: "a las décimas", digits: 1 },
  { lo: 2.6, step: 0.01, y: 240, label: "a las centésimas", digits: 2 },
];
const pxOf = (k: number) => X0 + k * (W / 10);

type State = { k: number[]; checked: boolean };
const INITIAL: State = { k: [0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = Array.isArray(s.k) && s.k.length === 2 ? s.k.map((v) => Math.round(num(v, 0, 0, 10))) : INITIAL.k;
  return { k, checked: s.checked === true };
};

export function checkRound(k: number[]) {
  for (let i = 0; i < 2; i++) {
    const L = LINES[i]!;
    const want = Math.round((EXACT - L.lo) / L.step);
    if (k[i] !== want) {
      const chosen = L.lo + k[i]! * L.step;
      const removed = L.digits === 1 ? 8 : 4;
      return {
        ok: false,
        message: `${L.label[0]!.toUpperCase()}${L.label.slice(1)}: has marcado ${dec(chosen, L.digits)}, que no es la marca más cercana a 2,6847. La primera cifra que se quita es ${removed}: ${removed >= 5 ? "la última que queda sube 1" : "la última que queda no cambia"}.`,
      };
    }
  }
  return { ok: true, message: "Conseguido: 2,7 a las décimas y 2,68 a las centésimas. La primera cifra que se quita es 8 y luego 4." };
}

export default function E11Aproximacion() {
  const [state, setState] = useNotebookState("n2e-11", INITIAL, validate);
  const result = state.checked ? checkRound(state.k) : null;

  const pages: NotebookPage[] = [
    {
      title: "Redondeo",
      beats: 2,
      tutor: { say: ["Redondear es quedarse con la marca más cercana del orden que se pide."], doubts: [{ id: "cinco", label: "¿Y si es justo la mitad?", message: "Si la primera cifra que se quita es 5 o más, se suma una unidad a la última que queda." }] },
    },
    {
      title: "El error",
      beats: 2,
      tutor: { say: ["El error es la distancia entre el valor exacto y el aproximado."], doubts: [{ id: "cota", label: "¿Cuánto puede valer?", message: "Al redondear, como mucho media unidad del orden: a las centésimas, 0,005." }] },
    },
    {
      title: "Aproximar un cociente",
      beats: 2,
      tutor: { say: ["Si la división no acaba, se corta en el orden que interesa y se redondea."], doubts: [{ id: "euros", label: "¿Por qué a céntimos?", message: "Porque no hay monedas más pequeñas que el céntimo." }] },
    },
    {
      title: "Redondear 2,6847",
      done: result?.ok === true,
      tutor: { say: ["Arrastra cada marca R al valor redondeado de 2,6847."], doubts: [{ id: "pista", label: "Dame una pista", message: "En cada recta, busca la marca que queda más cerca del punto azul." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-11" title="Aproximación de decimales" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const pos = (v: number) => X0 + ((v - 0.47) / 0.01) * W;
          return (
            <>
              <PageHeading eyebrow="Explicar · la marca más cercana">Redondeo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>0,476 está entre 0,47 y 0,48. ¿A cuál está más cerca?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La mitad es 0,475. 0,476 la pasa: se redondea a 0,48. La primera cifra quitada, 6, es 5 o más.</p>
                    <Formula tex="0{,}476 \approx 0{,}48" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="0,476 entre 0,47 y 0,48">
                    <line x1={X0} x2={X0 + W} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 11 }, (_, i) => (
                      <line key={i} x1={X0 + (i * W) / 10} x2={X0 + (i * W) / 10} y1={i % 5 ? 164 : 156} y2={i % 5 ? 176 : 184} stroke={C.ink} />
                    ))}
                    <text x={X0} y={206} textAnchor="middle" fontSize={14} fill={C.ink}>
                      0,47
                    </text>
                    <text x={X0 + W} y={206} textAnchor="middle" fontSize={14} fill={C.ink}>
                      0,48
                    </text>
                    <circle cx={pos(0.476)} cy={170} r={7} fill={C.curve} />
                    <text x={pos(0.476)} y={146} textAnchor="middle" fontSize={14} fill={C.curve}>
                      0,476
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={pos(0.475)} y={206} textAnchor="middle" fontSize={12} fill={C.muted}>
                          0,475
                        </text>
                        <line x1={pos(0.476) + 7} x2={X0 + W} y1={170} y2={170} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que se pierde">El error</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>3,1416 redondeado a las centésimas es 3,14. Lo que se pierde es el error.</p>
                    <Formula tex="\text{error} = |3{,}1416 - 3{,}14| = 0{,}0016" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Todo lo que se redondea a 3,14 por arriba queda antes de la mitad, 3,145.</p>
                    <Note tone="green">Al redondear a las centésimas, el error nunca pasa de 0,005: media centésima.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancia entre 3,1416 y 3,14">
                    <line x1={X0} x2={X0 + W} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    <text x={X0} y={204} textAnchor="middle" fontSize={14} fill={C.ink}>
                      3,14
                    </text>
                    <text x={X0 + W} y={204} textAnchor="middle" fontSize={14} fill={C.ink}>
                      3,15
                    </text>
                    {Array.from({ length: 11 }, (_, i) => (
                      <line key={i} x1={X0 + (i * W) / 10} x2={X0 + (i * W) / 10} y1={164} y2={176} stroke={C.ink} />
                    ))}
                    <circle cx={X0 + 0.16 * W} cy={170} r={7} fill={C.curve} />
                    <text x={X0 + 0.16 * W} y={146} textAnchor="middle" fontSize={14} fill={C.curve}>
                      3,1416
                    </text>
                    <line x1={X0} x2={X0 + 0.16 * W} y1={230} y2={230} stroke={C.secant} strokeWidth={4} />
                    <text x={X0 + 0.08 * W} y={256} textAnchor="middle" fontSize={13} fill={C.secant}>
                      0,0016
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={X0} y={150} width={W / 2} height={40} fill={`${C.tangent}22`} />
                        <line x1={X0 + W / 2} x2={X0 + W / 2} y1={150} y2={190} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                        <text x={X0 + W / 2} y={204} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          3,145
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          // Recta de 0,8 a 0,9 (paso 0) y su tramo ampliado de 0,83 a 0,84 (paso 1).
          const q = 5 / 6;
          const lo = beat >= 1 ? 0.83 : 0.8,
            span = beat >= 1 ? 0.01 : 0.1,
            digits = beat >= 1 ? 2 : 1;
          const pos = (v: number) => X0 + ((v - lo) / span) * W;
          return (
            <>
              <PageHeading eyebrow="Explicar · cortar la división">Aproximar un cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>5 € entre 6 personas: 5 : 6 = 0,8333… La división no acaba.</p>
                    <Formula tex="5 : 6 = 0{,}8\overline{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A céntimos: 0,8333… está entre 0,83 y 0,84, antes de la mitad 0,835.</p>
                    <Formula tex="0{,}8\overline{3} \approx 0{,}83\ \text{€}" />
                    <Note tone="blue">6 · 0,83 = 4,98 €: quedan 2 céntimos sin repartir.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat >= 1 ? "0,8333 entre 0,83 y 0,84" : "0,8333 entre 0,8 y 0,9"}>
                    <line x1={X0} x2={X0 + W} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {Array.from({ length: 11 }, (_, i) => (
                      <g key={i}>
                        <line x1={pxOf(i)} x2={pxOf(i)} y1={i % 5 ? 164 : 156} y2={i % 5 ? 176 : 184} stroke={C.ink} />
                        {i % 5 === 0 && (
                          <text x={pxOf(i)} y={206} textAnchor="middle" fontSize={beat >= 1 && i === 5 ? 12 : 14} fill={i === 5 ? C.muted : C.ink}>
                            {dec(lo + (i * span) / 10, i === 5 ? digits + 1 : digits)}
                          </text>
                        )}
                      </g>
                    ))}
                    <circle cx={pos(q)} cy={170} r={7} fill={C.curve} />
                    <text x={pos(q)} y={140} textAnchor="middle" fontSize={14} fill={C.curve}>
                      0,8333…
                    </text>
                    {beat >= 1 && (
                      <line x1={X0} x2={pos(q)} y1={170} y2={170} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Redondear 2,6847</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El punto azul es 2,6847. Arrastra cada R a su redondeo: arriba, a las décimas; abajo, a las centésimas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos rectas para redondear 2,6847">
                  {LINES.map((L, i) => {
                    const exactPx = X0 + ((EXACT - L.lo) / (10 * L.step)) * W;
                    return (
                      <g key={L.label}>
                        <text x={X0} y={L.y - 56} fontSize={13} fill={C.muted}>
                          {L.label}
                        </text>
                        <line x1={X0} x2={X0 + W} y1={L.y} y2={L.y} stroke={C.ink} strokeWidth={1.6} />
                        {Array.from({ length: 11 }, (_, t) => (
                          <g key={t}>
                            <line x1={pxOf(t)} x2={pxOf(t)} y1={L.y - 6} y2={L.y + 6} stroke={C.ink} />
                            {(L.digits === 1 || t % 2 === 0) && (
                              <text x={pxOf(t)} y={L.y + 24} textAnchor="middle" fontSize={11} fill={C.muted}>
                                {dec(L.lo + t * L.step, L.digits)}
                              </text>
                            )}
                          </g>
                        ))}
                        <circle cx={exactPx} cy={L.y} r={6} fill={C.curve} />
                        <text x={pxOf(state.k[i]!)} y={L.y - 18} textAnchor="middle" fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.point}>
                          R
                        </text>
                        <DraggablePoint
                          x={pxOf(state.k[i]!)}
                          y={L.y}
                          label={`Redondeo ${L.label}`}
                          color={solved ? C.tangent : C.point}
                          step={W / 10}
                          onMove={(mx) => setState((s) => ({ k: s.k.map((v, j) => (j === i ? Math.max(0, Math.min(10, Math.round((mx - X0) / (W / 10)))) : v)), checked: false }))}
                        />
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
