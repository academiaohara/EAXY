"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 4. Máquinas simples y ventaja mecánica. */

export const LOAD_N = 800;
export const MACHINES = ["polea fija", "polipasto", "plano inclinado"] as const;
export const FACTORS = [1, 2, 4] as const;

export const mechAdvantage = (machIdx: number, factorIdx: number) => (machIdx === 0 ? 1 : FACTORS[factorIdx]);
export const simpleForce = (machIdx: number, factorIdx: number) => LOAD_N / mechAdvantage(machIdx, factorIdx);

export function checkLiftMachine(machIdx: number, factorIdx: number) {
  const f = simpleForce(machIdx, factorIdx);
  if (machIdx === 0) {
    return { ok: false, message: "Una polea fija solo cambia la dirección de la fuerza (VM = 1): sigues tirando con 800 N." };
  }
  if (f > 200) {
    return { ok: false, message: `Ahora necesitas ${num(f)} N y el máximo es 200 N. Aumenta los tramos o la longitud de la rampa.` };
  }
  return {
    ok: true,
    message: `Conseguido: ${MACHINES[machIdx]} con ventaja mecánica ${mechAdvantage(machIdx, factorIdx)} (solo ${num(f)} N para mover 800 N).`,
  };
}

type State = { machIdx: number; factorIdx: number; checked: boolean };
const INITIAL: State = { machIdx: 0, factorIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    machIdx: inIdx(s.machIdx, MACHINES.length) ? (s.machIdx as number) : INITIAL.machIdx,
    factorIdx: inIdx(s.factorIdx, FACTORS.length) ? (s.factorIdx as number) : INITIAL.factorIdx,
    checked: s.checked === true,
  };
};

function FormulasScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fórmulas de palanca, polipasto y plano inclinado">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tres máquinas simples" />
      {[
        { name: "Palanca", f: "F · bF = R · bR", tone: "blue" as const, y: 52 },
        { name: "Polipasto", f: "F = P / n  (n = tramos)", tone: "ok" as const, y: 128 },
        { name: "Plano inclinado", f: "F = P · h / L", tone: "accent" as const, y: 204 },
      ].map((m) => (
        <g key={m.name}>
          <rect x={28} y={m.y} width={424} height={60} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <Badge x={106} y={m.y + 30} text={m.name} tone={m.tone} w={132} />
          <text x={200} y={m.y + 34} fontSize={13} fontWeight={700} fill={TPAL.ink}>
            {m.f}
          </text>
        </g>
      ))}
    </svg>
  );
}

function WorkConservationScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showDist, setShowDist] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conservación del trabajo: menos fuerza significa más recorrido">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Trabajo = Fuerza × distancia" />

      <rect x={28} y={54} width={202} height={192} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
      <Badge x={129} y={76} text="SIN MÁQUINA" tone="warn" w={116} />
      <text x={129} y={128} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.warn}>
        800 N
      </text>
      <text x={129} y={162} textAnchor="middle" fontSize={11} fill={TPAL.ink}>
        {showDist ? "sube 1 m → 800 J" : "mucha fuerza"}
      </text>

      <rect x={250} y={54} width={202} height={192} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={351} y={76} text="CON POLIPASTO (×4)" tone="ok" w={144} />
      <text x={351} y={128} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ok}>
        200 N
      </text>
      <text x={351} y={162} textAnchor="middle" fontSize={11} fill={TPAL.ink}>
        {showDist ? "recoges 4 m → 800 J" : "4× menos fuerza"}
      </text>

      {beat >= 1 && (
        <ToggleChip x={142} y={266} w={196} h={26} label="Ver recorrido y trabajo" active={showDist} color={TPAL.blueprint} ariaLabel="Ver recorrido y trabajo" onClick={() => setShowDist((v) => !v)} />
      )}
    </svg>
  );
}

function AdvantageScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de la ventaja mecánica">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ventaja mecánica (VM)" />
      <rect x={36} y={64} width={408} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={118} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.blueprintDark}>
        VM = Resistencia / Fuerza
      </text>
      <text x={240} y={158} textAnchor="middle" fontSize={12.5} fill={TPAL.ok}>
        Si VM &gt; 1 → reduce el esfuerzo necesario
      </text>
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        El trabajo total nunca baja (sin rozamiento es igual)
      </text>
    </svg>
  );
}

function LiftChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const vm = mechAdvantage(state.machIdx, state.factorIdx);
  const f = simpleForce(state.machIdx, state.factorIdx);
  const ok = f <= 200;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elevar 800 N aplicando 200 N o menos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Elevar 800 N · máx. 200 N" />

      <Badge x={312} y={25} text={`VM = ${vm}`} tone={vm >= 4 ? "ok" : "blue"} w={76} />
      <Badge x={412} y={25} text={`F = ${num(f)} N`} tone={ok ? "ok" : "warn"} w={92} />

      <rect x={28} y={48} width={424} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />

      {/* Representación esquemática */}
      {state.machIdx === 0 && (
        <g>
          <circle cx={240} cy={92} r={22} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
          <line x1={218} y1={92} x2={218} y2={158} stroke={TPAL.ink} strokeWidth={2} />
          <line x1={262} y1={92} x2={262} y2={158} stroke={TPAL.warn} strokeWidth={2} />
          <rect x={198} y={158} width={40} height={32} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} />
          <text x={218} y={178} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.woodStroke}>
            800 N
          </text>
          <text x={312} y={142} fontSize={11} fontWeight={700} fill={TPAL.warn}>
            tiras con 800 N
          </text>
        </g>
      )}
      {state.machIdx === 1 && (
        <g>
          <line x1={164} x2={316} y1={72} y2={72} stroke={TPAL.steelStroke} strokeWidth={4} />
          {Array.from({ length: vm }, (_, k) => {
            const x = 192 + k * (96 / Math.max(1, vm - 1));
            return <line key={k} x1={x} x2={x} y1={74} y2={150} stroke={ok ? TPAL.ok : TPAL.blueprint} strokeWidth={2.2} />;
          })}
          <rect x={184} y={150} width={112} height={36} rx={4} fill={ok ? TPAL.okSoft : TPAL.blueprintSoft} stroke={ok ? TPAL.ok : TPAL.blueprint} strokeWidth={1.6} />
          <text x={240} y={172} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
            {`${vm} tramos · F = ${num(f)} N`}
          </text>
        </g>
      )}
      {state.machIdx === 2 && (
        <g>
          <polygon points={`116,184 ${116 + vm * 54},184 ${116 + vm * 54},${184 - 58}`} fill={ok ? TPAL.okSoft : TPAL.blueprintSoft} stroke={ok ? TPAL.ok : TPAL.blueprint} strokeWidth={2} />
          <text x={240} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={ok ? TPAL.ok : TPAL.ink}>
            {`rampa h = 1 m, L = ${vm} m → F = ${num(f)} N`}
          </text>
        </g>
      )}

      <SvgButton x={32} y={232} w={200} h={30} label={`máquina: ${MACHINES[state.machIdx]}`} aria={`máquina: ${MACHINES[state.machIdx]}`} onPress={() => onSet({ machIdx: (state.machIdx + 1) % MACHINES.length })} color={state.machIdx === 0 ? TPAL.warn : TPAL.blueprint} />
      <SvgButton x={248} y={232} w={200} h={30} label={state.machIdx === 1 ? `tramos: ${vm}` : state.machIdx === 2 ? `largo: ${vm} m` : `factor: 1 (fijo)`} aria={`factor: ${vm}`} onPress={() => onSet({ factorIdx: (state.factorIdx + 1) % FACTORS.length })} color={ok ? TPAL.ok : TPAL.accent} />

      <Badge x={240} y={288} text="Hay varias soluciones válidas (polipasto o rampa)" tone="blue" w={328} />
    </svg>
  );
}

export default function L26MaquinasSimples() {
  const [state, setState] = useNotebookState("tec2-26", INITIAL, validate);
  const result = state.checked ? checkLiftMachine(state.machIdx, state.factorIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Fuerzas y brazos",
      beats: 1,
      tutor: {
        say: ["Palanca, polipasto y plano inclinado reducen la fuerza necesaria a cambio de recorrido."],
        doubts: [{ id: "pol", label: "¿Qué es n en un polipasto?", message: "El número de tramos de cuerda que sostienen la polea móvil y la carga." }],
      },
    },
    {
      title: "¿Se ahorra trabajo?",
      beats: 2,
      tutor: {
        say: ["Nunca se ahorra trabajo: lo que ganas en fuerza lo pagas recogiendo más cuerda o rampa más larga."],
        doubts: [{ id: "j", label: "¿Cómo se mide el trabajo?", message: "W = fuerza × distancia (en julios, J)." }],
      },
    },
    {
      title: "Ventaja mecánica",
      beats: 1,
      tutor: {
        say: ["Si la ventaja mecánica es mayor que 1, la máquina reduce el esfuerzo."],
        doubts: [{ id: "fija", label: "¿Qué VM tiene una polea fija?", message: "VM = 1: solo cambia la dirección en la que tiras." }],
      },
    },
    {
      title: "Sube 800 N con ≤ 200 N",
      done: solved,
      tutor: {
        say: ["Necesitas una ventaja mecánica de al menos 4 con un polipasto o un plano inclinado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Elige polipasto con 4 tramos o plano inclinado con largo 4 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-26" title="Máquinas simples y ventaja mecánica" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reducir el esfuerzo">Fuerzas y brazos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada máquina simple relaciona fuerza y resistencia con una fórmula sencilla.</p>
                </div>
                <div>
                  <FormulasScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuerza vs distancia">¿Se ahorra trabajo?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El trabajo (fuerza × distancia) no disminuye con una máquina simple.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Ver recorrido y trabajo» para comprobarlo.</p>
                  </Reveal>
                </div>
                <div>
                  <WorkConservationScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; VM = R / F">Ventaja mecánica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La ventaja mecánica mide cuántas veces multiplica la máquina tu fuerza.</p>
                  <Note tone="blue">Una polea fija da VM = 1: resulta más cómoda, pero no reduce la fuerza.</Note>
                </div>
                <div>
                  <AdvantageScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sube 800 N con ≤ 200 N</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una carga de 800 N y solo puedes hacer 200 N de fuerza. Configura una máquina simple capaz de subirla.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LiftChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
