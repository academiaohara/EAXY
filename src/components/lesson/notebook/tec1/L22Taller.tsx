"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import {
  CadBackdrop,
  ForceArrow,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 8. Herramientas básicas y normas de seguridad en el taller. */

/** Reto: seis detalles de un puesto de trabajo, cada uno con dos estados. El estado seguro es el índice 0.
 *  Empiezan cuatro peligrosos y dos seguros; los guantes con el taladro son una trampa: con máquinas que giran, sin guantes. */
export const ITEMS = [
  { name: "gafas", states: ["puestas", "en la mesa"] },
  { name: "pieza", states: ["en el tornillo de banco", "sujeta con la mano"] },
  { name: "cúter", states: ["corta hacia fuera", "corta hacia ti"] },
  { name: "pelo", states: ["recogido", "suelto"] },
  { name: "cable del taladro", states: ["recogido", "cruza el pasillo"] },
  { name: "manos en el taladro", states: ["sin guantes", "con guantes"] },
] as const;
export const START = [1, 1, 1, 0, 1, 0];

type State = { s: number[]; checked: boolean };
const INITIAL: State = { s: START, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(v.s) && v.s.length === ITEMS.length && v.s.every((x) => x === 0 || x === 1);
  return { s: ok ? (v.s as number[]) : START, checked: v.checked === true };
};

export function checkWorkshop(s: number[]) {
  const left = s.filter((x) => x === 1).length;
  if (left === 0) return { ok: true, message: "Conseguido: gafas puestas, pieza sujeta, corte hacia fuera, pelo recogido, cable fuera del paso y sin guantes junto a la broca, que podría enganchar la tela." };
  return { ok: false, message: left === 1 ? "Queda una situación peligrosa en el puesto." : `Quedan ${left} situaciones peligrosas en el puesto.` };
}

const TOOLS = [
  { id: "mark", label: "Medir y marcar", sub: "regla, escuadra, granete", detail: "Trazar cotas con precisión antes de cortar o taladrar.", c: TPAL.blueprint },
  { id: "cut", label: "Cortar", sub: "serrucho, sierra de arco, cúter", detail: "Separar piezas guiando el corte sin forzar la hoja.", c: TPAL.warn },
  { id: "drill", label: "Perforar", sub: "taladro de columna, barrena", detail: "Abrir agujeros sujetando siempre la pieza con mordaza.", c: TPAL.accent },
  { id: "smooth", label: "Alisar y desbastar", sub: "lima, escofina, papel de lija", detail: "Ajustar medidas y quitar aristas cortantes o astillas.", c: TPAL.water },
  { id: "join", label: "Unir y sujetar", sub: "tornillo de banco, destornillador, cola", detail: "Inmovilizar piezas durante el trabajo o fijarlas definitivamente.", c: TPAL.ok },
] as const;

const PROTECTION = [
  { id: "goggles", label: "Gafas de seguridad", sub: "al cortar, taladrar o lijar", detail: "Protegen los ojos frente a virutas, astillas y chispas.", c: TPAL.blueprint },
  { id: "gloves", label: "Guantes", sub: "con chapas; NUNCA con brocas", detail: "Protegen de cortes con chapa, pero una broca girando puede enganchar la tela.", c: TPAL.warn },
  { id: "mask", label: "Mascarilla", sub: "al lijar, serrar o pintar", detail: "Evita respirar serrín fino, polvo o vapores de barniz.", c: TPAL.accent },
  { id: "hair", label: "Ropa ajustada y pelo recogido", sub: "sin bufandas ni pulseras", detail: "Nada colgante debe poder engancharse en herramientas o máquinas.", c: TPAL.ok },
] as const;

function StationIcon({ index, stateVal, cx, cy, clock }: { index: number; stateVal: number; cx: number; cy: number; clock: number }) {
  const safe = stateVal === 0;
  if (index === 0) {
    // Gafas
    return (
      <g pointerEvents="none">
        <rect x={cx - 18} y={cy - 7} width={15} height={11} rx={3} fill={safe ? TPAL.blueprintSoft : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.3} />
        <rect x={cx + 3} y={cy - 7} width={15} height={11} rx={3} fill={safe ? TPAL.blueprintSoft : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.3} />
        <line x1={cx - 3} x2={cx + 3} y1={cy - 2} y2={cy - 2} stroke={TPAL.ink} strokeWidth={1.3} />
        {!safe && <line x1={cx - 22} x2={cx + 22} y1={cy + 9} y2={cy + 9} stroke={TPAL.muted} strokeWidth={1.1} />}
      </g>
    );
  }
  if (index === 1) {
    // Tornillo de banco vs mano
    return (
      <g pointerEvents="none">
        <rect x={cx - 14} y={cy - 4} width={28} height={8} rx={1.5} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.1} />
        {safe ? (
          <>
            <rect x={cx - 19} y={cy - 9} width={7} height={18} rx={1.5} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.1} />
            <rect x={cx + 12} y={cy - 9} width={7} height={18} rx={1.5} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.1} />
          </>
        ) : (
          <circle cx={cx} cy={cy + 8} r={6} fill="#fde68a" stroke={TPAL.ink} strokeWidth={1.1} />
        )}
      </g>
    );
  }
  if (index === 2) {
    // Cúter: flecha fuera vs hacia ti
    return (
      <g pointerEvents="none">
        <rect x={cx - 18} y={cy - 4} width={22} height={8} rx={2} fill={TPAL.warnSoft} stroke={TPAL.ink} strokeWidth={1.1} />
        <ForceArrow
          x1={safe ? cx + 4 : cx + 20}
          y1={cy}
          x2={safe ? cx + 22 : cx - 2}
          y2={cy}
          color={TPAL.blueprint}
          width={1.8}
        />
      </g>
    );
  }
  if (index === 3) {
    // Pelo recogido vs suelto
    return (
      <g pointerEvents="none">
        <circle cx={cx} cy={cy - 1} r={9} fill="#fde68a" stroke={TPAL.ink} strokeWidth={1.2} />
        {safe ? (
          <circle cx={cx + 10} cy={cy - 4} r={4.5} fill={TPAL.woodStroke} />
        ) : (
          <path d={`M${cx - 9},${cy - 2} Q${cx - 16},${cy + 10} ${cx - 8},${cy + 14} M${cx + 9},${cy - 2} Q${cx + 16},${cy + 10} ${cx + 8},${cy + 14}`} fill="none" stroke={TPAL.woodStroke} strokeWidth={2.4} />
        )}
      </g>
    );
  }
  if (index === 4) {
    // Cable recogido vs suelto
    return (
      <g pointerEvents="none">
        {safe ? (
          <>
            <circle cx={cx} cy={cy} r={9} fill="none" stroke={TPAL.ink} strokeWidth={2} />
            <circle cx={cx} cy={cy} r={5} fill="none" stroke={TPAL.blueprint} strokeWidth={1.4} />
          </>
        ) : (
          <path d={`M${cx - 22},${cy + 6} Q${cx - 8},${cy - 12} ${cx},${cy + 4} T${cx + 22},${cy - 4}`} fill="none" stroke={TPAL.ink} strokeWidth={2} />
        )}
      </g>
    );
  }
  // Taladro girando + sin/con guantes
  const spin = q(Math.sin(clock * 14) * 3);
  return (
    <g pointerEvents="none">
      <rect x={cx - 6} y={cy - 12} width={12} height={11} rx={2} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.1} />
      <line x1={cx} x2={cx + spin} y1={cy - 1} y2={cy + 11} stroke={TPAL.ink} strokeWidth={2} />
      {!safe && <rect x={cx + 8} y={cy - 2} width={12} height={12} rx={3} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.2} />}
    </g>
  );
}

export default function L22Taller() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-22", INITIAL, validate);
  const [toolIdx, setToolIdx] = useState(0);
  const [epiIdx, setEpiIdx] = useState(1);

  const result = state.checked ? checkWorkshop(state.s) : null;
  const solved = result?.ok === true;
  const toggle = (i: number) => setState((st) => ({ s: st.s.map((x, j) => (j === i ? 1 - x : x)), checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Cada trabajo, su herramienta",
      beats: 2,
      tutor: {
        say: ["Las herramientas se agrupan por lo que hacen: medir, cortar, perforar, alisar o unir."],
        doubts: [{ id: "granete", label: "¿Para qué sirve el granete?", message: "Marca un punto con un golpe de martillo para que la broca no resbale al empezar a taladrar." }],
      },
    },
    {
      title: "Equipo de protección",
      beats: 2,
      tutor: {
        say: ["La protección depende del trabajo: gafas si saltan virutas, mascarilla si hay polvo."],
        doubts: [{ id: "guantes", label: "¿Por qué no guantes con el taladro?", message: "La broca puede enganchar la tela y arrastrar la mano. Con máquinas que giran, manos desnudas y lejos." }],
      },
    },
    {
      title: "Pon el puesto en orden",
      done: solved,
      tutor: {
        say: ["Pulsa cada detalle del puesto para cambiarlo hasta que todo el trabajo sea seguro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay dos detalles que ya están bien. Si los cambias, los vuelves peligrosos." }],
      },
    },
  ];

  const resetAll = () => {
    setToolIdx(0);
    setEpiIdx(1);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-22" title="Herramientas básicas y normas de seguridad en el taller" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L22Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          result={result}
          solved={solved}
          toggle={toggle}
          onCheck={() => setState((st) => ({ ...st, checked: true }))}
          toolIdx={toolIdx}
          setToolIdx={setToolIdx}
          epiIdx={epiIdx}
          setEpiIdx={setEpiIdx}
        />
      )}
    </Notebook>
  );
}

function L22Body({
  svgId,
  page,
  beat,
  state,
  result,
  solved,
  toggle,
  onCheck,
  toolIdx,
  setToolIdx,
  epiIdx,
  setEpiIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  toggle: (i: number) => void;
  onCheck: () => void;
  toolIdx: number;
  setToolIdx: (v: number) => void;
  epiIdx: number;
  setEpiIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page === 2, 1);

  if (page === 0) {
    const active = TOOLS[toolIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; cinco familias">Cada trabajo, su herramienta</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Se mide y se marca antes de cortar; se corta, se perfora y se alisa; por último se une.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Antes de usar cada herramienta hay que revisar mango firme y filo limpio, y usarla solo para su función.</p>
              <Note tone="blue">Un destornillador no es una palanca ni un cincel.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco familias de herramientas de taller">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Familias de herramientas · pulsa una fila" />

              {TOOLS.map((t, i) => {
                const enabled = i < 3 || beat >= 1;
                const isSel = toolIdx === i;
                const y = 42 + i * 40;
                return (
                  <g
                    key={t.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.label}: ${t.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setToolIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setToolIdx(i);
                      }
                    }}
                  >
                    <rect x={24} y={y} width={432} height={34} rx={7} fill="#ffffff" stroke={isSel ? t.c : TPAL.panelBorder} strokeWidth={isSel ? 1.8 : 1} />
                    <circle cx={42} cy={y + 17} r={8} fill={t.c} />
                    <text x={42} y={y + 20.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#ffffff">
                      {i + 1}
                    </text>
                    <text x={58} y={y + 21} fontSize={11.5} fontWeight={700} fill={t.c}>
                      {t.label}
                    </text>
                    <text x={442} y={y + 21} textAnchor="end" fontSize={10.5} fill={TPAL.muted}>
                      {t.sub}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={268} fontSize={11} fontWeight={700} fill={active.c}>
                {active.label}
              </text>
              <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
                {active.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const active = PROTECTION[epiIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; proteger ojos, manos y pulmones">Equipo de protección</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Gafas siempre que puedan saltar virutas o chispas. Mascarilla al lijar madera o pintar.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Orden en el banco y atención continua. Ante cualquier corte o incidente, avisar enseguida.</p>
              <Note tone="blue">Guantes para chapas, nunca con máquinas giratorias (taladro, torno).</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Equipos de protección individual en el taller">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Seguridad y EPIs · pulsa una tarjeta" />

              {PROTECTION.map((p, i) => {
                const enabled = i < 2 || beat >= 1;
                const isSel = epiIdx === i;
                const y = 44 + i * 48;
                return (
                  <g
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.label}: ${p.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setEpiIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setEpiIdx(i);
                      }
                    }}
                  >
                    <rect x={24} y={y} width={432} height={40} rx={7} fill="#ffffff" stroke={isSel ? p.c : TPAL.panelBorder} strokeWidth={isSel ? 1.8 : 1} />
                    <rect x={34} y={y + 8} width={6} height={24} rx={2} fill={p.c} />
                    <text x={50} y={y + 24} fontSize={12} fontWeight={700} fill={p.c}>
                      {p.label}
                    </text>
                    <text x={442} y={y + 24} textAnchor="end" fontSize={10} fill={TPAL.muted}>
                      {p.sub}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={244} width={432} height={50} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={264} fontSize={11} fontWeight={700} fill={active.c}>
                {active.label}
              </text>
              <text x={36} y={282} fontSize={10} fill={TPAL.ink}>
                {active.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pon el puesto en orden</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">En este puesto se va a cortar una plancha de cartón pluma con el cúter y después taladrarla. Cambia los detalles del puesto hasta que todo el trabajo sea seguro.</p>
          <p className="nb-caption">Pulsa cada elemento del banco para cambiar su configuración.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={onCheck} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inspección interactiva de seis normas de seguridad en el puesto de taller">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Inspección del puesto · pulsa para ajustar" />

            {ITEMS.map((it, i) => {
              const x = 22 + (i % 2) * 222;
              const y = 44 + Math.floor(i / 2) * 86;
              return (
                <g
                  key={it.name}
                  role="button"
                  tabIndex={0}
                  aria-label={`${it.name}: ${it.states[state.s[i]!]}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      toggle(i);
                    }
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={214}
                    height={76}
                    rx={8}
                    fill={solved ? TPAL.okSoft : "#ffffff"}
                    stroke={solved ? TPAL.ok : TPAL.blueprint}
                    strokeWidth={solved ? 1.8 : 1.2}
                  />
                  <StationIcon index={i} stateVal={state.s[i]!} cx={x + 34} cy={y + 38} clock={clock} />
                  <text x={x + 68} y={y + 28} fontSize={11.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                    {it.name}
                  </text>
                  <text x={x + 68} y={y + 46} fontSize={10.5} fontWeight={600} fill={solved ? TPAL.ok : TPAL.blueprintDark} pointerEvents="none">
                    {it.states[state.s[i]!]}
                  </text>
                  <text x={x + 68} y={y + 62} fontSize={9} fill={TPAL.muted} pointerEvents="none">
                    pulsa para cambiar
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
