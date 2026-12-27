"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 6 El sonido · 1. Intensidad y nivel sonoro. */

/** Reto: un altavoz da 80 dB a 1 m. Como I ∝ 1/r², β(r) = 80 − 20·log r: baja a 60 dB a 10 m. */
export const LEVEL_1M = 80;
export const R_MIN = 1;
export const R_MAX = 20;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r) && s.r >= R_MIN && s.r <= R_MAX;
  return { r: ok ? (s.r as number) : R_MIN, checked: s.checked === true };
};

/** Nivel de intensidad (dB) a r metros del altavoz. */
export const levelAt = (r: number) => round6(LEVEL_1M - 20 * Math.log10(r));
/** Intensidad (W/m²) a partir del nivel (dB), con I₀ = 10⁻¹² W/m². */
export const intensityFromLevel = (b: number) => 1e-12 * 10 ** (b / 10);

export function checkLevel(r: number) {
  const b = levelAt(r);
  if (b === 60)
    return { ok: true, message: "Conseguido: a 10 m la intensidad es 100 veces menor que a 1 m (10²), y 10·log 100 = 20 dB menos: 80 − 20 = 60 dB." };
  return { ok: false, message: `A ${num(r)} m, β ${plainRelation(b)} dB: ${b > 60 ? "aléjate más" : "te has pasado; acércate"}.` };
}

/** Dibujo del reto: altavoz en x = 50; el oyente a 20 px más 18 px por metro. */
const SX = 50;
const PX = 18;
const Y = 140;

const LEVELS = [
  { t: "umbral de audición", b: 0 },
  { t: "susurro", b: 30 },
  { t: "conversación", b: 60 },
  { t: "tráfico denso", b: 85 },
  { t: "umbral de dolor", b: 120 },
];

export default function L28NivelSonoro() {
  const [state, setState] = useNotebookState("fis2b-28", INITIAL, validate);
  const result = state.checked ? checkLevel(state.r) : null;
  const solved = result?.ok === true;
  const b = levelAt(state.r);
  const lx = SX + 20 + state.r * PX;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Intensidad de una onda sonora",
      beats: 3,
      tutor: {
        say: ["Una fuente que emite en todas direcciones reparte su potencia sobre esferas cada vez mayores."],
        doubts: [{ id: "potencia", label: "¿La fuente pierde potencia?", message: "No (si el aire no absorbe): la misma potencia atraviesa cada esfera, pero se reparte en más superficie." }],
      },
    },
    {
      title: "Nivel de intensidad",
      beats: 3,
      tutor: {
        say: ["El oído responde a intensidades desde 10⁻¹² hasta 1 W/m². Para manejar ese rango se usa una escala logarítmica."],
        doubts: [{ id: "doble", label: "¿Dos altavoces suenan el doble?", message: "Doblan la intensidad, y eso suma 10·log 2 ≈ 3 dB. Para percibir el doble de sonoridad hacen falta unos 10 dB más." }],
      },
    },
    {
      title: "Baja a 60 dB",
      done: solved,
      tutor: {
        say: ["Aléjate del altavoz hasta que el nivel baje a 60 dB."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada vez que multiplicas la distancia por 10, la intensidad se divide por 100 y el nivel baja 20 dB." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-28" title="Intensidad y nivel sonoro" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; I = P / (4πr²)">Intensidad de una onda sonora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>intensidad</strong> es la potencia que atraviesa cada metro cuadrado perpendicular a la propagación. Se mide en W/m².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una fuente puntual reparte su potencia P sobre una esfera de radio r:</p>
                    <Formula tex="I = \dfrac{P}{4\pi r^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al doblar la distancia, la superficie se multiplica por 4 y la intensidad se divide por 4.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frentes de onda esféricos alrededor de una fuente">
                    <circle cx={120} cy={160} r={8} fill={C.point} />
                    <text x={120} y={190} textAnchor="middle" fontSize={11} fill={C.point}>fuente</text>
                    {[60, 120, 180, 240].map((r, i) => (
                      <path key={r} d={`M${120 + r * Math.cos(0.5)},${160 - r * Math.sin(0.5)} A${r},${r} 0 0 1 ${120 + r * Math.cos(0.5)},${160 + r * Math.sin(0.5)}`} fill="none" stroke={C.secant} strokeWidth={2} opacity={1 - i * 0.2} />
                    ))}
                    {beat >= 2 && (
                      <g>
                        <rect x={120 + 120 * Math.cos(0.12) - 3} y={160 - 15} width={6} height={30} fill={C.curve} />
                        <rect x={120 + 240 * Math.cos(0.12) - 3} y={160 - 30} width={6} height={60} fill={C.curve} />
                        <text x={234} y={208} textAnchor="middle" fontSize={11} fill={C.curve}>r</text>
                        <text x={354} y={222} textAnchor="middle" fontSize={11} fill={C.curve}>2r: 4 veces más área</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; β = 10·log (I / I₀)">Nivel de intensidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El nivel de intensidad compara I con el umbral de audición, I₀ = 10⁻¹² W/m²:</p>
                    <Formula tex="\beta = 10\log\dfrac{I}{I_0}\ \text{(dB)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicar la intensidad por 10 suma 10 dB; por 100, 20 dB.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El umbral de dolor está en unos 120 dB, es decir, I = 1 W/m²: un billón de veces el umbral de audición.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de niveles de intensidad con ejemplos">
                    <line x1={120} y1={280} x2={120} y2={40} stroke={C.ink} strokeWidth={2} />
                    {[0, 20, 40, 60, 80, 100, 120].map((v) => (
                      <g key={v}>
                        <line x1={114} y1={280 - v * 2} x2={126} y2={280 - v * 2} stroke={C.ink} />
                        <text x={106} y={284 - v * 2} textAnchor="end" fontSize={11} fill={C.muted}>{`${v} dB`}</text>
                      </g>
                    ))}
                    {LEVELS.map((l, i) =>
                      beat >= 1 || i === 0 || i === LEVELS.length - 1 ? (
                        <g key={l.t}>
                          <circle cx={120} cy={280 - l.b * 2} r={5} fill={l.b >= 85 ? C.curve : C.secant} />
                          <text x={136} y={284 - l.b * 2} fontSize={12} fill={C.ink}>{l.t}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Baja a 60 dB</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un altavoz da un nivel de 80 dB a 1 m. Aléjate de él hasta que el nivel baje a 60 dB, el de una conversación. El aire no absorbe sonido.</p>
                <p className="nb-caption">Arrastra el punto de la escala de distancia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: distancia al altavoz para 60 dB">
                  <rect x={SX - 22} y={Y - 22} width={16} height={44} fill={`${C.muted}44`} stroke={C.ink} />
                  <path d={`M${SX - 6},${Y - 10} L${SX + 6},${Y - 22} L${SX + 6},${Y + 22} L${SX - 6},${Y + 10} Z`} fill={`${C.muted}44`} stroke={C.ink} />
                  {[2, 5, 10, 15, 20].map((r) => (
                    <path key={r} d={`M${SX + (20 + r * PX) * Math.cos(0.35)},${Y - (20 + r * PX) * Math.sin(0.35)} A${(20 + r * PX)},${(20 + r * PX)} 0 0 1 ${SX + (20 + r * PX) * Math.cos(0.35)},${Y + (20 + r * PX) * Math.sin(0.35)}`} fill="none" stroke={C.secant} strokeWidth={1.2} opacity={0.35} />
                  ))}
                  <circle cx={lx} cy={Y - 10} r={9} fill="#fff" stroke={color} strokeWidth={2} />
                  <line x1={lx} y1={Y - 1} x2={lx} y2={Y + 24} stroke={color} strokeWidth={2} />
                  <line x1={SX + 10} y1={Y + 50} x2={lx} y2={Y + 50} stroke={C.muted} />
                  <text x={(SX + 10 + lx) / 2} y={Y + 68} textAnchor="middle" fontSize={11} fill={C.muted}>{`${num(state.r)} m`}</text>
                  <rect x={360} y={16} width={104} height={34} rx={6} fill="#fff" stroke={solved ? C.tangent : C.ink} />
                  <text x={412} y={39} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>{`${num(b, 1)} dB`}</text>
                  <Scale x0={180} y={290} width={180} min={R_MIN} max={R_MAX} step={1} value={state.r} label="distancia" unit="m" color={C.point} onChange={(n) => setState((s) => (s.r === n ? s : { r: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
