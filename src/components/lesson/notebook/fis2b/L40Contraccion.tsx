"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { gamma } from "./relatividad";

/** Física 2.º Bachillerato · 8 Relatividad · 3. Contracción de longitudes. */

/** Reto: nave de 100 m de longitud propia y hangar de 60 m. L = L₀/γ = 60 m → γ = 5/3 → v = 0,8c. */
export const SHIP = 100;
export const HANGAR = 60;
export const V_MIN = 50;
export const V_MAX = 95;
export const V_STEP = 5;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Longitud (m) de la nave medida desde el hangar, con v en % de c. */
export const contracted = (pct: number) => round6(SHIP * Math.sqrt(1 - (pct / 100) ** 2));

export function checkHangar(pct: number) {
  const l = contracted(pct);
  if (l === HANGAR)
    return { ok: true, message: "Conseguido: a 0,8c, γ = 1/√(1 − 0,64) = 1/0,6 ≈ 1,67 y L = 100 · 0,6 = 60 m. Desde el hangar, la nave cabe justo." };
  if (l > HANGAR) return { ok: false, message: `A ${num(pct)} % de c la nave mide ${plainRelation(l)} m desde el hangar: no cabe. Más deprisa.` };
  return { ok: false, message: `A ${num(pct)} % de c la nave mide ${plainRelation(l)} m: cabe con holgura, pero buscas la velocidad con la que entra justo.` };
}

/** Dibujo del reto: 1 m = 3,4 px; el hangar empieza en x = 150. */
const K = 3.4;
const HX = 150;
const Y = 150;

function Ship({ x, len, y, color }: { x: number; len: number; y: number; color: string }) {
  const nose = Math.min(22, len * 0.25);
  return (
    <path
      d={`M${x},${y - 14} L${x + len - nose},${y - 14} L${x + len},${y} L${x + len - nose},${y + 14} L${x},${y + 14} Z`}
      fill={`${color}33`}
      stroke={color}
      strokeWidth={2}
    />
  );
}

export default function L40Contraccion() {
  const [state, setState] = useNotebookState("fis2b-40", INITIAL, validate);
  const result = state.checked ? checkHangar(state.v) : null;
  const solved = result?.ok === true;
  const l = contracted(state.v);
  const fits = l <= HANGAR + 1e-9;
  const color = solved ? C.tangent : fits ? C.secant : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Contracción de longitudes",
      beats: 3,
      tutor: {
        say: ["Si el tiempo cambia según el observador, las distancias también: la velocidad de la luz tiene que salir igual para todos."],
        doubts: [{ id: "real", label: "¿Se encoge de verdad?", message: "Es la longitud que se mide en ese sistema, tan real como cualquier otra medida. Pero los átomos de la nave no notan nada: en su sistema mide 100 m." }],
      },
    },
    {
      title: "Muones desde el otro lado",
      beats: 2,
      tutor: {
        say: ["El mismo fenómeno se puede contar desde cada sistema, y los dos relatos cuadran."],
        doubts: [{ id: "simetrico", label: "¿Y el hangar se encoge para la nave?", message: "Sí: para el piloto el hangar es el que mide 60 · 0,6 = 36 m. La aparente contradicción se resuelve con la relatividad de la simultaneidad." }],
      },
    },
    {
      title: "Cabe en el hangar",
      done: solved,
      tutor: {
        say: ["Ajusta la velocidad de la nave para que, vista desde el hangar, quepa justo dentro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "L = L₀ · √(1 − v²/c²). Despeja para L = 60 m y L₀ = 100 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-40" title="Contracción de longitudes" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; L = L₀ / γ">Contracción de longitudes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>longitud propia</strong> L₀ se mide en el sistema en el que el objeto está en reposo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un observador respecto al que se mueve a v mide una longitud menor:</p>
                    <Formula tex="L = \dfrac{L_0}{\gamma} = L_0\sqrt{1 - \dfrac{v^2}{c^2}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Solo se acorta la dimensión paralela al movimiento; el alto y el ancho no cambian.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nave en reposo y la misma nave contraída en movimiento">
                    <Ship x={60} len={340} y={100} color={C.secant} />
                    <text x={230} y={140} textAnchor="middle" fontSize={12} fill={C.ink}>en reposo: L₀</text>
                    {beat >= 1 && (
                      <g>
                        <Ship x={60} len={204} y={220} color={C.curve} />
                        <Arrow x1={290} y1={220} x2={360} y2={220} color={C.point} label="v = 0,8c" labelSide="above" width={2} />
                        <text x={162} y={260} textAnchor="middle" fontSize={12} fill={C.ink}>en movimiento: L = 0,6 L₀</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={44} y1={86} x2={44} y2={114} stroke={C.muted} strokeWidth={2} />
                        <line x1={44} y1={206} x2={44} y2={234} stroke={C.muted} strokeWidth={2} />
                        <text x={36} y={164} textAnchor="middle" fontSize={11} fill={C.muted}>mismo alto</text>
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
              <PageHeading eyebrow="Explicar; dos relatos que cuadran">Muones desde el otro lado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Desde la Tierra, el reloj del muón va lento y por eso llega al suelo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desde el muón, su reloj va normal, pero la atmósfera viene hacia él contraída: a 0,995c, los 6,6 km son solo 660 m, justo lo que recorre en 2,2 µs.</p>
                    <Formula tex="L = \dfrac{6{,}6\ \text{km}}{10} = 660\ \text{m}" />
                    <Note tone="blue">Dilatación del tiempo y contracción de longitudes son dos caras del mismo fenómeno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La atmósfera vista desde la Tierra y desde el muón">
                    <rect x={70} y={40} width={110} height={220} fill={`${C.secant}22`} stroke={C.secant} />
                    <text x={125} y={280} textAnchor="middle" fontSize={12} fill={C.ink}>desde la Tierra</text>
                    <text x={125} y={150} textAnchor="middle" fontSize={12} fill={C.secant}>6,6 km</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={290} y={238} width={110} height={22} fill={`${C.curve}33`} stroke={C.curve} />
                        <text x={345} y={280} textAnchor="middle" fontSize={12} fill={C.ink}>desde el muón</text>
                        <text x={345} y={228} textAnchor="middle" fontSize={12} fill={C.curve}>660 m</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cabe en el hangar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una nave mide 100 m en reposo y pasa por un hangar de 60 m. Ajusta su velocidad para que, medida desde el hangar, quepa justo dentro.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad, en porcentaje de c.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad para que la nave quepa en el hangar">
                  <path d={`M${HX},${Y + 36} L${HX},${Y - 36} L${HX + HANGAR * K},${Y - 36} L${HX + HANGAR * K},${Y + 36}`} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={3} />
                  <line x1={20} y1={Y + 36} x2={460} y2={Y + 36} stroke={C.muted} strokeWidth={2} />
                  <text x={HX + (HANGAR * K) / 2} y={Y - 46} textAnchor="middle" fontSize={12} fill={C.ink}>hangar; 60 m</text>
                  <Ship x={HX} len={l * K} y={Y} color={color} />
                  <Arrow x1={370} y1={Y + 60} x2={430} y2={Y + 60} color={C.point} label="v" labelSide="right" width={2} />
                  <text x={HX} y={Y + 64} fontSize={12} fill={color}>{`nave: ${plainRelation(l)} m`}</text>
                  <text x={460} y={30} textAnchor="end" fontSize={13} fill={C.ink}>{`γ ${plainRelation(gamma(state.v / 100))}`}</text>
                  <Scale x0={180} y={296} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="v" unit="% de c" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
