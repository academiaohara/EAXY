"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { raise } from "./L48Variables";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 1. Hardware y software. */

/** Capas de un dispositivo, de arriba (más cerca del usuario) abajo. */
export const LAYERS = [
  { name: "aplicaciones", sub: "navegador, juegos, editor", kind: "software" },
  { name: "sistema operativo", sub: "archivos, memoria, periféricos", kind: "software" },
  { name: "hardware", sub: "procesador, memoria, pantalla", kind: "hardware" },
] as const;

type State = { order: number[]; checked: boolean };
const INITIAL: State = { order: [1, 2, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.order) && s.order.length === 3 && [0, 1, 2].every((k) => (s.order as number[]).includes(k));
  return { order: ok ? (s.order as number[]) : INITIAL.order, checked: s.checked === true };
};

export function checkLayers(order: readonly number[]) {
  if (order.every((v, k) => v === k)) return { ok: true, message: "Conseguido: el usuario maneja las aplicaciones, estas piden lo que necesitan al sistema operativo y el sistema operativo controla el hardware." };
  if (order[2] !== 2) return { ok: false, message: `Abajo está ${LAYERS[order[2]].name}, pero todo el software necesita unas piezas físicas sobre las que funcionar.` };
  return { ok: false, message: "Las aplicaciones no hablan directamente con el hardware: piden lo que necesitan al sistema operativo." };
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

function L59Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [powerOff, setPowerOff] = useState(true);

  if (page === 0) {
    const hw = ["procesador", "memoria RAM", "pantalla", "teclado"];
    const sw = ["sistema operativo", "navegador", "un juego", "un documento"];
    return (
      <>
        <PageHeading eyebrow="Explicar; lo que se toca y lo que no">Hardware y software</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Hardware: las piezas físicas. Procesador, memoria, disco, pantalla, teclado, batería.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Software: los programas y los datos. Sistema operativo, aplicaciones, documentos. Le dicen al hardware qué hacer.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de hardware y de software">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="PARTES FÍSICAS VS PROGRAMAS" />

              <rect x={22} y={44} width={208} height={248} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
              <Badge x={126} y={66} text="hardware (físico)" tone="warn" w={146} />
              {hw.map((t, k) => (
                <g key={t}>
                  <IsoBlock x={42} y={88 + k * 50} w={164} h={34} dx={4} dy={-3} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
                  <text x={124} y={109 + k * 50} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    {t}
                  </text>
                </g>
              ))}

              {beat >= 1 && (
                <g>
                  <rect x={248} y={44} width={210} height={248} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
                  <Badge x={353} y={66} text="software (programas)" tone="blue" w={156} />
                  {sw.map((t, k) => (
                    <g key={t}>
                      <rect x={268} y={88 + k * 50} width={170} height={36} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="5 3" />
                      <text x={353} y={110 + k * 50} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
                        {t}
                      </text>
                    </g>
                  ))}
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const blackOut = beat >= 1 && powerOff;
    return (
      <>
        <PageHeading eyebrow="Explicar; temporal y permanente">Memoria RAM y disco</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La RAM es rápida y guarda lo que se está usando: el trabajo que escribes, las pestañas abiertas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Al apagar, la RAM se borra. Lo que no se ha guardado en el disco se pierde.</p>
              <Note tone="blue">Guardar es copiar de la RAM al disco.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La RAM se borra al apagar; el disco conserva los archivos">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="RAM VOLÁTIL VS DISCO PERMANENTE" />

              {beat >= 1 && (
                <ToggleChip
                  x={276}
                  y={16}
                  w={184}
                  h={22}
                  label={powerOff ? "Corriente: apagado" : "Corriente: encendido"}
                  ariaLabel="Simular corte de corriente en RAM y disco"
                  active={powerOff}
                  color={TPAL.warn}
                  onClick={() => setPowerOff((v) => !v)}
                />
              )}

              <rect x={22} y={46} width={436} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Módulo RAM */}
              <IsoBlock
                x={44}
                y={88}
                w={148}
                h={74}
                dx={6}
                dy={-5}
                frontFill={blackOut ? TPAL.warnSoft : TPAL.blueprintSoft}
                topFill="#eff6ff"
                sideFill="#cbd5e1"
                stroke={blackOut ? TPAL.warn : TPAL.blueprint}
              />
              <text x={118} y={118} textAnchor="middle" fontSize={14} fontWeight={700} fill={blackOut ? TPAL.warn : TPAL.blueprintDark}>
                RAM
              </text>
              <text x={118} y={142} textAnchor="middle" fontSize={11} fontWeight={600} fill={blackOut ? TPAL.warn : TPAL.ink}>
                {blackOut ? "apagado: vacía" : beat >= 1 ? "RAM: trabajo activo" : "trabajo sin guardar"}
              </text>

              {/* Flecha guardar */}
              <ForceArrow x1={202} y1={126} x2={278} y2={126} color={TPAL.ok} width={2.6} label="guardar" />

              {/* Disco permanente */}
              <IsoBlock
                x={288}
                y={88}
                w={148}
                h={74}
                dx={6}
                dy={-5}
                frontFill={TPAL.okSoft}
                topFill="#d1fae5"
                sideFill="#a7f3d0"
                stroke={TPAL.ok}
              />
              <text x={362} y={118} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ok}>
                disco
              </text>
              <text x={362} y={142} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
                archivos guardados
              </text>

              {beat >= 1 && (
                <Badge
                  x={240}
                  y={236}
                  text={blackOut ? "se va la luz: lo que solo estaba en la RAM se pierde" : "con corriente: RAM y disco conservan los datos"}
                  tone={blackOut ? "warn" : "ok"}
                  w={356}
                />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLayers(state.order) : null;
  const solved = result?.ok === true;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ordena las capas</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Coloca las tres capas de un dispositivo entre el usuario, arriba, y la mesa, abajo.</p>
          <p className="nb-caption">Pulsa una capa para subirla un puesto; la de arriba pasa abajo.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: capas de un dispositivo digital">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ARQUITECTURA POR CAPAS" />

            <circle cx={240} cy={46} r={11} fill={TPAL.blueprintSoft} stroke={TPAL.ink} strokeWidth={1.8} />
            <path d="M222,74 q18,-22 36,0" fill="none" stroke={TPAL.ink} strokeWidth={1.8} />
            <Badge x={304} y={54} text="usuario" tone="neutral" w={72} />

            {state.order.map((layer, k) => {
              const l = LAYERS[layer];
              const color = solved ? TPAL.ok : l.kind === "hardware" ? TPAL.warn : TPAL.blueprint;
              const y = 84 + k * 66;
              const press = () => setState((s) => ({ order: raise(s.order, k), checked: false }));
              return (
                <g
                  key={l.name}
                  role="button"
                  tabIndex={0}
                  aria-label={`capa ${k + 1}: ${l.name}`}
                  data-notebook-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    press();
                  }}
                  onKeyDown={onKey(press)}
                  style={{ cursor: "pointer" }}
                >
                  <IsoBlock
                    x={94}
                    y={y}
                    w={292}
                    h={52}
                    dx={6}
                    dy={-4}
                    frontFill="#ffffff"
                    topFill={TPAL.steelLight}
                    sideFill={TPAL.steelMid}
                    stroke={color}
                  />
                  <rect x={96} y={y + 2} width={288} height={48} rx={4} fill={color} fillOpacity={0.11} pointerEvents="none" />
                  <text x={240} y={q(y + 23)} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={color} pointerEvents="none">
                    {l.name}
                  </text>
                  <text x={240} y={q(y + 40)} textAnchor="middle" fontSize={10.5} fill={TPAL.muted} pointerEvents="none">
                    {l.sub}
                  </text>
                  <text x={368} y={q(y + 30)} textAnchor="end" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
                    ↑
                  </text>
                </g>
              );
            })}

            <line x1={62} x2={418} y1={288} y2={288} stroke={TPAL.steelStroke} strokeWidth={3.5} />
            <text x={240} y={302} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
              mesa (soporte físico)
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L59Dispositivos() {
  const [state, setState] = useNotebookState("tec1-59", INITIAL, validate);
  const solved = state.checked && checkLayers(state.order).ok;

  const pages: NotebookPage[] = [
    {
      title: "Hardware y software",
      beats: 2,
      tutor: {
        say: ["Un dispositivo digital tiene piezas que se tocan y programas que no se tocan."],
        doubts: [{ id: "archivo", label: "¿Un documento es software?", message: "Sí: los programas y los datos que guardan son software. El disco donde se guardan es hardware." }],
      },
    },
    {
      title: "Memoria RAM y disco",
      beats: 2,
      tutor: {
        say: ["La RAM guarda lo que se está usando ahora; el disco guarda los archivos aunque se apague el equipo."],
        doubts: [{ id: "lento", label: "¿Por qué va lento con muchas pestañas?", message: "Cada programa abierto ocupa RAM. Si se llena, el equipo tiene que usar el disco, mucho más lento. Cerrar lo que no usas libera memoria." }],
      },
    },
    {
      title: "Ordena las capas",
      done: solved,
      tutor: {
        say: ["El usuario no maneja el hardware directamente, sino a través de capas de software."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Qué capa toca directamente las piezas? ¿Cuál ves tú en la pantalla?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-59" title="Dispositivos digitales: hardware y software" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L59Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
