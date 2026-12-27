"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 4 Termodinámica química · 4. Entropía. */

export const N = 6;
/** Número de microestados con `k` de las N partículas en la mitad izquierda: W = C(N, k). */
export function microstates(k: number, n = N) {
  let w = 1;
  for (let i = 1; i <= k; i += 1) w = (w * (n - k + i)) / i;
  return Math.round(w);
}
export const totalMicrostates = (n = N) => 2 ** n;

/** Reto: el reparto con más microestados (el más probable) → 3 y 3, W = 20 de 64. */
export const TARGET = 3;

type State = { left: number; checked: boolean };
const INITIAL: State = { left: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.left === "number" && Number.isInteger(s.left) && s.left >= 0 && s.left <= N;
  return { left: ok ? (s.left as number) : 6, checked: s.checked === true };
};

export function checkSpread(left: number) {
  const w = microstates(left);
  if (left === TARGET)
    return { ok: true, message: `Conseguido: 3 y 3, con W = ${w} de las ${totalMicrostates()} formas posibles. Es el reparto más probable y el de mayor entropía (S = k ln W). Con un mol de partículas, la mitad y mitad es tan abrumadoramente probable que el gas nunca vuelve solo a un lado.` };
  return { ok: false, message: `${left} a la izquierda y ${N - left} a la derecha se consigue de ${w} forma${w === 1 ? "" : "s"}. Busca el reparto que se puede conseguir de más maneras.` };
}

/** Posiciones fijas de las partículas: las `left` primeras van a la izquierda. */
const SPOTS_L = [
  [70, 80], [130, 120], [90, 170], [150, 60], [60, 220], [140, 200],
];
const SPOTS_R = [
  [270, 90], [330, 140], [290, 200], [350, 70], [260, 150], [340, 220],
];

function Box({ left, color }: { left: number; color: string }) {
  return (
    <g>
      <rect x={30} y={30} width={360} height={220} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <line x1={210} y1={30} x2={210} y2={250} stroke={C.muted} strokeDasharray="5 4" />
      {Array.from({ length: N }, (_, i) => {
        const [x, y] = i < left ? SPOTS_L[i] : SPOTS_R[i - left];
        return <circle key={i} cx={x} cy={y} r={11} fill={`${color}55`} stroke={color} strokeWidth={1.6} />;
      })}
    </g>
  );
}

export default function L18Entropia() {
  const [state, setState] = useNotebookState("qui2b-18", INITIAL, validate);
  const result = state.checked ? checkSpread(state.left) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Entropía y microestados",
      beats: 3,
      tutor: {
        say: ["La entropía mide de cuántas formas microscópicas distintas se puede conseguir el mismo estado que vemos."],
        doubts: [{ id: "desorden", label: "¿No es «desorden»?", message: "Es una imagen útil, pero imprecisa. Lo exacto es el número de microestados: un estado tiene más entropía si se puede realizar de más maneras." }],
      },
    },
    {
      title: "Variación de entropía en una reacción",
      beats: 3,
      tutor: {
        say: ["Para predecir el signo de ΔS basta casi siempre con contar moles de gas."],
        doubts: [{ id: "tercera", label: "¿Por qué S° nunca es negativa?", message: "Por el tercer principio: un cristal perfecto a 0 K solo tiene un microestado (W = 1, S = 0). A cualquier otra temperatura hay más." }],
      },
    },
    {
      title: "Seis partículas en una caja",
      done: solved,
      tutor: {
        say: ["Cambia cuántas partículas hay en la mitad izquierda y busca el reparto que se puede conseguir de más formas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Todas a un lado solo se consigue de una manera. Mira cómo crece W al repartirlas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-18" title="Entropía" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; un gas que se expande">Entropía y microestados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si se abre la pared de un recipiente con gas en una mitad, el gas ocupa todo. Nunca se ha visto el proceso contrario.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>No lo prohíbe ninguna fuerza: el estado repartido se puede conseguir de muchísimas más formas.</p>
                    <Formula tex="S = k_B \ln W" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Segundo principio: en un sistema aislado, los procesos espontáneos aumentan la entropía.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gas que pasa de ocupar una mitad a ocupar todo el recipiente">
                    <Box left={beat >= 1 ? 3 : 6} color={C.point} />
                    {beat === 0 && <line x1={210} y1={30} x2={210} y2={250} stroke={C.ink} strokeWidth={4} />}
                    <text x={210} y={280} textAnchor="middle" fontSize={12} fill={C.ink}>{beat >= 1 ? "pared abierta: el gas se reparte" : "pared cerrada"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; sólido, líquido y gas">Variación de entropía en una reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>S(sólido) &lt; S(líquido) &lt; S(gas). Disolver un sólido también suele aumentarla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\Delta S^\circ = \sum n\,S^\circ(\text{prod.}) - \sum n\,S^\circ(\text{react.})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>N₂ + 3 H₂ → 2 NH₃: de 4 moles de gas a 2. ΔS° = −198 J/K: la entropía del sistema disminuye.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Entropía molar del agua sólida, líquida y gaseosa">
                    <line x1={60} y1={260} x2={420} y2={260} stroke={C.muted} />
                    {[
                      { s: "hielo", v: 41 },
                      { s: "agua líquida", v: 70 },
                      { s: "vapor", v: 189 },
                    ].map((e, i) => (
                      <g key={e.s}>
                        <rect x={90 + i * 110} y={260 - e.v} width={70} height={e.v} fill={[C.secant, C.point, C.curve][i]} opacity={0.7} />
                        <text x={125 + i * 110} y={252 - e.v} textAnchor="middle" fontSize={11} fill={C.ink}>{`${e.v} J/(mol·K)`}</text>
                        <text x={125 + i * 110} y={280} textAnchor="middle" fontSize={11} fill={C.ink}>{e.s}</text>
                      </g>
                    ))}
                    <text x={240} y={40} textAnchor="middle" fontSize={11} fill={C.muted}>{hsub("S° del H₂O")}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        const w = microstates(state.left);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Seis partículas en una caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Seis partículas de gas pueden estar en cualquiera de las dos mitades. Elige cuántas hay a la izquierda para que el reparto sea el que se puede conseguir de más formas.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Las barras muestran W para cada reparto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reparto de seis partículas con más microestados">
                  <g transform="translate(0,-10) scale(0.72)">
                    <Box left={state.left} color={color} />
                  </g>
                  {Array.from({ length: N + 1 }, (_, k) => (
                    <g key={k}>
                      <rect x={312 + k * 22} y={180 - microstates(k) * 6} width={16} height={microstates(k) * 6} fill={k === state.left ? color : `${C.muted}66`} />
                      <text x={320 + k * 22} y={196} textAnchor="middle" fontSize={9} fill={C.ink}>{k}</text>
                    </g>
                  ))}
                  <text x={388} y={212} textAnchor="middle" fontSize={10} fill={C.muted}>partículas a la izquierda</text>
                  <text x={150} y={210} textAnchor="middle" fontSize={14} fill={color}>{`W = ${w} de ${totalMicrostates()}`}</text>
                  <Scale x0={200} y={286} width={150} min={0} max={N} step={1} value={state.left} label="izquierda" unit="" color={C.point} onChange={(v) => setState((s) => (s.left === v ? s : { left: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
