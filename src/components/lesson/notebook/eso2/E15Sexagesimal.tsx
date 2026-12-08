"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat } from "../naturales-1eso/shared";

const TARGET = 4000;
const UNITS = [
  { key: "h", name: "h", max: 9 },
  { key: "m", name: "min", max: 59 },
  { key: "s", name: "s", max: 59 },
] as const;

type State = { h: number; m: number; s: number; checked: boolean };
const INITIAL: State = { h: 0, m: 0, s: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { h: Math.round(num(s.h, 0, 0, 9)), m: Math.round(num(s.m, 0, 0, 59)), s: Math.round(num(s.s, 0, 0, 59)), checked: s.checked === true };
};

export const toSeconds = (h: number, m: number, s: number) => h * 3600 + m * 60 + s;

/** Reto: poner el cronómetro en 4 000 s, en forma compleja. */
export function checkClock(h: number, m: number, s: number) {
  const total = toSeconds(h, m, s);
  if (total === TARGET) return { ok: true, message: "Conseguido: 4 000 s = 1 h 6 min 40 s. 4 000 : 60 = 66 min y 40 s; 66 min = 1 h 6 min." };
  const gap = TARGET - total;
  return {
    ok: false,
    message: `${h} h ${m} min ${s} s son ${nat(total)} s: ${gap > 0 ? "faltan" : "sobran"} ${nat(Math.abs(gap))} s para llegar a 4 000 s.`,
  };
}

export default function E15Sexagesimal() {
  const [state, setState] = useNotebookState("n2e-15", INITIAL, validate);
  const result = state.checked ? checkClock(state.h, state.m, state.s) : null;

  const pages: NotebookPage[] = [
    {
      title: "Contar de 60 en 60",
      beats: 2,
      tutor: { say: ["El sistema sexagesimal agrupa de 60 en 60, como el decimal agrupa de 10 en 10."], doubts: [{ id: "por", label: "¿Por qué 60?", message: "Viene de los babilonios. El 60 tiene muchos divisores: 2, 3, 4, 5, 6, 10, 12, 15, 20, 30." }] },
    },
    {
      title: "Tiempo y ángulos",
      beats: 2,
      tutor: { say: ["Para bajar de unidad se multiplica por 60; para subir, se divide entre 60."], doubts: [{ id: "simbolos", label: "¿Minutos de ángulo?", message: "Se escriben ′ y los segundos ″: 30° 15′ 20″." }] },
    },
    {
      title: "De complejo a incomplejo",
      beats: 2,
      tutor: { say: ["Se pasa cada parte a la unidad pedida y se suma."], doubts: [{ id: "nombres", label: "¿Complejo?", message: "Forma compleja: varias unidades (3 h 10 min). Incompleja: una sola (190 min)." }] },
    },
    {
      title: "De incomplejo a complejo",
      beats: 2,
      tutor: { say: ["Se divide entre 60: el resto se queda en esa unidad y el cociente sube a la siguiente."], doubts: [{ id: "parar", label: "¿Cuándo paro?", message: "Cuando el cociente es menor que 60 o ya estás en horas o grados." }] },
    },
    {
      title: "El cronómetro en 4 000 s",
      done: result?.ok === true,
      tutor: { say: ["Pon el cronómetro en 4 000 segundos, en horas, minutos y segundos."], doubts: [{ id: "pista", label: "Dame una pista", message: "4 000 : 60 = 66 y sobran 40. Y 66 minutos, ¿cuántas horas y minutos son?" }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-15" title="Sistema sexagesimal" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const cx = 240,
            cy = 160,
            r = 120;
          const r2 = (v: number) => Math.round(v * 100) / 100;
          /** Punto a `deg` grados de las 12, en el sentido de las agujas, a distancia `d` del centro. */
          const pt = (deg: number, d: number) => ({ x: r2(cx + d * Math.sin((deg * Math.PI) / 180)), y: r2(cy - d * Math.cos((deg * Math.PI) / 180)) });
          const from = pt(4, r + 12),
            to = pt(352, r + 12);
          const turn = `M${from.x},${from.y} A${r + 12},${r + 12} 0 1 1 ${to.x},${to.y}`;
          return (
            <>
              <PageHeading eyebrow="Explicar · grupos de 60">Contar de 60 en 60</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La esfera tiene 60 marcas. Cuando el segundero da una vuelta, 60 s, el minutero avanza una marca: 1 min.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando el minutero da una vuelta, 60 min, la aguja de las horas pasa de las 12 a la 1: 1 h.</p>
                    <Formula tex="1 \text{ h} = 60 \text{ min} = 3\,600 \text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera de reloj con sesenta marcas">
                    <circle cx={cx} cy={cy} r={r} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
                    {Array.from({ length: 60 }, (_, i) => {
                      const a = (i * Math.PI) / 30;
                      const long = i % 5 === 0;
                      return (
                        <line
                          key={i}
                          x1={r2(cx + (r - (long ? 14 : 7)) * Math.sin(a))}
                          y1={r2(cy - (r - (long ? 14 : 7)) * Math.cos(a))}
                          x2={r2(cx + r * Math.sin(a))}
                          y2={r2(cy - r * Math.cos(a))}
                          stroke={C.ink}
                          strokeWidth={long ? 2.4 : 1.2}
                        />
                      );
                    })}
                    {/* Vuelta completa de la aguja que cuenta (segundero en el paso 0, minutero en el 1). */}
                    <path d={turn} fill="none" stroke={beat >= 1 ? C.point : C.curve} strokeWidth={2.4} markerEnd={`url(#e15-turn-${beat >= 1 ? 1 : 0})`} />
                    <text x={pt(40, r + 30).x} y={pt(40, r + 30).y} fontSize={15} fontWeight={700} fill={beat >= 1 ? C.point : C.curve}>
                      {beat >= 1 ? "60 min" : "60 s"}
                    </text>
                    {beat === 0 && <line x1={cx} y1={cy} x2={cx} y2={cy - r + 22} stroke={C.curve} strokeWidth={2} />}
                    <line x1={cx} y1={cy} x2={pt(beat >= 1 ? 0 : 6, r - 34).x} y2={pt(beat >= 1 ? 0 : 6, r - 34).y} stroke={C.point} strokeWidth={3.4} strokeLinecap="round" />
                    {beat === 0 && (
                      <text x={pt(6, r - 34).x + 12} y={pt(6, r - 34).y + 10} fontSize={14} fontWeight={700} fill={C.point}>
                        1 min
                      </text>
                    )}
                    {beat >= 1 && (
                      <>
                        <line x1={cx} y1={cy} x2={pt(30, 62).x} y2={pt(30, 62).y} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
                        <text x={pt(30, 62).x + 10} y={pt(30, 62).y + 4} fontSize={14} fontWeight={700} fill={C.ink}>
                          1 h
                        </text>
                      </>
                    )}
                    <circle cx={cx} cy={cy} r={5} fill={C.ink} />
                    <defs>
                      {[C.curve, C.point].map((col, i) => (
                        <marker key={col} id={`e15-turn-${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M0 0 L10 5 L0 10 z" fill={col} />
                        </marker>
                      ))}
                    </defs>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          // Dos rectas: una unidad partida en 60 y, ampliada, una de esas partes partida otra vez en 60.
          const x0 = 50,
            w = 360;
          const angle = beat >= 1;
          const [big, mid, small] = angle ? ["1°", "′", "″"] : ["1 h", "min", "s"];
          const color = angle ? C.point : C.curve;
          const ruler = (y: number, unit: string, above: boolean) => (
            <g>
              <line x1={x0} x2={x0 + w} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
              {Array.from({ length: 61 }, (_, i) => (
                <line key={i} x1={x0 + (i * w) / 60} x2={x0 + (i * w) / 60} y1={y - (i % 15 ? 4 : 8)} y2={y + (i % 15 ? 4 : 8)} stroke={C.ink} strokeWidth={i % 15 ? 0.8 : 1.4} />
              ))}
              {[0, 15, 30, 45, 60].map((v) => (
                <text key={v} x={x0 + (v * w) / 60} y={above ? y - 14 : y + 26} textAnchor="middle" fontSize={12} fill={C.muted}>
                  {`${v}${unit}`}
                </text>
              ))}
            </g>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · bajar y subir de unidad">Tiempo y ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Tiempo:</strong> una hora se parte en 60 minutos, y cada minuto, en 60 segundos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Ángulos:</strong> igual. Un grado (°) son 60 minutos (′), y un minuto, 60 segundos (″).
                    </p>
                    <Note tone="green">Hacia una unidad menor, · 60; hacia una mayor, : 60.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={angle ? "Un grado partido en 60 minutos y un minuto en 60 segundos" : "Una hora partida en 60 minutos y un minuto en 60 segundos"}>
                    <text x={x0} y={40} fontSize={15} fontWeight={600} fill={color}>
                      {`${big} = 60${mid === "min" ? " min" : mid}`}
                    </text>
                    {ruler(90, mid === "min" ? "" : mid, true)}
                    <rect x={x0 + (30 * w) / 60} y={84} width={w / 60} height={12} fill={color} />
                    <line x1={x0 + (30 * w) / 60} y1={100} x2={x0} y2={200} stroke={C.muted} strokeDasharray="4 3" />
                    <line x1={x0 + (31 * w) / 60} y1={100} x2={x0 + w} y2={200} stroke={C.muted} strokeDasharray="4 3" />
                    <text x={x0 + w / 2} y={196} textAnchor="middle" fontSize={15} fontWeight={600} fill={color}>
                      {`1${mid === "min" ? " min" : mid} = 60${small === "s" ? " s" : small}`}
                    </text>
                    {ruler(230, small === "s" ? "" : small, false)}
                  </svg>
                  <p className="nb-caption">{angle ? "Los mismos cortes de 60 sirven para los ángulos." : "Abajo, un solo minuto ampliado."}</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · todo a segundos">De complejo a incomplejo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="3 \text{ h } 10 \text{ min } 50 \text{ s}" />
                  <Reveal at={0} beat={beat}>
                    <p>3 h = 3 · 3 600 = 10 800 s; 10 min = 10 · 60 = 600 s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="10\,800 + 600 + 50 = 11\,450 \text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Horas, minutos y segundos pasados a segundos">
                    {[
                      { t: "3 h", s: "10 800 s", w: 10800 },
                      { t: "10 min", s: "600 s", w: 600 },
                      { t: "50 s", s: "50 s", w: 50 },
                    ].map((r, i) => (
                      <g key={r.t}>
                        <text x={30} y={70 + i * 60} fontSize={16} fill={C.ink}>
                          {r.t}
                        </text>
                        <rect x={110} y={52 + i * 60} width={Math.max(3, (r.w / 11450) * 320)} height={26} fill={`${C.curve}55`} stroke={C.curve} />
                        <text x={120 + Math.max(3, (r.w / 11450) * 320)} y={70 + i * 60} fontSize={14} fill={C.curve}>
                          {r.s}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <rect x={110} y={250} width={320} height={26} fill={`${C.secant}55`} stroke={C.secant} />
                        <text x={270} y={268} textAnchor="middle" fontSize={15} fill={C.ink}>
                          11 450 s
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3) {
          // 127 min en filas de 60 marcas: dos filas completas (2 h) y 7 sueltas; y los 4 s aparte.
          const x0 = 40,
            gap = 6;
          const rows = [60, 60, 7];
          const rowY = (r: number) => 90 + r * 56;
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir entre 60">De incomplejo a complejo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="7\,624 \text{ s}" />
                  <Reveal at={0} beat={beat}>
                    <p>7 624 : 60 = 127 y sobran 4: son 127 min 4 s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>127 : 60 = 2 y sobran 7: cada fila de 60 min es 1 h.</p>
                    <Formula tex="7\,624 \text{ s} = 2 \text{ h } 7 \text{ min } 4 \text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat >= 1 ? "127 minutos: dos filas de 60 son 2 horas y quedan 7 minutos" : "127 minutos en filas de 60 y 4 segundos"}>
                    <text x={x0} y={56} fontSize={15} fontWeight={600} fill={C.curve}>
                      127 min
                    </text>
                    {rows.map((n, r) => (
                      <g key={r}>
                        {beat >= 1 && n === 60 && (
                          <rect x={x0 - 5} y={rowY(r) - 5} width={60 * gap + 4} height={30} rx={6} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />
                        )}
                        {Array.from({ length: n }, (_, k) => (
                          <rect key={k} x={x0 + k * gap} y={rowY(r)} width={3} height={20} fill={beat >= 1 && n === 60 ? C.tangent : C.curve} />
                        ))}
                        {beat >= 1 && n === 60 && (
                          <text x={x0 + 60 * gap + 8} y={rowY(r) + 16} fontSize={15} fontWeight={600} fill={C.tangent}>
                            1 h
                          </text>
                        )}
                      </g>
                    ))}
                    <text x={x0 + 7 * gap + 10} y={rowY(2) + 16} fontSize={15} fontWeight={600} fill={C.curve}>
                      7 min
                    </text>
                    {Array.from({ length: 4 }, (_, k) => (
                      <circle key={k} cx={x0 + 4 + k * 14} cy={rowY(3) + 10} r={4} fill={C.secant} />
                    ))}
                    <text x={x0 + 4 * 14 + 6} y={rowY(3) + 15} fontSize={15} fontWeight={600} fill={C.secant}>
                      4 s
                    </text>
                  </svg>
                  <p className="nb-caption">Cada raya es 1 min.</p>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const change = (key: "h" | "m" | "s", d: number, max: number) => setState((s) => ({ ...s, [key]: Math.max(0, Math.min(max, s[key] + d)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El cronómetro en 4 000 s</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pon el cronómetro en 4 000 segundos, escritos en horas, minutos y segundos.</p>
                {UNITS.map((u) => (
                  <div key={u.key} className="nb-controls" data-notebook-interactive>
                    {(u.key === "h" ? [-1, 1] : [-10, -1, 1, 10]).map((d) => (
                      <button key={d} type="button" onClick={() => change(u.key, d, u.max)}>
                        {d > 0 ? "+" : "−"} {Math.abs(d)} {u.name}
                      </button>
                    ))}
                  </div>
                ))}
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cronómetro de horas, minutos y segundos">
                  <rect x={40} y={100} width={400} height={110} rx={18} fill="#1c2b3a" />
                  {UNITS.map((u, i) => (
                    <g key={u.key}>
                      <text x={100 + i * 135} y={176} textAnchor="middle" fontSize={50} fontFamily="monospace" fill={solved ? "#7be3a0" : "#f4f1e6"}>
                        {String(state[u.key]).padStart(u.key === "h" ? 1 : 2, "0")}
                      </text>
                      <text x={100 + i * 135} y={240} textAnchor="middle" fontSize={15} fill={C.muted}>
                        {u.name}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
