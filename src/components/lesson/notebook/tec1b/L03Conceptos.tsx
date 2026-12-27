"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";

/** Tecnología e Ingeniería I · 01 Proyectos · 3. Diseño conceptual y generación de ideas. */

export const HOLD = [
  { name: "a mano", cost: 0 },
  { name: "ventosa", cost: 3 },
  { name: "mordaza", cost: 9 },
] as const;
export const TURN = [
  { name: "mango 8 cm", cost: 2, arm: 0.08 },
  { name: "mango 20 cm", cost: 4, arm: 0.2 },
  { name: "motor", cost: 14, arm: 0 },
] as const;
export const GRIP = [
  { name: "goma", cost: 1 },
  { name: "cono", cost: 3 },
  { name: "correa", cost: 4 },
] as const;
/** Par que hace falta para abrir el bote (N·m). */
export const TORQUE = 4;
export const LIMIT = { force: 30, cost: 18 } as const;
export type Concept = { hold: number; turn: number; grip: number };
export const costOf = (c: Concept) => HOLD[c.hold].cost + TURN[c.turn].cost + GRIP[c.grip].cost;
/** Fuerza en el extremo del mango (N); el motor no pide fuerza. */
export const pushOf = (c: Concept) => (TURN[c.turn].arm ? TORQUE / TURN[c.turn].arm : 0);

export function checkConcept(c: Concept) {
  if (c.hold === 0) return { ok: false, message: "Al girar la tapa, el bote gira también. Sujetarlo con la otra mano pide unos 100 N." };
  if (pushOf(c) > LIMIT.force) return { ok: false, message: `Con un mango de 8 cm hay que empujar con ${n(pushOf(c))} N. Esta persona llega a 30 N.` };
  if (c.grip === 0) return { ok: false, message: "La goma solo agarra si la aprietas con la mano, y eso es lo que esta persona no puede hacer." };
  if (c.grip === 1) return { ok: false, message: "El cono agarra tapas de hasta 60 mm. Las de los botes grandes miden 85 mm." };
  if (costOf(c) > LIMIT.cost) return { ok: false, message: `Funciona, pero cuesta ${costOf(c)} € y el límite es ${LIMIT.cost} €.` };
  return { ok: true, message: `El bote no gira, basta empujar con ${n(pushOf(c))} N y la correa se adapta a todas las tapas. Cuesta ${costOf(c)} €.` };
}

type State = Concept & { checked: boolean };
const INITIAL: State = { hold: 0, turn: 0, grip: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { hold: index(s.hold, 3, 0), turn: index(s.turn, 3, 0), grip: index(s.grip, 3, 0), checked: s.checked === true };
};

function DiamondScene({ beat }: { beat: number }) {
  const ideas = [
    [130, 160], [170, 122], [170, 198], [212, 92], [212, 160], [212, 228],
  ];
  return (
    <Lienzo label={beat === 0 ? "Fase de abrir: muchas ideas" : "Fase de cerrar: comparar hasta elegir una"}>
      {() => (
        <>
          <path d="M60,160 L240,54 V266 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
          {ideas.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.2} />
          ))}
          <T x={130} y={42} size={18} bold color={TPAL.blueprint}>
            abrir
          </T>
          <T x={130} y={294} size={16} bold>
            sin juzgar
          </T>
          {beat >= 1 && (
            <g>
              <path d="M248,54 L428,160 L248,266 Z" fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} strokeLinejoin="round" />
              {[[274, 110], [274, 210], [318, 160]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.2} />
              ))}
              <circle cx={394} cy={160} r={11} fill={TPAL.ok} />
              <T x={352} y={42} size={18} bold color={TPAL.accent}>
                cerrar
              </T>
              <T x={352} y={294} size={16} bold>
                con criterios
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Tapa vista desde arriba con la fuerza que la hace girar. */
function LeverScene({ beat }: { beat: number }) {
  const cx = 130;
  const cy = 176;
  const end = beat === 0 ? cx + 54 : cx + 270;
  return (
    <Lienzo label={beat === 0 ? "Tapa girada con la mano a 4 cm del centro: 100 N" : "La misma tapa con un mango de 20 cm: 20 N"}>
      {() => (
        <>
          <circle cx={cx} cy={cy} r={54} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.6} />
          <circle cx={cx} cy={cy} r={43} fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} />
          {beat >= 1 && <rect x={cx - 8} y={cy - 8} width={286} height={16} rx={8} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />}
          <circle cx={cx} cy={cy} r={4} fill={TPAL.ink} />
          <ForceArrow x1={end} y1={cy - (beat === 0 ? 128 : 62)} x2={end} y2={cy - 10} color={TPAL.warn} width={4} />
          <T x={end} y={cy - (beat === 0 ? 138 : 72)} size={20} bold color={TPAL.warn}>
            {beat === 0 ? "100 N" : "20 N"}
          </T>
          <DimLine x1={cx} y1={cy + 62} x2={end} y2={cy + 62} offset={16} label={beat === 0 ? "4 cm" : "20 cm"} />
        </>
      )}
    </Lienzo>
  );
}

function BoxScene({ beat }: { beat: number }) {
  const rows = [
    ["sujetar el bote", HOLD.map((h) => h.name), 1],
    ["girar la tapa", TURN.map((h) => h.name), 2],
    ["agarrar la tapa", GRIP.map((h) => h.name), 0],
  ] as const;
  const cell = (k: number) => 184 + k * 98;
  return (
    <Lienzo label={beat === 0 ? "Tabla de funciones y maneras de resolverlas" : "Un concepto une una casilla de cada fila"}>
      {() => (
        <>
          <T x={86} y={36} size={16} bold color={TPAL.blueprint}>
            función
          </T>
          <T x={cell(1) + 1} y={36} size={16} bold color={TPAL.blueprint}>
            maneras de hacerla
          </T>
          {rows.map(([name, opts, pick], r) => (
            <g key={name}>
              <T x={128} y={86 + r * 78} size={16.5} bold anchor="end">
                {name}
              </T>
              {opts.map((o, k) => (
                <g key={o}>
                  <rect x={cell(k) - 46} y={56 + r * 78} width={92} height={48} rx={7} fill={beat >= 1 && k === pick ? TPAL.okSoft : "#ffffff"} stroke={beat >= 1 && k === pick ? TPAL.ok : TPAL.steelDark} strokeWidth={beat >= 1 && k === pick ? 2.6 : 1.6} />
                  <T x={cell(k)} y={85 + r * 78} size={14} bold>
                    {o}
                  </T>
                </g>
              ))}
            </g>
          ))}
          {beat >= 1 && (
            <g stroke={TPAL.ok} strokeWidth={3} strokeLinecap="round">
              <path d={`M${cell(1) + 12},106 L${cell(2) - 12},132`} />
              <path d={`M${cell(2) - 24},184 L${cell(0) + 24},210`} />
            </g>
          )}
          <T x={284} y={302} size={17} bold color={beat >= 1 ? TPAL.ok : TPAL.muted}>
            {beat >= 1 ? "un concepto entre 27" : "tres filas con tres opciones"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function JarScene({ state, onChange }: { state: State; onChange: (c: Concept) => void }) {
  const { checked } = state;
  const c: Concept = { hold: state.hold, turn: state.turn, grip: state.grip };
  const ok = checked && checkConcept(c).ok;
  const cx = 86;
  const arm = TURN[c.turn].arm * 640;
  return (
    <Lienzo label={`Abrebotes: sujeta ${HOLD[c.hold].name}, gira con ${TURN[c.turn].name}, agarra con ${GRIP[c.grip].name}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El abrebotes" />
          <path d="M8,254 H238" stroke={TPAL.woodStroke} strokeWidth={5} />
          <rect x={cx - 7} y={78} width={14} height={30} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <path d={`M${cx - 38},128 C${cx - 50},140 ${cx - 50},146 ${cx - 50},158 V232 a10,10 0 0 0 10,10 H${cx + 40} a10,10 0 0 0 10,-10 V158 C${cx + 50},146 ${cx + 50},140 ${cx + 38},128 Z`} fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <rect x={cx - 42} y={106} width={84} height={22} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          {c.hold === 1 && <path d={`M${cx - 44},252 C${cx - 30},240 ${cx + 30},240 ${cx + 44},252 Z`} fill={TPAL.warn} stroke={TPAL.ink} strokeWidth={1.6} />}
          {c.hold === 2 && (
            <g fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8}>
              <rect x={cx - 66} y={184} width={15} height={68} rx={2} />
              <rect x={cx + 51} y={184} width={15} height={68} rx={2} />
              <rect x={cx - 66} y={243} width={132} height={9} />
            </g>
          )}
          {c.grip === 0 && <rect x={cx - 45} y={102} width={90} height={24} rx={5} fill={TPAL.warn} fillOpacity={0.55} stroke={TPAL.warn} strokeWidth={2} />}
          {c.grip === 1 && <path d={`M${cx - 58},120 L${cx - 26},86 H${cx + 26} L${cx + 58},120 Z`} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />}
          {c.grip === 2 && <path d={`M${cx - 45},112 H${cx + 45} V122 H${cx - 45} Z`} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2.4} />}
          {c.turn === 2 ? (
            <g>
              <rect x={cx - 30} y={44} width={60} height={42} rx={6} fill={TPAL.blueprint} stroke={TPAL.blueprintDark} strokeWidth={2} />
              <circle cx={cx} cy={65} r={8} fill="#bbf7d0" stroke={TPAL.ink} strokeWidth={1.6} />
            </g>
          ) : (
            <g>
              <rect x={cx - 8} y={72} width={q(arm + 14)} height={13} rx={6} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
              <ForceArrow x1={cx + arm} y1={42} x2={cx + arm} y2={70} color={TPAL.warn} width={2.8} />
            </g>
          )}
          {checked && <Badge x={123} y={290} text={ok ? "se abre sin esfuerzo" : "no le sirve"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Sujetar el bote" name="sujetar" options={HOLD.map((h) => h.name)} active={c.hold} onPick={(hold) => onChange({ ...c, hold })} />
          <Fila y={74} title="Girar la tapa" name="girar" options={TURN.map((h) => h.name)} active={c.turn} onPick={(turn) => onChange({ ...c, turn })} />
          <Fila y={122} title="Agarrar la tapa" name="agarrar" options={GRIP.map((h) => h.name)} active={c.grip} onPick={(grip) => onChange({ ...c, grip })} />
          <Caption x={256} y={176} text="Prueba con la usuaria" />
          <SpecRow x={256} y={184} w={206} label="el bote no gira" value={checked ? (c.hold ? "quieto" : "gira") : "sin probar"} status={mark(checked, c.hold > 0)} />
          <SpecRow x={256} y={211} w={206} label="empuja hasta 30 N" value={checked ? `${n(pushOf(c))} N` : "sin probar"} status={mark(checked, pushOf(c) <= LIMIT.force)} />
          <SpecRow x={256} y={238} w={206} label="tapas de 30 a 85 mm" value={checked ? ["resbala", "hasta 60", "todas"][c.grip] : "sin probar"} status={mark(checked, c.grip === 2)} />
          <SpecRow x={256} y={265} w={206} label="hasta 18 €" value={checked ? `${costOf(c)} €` : "sin probar"} status={mark(checked, costOf(c) <= LIMIT.cost)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L03Conceptos() {
  const [state, setState] = useNotebookState("tec1b-03", INITIAL, validate);
  const result = state.checked ? checkConcept(state) : null;
  const pages: NotebookPage[] = [
    { title: "Abrir y cerrar", beats: 2, tutor: { say: ["Si criticas cada idea en cuanto aparece, dejarás de proponer."], doubts: [{ id: "tec", label: "¿Cómo se generan ideas?", message: "Con una lluvia de ideas, con bocetos rápidos o buscando cómo lo resuelve la naturaleza. También ayuda preguntarse qué se puede sustituir, combinar o eliminar." }] } },
    { title: "Pensar en quien lo usa", beats: 2, tutor: { say: ["El par es el mismo en los dos dibujos. Solo cambia la distancia."] } },
    { title: "La caja morfológica", beats: 2, tutor: { say: ["Cada fila es algo que el producto tiene que hacer, no una pieza."] } },
    { title: "Combina un abrebotes", done: result?.ok === true, tutor: { say: ["La fuerza en el mango es el par dividido entre la distancia, en metros."], doubts: [{ id: "pista", label: "Dame una pista", message: "Descarta en cada fila lo que exige fuerza en la mano. Después mira el precio de lo que queda." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-03" title="Diseño conceptual" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; generar ideas"
              title="Abrir y cerrar"
              beat={beat}
              steps={[
                <p key="a">Primero se <strong>abre</strong>: se proponen muchas ideas distintas y no se juzga ninguna. Es el pensamiento divergente.</p>,
                <p key="b">Después se <strong>cierra</strong>: se comparan con criterios, se combinan y se elige. Es el pensamiento convergente.</p>,
              ]}
            >
              <DiamondScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; diseño centrado en el usuario"
              title="Pensar en quien lo usa"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Abrir un bote pide un par de 4&nbsp;N·m. Una persona con artritis no puede hacer 100&nbsp;N con la mano.</p>
                  <Formula tex={String.raw`F = \frac{M}{d} = \frac{4}{0{,}04} = 100\ \text{N}`} />
                </div>,
                <div key="b">
                  <p>Con más distancia hace falta menos fuerza.</p>
                  <Formula tex={String.raw`F = \frac{4}{0{,}20} = 20\ \text{N}`} />
                </div>,
              ]}
            >
              <LeverScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; combinar soluciones"
              title="La caja morfológica"
              beat={beat}
              steps={[
                <p key="a">Se escribe en cada fila una <strong>función</strong> del producto y, a su lado, varias maneras de resolverla.</p>,
                <div key="b">
                  <p>Un <strong>concepto</strong> toma una casilla de cada fila.</p>
                  <Formula tex={String.raw`3 \cdot 3 \cdot 3 = 27\ \text{conceptos}`} />
                  <Note tone="blue">Después se descartan los que no cumplen los requisitos.</Note>
                </div>,
              ]}
            >
              <BoxScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un abrebotes accesible"
            title="Combina un abrebotes"
            lead={<>Es para una persona con artritis que puede empujar con 30&nbsp;N, pero no apretar con la mano. Abrir el bote pide 4&nbsp;N·m.</>}
            hint="Elige cómo se hace cada función. Tiene que servir para tapas de 30 a 85 mm y costar 18 € como máximo."
            action="Probar con la usuaria"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <JarScene state={state} onChange={(c) => setState({ ...c, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
