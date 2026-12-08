"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { MODES, checkModo, es, sinInMode, type Mode } from "./trig";

export { checkModo };

type State = { mode: Mode; checked: boolean };
const INITIAL: State = { mode: "RAD", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mode: MODES.includes(s.mode as Mode) ? (s.mode as Mode) : "RAD", checked: s.checked === true };
};

/** Calculadora dibujada: pantalla con el modo y dos líneas, y un teclado reducido. */
function Calculator({ mode, line1, line2, active, onMode }: { mode: Mode; line1: string; line2: string; active?: string; onMode?: () => void }) {
  const keys = ["sin", "cos", "tan", "SHIFT", "MODE", "="];
  return (
    <g>
      <rect x={140} y={14} width={200} height={292} rx={18} fill="#2f3542" />
      <rect x={156} y={30} width={168} height={86} rx={6} fill="#dfe8d2" stroke="#9aa58c" />
      <text x={166} y={48} fontSize={11} fontWeight={700} fill="#33402a">
        {mode}
      </text>
      <text x={314} y={74} textAnchor="end" fontSize={16} fill="#1f2a17" fontFamily="monospace">
        {line1}
      </text>
      <text x={314} y={104} textAnchor="end" fontSize={20} fontWeight={700} fill="#1f2a17" fontFamily="monospace">
        {line2}
      </text>
      {keys.map((k, i) => {
        const x = 160 + (i % 3) * 56;
        const y = 136 + Math.floor(i / 3) * 52;
        const isMode = k === "MODE";
        const lit = active === k;
        const body = (
          <>
            <rect x={x} y={y} width={48} height={38} rx={8} fill={lit ? C.secant : isMode && onMode ? C.point : "#57606f"} />
            <text x={x + 24} y={y + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff">
              {k}
            </text>
          </>
        );
        if (isMode && onMode)
          return (
            <g
              key={k}
              role="button"
              tabIndex={0}
              aria-label={`Tecla MODE: modo ${mode}`}
              style={{ cursor: "pointer" }}
              onClick={onMode}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onMode();
                }
              }}
            >
              {body}
            </g>
          );
        return (
          <g key={k} pointerEvents="none">
            {body}
          </g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={160 + i * 56} y={240} width={48} height={38} rx={8} fill="#454d5a" pointerEvents="none" />
      ))}
    </g>
  );
}

export default function B19TrigCalculadora() {
  const [state, setState] = useNotebookState("n4b-19", INITIAL, validate);
  const result = state.checked ? checkModo(state.mode) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Las teclas sin, cos y tan",
      beats: 3,
      tutor: {
        say: ["Se pulsa la tecla de la razón y luego el ángulo. La calculadora usa sin para el seno."],
        doubts: [{ id: "orden", label: "¿Primero el número o la tecla?", message: "En las calculadoras actuales, primero la tecla y después el ángulo." }],
      },
    },
    {
      title: "Del valor al ángulo",
      beats: 3,
      tutor: {
        say: ["Con SHIFT se usan sin⁻¹, cos⁻¹ y tan⁻¹: dan el ángulo agudo que tiene esa razón."],
        doubts: [{ id: "inversa", label: "¿Es 1/sen?", message: "No. sin⁻¹ es «el ángulo cuyo seno es»; no tiene nada que ver con 1/sen α." }],
      },
    },
    {
      title: "Grados, minutos y segundos",
      beats: 3,
      tutor: {
        say: ["La tecla ° ' \" pasa de grados decimales a grados, minutos y segundos."],
        doubts: [{ id: "sesenta", label: "¿Por qué 60?", message: "Un grado tiene 60 minutos y un minuto 60 segundos." }],
      },
    },
    {
      title: "Reto: el modo de la calculadora",
      done: solved,
      tutor: {
        say: ["Pulsa MODE hasta que la calculadora diga sen 30 = 0,5."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los ángulos de este curso son grados sexagesimales: en inglés, degrees." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-19" title="La calculadora en trigonometría" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · razones de un ángulo">Las teclas sin, cos y tan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Para calcular sen 34°:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Comprueba que la pantalla dice DEG (grados).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa sin, escribe 34 y pulsa =.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{sen} 34^\circ \approx 0{,}5592" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calculadora calculando sen 34">
                    <Calculator mode="DEG" line1={beat >= 1 ? "sin(34)" : ""} line2={beat >= 2 ? "0,5591929" : ""} active={beat === 1 ? "sin" : beat === 2 ? "=" : undefined} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · funciones inversas">Del valor al ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Si tg α = 0,75, ¿cuánto mide α?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Pulsa SHIFT y después tan: aparece tan⁻¹.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Escribe 0,75 y pulsa =.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\alpha = \operatorname{arctg} 0{,}75 \approx 36{,}87^\circ" />
                    <Note tone="blue">Es el ángulo del triángulo 4, 3, 5.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calculadora calculando la tangente inversa de 0,75">
                    <Calculator mode="DEG" line1={beat >= 0 ? `tan⁻¹(${beat >= 1 ? "0,75" : ""})` : ""} line2={beat >= 2 ? "36,869898" : ""} active={beat === 0 ? "SHIFT" : beat === 1 ? "tan" : "="} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sistema sexagesimal">Grados, minutos y segundos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">36,87° en grados, minutos y segundos:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="0{,}87^\circ \cdot 60 = 52{,}2'" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="0{,}2' \cdot 60 = 12''" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="36{,}87^\circ = 36^\circ\, 52'\, 12''" />
                    <Note tone="green">La calculadora lo hace con la tecla ° &apos; &quot;.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calculadora pasando a grados, minutos y segundos">
                    <Calculator mode="DEG" line1="36,87" line2={beat >= 2 ? "36°52'12\"" : ""} />
                  </svg>
                </div>
              </div>
            </>
          );

        const value = sinInMode(30, state.mode);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El modo de la calculadora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Alguien ha tocado la calculadora y sen 30 no da lo esperado. Pulsa <strong>MODE</strong> hasta dejarla bien para los ángulos de este curso.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: modo de la calculadora" data-notebook-interactive="true">
                  <Calculator
                    mode={state.mode}
                    line1="sin(30)"
                    line2={es(value, 7)}
                    onMode={() => setState((s) => ({ mode: MODES[(MODES.indexOf(s.mode) + 1) % MODES.length], checked: false }))}
                  />
                  {solved && (
                    <text x={240} y={316} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
                      DEG: grados sexagesimales
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
