"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 3. Estabilidad y cimentación. */

export const TOWER_WEIGHT_N = 20000;
export const FOOTINGS = [0.2, 0.5, 1.0] as const;
export const soilPressure = (footIdx: number) => Math.round(TOWER_WEIGHT_N / FOOTINGS[footIdx]);

export function checkTower(wideBase: boolean, lowBallast: boolean, footIdx: number) {
  const p = soilPressure(footIdx);
  if (!wideBase) return { ok: false, message: "Con base estrecha la vertical del centro de gravedad se sale al inclinar: ensancha la base." };
  if (!lowBallast) return { ok: false, message: "Con el lastre arriba sube el centro de gravedad y vuelca antes: bájalo." };
  if (p > 40000) return { ok: false, message: `La presión es ${num(p)} Pa y supera los 40 000 Pa que aguanta el suelo: amplía la zapata.` };
  return { ok: true, message: `Conseguido: base ancha, centro de gravedad bajo y presión de ${num(p)} Pa (≤ 40 000 Pa).` };
}

type State = { wideBase: boolean; lowBallast: boolean; footIdx: number; checked: boolean };
const INITIAL: State = { wideBase: false, lowBallast: false, footIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    wideBase: s.wideBase === true,
    lowBallast: s.lowBallast === true,
    footIdx: inIdx(s.footIdx, FOOTINGS.length) ? (s.footIdx as number) : INITIAL.footIdx,
    checked: s.checked === true,
  };
};

function TiltScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [tilt, setTilt] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto del ancho de base y la inclinación en el vuelco">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Centro de gravedad y vuelco" />

      <line x1={32} x2={448} y1={226} y2={226} stroke={TPAL.steelStroke} strokeWidth={2.2} />
      <g transform={tilt ? "rotate(20 156 226)" : undefined}>
        <rect x={100} y={88} width={56} height={138} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />
        <circle cx={128} cy={140} r={6} fill={TPAL.warn} />
      </g>
      <text x={128} y={248} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        {tilt ? "base estrecha: ¡vuelca!" : "CDG alto / base estrecha"}
      </text>

      <g transform={tilt ? "rotate(20 388 226)" : undefined}>
        <polygon points="274,226 388,226 356,120 306,120" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.8} />
        <circle cx={331} cy={184} r={6} fill={TPAL.ok} />
      </g>
      <text x={331} y={248} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        {tilt ? "base ancha: estable ✓" : "CDG bajo / base ancha"}
      </text>

      {beat >= 1 && (
        <ToggleChip x={142} y={268} w={196} h={26} label={tilt ? "Volver a vertical" : "Inclinar 20°"} active={tilt} color={TPAL.blueprint} ariaLabel="Inclinar 20°" onClick={() => setTilt((v) => !v)} />
      )}
    </svg>
  );
}

function LoadPathScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Camino de cargas desde la cubierta hasta el terreno">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Camino de las cargas" />

      <rect x={110} y={54} width={260} height={28} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
      <text x={240} y={72} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        Tejado / losa
      </text>
      <ForceArrow x1={240} y1={84} x2={240} y2={106} color={TPAL.warn} width={2} />

      <rect x={136} y={108} width={208} height={28} rx={4} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.6} />
      <text x={240} y={126} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent}>
        Vigas (flexión)
      </text>

      <rect x={152} y={136} width={24} height={68} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.5} />
      <rect x={304} y={136} width={24} height={68} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.5} />
      <text x={240} y={176} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        Pilares (compresión)
      </text>

      <rect x={116} y={204} width={96} height={32} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <rect x={268} y={204} width={96} height={32} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={240} y={260} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        Zapatas (reparten al terreno)
      </text>
    </svg>
  );
}

function PressureScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Presión de una zapata sobre el terreno">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Presión: p = F / A (Pa)" />
      <rect x={32} y={64} width={416} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={114} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
        Zapata de 0,5 m² con carga de 20 000 N
      </text>
      <text x={240} y={154} textAnchor="middle" fontSize={17} fontWeight={700} fill={TPAL.ok}>
        p = 20 000 / 0,5 = 40 000 Pa
      </text>
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Cuanto más ancha es la zapata, menos se hunde
      </text>
    </svg>
  );
}

function TowerChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const area = FOOTINGS[state.footIdx];
  const p = soilPressure(state.footIdx);
  const footW = 80 + state.footIdx * 48;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: estabilizar y cimentar una torre de 20000 N">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Torre · máx. 40 000 Pa" />

      <Badge x={392} y={25} text={`${num(p)} Pa`} tone={p <= 40000 ? "ok" : "warn"} w={106} />

      <rect x={28} y={48} width={424} height={168} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <line x1={44} x2={436} y1={182} y2={182} stroke={TPAL.steelStroke} strokeWidth={2} />

      {/* Torre */}
      <polygon
        points={state.wideBase ? "160,182 320,182 276,68 204,68" : "212,182 268,182 264,68 216,68"}
        fill={state.wideBase && state.lowBallast ? TPAL.okSoft : TPAL.warnSoft}
        stroke={state.wideBase && state.lowBallast ? TPAL.ok : TPAL.warn}
        strokeWidth={1.8}
      />
      {/* Lastre (CDG) */}
      <rect x={218} y={state.lowBallast ? 156 : 78} width={44} height={18} rx={3} fill={`url(#${id}-steel-dark)`} />
      <text x={240} y={state.lowBallast ? 169 : 91} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#ffffff">
        lastre
      </text>

      {/* Zapata */}
      <rect x={240 - footW / 2} y={182} width={footW} height={16} rx={3} fill={p <= 40000 ? TPAL.ok : TPAL.warn} />
      <text x={240} y={210} textAnchor="middle" fontSize={9} fontWeight={700} fill={p <= 40000 ? TPAL.ok : TPAL.warn}>
        {`zapata: ${num(area)} m² · p = ${num(p)} Pa`}
      </text>

      <SvgButton x={24} y={232} w={136} h={30} label={`base: ${state.wideBase ? "ancha" : "estrecha"}`} aria={`base: ${state.wideBase ? "ancha" : "estrecha"}`} onPress={() => onSet({ wideBase: !state.wideBase })} color={state.wideBase ? TPAL.ok : TPAL.warn} />
      <SvgButton x={172} y={232} w={136} h={30} label={`lastre: ${state.lowBallast ? "abajo" : "arriba"}`} aria={`lastre: ${state.lowBallast ? "abajo" : "arriba"}`} onPress={() => onSet({ lowBallast: !state.lowBallast })} color={state.lowBallast ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={232} w={136} h={30} label={`zapata: ${num(area)} m²`} aria={`zapata: ${num(area)} m²`} onPress={() => onSet({ footIdx: (state.footIdx + 1) % FOOTINGS.length })} color={p <= 40000 ? TPAL.ok : TPAL.blueprint} />

      <Badge x={240} y={288} text="Hay varias soluciones válidas (zapata 0,5 o 1,0 m²)" tone="blue" w={328} />
    </svg>
  );
}

export default function L25EstabilidadCimientos() {
  const [state, setState] = useNotebookState("tec2-25", INITIAL, validate);
  const result = state.checked ? checkTower(state.wideBase, state.lowBallast, state.footIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Cuándo vuelca una estructura",
      beats: 2,
      tutor: {
        say: ["Si la vertical del centro de gravedad sale de la base de apoyo, la estructura vuelca."],
        doubts: [{ id: "cdg", label: "¿Cómo bajar el CDG?", message: "Colocando la parte más pesada (lastre o cimientos) lo más abajo posible." }],
      },
    },
    {
      title: "El camino de las cargas",
      beats: 1,
      tutor: {
        say: ["Las cargas bajan de la losa a vigas, de vigas a pilares y de pilares a zapatas."],
        doubts: [{ id: "zapata", label: "¿Para qué sirve una zapata?", message: "Para ampliar la superficie de apoyo y bajar la presión sobre el suelo." }],
      },
    },
    {
      title: "Presión sobre el terreno",
      beats: 1,
      tutor: {
        say: ["La presión es fuerza entre superficie (p = F / A) y se mide en pascales (Pa)."],
        doubts: [{ id: "pa", label: "¿Qué es 1 Pa?", message: "1 newton repartido en 1 metro cuadrado." }],
      },
    },
    {
      title: "Estabiliza la torre de 20 000 N",
      done: solved,
      tutor: {
        say: ["Ensancha la base, baja el lastre y dimensiona la zapata para que p ≤ 40 000 Pa."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Base ancha, lastre abajo y zapata de 0,5 m² (40 000 Pa) o 1,0 m² (20 000 Pa)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-25" title="Estabilidad y cimentación" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; centro de gravedad">Cuándo vuelca una estructura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una base ancha y un centro de gravedad bajo aumentan el ángulo antes del vuelco.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Inclinar 20°» para ver la diferencia entre una torre estrecha y una ancha.</p>
                  </Reveal>
                </div>
                <div>
                  <TiltScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; transmitir al suelo">El camino de las cargas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada elemento entrega su peso al siguiente hasta llegar a la cimentación, que lo reparte en el terreno.</p>
                </div>
                <div>
                  <LoadPathScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; p = F / A">Presión sobre el terreno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Si el terreno no soporta la presión, la estructura se hunde. Una zapata ancha divide el peso entre más área.</p>
                  <Note tone="blue">1 Pa = 1 N/m².</Note>
                </div>
                <div>
                  <PressureScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Estabiliza la torre de 20 000 N</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Haz que esta torre sea estable frente al viento y que no ejerza más de 40 000 Pa sobre el terreno.</p>
                <p className="nb-caption">Hay varias combinaciones válidas de zapata.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TowerChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
