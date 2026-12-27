"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";

import { hsub } from "../svg-sub";
import { AvionQuerosenoSketch, CamionSketch, CocheVelocidadSketch, FosilDatacionSketch, SurtidorSketch } from "./tema6-sketches";
/** Física y Química 4.º ESO · 06 Química del carbono · 4. Combustibles fósiles y petróleo. */

/** Fracciones del petróleo, de arriba abajo de la torre, con la temperatura (°C) a la que empiezan a hervir. */
export const FRACTIONS = [
  { name: "gases", boils: 0, use: "butano, propano" },
  { name: "gasolina", boils: 40, use: "coches" },
  { name: "queroseno", boils: 180, use: "aviones" },
  { name: "gasóleo", boils: 250, use: "camiones" },
  { name: "residuo", boils: 350, use: "asfalto, aceites" },
] as const;

type State = { burners: number[]; checked: boolean };
const INITIAL: State = { burners: [0, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { t?: number };
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 50) && s.t >= 0 && s.t <= 400;
  const burners =
    Array.isArray(s.burners) && s.burners.every((i) => Number.isInteger(i) && i >= 0 && i < 8)
      ? [...new Set(s.burners)]
      : Array.from({ length: ok ? (s.t as number) / 50 : 2 }, (_, i) => i);
  return { burners, checked: s.checked === true };
};

/** Fracciones que se vaporizan con el horno a t °C. */
export const vaporized = (t: number) => FRACTIONS.filter((f) => f.boils <= t).map((f) => f.name);

/** Reto: recoger queroseno sin que suba el gasóleo (180 °C ≤ t < 250 °C). */
export function checkKerosene(t: number) {
  const v = vaporized(t);
  if (v.includes("queroseno") && !v.includes("gasóleo"))
    return { ok: true, message: "Conseguido: a 200 °C ya hierve el queroseno (desde 180 °C), pero no el gasóleo (desde 250 °C)." };
  if (!v.includes("queroseno")) return { ok: false, message: `A ${t} °C el queroseno aún no hierve: empieza a 180 °C.` };
  return { ok: false, message: `A ${t} °C también sube el gasóleo, que hierve desde 250 °C.` };
}

/** Torre de destilación con las bandejas encendidas según lo que se vaporiza. */
function Tower({ t, done }: { t: number; done: boolean }) {
  const v = vaporized(t);
  return (
    <g pointerEvents="none">
      <rect x={22} y={44} width={436} height={264} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
      <rect x={356} y={10} width={96} height={26} rx={13} fill="#fffef7" stroke={t > 0 ? C.derivative : "#d9d0be"} strokeWidth={1.3} />
      <text x={404} y={27} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={t > 0 ? C.derivative : C.muted}>
        {`${t} °C`}
      </text>
      <path
        d="M150,56 h74 c12,0 18,8 18,20 v182 c0,10 -6,16 -16,16 h-78 c-10,0 -16,-6 -16,-16 v-182 c0,-12 6,-20 18,-20 z"
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={2}
      />
      {FRACTIONS.map((f, i) => {
        const y = 76 + i * 40;
        const on = v.includes(f.name);
        const highlightKerosene = done && f.name === "queroseno";
        const trayFill = on ? (highlightKerosene ? `${C.tangent}55` : `${C.derivative}3a`) : "transparent";
        return (
          <g key={f.name}>
            <line x1={134} x2={240} y1={y + 15} y2={y + 15} stroke="#d9d0be" strokeWidth={1.3} strokeDasharray="4 3" />
            <rect
              x={142}
              y={y - 6}
              width={90}
              height={20}
              rx={5}
              fill={trayFill}
              stroke={on ? (highlightKerosene ? C.tangent : C.derivative) : "transparent"}
              strokeOpacity={0.5}
              strokeWidth={1}
            />
            <text x={187} y={y + 8} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={on ? C.ink : C.muted}>
              {`≥ ${f.boils} °C`}
            </text>
            <line x1={242} x2={276} y1={y + 4} y2={y + 4} stroke={on ? C.ink : "#b8b0a0"} strokeWidth={1.8} strokeLinecap="round" />
            <rect
              x={276}
              y={y - 10}
              width={168}
              height={28}
              rx={8}
              fill={on ? "#fffef7" : "#f4efe4"}
              stroke={highlightKerosene ? C.tangent : on ? C.derivative : "#d9d0be"}
              strokeOpacity={on ? 0.65 : 1}
              strokeWidth={highlightKerosene ? 1.6 : 1.1}
            />
            <text x={286} y={y + 8} fontSize={12.5} fontWeight={600} fill={highlightKerosene ? C.tangent : on ? C.ink : C.muted}>
              {f.name}
            </text>
            <text x={352} y={y + 7} fontSize={10.5} fill={C.muted}>
              {f.use}
            </text>
            {f.name === "gasolina" && <CocheVelocidadSketch x={428} y={y + 4} w={26} opacity={on ? 0.95 : 0.35} />}
            {f.name === "queroseno" && <AvionQuerosenoSketch x={428} y={y + 4} w={26} opacity={on ? 0.95 : 0.35} />}
            {f.name === "gasóleo" && <CamionSketch x={428} y={y + 4} w={26} opacity={on ? 0.95 : 0.35} />}
          </g>
        );
      })}
      <path d="M98,292 h124" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M98,292 v-28 h34" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <text x={90} y={296} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
        crudo
      </text>
      <path d="M160,304 q6,-10 0,-15 q10,6 6,15 z" fill={t > 0 ? C.derivative : C.muted} opacity={t > 0 ? 0.9 : 0.35} />
      <path d="M188,304 q6,-12 0,-17 q10,7 6,17 z" fill={t > 0 ? C.derivative : C.muted} opacity={t > 0 ? 0.9 : 0.35} />
      <path d="M216,304 q6,-10 0,-15 q10,6 6,15 z" fill={t > 0 ? C.derivative : C.muted} opacity={t > 0 ? 0.9 : 0.35} />
    </g>
  );
}

export default function L26Petroleo() {
  const [state, setState] = useNotebookState("fq4-26", INITIAL, validate);
  const result = state.checked ? checkKerosene(state.burners.length * 50) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustibles fósiles",
      beats: 2,
      tutor: {
        say: ["El carbón, el petróleo y el gas natural se formaron hace millones de años a partir de restos de seres vivos."],
        doubts: [
          { id: "renovable", label: "¿Por qué no son renovables?", message: "Porque tardan millones de años en formarse y los gastamos en décadas." },
        ],
      },
    },
    {
      title: "Destilación fraccionada",
      beats: 2,
      tutor: {
        say: ["El petróleo es una mezcla de hidrocarburos que se separa por sus puntos de ebullición."],
        doubts: [
          {
            id: "arriba",
            label: "¿Por qué los ligeros salen arriba?",
            message:
              "Porque hierven a menos temperatura: siguen siendo gas en las bandejas altas, más frías, mientras los pesados se condensan abajo.",
          },
        ],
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
    <Notebook
      lessonId="fq4-26"
      title="Combustibles fósiles y petróleo"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía guardada en enlaces">Combustibles fósiles</PageHeading>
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
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Parte de la energía mundial que viene de combustibles fósiles"
                  >
                    <g pointerEvents="none">
                      <rect x={26} y={24} width={428} height={268} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <FosilDatacionSketch x={86} y={84} w={66} />
                      <SurtidorSketch x={396} y={84} w={62} />
                      <rect x={136} y={56} width={208} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={240} y={74} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                        Energía primaria mundial
                      </text>
                      <rect x={68} y={136} width={344} height={46} rx={10} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                      <rect x={68} y={136} width={275.2} height={46} rx={10} fill={`${C.muted}55`} stroke={C.ink} strokeWidth={1.4} />
                      <text x={205} y={164} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                        combustibles fósiles ≈ 80 %
                      </text>
                      <text x={378} y={164} textAnchor="middle" fontSize={12} fill={C.muted}>
                        20 %
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect
                            x={68}
                            y={208}
                            width={344}
                            height={52}
                            rx={12}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.55}
                            strokeWidth={1.5}
                          />
                          <text x={240} y={230} textAnchor="middle" fontSize={12} fill={C.muted}>
                            Al quemarse liberan gases a la atmósfera:
                          </text>
                          <text x={240} y={249} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.derivative}>
                            {hsub("+ CO₂ · SO₂ · NOₓ")}
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; separar por ebullición">Destilación fraccionada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El crudo se calienta abajo de la torre. Lo que hierve sube y se condensa en la bandeja donde la temperatura baja de su punto de
                      ebullición.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Arriba salen las fracciones de cadena corta (gases, gasolina); abajo, las de cadena larga (gasóleo, asfalto).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torre de destilación del petróleo">
                    <rect x={28} y={10} width={308} height={26} rx={13} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                    <text
                      x={182}
                      y={27}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={600}
                      fill={beat >= 1 ? C.derivative : C.ink}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "Horno alto: hierven todas las fracciones" : "Horno suave: suben solo los gases y la gasolina"}
                    </text>
                    <Tower t={beat >= 1 ? 400 : 100} done={false} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Recoge el queroseno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Regula el horno para que suba el queroseno, pero no el gasóleo. En este modelo, los umbrales son gasolina 40 °C, queroseno 180 °C,
                  gasóleo 250 °C y residuo 350 °C.
                </p>
                <p className="nb-caption">Enciende o apaga quemadores. Cada uno aporta 50 °C en este modelo. Observa qué bandejas se iluminan.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: temperatura del horno para recoger queroseno">
                  <Tower t={state.burners.length * 50} done={solved} />
                  <text x="185" y="28" textAnchor="middle" fill={C.ink} fontSize="16">
                    Horno · {state.burners.length} de 8 quemadores
                  </text>
                  <rect x="33" y="59" width="88" height="184" rx="14" fill="#243f55" />
                  {Array.from({ length: 8 }, (_, i) => {
                    const active = state.burners.includes(i);
                    return (
                      <Control
                        key={i}
                        label={`Quemador ${i + 1} · ${active ? "apagar" : "encender"}`}
                        act={() => setState({ burners: active ? state.burners.filter((k) => k !== i) : [...state.burners, i], checked: false })}
                      >
                        <g transform={`translate(${57 + (i % 2) * 40} ${84 + Math.floor(i / 2) * 45})`}>
                          <rect x="-18" y="-20" width="36" height="40" rx="9" fill={active ? "#ffe9c2" : "#406079"} />
                          <path d="M0 -15 C0 -7 -10 -4 -10 3 A10 10 0 0 0 10 3 Q10 -6 0 -15" fill={active ? "#e35329" : "#91adc3"} />
                          <path d="M0 -3 Q-10 10 0 12 Q10 10 0 -3" fill={active ? "#ffd34e" : "#406079"} />
                        </g>
                      </Control>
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
