"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { SvgToggle } from "./ondas";

/** Física 2.º Bachillerato · 10 Física nuclear y de partículas · 1. Núcleo, defecto de masa y energía de enlace. */

/** Energía de enlace por nucleón (MeV) de núcleos reales. Reto: colocar el más estable, ⁵⁶Fe. */
export const NUCLEI = [
  { name: "²H", a: 2, ba: 1.112 },
  { name: "⁴He", a: 4, ba: 7.074 },
  { name: "⁷Li", a: 7, ba: 5.606 },
  { name: "¹²C", a: 12, ba: 7.68 },
  { name: "¹⁶O", a: 16, ba: 7.976 },
  { name: "⁵⁶Fe", a: 56, ba: 8.79 },
  { name: "¹²⁰Sn", a: 120, ba: 8.505 },
  { name: "²⁰⁸Pb", a: 208, ba: 7.867 },
  { name: "²³⁵U", a: 235, ba: 7.591 },
] as const;
export const STABLE = 5;

type State = { k: number; placed: number[]; checked: boolean };
const INITIAL: State = { k: 0, placed: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k < NUCLEI.length ? s.k : 0;
  const placed = Array.isArray(s.placed) ? s.placed.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < NUCLEI.length) : [];
  return { k, placed, checked: s.checked === true };
};

export function checkStable(k: number) {
  const n = NUCLEI[k];
  if (k === STABLE)
    return { ok: true, message: "Conseguido: el ⁵⁶Fe está en lo alto de la curva, con 8,79 MeV por nucleón. Los núcleos ligeros ganan energía al fusionarse y los pesados al fisionarse: los dos caminos suben hacia el hierro." };
  return { ok: false, message: `El ${n.name} tiene ${num(n.ba, 2)} MeV por nucleón: ${n.a < 56 ? "es ligero; aún ganaría energía fusionándose" : "es pesado; aún ganaría energía fisionándose"}. Busca el que está más alto.` };
}

/** Ejes: x = 60 + √A escalado (A de 0 a 240); y: B/A de 0 a 9 MeV en 270…40. */
const toX = (a: number) => 60 + (Math.sqrt(a) / Math.sqrt(240)) * 380;
const toY = (ba: number) => 270 - (ba / 9) * 230;

function Curve({ color = C.muted }: { color?: string }) {
  return (
    <g>
      <line x1={60} y1={270} x2={440} y2={270} stroke={C.muted} />
      <line x1={60} y1={30} x2={60} y2={270} stroke={C.muted} />
      {[2, 4, 6, 8].map((v) => (
        <text key={v} x={52} y={toY(v) + 4} textAnchor="end" fontSize={10} fill={C.muted}>{v}</text>
      ))}
      {[16, 56, 120, 235].map((a) => (
        <text key={a} x={toX(a)} y={288} textAnchor="middle" fontSize={10} fill={C.muted}>{a}</text>
      ))}
      <text x={440} y={304} textAnchor="end" fontSize={11} fill={C.muted}>A (escala de raíz)</text>
      <text x={66} y={36} fontSize={11} fill={C.muted}>B/A (MeV)</text>
      <polyline points={NUCLEI.map((n) => `${toX(n.a).toFixed(1)},${toY(n.ba).toFixed(1)}`).join(" ")} fill="none" stroke={color} strokeWidth={1.5} strokeDasharray="5 4" />
    </g>
  );
}

export default function L47Nucleo() {
  const [state, setState] = useNotebookState("fis2b-47", INITIAL, validate);
  const result = state.checked ? checkStable(state.k) : null;
  const solved = result?.ok === true;
  const n = NUCLEI[state.k];
  const color = solved ? C.tangent : C.point;
  const shown = Array.from(new Set([...state.placed, state.k]));

  const pages: NotebookPage[] = [
    {
      title: "El núcleo",
      beats: 3,
      tutor: {
        say: ["En el núcleo, los protones se repelen. Algo más fuerte que la fuerza eléctrica los mantiene unidos."],
        doubts: [{ id: "alcance", label: "¿Por qué no se nota fuera del núcleo?", message: "La interacción nuclear fuerte tiene un alcance de unos 10⁻¹⁵ m: entre nucleones vecinos es enorme, pero a la distancia de un átomo ya no actúa." }],
      },
    },
    {
      title: "Defecto de masa",
      beats: 3,
      tutor: {
        say: ["Un núcleo pesa menos que sus piezas por separado. Esa masa que falta es la energía que los une."],
        doubts: [{ id: "uma", label: "¿Por qué 931,5 MeV?", message: "Es la energía en reposo de 1 u: 1,66·10⁻²⁷ kg · (3·10⁸)² ≈ 1,49·10⁻¹⁰ J ≈ 931,5 MeV." }],
      },
    },
    {
      title: "La curva de estabilidad",
      done: solved,
      tutor: {
        say: ["Coloca núcleos en la curva de energía de enlace por nucleón y elige el más estable."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto mayor es B/A, más energía cuesta separar cada nucleón: el más estable es el que queda más alto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-47" title="Núcleo, defecto de masa y energía de enlace" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Z, N y A">El núcleo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El núcleo tiene Z protones y N neutrones; en total, A = Z + N nucleones. Se escribe con A arriba y Z abajo:</p>
                    <Formula tex="{}^{A}_{Z}\text{X}\qquad {}^{4}_{2}\text{He}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>isótopos</strong> tienen el mismo Z y distinto N: ¹²C y ¹⁴C son carbono los dos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La <strong>interacción nuclear fuerte</strong> une a los nucleones: muy intensa y de muy corto alcance.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Núcleo de helio con dos protones y dos neutrones">
                    {[
                      [215, 145, true],
                      [245, 145, false],
                      [215, 175, false],
                      [245, 175, true],
                    ].map(([x, y, p], i) => (
                      <g key={i}>
                        <circle cx={x as number} cy={y as number} r={15} fill={p ? `${C.curve}aa` : `${C.muted}aa`} stroke={C.ink} />
                        <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize={11} fill={C.ink}>{p ? "p" : "n"}</text>
                      </g>
                    ))}
                    <text x={230} y={220} textAnchor="middle" fontSize={12} fill={C.ink}>⁴He: Z = 2; N = 2</text>
                    {beat >= 2 && (
                      <g>
                        <Arrow x1={200} y1={110} x2={150} y2={80} color={C.curve} label="repulsión eléctrica" labelSide="left" width={1.5} />
                        <Arrow x1={300} y1={90} x2={258} y2={136} color={C.secant} label="fuerte: los une" labelSide="right" width={1.5} />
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
              <PageHeading eyebrow="Explicar; B = Δm·c²">Defecto de masa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos protones y dos neutrones sueltos tienen 4,0319 u. El núcleo de ⁴He, 4,0015 u.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La diferencia es el <strong>defecto de masa</strong>, y su energía, la <strong>energía de enlace</strong>:</p>
                    <Formula tex="\Delta m = Z\,m_p + N\,m_n - M;\qquad B = \Delta m\,c^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con 1 u ≡ 931,5 MeV: Δm = 0,0304 u, B ≈ 28,3 MeV y B/A ≈ 7,07 MeV por nucleón.</p>
                    <Note tone="blue">La energía de enlace por nucleón mide la estabilidad: cuanto mayor, más cuesta romper el núcleo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza: los nucleones sueltos pesan más que el núcleo">
                    <line x1={240} y1={250} x2={240} y2={140} stroke={C.ink} strokeWidth={3} />
                    <path d="M210,256 L270,256 L240,236 Z" fill={C.ink} />
                    <g transform={beat >= 1 ? "rotate(-8 240 140)" : undefined}>
                      <line x1={100} y1={140} x2={380} y2={140} stroke={C.ink} strokeWidth={3} />
                      {[110, 135, 160, 185].map((x, i) => (
                        <circle key={x} cx={x - 5} cy={120} r={11} fill={i % 2 ? `${C.muted}aa` : `${C.curve}aa`} stroke={C.ink} />
                      ))}
                      <text x={140} y={164} textAnchor="middle" fontSize={11} fill={C.ink}>4,0319 u</text>
                      <circle cx={330} cy={116} r={16} fill={`${C.secant}66`} stroke={C.ink} />
                      <text x={330} y={120} textAnchor="middle" fontSize={11} fill={C.ink}>He</text>
                      <text x={330} y={164} textAnchor="middle" fontSize={11} fill={C.ink}>4,0015 u</text>
                    </g>
                    {beat >= 2 && <text x={240} y={290} textAnchor="middle" fontSize={12} fill={C.secant}>falta 0,0304 u → 28,3 MeV</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La curva de estabilidad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambia de núcleo y colócalo en la curva de energía de enlace por nucleón. Deja elegido el más estable de todos.</p>
                <p className="nb-caption">Pulsa el botón del núcleo para pasar al siguiente; los que ya has colocado se quedan en la curva.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: el núcleo más estable en la curva de energía de enlace">
                  <Curve />
                  {shown.map((i) => (
                    <g key={i}>
                      <circle cx={toX(NUCLEI[i].a)} cy={toY(NUCLEI[i].ba)} r={i === state.k ? 7 : 4} fill={i === state.k ? color : C.secant} />
                      <text x={toX(NUCLEI[i].a) + (i === 3 ? -10 : i === 4 ? 12 : 0)} y={toY(NUCLEI[i].ba) + (i === 2 ? 18 : -10)} textAnchor="middle" fontSize={11} fill={i === state.k ? color : C.ink}>{NUCLEI[i].name}</text>
                    </g>
                  ))}
                  {solved && (
                    <g>
                      <Arrow x1={toX(4) + 4} y1={toY(6)} x2={toX(40)} y2={toY(7.6)} color={C.curve} label="fusión" labelSide="below" width={1.5} />
                      <Arrow x1={toX(220)} y1={toY(7.1)} x2={toX(100)} y2={toY(8.1)} color={C.curve} label="fisión" labelSide="below" width={1.5} />
                    </g>
                  )}
                  <text x={300} y={232} textAnchor="middle" fontSize={12} fill={color}>{`${n.name}: ${num(n.ba, 2)} MeV`}</text>
                  <SvgToggle x={400} y={210} label="núcleo" value={n.name} text={n.name} onToggle={() => setState((s) => ({ k: (s.k + 1) % NUCLEI.length, placed: s.placed.includes(s.k) ? s.placed : [...s.placed, s.k], checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
