"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 01 La actividad científica · 1. El método científico. */

const STAGES = ["Observar", "Hipótesis", "Experimentar", "Analizar datos", "Conclusión"];

/** Reto: dos ollas; la A está fija y la B se ajusta (litros de agua y potencia del fogón). */
export const POT_A = { water: 1, power: 2 };
type State = { water: number; power: number; checked: boolean };
const INITIAL: State = { water: 1, power: 2, checked: false };
const clampInt = (v: unknown, lo: number, hi: number, d: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : d;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { water: clampInt(s.water, 1, 3, 1), power: clampInt(s.power, 1, 3, 2), checked: s.checked === true };
};

/** ¿Sirve el experimento para saber si la cantidad de agua cambia el tiempo que tarda en hervir? */
export function checkFairTest(b: { water: number; power: number }) {
  const changesWater = b.water !== POT_A.water;
  const changesPower = b.power !== POT_A.power;
  if (changesWater && !changesPower)
    return { ok: true, message: "Conseguido: solo cambia la cantidad de agua. Si la olla B tarda distinto, la causa es el agua." };
  if (changesWater && changesPower)
    return { ok: false, message: "Cambias dos cosas a la vez: el agua y el fuego. Si tarda distinto, no sabrás cuál de las dos ha sido." };
  if (!changesWater && changesPower)
    return { ok: false, message: "Has cambiado el fuego, pero el agua es la misma: así estudias la potencia, no la cantidad de agua." };
  return { ok: false, message: "Las dos ollas son iguales: no cambias nada, así que no puedes ver ningún efecto." };
}

/** Olla con su agua y su fogón. */
function Pot({ x, water, power, color, label }: { x: number; water: number; power: number; color: string; label: string }) {
  const bottom = 210;
  const level = 24 + water * 22;
  return (
    <g>
      <rect x={x - 62} y={bottom - level} width={124} height={level} fill={`${C.curve}44`} />
      <path d={`M${x - 66},${bottom - 120} V${bottom} H${x + 66} V${bottom - 120}`} fill="none" stroke={C.ink} strokeWidth={2.6} />
      <line x1={x - 80} x2={x - 66} y1={bottom - 112} y2={bottom - 112} stroke={C.ink} strokeWidth={4} />
      <line x1={x + 66} x2={x + 80} y1={bottom - 112} y2={bottom - 112} stroke={C.ink} strokeWidth={4} />
      <rect x={x - 70} y={bottom + 4} width={140} height={10} rx={3} fill={C.muted} />
      {Array.from({ length: power * 2 + 1 }, (_, i) => {
        const fx = x - power * 14 + i * 14;
        const h = 10 + power * 8;
        return <path key={i} d={`M${fx - 6},${bottom + 32} q6,-${h} 0,-${h + 6} q6,${h * 0.6} 6,${h + 6} z`} fill={`${C.derivative}cc`} />;
      })}
      <text x={x} y={bottom + 58} textAnchor="middle" fontSize={14} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function L01Metodo() {
  const [state, setState] = useNotebookState("fq2-01", INITIAL, validate);
  const result = state.checked ? checkFairTest(state) : null;

  const pages: NotebookPage[] = [
    {
      title: "Preguntar y comprobar",
      beats: 3,
      tutor: {
        say: ["La ciencia explica los fenómenos con ideas que se pueden comprobar."],
        doubts: [{ id: "receta", label: "¿Siempre se siguen las etapas en orden?", message: "No es una receta rígida: si los datos no confirman la hipótesis, se vuelve atrás, se corrige y se repite." }],
      },
    },
    {
      title: "¿Qué es una hipótesis?",
      beats: 2,
      tutor: {
        say: ["Una hipótesis es una explicación o predicción que se puede comprobar con un experimento."],
        doubts: [{ id: "opinion", label: "¿Y una opinión?", message: "«El agua hirviendo es bonita» no se puede medir ni comprobar: es una opinión, no una hipótesis." }],
      },
    },
    {
      title: "Las variables",
      beats: 3,
      tutor: {
        say: ["En un experimento se cambia una sola cosa a propósito y se mide qué pasa."],
        doubts: [{ id: "repetir", label: "¿Por qué repetir el experimento?", message: "Para comprobar que el resultado no es casualidad: si al repetirlo sale lo mismo, es fiable." }],
      },
    },
    {
      title: "Diseña un experimento justo",
      done: result?.ok === true,
      tutor: {
        say: ["Prepara la olla B para averiguar si la cantidad de agua cambia el tiempo que tarda en hervir."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La cantidad de agua es la variable independiente: tiene que cambiar. Todo lo demás, como el fuego, debe quedar igual que en la olla A." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-01" title="El método científico" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const cx = 240,
            cy = 160,
            r = 110;
          const pos = (i: number) => {
            const a = -Math.PI / 2 + (2 * Math.PI * i) / STAGES.length;
            return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
          };
          const shown = beat === 0 ? 2 : beat === 1 ? 5 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · un camino ordenado">Preguntar y comprobar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todo empieza al <strong>observar</strong> algo y hacerse una pregunta. Luego se propone una <strong>hipótesis</strong>: una posible explicación.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La hipótesis se pone a prueba con un <strong>experimento</strong>; se <strong>analizan los datos</strong> y se saca una <strong>conclusión</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Si los datos no confirman la hipótesis, se vuelve atrás y se plantea otra. Una idea que no se puede comprobar no es científica.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo del método científico">
                    <defs>
                      <marker id="fq2-01-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
                      </marker>
                      <marker id="fq2-01-back" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C.derivative} />
                      </marker>
                    </defs>
                    {STAGES.slice(0, shown).map((t, i) => {
                      const [x, y] = pos(i);
                      const [nx, ny] = pos(i + 1);
                      return (
                        <g key={t}>
                          {i < shown - 1 && (
                            <line
                              x1={x + (nx - x) * 0.3}
                              y1={y + (ny - y) * 0.3}
                              x2={x + (nx - x) * 0.7}
                              y2={y + (ny - y) * 0.7}
                              stroke={C.muted}
                              strokeWidth={1.8}
                              markerEnd="url(#fq2-01-arrow)"
                            />
                          )}
                          <rect x={x - 62} y={y - 18} width={124} height={36} rx={18} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
                          <text x={x} y={y + 6} textAnchor="middle" fontSize={15} fill={C.curve}>
                            {t}
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <path
                        d={`M${pos(4)[0] + 40},${pos(4)[1] - 20} Q${cx},${cy} ${pos(1)[0] - 40},${pos(1)[1] + 14}`}
                        fill="none"
                        stroke={C.derivative}
                        strokeWidth={2}
                        strokeDasharray="6 4"
                        markerEnd="url(#fq2-01-back)"
                      />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const cards: [string, boolean, string][] = [
            ["Si aumento la cantidad de agua, tardará más en hervir", true, "se puede medir"],
            ["¿Cuánto tarda en hervir el agua?", false, "es una pregunta"],
            ["El agua hirviendo es bonita", false, "es una opinión"],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · una idea comprobable">¿Qué es una hipótesis?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>hipótesis</strong> es una explicación o una predicción que se puede <strong>comprobar</strong> midiendo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una pregunta todavía no explica nada, y una opinión no se puede medir: ninguna de las dos es una hipótesis.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres frases: solo una es una hipótesis">
                    {cards.map(([t, ok, why], i) => {
                      const y = 40 + i * 92;
                      const show = beat >= 1 || i === 0;
                      return (
                        <g key={t} opacity={show ? 1 : 0.25}>
                          <rect x={20} y={y} width={440} height={70} rx={10} fill={ok ? `${C.tangent}18` : `${C.derivative}12`} stroke={ok ? C.tangent : C.derivative} strokeWidth={1.8} />
                          <foreignObject x={34} y={y + 8} width={330} height={56}>
                            <div style={{ fontSize: 15, lineHeight: 1.25, color: C.ink }}>{t}</div>
                          </foreignObject>
                          <text x={446} y={y + 30} textAnchor="end" fontSize={22} fill={ok ? C.tangent : C.derivative}>
                            {ok ? "✓" : "✗"}
                          </text>
                          <text x={446} y={y + 54} textAnchor="end" fontSize={12} fill={C.muted}>
                            {why}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const hi = (k: number) => beat === k;
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar una sola cosa">Las variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Variable independiente:</strong> la que tú cambias a propósito. Aquí, la cantidad de agua.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Variable dependiente:</strong> la que mides como resultado. Aquí, el tiempo que tarda en hervir.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Variables controladas:</strong> las que mantienes iguales, como la potencia del fogón o la olla.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Olla al fuego con las variables señaladas">
                    <Pot x={180} water={2} power={2} color={C.ink} label="" />
                    <g opacity={hi(0) ? 1 : 0.35}>
                      <path d="M250,150 h60" stroke={C.curve} strokeWidth={2} />
                      <text x={316} y={155} fontSize={15} fill={C.curve}>
                        agua: la cambio
                      </text>
                    </g>
                    <g opacity={hi(1) ? 1 : 0.35}>
                      <circle cx={360} cy={70} r={30} fill="#fffef7" stroke={C.secant} strokeWidth={2} />
                      <line x1={360} y1={70} x2={360} y2={48} stroke={C.secant} strokeWidth={2} />
                      <line x1={360} y1={70} x2={376} y2={78} stroke={C.secant} strokeWidth={2} />
                      <text x={360} y={122} textAnchor="middle" fontSize={15} fill={C.secant}>
                        tiempo: lo mido
                      </text>
                    </g>
                    <g opacity={hi(2) ? 1 : 0.35}>
                      <path d="M250,236 h50" stroke={C.tangent} strokeWidth={2} />
                      <text x={306} y={241} fontSize={15} fill={C.tangent}>
                        fuego: no cambia
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña un experimento justo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres saber si la cantidad de agua cambia el tiempo que tarda en hervir. La olla A ya está preparada: prepara la olla B.</p>
                <p className="nb-caption">Arrastra el punto azul para poner más o menos agua, y el naranja para subir o bajar el fuego.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos ollas al fuego">
                  <g>
                    <Pot x={120} water={POT_A.water} power={POT_A.power} color={C.muted} label="olla A (fija)" />
                    <Pot x={350} water={state.water} power={state.power} color={solved ? C.tangent : C.ink} label="olla B" />
                    <DraggablePoint
                      x={350}
                      y={210 - (24 + state.water * 22)}
                      label={`Agua de la olla B: ${state.water} L`}
                      color={C.curve}
                      step={22}
                      onMove={(_, my) => {
                        const w = Math.max(1, Math.min(3, Math.round((210 - my - 24) / 22)));
                        setState((s) => (s.water === w ? s : { ...s, water: w, checked: false }));
                      }}
                    />
                    <DraggablePoint
                      x={350 + state.power * 22}
                      y={242}
                      label={`Fuego de la olla B: potencia ${state.power}`}
                      color={C.derivative}
                      step={22}
                      onMove={(mx) => {
                        const p = Math.max(1, Math.min(3, Math.round((mx - 350) / 22)));
                        setState((s) => (s.power === p ? s : { ...s, power: p, checked: false }));
                      }}
                    />
                  </g>
                  <text x={120} y={24} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`${POT_A.water} L · fuego ${POT_A.power}`}
                  </text>
                  <text x={350} y={24} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`${state.water} L · fuego ${state.power}`}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
