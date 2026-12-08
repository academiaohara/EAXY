"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 06 Química del carbono · 4. Combustibles fósiles y petróleo. */

/** Fracciones del petróleo, de arriba abajo de la torre, con la temperatura (°C) a la que empiezan a hervir. */
export const FRACTIONS = [
  { name: "gases", boils: 0, use: "butano, propano" },
  { name: "gasolina", boils: 40, use: "coches" },
  { name: "queroseno", boils: 180, use: "aviones" },
  { name: "gasóleo", boils: 250, use: "camiones, calefacción" },
  { name: "residuo", boils: 350, use: "asfalto, aceites" },
] as const;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 50) && s.t >= 0 && s.t <= 400;
  return { t: ok ? (s.t as number) : 100, checked: s.checked === true };
};

/** Fracciones que se vaporizan con el horno a t °C. */
export const vaporized = (t: number) => FRACTIONS.filter((f) => f.boils <= t).map((f) => f.name);

/** Reto: recoger queroseno sin que suba el gasóleo (180 °C ≤ t < 250 °C). */
export function checkKerosene(t: number) {
  const v = vaporized(t);
  if (v.includes("queroseno") && !v.includes("gasóleo")) return { ok: true, message: "Conseguido: a 200 °C ya hierve el queroseno (desde 180 °C), pero no el gasóleo (desde 250 °C)." };
  if (!v.includes("queroseno")) return { ok: false, message: `A ${t} °C el queroseno aún no hierve: empieza a 180 °C.` };
  return { ok: false, message: `A ${t} °C también sube el gasóleo, que hierve desde 250 °C.` };
}

/** Torre de destilación con las bandejas encendidas según lo que se vaporiza. */
function Tower({ t, done }: { t: number; done: boolean }) {
  const v = vaporized(t);
  return (
    <g>
      <rect x={180} y={30} width={90} height={230} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
      {FRACTIONS.map((f, i) => {
        const y = 60 + i * 44;
        const on = v.includes(f.name);
        return (
          <g key={f.name}>
            <line x1={180} x2={270} y1={y + 14} y2={y + 14} stroke={C.muted} />
            <rect x={186} y={y - 6} width={78} height={18} rx={4} fill={on ? (done && f.name === "queroseno" ? `${C.tangent}88` : `${C.derivative}55`) : "transparent"} />
            <line x1={270} x2={300} y1={y + 3} y2={y + 3} stroke={C.ink} />
            <text x={306} y={y + 7} fontSize={13} fill={on ? C.ink : C.muted}>
              {f.name}
            </text>
          </g>
        );
      })}
      <path d="M150,282 h120" stroke={C.ink} strokeWidth={2} />
      <path d="M150,282 v-22 h30" fill="none" stroke={C.ink} strokeWidth={2} />
      <text x={145} y={300} textAnchor="end" fontSize={12} fill={C.muted}>
        petróleo
      </text>
      <path d={`M200,298 q6,-10 0,-14 q10,6 6,14 z`} fill={t > 0 ? C.derivative : C.muted} />
      <path d={`M240,298 q6,-10 0,-14 q10,6 6,14 z`} fill={t > 0 ? C.derivative : C.muted} />
    </g>
  );
}

export default function L26Petroleo() {
  const [state, setState] = useNotebookState("fq4-26", INITIAL, validate);
  const result = state.checked ? checkKerosene(state.t) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustibles fósiles",
      beats: 2,
      tutor: {
        say: ["El carbón, el petróleo y el gas natural se formaron hace millones de años a partir de restos de seres vivos."],
        doubts: [{ id: "renovable", label: "¿Por qué no son renovables?", message: "Porque tardan millones de años en formarse y los gastamos en décadas." }],
      },
    },
    {
      title: "Destilación fraccionada",
      beats: 2,
      tutor: {
        say: ["El petróleo es una mezcla de hidrocarburos que se separa por sus puntos de ebullición."],
        doubts: [{ id: "arriba", label: "¿Por qué los ligeros salen arriba?", message: "Porque hierven a menos temperatura: siguen siendo gas en las bandejas altas, más frías, mientras los pesados se condensan abajo." }],
      },
    },
    {
      title: "Recoge el queroseno",
      done: solved,
      tutor: {
        say: ["Regula el horno de la torre para que suba el queroseno de los aviones, pero no el gasóleo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El queroseno hierve desde 180 °C y el gasóleo desde 250 °C." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-26" title="Combustibles fósiles y petróleo" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía guardada en enlaces">Combustibles fósiles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al quemarlos se libera la energía de sus enlaces. Dan cerca del 80 % de la energía que se consume en el mundo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero emiten CO₂, que refuerza el efecto invernadero, y otros contaminantes (SO₂, NOₓ) que causan lluvia ácida.</p>
                    <Note tone="green">Alternativas: ahorro y eficiencia, renovables y biocombustibles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parte de la energía mundial que viene de combustibles fósiles">
                    <rect x={90} y={140} width={300} height={40} rx={6} fill="#fffef7" stroke={C.ink} />
                    <rect x={90} y={140} width={240} height={40} rx={6} fill={`${C.muted}88`} />
                    <text x={210} y={166} textAnchor="middle" fontSize={14} fill={C.ink}>
                      fósiles ≈ 80 %
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={16} fill={C.derivative}>
                        + CO₂ · SO₂ · NOₓ
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · separar por ebullición">Destilación fraccionada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El crudo se calienta abajo de la torre. Lo que hierve sube y se condensa en la bandeja donde la temperatura baja de su punto de ebullición.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Arriba salen las fracciones de cadena corta (gases, gasolina); abajo, las de cadena larga (gasóleo, asfalto).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torre de destilación del petróleo">
                    <Tower t={beat >= 1 ? 400 : 100} done={false} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Recoge el queroseno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Regula el horno para que suba el queroseno, pero no el gasóleo. Hierven desde: gasolina 40 °C, queroseno 180 °C, gasóleo 250 °C y residuo 350 °C.</p>
                <p className="nb-caption">Arrastra el punto de la escala del horno. Se iluminan las bandejas de lo que se vaporiza.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del horno para recoger queroseno">
                  <Tower t={state.t} done={solved} />
                  <Scale x0={60} y={14} width={240} min={0} max={400} step={50} value={state.t} label="T" unit="°C" color={C.derivative} onChange={(t) => setState((s) => (s.t === t ? s : { t, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
