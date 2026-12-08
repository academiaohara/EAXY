"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Coil, Core, LEVEL, q } from "./dibujo";
import { Wire } from "../fq3/circuito";
import { L4, checkL4, es, l4Load, l4NoLoad } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 4. Tomas de regulación. */

type State = { tap: number; checked: boolean };
const INITIAL: State = { tap: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    tap: (L4.taps as readonly number[]).includes(s.tap as number) ? (s.tap as number) : 0,
    checked: s.checked === true,
  };
};

const tapLabel = (t: number) => (t === 0 ? "0 %" : `${t > 0 ? "+" : "−"}${es(Math.abs(t), 1)} %`);

/** Conmutador de tomas: cinco contactos en arco y una maneta que apunta al elegido. */
function TapChanger({ cx, cy, tap, onPick }: { cx: number; cy: number; tap: number; onPick?: (t: number) => void }) {
  const angle = (t: number) => ((-90 + t * 12) * Math.PI) / 180;
  const R = 62;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R + 22} fill="#fffef7" stroke={C.muted} />
      {L4.taps.map((t) => {
        const a = angle(t);
        const x = q(cx + R * Math.cos(a));
        const y = q(cy + R * Math.sin(a));
        const on = t === tap;
        const press = () => onPick?.(t);
        return (
          <g
            key={t}
            role={onPick ? "button" : undefined}
            tabIndex={onPick ? 0 : undefined}
            aria-label={onPick ? `toma ${tapLabel(t)}` : undefined}
            aria-pressed={onPick ? on : undefined}
            data-notebook-interactive={onPick ? "true" : undefined}
            style={onPick ? { cursor: "pointer" } : undefined}
            onClick={press}
            onKeyDown={(e) => {
              if (onPick && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                press();
              }
            }}
          >
            <circle cx={x} cy={y} r={16} fill="transparent" />
            <circle cx={x} cy={y} r={7} fill={on ? C.point : "#fffef7"} stroke={C.point} strokeWidth={1.6} />
            <text x={q(cx + (R + 34) * Math.cos(a))} y={q(cy + (R + 34) * Math.sin(a) + 4)} textAnchor="middle" fontSize={12} fill={on ? C.point : C.muted}>
              {tapLabel(t)}
            </text>
          </g>
        );
      })}
      <line x1={cx} y1={cy} x2={q(cx + (R - 10) * Math.cos(angle(tap)))} y2={q(cy + (R - 10) * Math.sin(angle(tap)))} stroke={C.point} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={8} fill={C.point} />
    </g>
  );
}

export default function L04Tomas() {
  const [state, setState] = useNotebookState("me1-04", INITIAL, validate);
  const result = state.checked ? checkL4(state.tap) : null;
  const solved = result?.ok === true;
  const u0 = l4NoLoad(state.tap);
  const u = l4Load(state.tap);

  const pages: NotebookPage[] = [
    { title: "Cambiar espiras para corregir la tensión", beats: 2 },
    { title: "Cómo se calcula: toma y corriente" },
    { title: "Reto: 400 V en la carga", done: solved },
  ];

  return (
    <Notebook lessonId="me1-04" title="Tomas de regulación" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · las tomas cambian la relación de transformación">Cambiar espiras para corregir la tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El devanado de alta lleva varias salidas (tomas), normalmente a ±2,5 % y ±5 % de sus espiras. Se eligen con el transformador sin tensión.</p>
                    <Formula tex={String.raw`U_{20} = U_1\,\frac{N_2}{N_1\,(1 + t)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la red da más tensión de la nominal, se usa una toma positiva (más espiras en alta): baja la tensión del secundario y el flujo no se pasa del nominal.</p>
                    <Note tone="blue">Toma positiva → menos tensión en baja. Toma negativa → más tensión en baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformador con tomas en el devanado de alta">
                    <Core x={120} y={50} w={220} h={220} />
                    <Coil cx={133} y0={70} y1={250} turns={11} color={C.curve} width={44} />
                    <Coil cx={327} y0={110} y1={210} turns={4} color={C.point} width={44} />
                    {[-5, -2.5, 0, 2.5, 5].map((t, k) => (
                      <g key={t}>
                        <line x1={60} y1={110 + k * 25} x2={111} y2={110 + k * 25} stroke={beat >= 1 && t === 5 ? C.curve : C.muted} strokeWidth={beat >= 1 && t === 5 ? 3 : 1} />
                        <text x={54} y={114 + k * 25} textAnchor="end" fontSize={12} fill={C.muted}>{tapLabel(t)}</text>
                      </g>
                    ))}
                    <text x={133} y={296} textAnchor="middle" fontSize={13} fill={C.curve}>alta (tomas)</text>
                    <text x={327} y={296} textAnchor="middle" fontSize={13} fill={C.point}>baja</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
      <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: toma y corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensiones nominales, tomas disponibles y tensión real de la red. Se pide la toma y, a veces, la corriente con una carga.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-04-calculo"
                  steps={[
                    { tex: String.raw`1 + t = \frac{U_{red}}{U_{1n}}`, reason: "La toma ideal es la que adapta las espiras de alta a la tensión real de la red." },
                    { tex: String.raw`U_{20} = U_{red}\,\frac{U_{2n}}{U_{1n}\,(1 + t)}`, reason: "Se prueban las tomas existentes más cercanas y se elige la que deja el secundario más cerca de su tensión." },
                    { tex: String.raw`U_2 = U_{20}\,(1 - \Delta u)`, reason: "Si la tensión pedida es con carga, se descuenta la caída de tensión." },
                    { tex: String.raw`I_2 = \frac{P}{U_2\cos\varphi},\quad I_1 = I_2\,\frac{U_{20}}{U_{red}}`, reason: "Despreciando pérdidas, la potencia es la misma en los dos lados." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 400 V en la carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un transformador de 20 kV/400 V está en una red que da 21 kV. Con la carga habitual, su caída de tensión es del 3 %. Elige la toma para que la carga reciba 400 V ± 1 %.</p>
                <p className="nb-caption">Pulsa un contacto del conmutador de tomas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: conmutador de tomas y tensión en la carga">
                  <TapChanger cx={130} cy={170} tap={state.tap} onPick={(tap) => setState({ tap, checked: false })} />
                  <text x={130} y={290} textAnchor="middle" fontSize={13} fill={C.point}>conmutador de tomas</text>
                  <Wire points={[[260, 80], [450, 80]]} />
                  <text x={260} y={70} fontSize={13} fill={C.curve}>red 21 kV</text>
                  <text x={260} y={130} fontSize={14} fill={C.ink}>{`vacío: U₂₀ ${plainRelation(u0, 1)} V`}</text>
                  <text x={260} y={160} fontSize={14} fill={C.ink}>caída en carga: 3 %</text>
                  <text x={260} y={200} fontSize={16} fill={solved ? C.tangent : C.curve}>{`carga: U₂ ${plainRelation(u, 1)} V`}</text>
                  <rect x={260} y={226} width={180} height={18} fill="#f1efe6" stroke={C.muted} />
                  <rect x={260 + ((396 - 380) / 45) * 180} y={226} width={(8 / 45) * 180} height={18} fill={`${C.tangent}40`} />
                  <line x1={260 + ((Math.max(380, Math.min(425, u)) - 380) / 45) * 180} x2={260 + ((Math.max(380, Math.min(425, u)) - 380) / 45) * 180} y1={220} y2={250} stroke={C.curve} strokeWidth={3} />
                  <text x={260} y={266} fontSize={11} fill={C.muted}>380 V</text>
                  <text x={440} y={266} fontSize={11} fill={C.muted} textAnchor="end">425 V</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
