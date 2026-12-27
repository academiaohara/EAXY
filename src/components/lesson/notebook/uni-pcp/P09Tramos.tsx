"use client";

import { useState } from "react";
import { hsub } from "../svg-sub";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, LinearModel, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Label, LEVEL7, P, q } from "./dibujo";
import { StepButton, SvgButton } from "./agrchart";
import { TRAMOS, TRAMO_LINES, checkTramos } from "./lp";
import { P09_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 6. Variables libres y funciones no lineales por tramos. */

const r = String.raw;
const SUB = ["₁", "₂", "₃"];
const TRAMO_COLORS = [P.blue, P.orange, P.green];

/** Curva de coste «real» con descuento por volumen; los tramos la aproximan con cuerdas. */
const realCost = (x: number) => 36600 - 4600 * Math.exp(-(x - 80) / 18);

/** Gráfica del coste: curva real, cuerdas de los tramos y, si se da, el punto x. */
function CostChart({
  box,
  beat,
  active,
  x,
  showCurve = true,
}: {
  box: { x: number; y: number; w: number; h: number };
  beat: number;
  active?: number;
  x?: number;
  showCurve?: boolean;
}) {
  const X = (v: number) => q(box.x + ((v - 70) / 80) * box.w);
  const Y = (v: number) => q(box.y + box.h - ((v - 30000) / 7500) * box.h);
  const curve = Array.from({ length: 31 }, (_, k) => 80 + k * 2);
  return (
    <g>
      <line x1={box.x} y1={box.y + box.h} x2={box.x + box.w} y2={box.y + box.h} stroke={P.ink} strokeWidth={1.4} />
      <line x1={box.x} y1={box.y + box.h} x2={box.x} y2={box.y - 4} stroke={P.ink} strokeWidth={1.4} />
      {TRAMOS.c.map((c) => (
        <g key={c}>
          <line x1={X(c)} y1={box.y + box.h} x2={X(c)} y2={box.y} stroke={P.grid} />
          <text x={X(c)} y={box.y + box.h + 14} fontSize={11} textAnchor="middle" fill={P.muted}>
            {c}
          </text>
        </g>
      ))}
      <text x={box.x - 4} y={box.y - 8} fontSize={11} textAnchor="start" fill={P.muted}>
        coste (€)
      </text>
      <text x={box.x + box.w} y={box.y + box.h + 14} fontSize={11} textAnchor="end" fill={P.muted}>
        x
      </text>
      {showCurve && <polyline points={curve.map((v) => `${X(v)},${Y(realCost(v))}`).join(" ")} fill="none" stroke={P.muted} strokeWidth={2} strokeDasharray="5 4" />}
      {beat >= 1 &&
        TRAMO_LINES.map((_, i) => (
          <line
            key={i}
            x1={X(TRAMOS.c[i]!)}
            y1={Y(TRAMOS.f[i]!)}
            x2={X(TRAMOS.c[i + 1]!)}
            y2={Y(TRAMOS.f[i + 1]!)}
            stroke={TRAMO_COLORS[i]}
            strokeWidth={active === undefined || active === i ? 3 : 1.6}
            opacity={active === undefined || active === i ? 1 : 0.35}
          />
        ))}
      {beat >= 1 &&
        TRAMOS.c.map((c, i) => <circle key={c} cx={X(c)} cy={Y(TRAMOS.f[i]!)} r={3.5} fill={P.ink} />)}
      {x !== undefined && active !== undefined && (
        <g>
          <line x1={X(x)} y1={box.y + box.h} x2={X(x)} y2={Y(TRAMO_LINES[active]!.a * x + TRAMO_LINES[active]!.b)} stroke={P.red} strokeDasharray="4 3" />
          <circle cx={X(x)} cy={Y(TRAMO_LINES[active]!.a * x + TRAMO_LINES[active]!.b)} r={5} fill={P.red} />
        </g>
      )}
    </g>
  );
}

/** Dos costes pequeños: pendientes que suben (convexo) y que bajan (cóncavo). */
function SlopesFigure({ beat }: { beat: number }) {
  const panel = (x0: number, ys: number[], title: string, color: string, note: string) => {
    const pts = ys.map((v, k) => `${x0 + k * 60},${250 - v}`).join(" ");
    return (
      <g>
        <line x1={x0} y1={250} x2={x0 + 190} y2={250} stroke={P.ink} strokeWidth={1.2} />
        <line x1={x0} y1={250} x2={x0} y2={60} stroke={P.ink} strokeWidth={1.2} />
        <polyline points={pts} fill="none" stroke={color} strokeWidth={3} />
        {ys.map((v, k) => (
          <circle key={k} cx={x0 + k * 60} cy={250 - v} r={3.5} fill={P.ink} />
        ))}
        <Label x={x0} y={44} color={color} weight={700}>
          {title}
        </Label>
        <Label x={x0} y={278} color={P.ink} size={12}>
          {note}
        </Label>
      </g>
    );
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coste con pendientes que suben y coste con pendientes que bajan">
      {panel(30, [0, 30, 80, 160], "Pendientes que suben", P.green, "sin binarias")}
      <g opacity={beat >= 1 ? 1 : 0.15} style={{ transition: "opacity 300ms" }}>
        {panel(260, [0, 100, 150, 175], "Pendientes que bajan", P.red, "con binarias")}
      </g>
    </svg>
  );
}

type State = { delta: boolean[]; x: number[]; checked: boolean };
const INITIAL: State = { delta: [false, false, false], x: [0, 0, 0], checked: false };
/** El estado guardado cumple ya las restricciones que el interactivo impone: una sola δ a 1 y cada x dentro de su tramo. */
const consistent = (delta: boolean[], x: number[]) =>
  delta.filter(Boolean).length <= 1 &&
  delta.every((on, i) => (on ? x[i]! >= TRAMOS.c[i]! && x[i]! <= TRAMOS.c[i + 1]! : x[i] === 0));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.delta) &&
    s.delta.length === 3 &&
    s.delta.every((d) => typeof d === "boolean") &&
    Array.isArray(s.x) &&
    s.x.length === 3 &&
    s.x.every((v) => Number.isInteger(v) && v >= 0 && v <= TRAMOS.max && v % TRAMOS.step === 0) &&
    consistent(s.delta, s.x);
  return ok ? { delta: s.delta!, x: s.x!, checked: s.checked === true } : INITIAL;
};

/** Una fila del modelo con los valores del alumno; a la derecha, si se cumple. */
function ModelRow({ tex, ok, label }: { tex: string; ok: boolean; label: string }) {
  return (
    <div className="pcp-tramos-row" data-ok={ok} aria-label={`${label}: ${ok ? "se cumple" : "no se cumple"}`}>
      <Formula tex={tex} />
      <span className="pcp-tramos-mark" aria-hidden>
        {ok ? "✓" : "✗"}
      </span>
    </div>
  );
}

/** Reto: las binarias se encienden de una en una (Σδᵢ = 1) y cada cantidad solo se mueve dentro de su tramo. */
function TramosReto({ state, setState }: { state: State; setState: (fn: (s: State) => State) => void }) {
  const [hint, setHint] = useState<string | null>(null);
  const result = state.checked ? checkTramos(state.delta, state.x) : null;
  const on = state.delta.indexOf(true);
  const active = on >= 0 ? on : undefined;
  const total = state.x.reduce((a, b) => a + b, 0);
  const sumDelta = state.delta.filter(Boolean).length;

  const toggle = (i: number) => {
    if (state.delta[i]) {
      setHint(`Con δ${SUB[i]} = 0, la restricción ${TRAMOS.c[i]}·δ${SUB[i]} ≤ x${SUB[i]} ≤ ${TRAMOS.c[i + 1]}·δ${SUB[i]} deja x${SUB[i]} = 0.`);
      setState((s) => ({ ...s, delta: [false, false, false], x: [0, 0, 0], checked: false }));
      return;
    }
    setHint(
      on >= 0
        ? `Σδᵢ = 1 solo deja una binaria a 1: al encender δ${SUB[i]} se apaga δ${SUB[on]}, y x${SUB[on]} vuelve a 0.`
        : `Con δ${SUB[i]} = 1, x${SUB[i]} tiene que estar entre ${TRAMOS.c[i]} y ${TRAMOS.c[i + 1]}: empieza en ${TRAMOS.c[i]}.`,
    );
    setState((s) => ({
      ...s,
      delta: s.delta.map((_, j) => j === i),
      x: s.x.map((_, j) => (j === i ? TRAMOS.c[i]! : 0)),
      checked: false,
    }));
  };
  const move = (i: number, d: 1 | -1) => {
    if (!state.delta[i]) {
      setHint(`δ${SUB[i]} = 0 obliga a x${SUB[i]} = 0: enciende antes su binaria.`);
      return;
    }
    const next = state.x[i]! + d * TRAMOS.step;
    const lo = TRAMOS.c[i]!;
    const hi = TRAMOS.c[i + 1]!;
    if (next < lo || next > hi) {
      setHint(`${lo}·δ${SUB[i]} ≤ x${SUB[i]} ≤ ${hi}·δ${SUB[i]}: x${SUB[i]} no puede ${next < lo ? `bajar de ${lo}` : `pasar de ${hi}`}. Si x cae fuera, toca otro tramo.`);
      return;
    }
    setHint(null);
    setState((s) => ({ ...s, x: s.x.map((v, j) => (j === i ? next : v)), checked: false }));
  };

  const d = state.delta.map((b) => (b ? 1 : 0));
  return (
    <div className="nb-columns pcp-tramos">
      <div>
        <p className="nb-lead">
          Enciende el tramo donde cae x = {TRAMOS.target} y ajusta su cantidad. El modelo se rellena con tus valores.
        </p>
        <div className="pcp-tramos-model">
          <ModelRow label="Una sola binaria" ok={sumDelta === 1} tex={r`\delta_1 + \delta_2 + \delta_3 = ${d.join(" + ")} = ${sumDelta}`} />
          {TRAMO_LINES.map((_, i) => (
            <ModelRow
              key={i}
              label={`Tramo ${i + 1}`}
              ok
              tex={r`${TRAMOS.c[i]} \cdot ${d[i]} \le x_${i + 1} = ${state.x[i]} \le ${TRAMOS.c[i + 1]} \cdot ${d[i]}`}
            />
          ))}
          <ModelRow label={`x igual a ${TRAMOS.target}`} ok={total === TRAMOS.target} tex={r`x = x_1 + x_2 + x_3 = ${total}`} />
        </div>
        {hint ? (
          <Note tone="blue">{hint}</Note>
        ) : (
          <p className="nb-caption">Pulsa una δ para encender su tramo; la cantidad se mueve de {TRAMOS.step} en {TRAMOS.step} con «−» y «+».</p>
        )}
        <div className="nb-controls" data-notebook-interactive>
          <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
        </div>
        <Feedback result={result} />
      </div>
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tramos del coste con su binaria y su cantidad">
        <CostChart box={{ x: 80, y: 20, w: 360, h: 112 }} beat={1} active={active} x={active !== undefined ? state.x[active] : undefined} showCurve={false} />
        {TRAMO_LINES.map((_, i) => {
          const y = 190 + i * 44;
          const lit = state.delta[i]!;
          return (
            <g key={i}>
              <SvgButton label={`Binaria del tramo ${i + 1}: ${lit ? 1 : 0}`} onPress={() => toggle(i)} pressed={lit}>
                <rect x={80} y={y - 17} width={96} height={32} rx={8} fill={lit ? TRAMO_COLORS[i] : "#ffffff"} stroke={TRAMO_COLORS[i]} strokeWidth={2} />
                <text x={128} y={y + 5} fontSize={16} textAnchor="middle" fontWeight={700} fill={lit ? "#ffffff" : TRAMO_COLORS[i]}>
                  {hsub(`δ${SUB[i]} = ${lit ? 1 : 0}`)}
                </text>
              </SvgButton>
              <g opacity={lit ? 1 : 0.3}>
                <text x={214} y={y + 5} fontSize={16} fill={P.ink}>
                  {hsub(`x${SUB[i]}`)}
                </text>
                <StepButton cx={262} cy={y - 1} r={12} sign={-1} label={`Tramo ${i + 1}: cantidad ${TRAMOS.step} menos`} onPress={() => move(i, -1)} />
                <text x={310} y={y + 6} fontSize={18} textAnchor="middle" fontWeight={700} fill={P.ink}>
                  {state.x[i]}
                </text>
                <StepButton cx={358} cy={y - 1} r={12} sign={1} label={`Tramo ${i + 1}: cantidad ${TRAMOS.step} más`} onPress={() => move(i, 1)} />
              </g>
              <text x={440} y={y + 5} fontSize={12} textAnchor="end" fill={P.muted}>
                {`${TRAMOS.c[i]}–${TRAMOS.c[i + 1]}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function P09Tramos() {
  const [state, setState] = useNotebookState("pcp7-09", INITIAL, validate);
  const solved = state.checked && checkTramos(state.delta, state.x).ok;

  const pages: NotebookPage[] = [
    { title: "Variables libres", beats: 2, tutor: { doubts: P09_DOUBTS[0] } },
    { title: "Una función que no es lineal", beats: 2, tutor: { doubts: P09_DOUBTS[1] } },
    { title: "Un tramo con su binaria", beats: 3, tutor: { doubts: P09_DOUBTS[2] } },
    { title: "Cuándo sobran las binarias", beats: 2, tutor: { doubts: P09_DOUBTS[3] } },
    { title: "Cómo se calcula: linealizar por tramos", tutor: { doubts: P09_DOUBTS[4] } },
    { title: "Reto: escribe x = 110 con los tramos", done: solved, tutor: { doubts: P09_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp7-09" title="Variables libres y funciones por tramos" level={LEVEL7} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; variables con signo">Variables libres</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los solvers suponen todas las variables no negativas. Una variable que puede ser negativa (una variación de stock, una temperatura)
                      se escribe como resta de dos no negativas:
                    </p>
                    <Formula tex={r`x = x^+ - x^-;\quad x^+,\ x^- \ge 0`} />
                    <p>
                      Si x = −15, vale <M tex={r`x^+ = 0`} /> y <M tex={r`x^- = 15`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con muchas variables libres se ahorra usar una sola k para todas, restada a cada una:</p>
                    <Formula tex={r`x_j = x_j^* - k;\quad x_j^*,\ k \ge 0`} />
                    <Note tone="blue">Si k aparece en el objetivo con un coste pequeño, el solver la deja en lo justo para la más negativa.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una variable libre como resta de dos no negativas">
                  <line x1={40} y1={130} x2={440} y2={130} stroke={P.ink} strokeWidth={1.4} />
                  {[-20, -10, 0, 10, 20].map((v) => (
                    <g key={v}>
                      <line x1={240 + v * 9} y1={125} x2={240 + v * 9} y2={135} stroke={P.ink} />
                      <Label x={240 + v * 9} y={152} anchor="middle" color={P.muted} size={12}>
                        {String(v).replace("-", "−")}
                      </Label>
                    </g>
                  ))}
                  <line x1={240} y1={110} x2={105} y2={110} stroke={P.green} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={105} cy={130} r={6} fill={P.red} />
                  <Label x={105} y={100} anchor="middle" color={P.red} weight={700}>
                    x = −15
                  </Label>
                  <Label x={172} y={96} anchor="middle" color={P.green}>
                    x⁻ = 15
                  </Label>
                  <Label x={300} y={100} anchor="middle" color={P.blue}>
                    x⁺ = 0
                  </Label>
                  {beat >= 1 && (
                    <g>
                      <line x1={60} y1={230} x2={420} y2={230} stroke={P.ink} strokeWidth={1.2} />
                      <line x1={240} y1={222} x2={240} y2={238} stroke={P.ink} />
                      <Label x={240} y={256} anchor="middle" color={P.muted} size={12}>
                        0
                      </Label>
                      <line x1={105} y1={214} x2={240} y2={214} stroke={P.purple} strokeWidth={5} strokeLinecap="round" />
                      <Label x={172} y={204} anchor="middle" color={P.purple}>
                        k = 15
                      </Label>
                      <Label x={60} y={290} color={P.ink} size={12.5}>
                        y = 10 se escribe y* = 25; z = −15, z* = 0
                      </Label>
                    </g>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; aproximar con rectas">Una función que no es lineal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un coste con descuento por volumen no es lineal: cada unidad extra cuesta menos. Si la función es <strong>separable</strong>, una suma
                      de términos de una sola variable, se puede tratar término a término:
                    </p>
                    <Formula tex={r`f(x_1, \dots, x_n) = f_1(x_1) + \dots + f_n(x_n)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada <M tex={r`f_j`} /> se cambia por rectas entre unos puntos de corte <M tex={r`c_1 < c_2 < \dots`} />. En el tramo i, el coste es{" "}
                      <M tex={r`a_i x + b_i`} />.
                    </p>
                    <Note tone="purple">Más tramos aproximan mejor, pero cada tramo añade variables.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coste con descuento por volumen y su aproximación por tres tramos rectos">
                  <CostChart box={{ x: 80, y: 40, w: 360, h: 220 }} beat={beat} />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una variable y una binaria por tramo">Un tramo con su binaria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada tramo i tiene una cantidad <M tex={r`x_i`} /> y una binaria <M tex={r`\delta_i`} />, que vale 1 si x cae en ese tramo:
                    </p>
                    <Formula tex={r`c_i\,\delta_i \le x_i \le c_{i+1}\,\delta_i`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo un tramo puede estar encendido, y x es la cantidad de ese tramo:</p>
                    <Formula tex={r`\textstyle\sum_i \delta_i = 1;\quad x = \sum_i x_i`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el objetivo, cada tramo aporta su recta, y la b solo cuenta si su tramo está encendido:</p>
                    <Formula tex={r`f(x) \approx \textstyle\sum_i (a_i x_i + b_i\,\delta_i)`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Con x igual a 110 se enciende solo el segundo tramo">
                  <CostChart box={{ x: 80, y: 40, w: 360, h: 190 }} beat={1} active={beat >= 1 ? 1 : undefined} x={beat >= 1 ? 110 : undefined} showCurve={false} />
                  {beat >= 1 && (
                    <Label x={80} y={290} color={P.ink} size={12.5}>
                      x = 110: δ₂ = 1; x₂ = 110; δ₁ = δ₃ = 0; x₁ = x₃ = 0
                    </Label>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; convexa o no">Cuándo sobran las binarias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si al minimizar las pendientes suben (horas extra que salen cada vez más caras), basta con trozos <M tex={r`y_i`} /> de la longitud de
                      cada tramo:
                    </p>
                    <Formula tex={r`x = \textstyle\sum_i y_i;\quad 0 \le y_i \le c_{i+1} - c_i`} />
                    <p>El solver ya llena antes el trozo más barato, que es el primero, y los tramos salen en orden.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si las pendientes bajan (descuentos), el solver llenaría antes el último trozo, que es el más barato, sin pasar por los otros. Ahí hacen
                      falta las binarias.
                    </p>
                    <Note tone="blue">Lo mismo, al revés, al maximizar: si las pendientes bajan, sobran las binarias.</Note>
                  </Reveal>
                </div>
                <SlopesFigure beat={beat} />
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: linealizar por tramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la función de un término y los puntos de corte de los tramos.</p>
                  <LinearModel
                    sense="min"
                    objective={r`\sum_i (a_i x_i + b_i\,\delta_i)`}
                    constraints={[
                      { tex: r`c_i\,\delta_i \le x_i \le c_{i+1}\,\delta_i`, forall: "i" },
                      { tex: r`\sum_i \delta_i = 1` },
                      { tex: r`x = \sum_i x_i` },
                      { tex: r`\delta_i \in \{0, 1\}`, forall: "i" },
                    ]}
                  />
                  <p className="nb-caption">Una variable libre se sustituye antes por la resta de dos no negativas.</p>
                </div>
                <WorkedSteps
                  id="pcp7-09-calculo"
                  steps={[
                    { tex: r`a_i = \tfrac{f(c_{i+1}) - f(c_i)}{c_{i+1} - c_i};\ b_i = f(c_i) - a_i c_i`, reason: "Recta de cada tramo entre sus dos cortes." },
                    { tex: r`\text{¿pendientes a favor?}`, reason: "Si suben al minimizar (o bajan al maximizar), sin binarias." },
                    { tex: r`c_i\,\delta_i \le x_i \le c_{i+1}\,\delta_i`, reason: "Cada tramo, encendido o apagado por su binaria." },
                    { tex: r`\textstyle\sum_i \delta_i = 1;\ x = \sum_i x_i`, reason: "Un solo tramo, y x es su cantidad." },
                    { tex: r`\textstyle\sum_i (a_i x_i + b_i\,\delta_i)`, reason: "Lo que se pone en el objetivo en lugar de f(x)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: escribe x = 110 con los tramos</PageHeading>
            <TramosReto state={state} setState={setState} />
          </>
        );
      }}
    </Notebook>
  );
}
