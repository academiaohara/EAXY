"use client";

import { EMPTY_PARTS, PART_KEYS, Protoboard, isHole, looseLegs, simulate, type Hole, type Legs, type PartKey, type Parts } from "../interactivos/Protoboard";
import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Display, Led, Res } from "./electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet } from "./hoja";
import { Caption, SpecRow, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 7. Placa de pruebas. */

export type Bench = { parts: Parts; sel: PartKey; pending: Hole | null };

const NAMES: Record<PartKey, string> = { res: "resistencia", led: "LED", w1: "cable verde", w2: "cable morado" };

/** Pulsar un agujero: la primera patilla queda pendiente y la segunda coloca el componente elegido. */
export function pressHole(b: Bench, h: Hole): Bench {
  const taken = PART_KEYS.some((k) => k !== b.sel && b.parts[k]?.includes(h));
  if (taken) return b;
  if (b.pending === h) return { ...b, pending: null };
  if (b.pending === null) return { ...b, parts: { ...b.parts, [b.sel]: null }, pending: h };
  const parts = { ...b.parts, [b.sel]: [b.pending, h] as Legs };
  return { parts, sel: PART_KEYS.find((k) => !parts[k]) ?? b.sel, pending: null };
}

export function checkBoard(p: Parts) {
  const out = simulate(p);
  if (out === "corto") return { ok: false, message: "Cortocircuito: los cables unen el carril positivo con el negativo sin pasar por ningún componente. En la realidad, la pila se calentaría." };
  if (out === "sin-led") return { ok: false, message: "Falta el LED en la placa." };
  if (out === "puenteado") return { ok: false, message: "Las dos patillas del LED están unidas entre sí: la corriente pasa por el metal de la placa y se salta el LED." };
  if (out === "fundido") return { ok: false, message: "El LED queda unido directamente a la pila, sin la resistencia en medio, y se funde." };
  if (out === "invertido") return { ok: false, message: "El LED está al revés: la patilla + debe quedar hacia el carril positivo." };
  if (out === "abierto") {
    const loose = looseLegs(p);
    return { ok: false, message: loose.length ? `La patilla del agujero ${loose[0]} no toca nada. Solo están unidos los cinco agujeros de una misma columna y mitad.` : "La corriente no tiene un camino completo del positivo al negativo que pase por la resistencia y el LED." };
  }
  return { ok: true, message: "El LED luce: la corriente sale del positivo, pasa por la resistencia y el LED, y vuelve al negativo." };
}

type State = Bench & { checked: boolean };
const INITIAL: State = { parts: EMPTY_PARTS, sel: "res", pending: null, checked: false };
const readLegs = (v: unknown): Legs | null => (Array.isArray(v) && v.length === 2 && isHole(v[0]) && isHole(v[1]) && v[0] !== v[1] ? [v[0], v[1]] : null);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = (s.parts ?? {}) as Partial<Record<PartKey, unknown>>;
  return {
    parts: { res: readLegs(p.res), led: readLegs(p.led), w1: readLegs(p.w1), w2: readLegs(p.w2) },
    sel: PART_KEYS.includes(s.sel as PartKey) ? (s.sel as PartKey) : "res",
    pending: isHole(s.pending) ? s.pending : null,
    checked: s.checked === true,
  };
};

/** Montaje correcto que se usa en la explicación. */
const GOOD: Parts = { res: ["+4", "a4"], led: ["c4", "c7"], w1: ["a7", "-7"], w2: null };

function InsideScene({ beat }: { beat: number }) {
  const notes = [
    { t: "agujeros a 2,54 mm", at: 0 },
    { t: "columnas de cinco", at: 1 },
    { t: "carriles enteros", at: 2 },
  ];
  return (
    <Lienzo label="Placa de pruebas con sus uniones internas: columnas de cinco agujeros y dos carriles horizontales">
      {() => (
        <>
          <Protoboard parts={EMPTY_PARTS} strips={beat >= 2 ? "all" : beat >= 1 ? "columns" : "none"} />
          {notes.map((x, k) => (beat >= x.at ? <Badge key={x.t} x={394} y={[234, 128, 50][k]} text={x.t} tone={k === 0 ? "neutral" : k === 1 ? "accent" : "blue"} /> : null))}
          {beat >= 1 && (
            <T x={394} y={184} size={13} bold color={TPAL.muted}>
              el canal separa
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BuildScene({ beat }: { beat: number }) {
  const parts: Parts = { res: GOOD.res, led: beat >= 1 ? GOOD.led : null, w1: beat >= 2 ? GOOD.w1 : null, w2: null };
  return (
    <Lienzo label="Esquema de pila, resistencia y LED junto a su montaje en la placa">
      {() => (
        <>
          <Protoboard parts={parts} led={beat >= 2 ? "on" : "off"} lit={beat === 0 ? "arriba4" : beat === 1 ? "arriba7" : undefined} />
          <Caption x={394} y={42} text="Esquema" anchor="middle" />
          <CurrentFlow points={[[344, 136], [344, 72], [444, 72], [444, 222], [344, 222], [344, 160]]} active={false} />
          <TechBattery x={344} y={148} />
          <Res x={394} y={72} color={beat === 0 ? TPAL.accent : TPAL.ink} />
          <Led x={444} y={148} rot={90} on={beat >= 2} ink={beat === 1 ? TPAL.accent : TPAL.ink} />
          <T x={394} y={102} size={13} bold>
            470 Ω
          </T>
          <T x={376} y={176} size={13} bold anchor="start">
            9 V
          </T>
          {beat >= 2 && <Badge x={394} y={258} text="circuito cerrado" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

const MISTAKES: { parts: Parts; led: "off" | "burnt"; marks: Hole[]; lit?: string; text: string; why: string }[] = [
  { parts: { res: ["+4", "a4"], led: ["c4", "e4"], w1: ["b4", "-7"], w2: null }, led: "off", marks: ["c4", "e4"], lit: "arriba4", text: "LED saltado", why: "misma columna" },
  { parts: { res: ["+4", "a4"], led: ["f4", "f7"], w1: ["j7", "-9"], w2: null }, led: "off", marks: ["a4", "f4"], text: "no llega", why: "canal en medio" },
  { parts: { res: null, led: ["c4", "c7"], w1: ["a7", "-7"], w2: ["+4", "a4"] }, led: "burnt", marks: [], text: "LED fundido", why: "sin resistencia" },
];

function MistakesScene({ beat }: { beat: number }) {
  const m = MISTAKES[Math.min(beat, 2)];
  return (
    <Lienzo label={`Error de montaje: ${m.why}, ${m.text}`}>
      {() => (
        <>
          <Protoboard parts={m.parts} led={m.led} marks={m.marks} lit={m.lit} />
          <T x={394} y={126} size={16} bold>
            {m.why}
          </T>
          <Badge x={394} y={160} text={m.text} tone="warn" />
        </>
      )}
    </Lienzo>
  );
}

function MethodScene({ beat }: { beat: number }) {
  const rows = ["dibujar el esquema", "simular en el ordenador", "montar sin la pila", "revisar y conectar", "medir con el polímetro"];
  const upTo = [1, 2, 3, 4][beat] ?? 4;
  return (
    <Lienzo label="Cinco pasos para montar un circuito, del esquema a la medida">
      {() => (
        <>
          <line x1={48} x2={48} y1={38} y2={282} stroke={TPAL.panelBorder} strokeWidth={4} />
          {rows.map((r, k) => (
            <circle key={r} cx={48} cy={38 + k * 61} r={18} fill="#ffffff" />
          ))}
          {rows.map((r, k) => (
            <g key={r} opacity={k <= upTo ? 1 : 0.15}>
              <circle cx={48} cy={38 + k * 61} r={18} fill={k <= upTo ? TPAL.accentSoft : "#ffffff"} stroke={TPAL.accent} strokeWidth={2} />
              <T x={48} y={44 + k * 61} size={17} bold color={TPAL.accent}>
                {String(k + 1)}
              </T>
              <T x={84} y={44 + k * 61} size={16.5} bold anchor="start">
                {r}
              </T>
            </g>
          ))}
          <g opacity={upTo >= 1 ? 1 : 0.15}>
            <rect x={334} y={26} width={118} height={78} rx={6} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d="M374,104 h38 l6,12 h-50 z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4} />
            <path d="M354,84 V46 H432 V84 H354" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
            <Led x={393} y={46} plain />
          </g>
          <g opacity={upTo >= 4 ? 1 : 0.15}>
            <rect x={346} y={170} width={94} height={122} rx={10} fill="#facc15" stroke={TPAL.ink} strokeWidth={1.8} />
            <Display x={393} y={196} w={74} text="2,0 V" tone="ok" />
            <circle cx={393} cy={246} r={22} fill="#1e293b" />
            <path d="M393,246 L406,232" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />
          </g>
        </>
      )}
    </Lienzo>
  );
}

function BenchScene({ state, onChange }: { state: State; onChange: (b: Bench) => void }) {
  const tested = state.checked;
  const out = simulate(state.parts);
  const used = PART_KEYS.filter((k) => state.parts[k]);
  const swatch: Record<PartKey, string> = { res: "#ecd9b0", led: "#ef4444", w1: "#16a34a", w2: "#7c3aed" };
  const text = { corto: "cortocircuito", "sin-led": "falta el LED", puenteado: "el LED se salta", fundido: "el LED se funde", invertido: "el LED no conduce", abierto: "no hay camino", bien: "el LED luce" }[out];
  const bench: Bench = { parts: state.parts, sel: state.sel, pending: state.pending };
  return (
    <Lienzo label={`Placa de pruebas con ${used.length === 0 ? "ningún componente" : used.map((k) => `${NAMES[k]} en ${state.parts[k]!.join(" y ")}`).join(", ")}`}>
      {() => (
        <>
          <Protoboard parts={state.parts} pending={state.pending} led={!tested ? "off" : out === "bien" ? "on" : out === "fundido" ? "burnt" : "off"} marks={tested && out === "abierto" ? looseLegs(state.parts) : []} onHole={(h) => onChange(pressHole(bench, h))} />
          {tested ? (
            <Badge x={159} y={302} text={text} tone={out === "bien" ? "ok" : "warn"} />
          ) : (
            <T x={159} y={306} size={13} bold color={TPAL.accent}>
              {state.pending ? `${NAMES[state.sel]}; elige el otro agujero` : `${NAMES[state.sel]}; elige un agujero`}
            </T>
          )}

          <Caption x={316} y={36} text="Componentes" />
          {PART_KEYS.map((k, i) => (
            <TrayCard
              key={k}
              x={316}
              y={42 + i * 38}
              w={152}
              h={34}
              title={{ res: "Resistencia", led: "LED rojo", w1: "Cable verde", w2: "Cable morado" }[k]}
              sub={state.parts[k] ? "colocado; pulsa para moverlo" : { res: "470 Ω", led: "primero, la patilla +", w1: "une dos agujeros", w2: "por si hace falta" }[k]}
              swatch={swatch[k]}
              active={state.sel === k}
              label={`componente: ${NAMES[k]}`}
              onPress={() => onChange({ parts: { ...state.parts, [k]: null }, sel: k, pending: null })}
            />
          ))}
          <Caption x={316} y={212} text="Prueba" />
          <SpecRow x={316} y={218} w={152} label="sin corto" value={tested ? (out === "corto" ? "corto" : "bien") : "–"} status={!tested ? "pending" : out === "corto" ? "fail" : "ok"} />
          <SpecRow x={316} y={245} w={152} label="el LED luce" value={tested ? (out === "bien" ? "sí" : "no") : "–"} status={!tested ? "pending" : out === "bien" ? "ok" : "fail"} />
          <T x={392} y={292} size={12.5} color={TPAL.muted}>
            carriles; pila de 9 V
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L26Protoboard() {
  const [state, setState] = useNotebookState("tec3-26", INITIAL, validate);
  const result = state.checked ? checkBoard(state.parts) : null;
  const pages: NotebookPage[] = [
    { title: "Por dentro de la placa", beats: 3, tutor: { say: ["Debajo de los agujeros hay láminas de metal. Dos patillas en la misma lámina quedan unidas sin soldar."] } },
    { title: "Del esquema a la placa", beats: 3, tutor: { say: ["Sigue el esquema con el dedo desde el positivo y ve colocando cada pieza en el mismo orden."] } },
    { title: "Tres errores muy frecuentes", beats: 3, tutor: { say: ["Si algo no luce, comprueba primero en qué columna está cada patilla."] } },
    {
      title: "Antes de conectar la pila",
      beats: 4,
      tutor: { say: ["Un error en el simulador no estropea nada. En la placa puede costar un LED."], doubts: [{ id: "sim", label: "¿Qué simulador uso?", message: "Tinkercad Circuits, por ejemplo, tiene placa de pruebas, resistencias, LED y polímetro." }] },
    },
    {
      title: "Monta el LED en la placa",
      done: result?.ok === true,
      tutor: { say: ["Necesitas un camino completo: positivo, resistencia, LED y negativo."], doubts: [{ id: "pista", label: "Dame una pista", message: "Pon la resistencia del carril + a una columna. En esa misma columna, otra fila, empieza el LED y termina en una columna distinta. Desde ahí, un cable al carril −." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-26" title="Placa de pruebas, montaje y simulación" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; protoboard"
              title="Por dentro de la placa"
              beat={beat}
              steps={[
                <p key="a">Una <strong>placa de pruebas</strong> o protoboard sirve para montar circuitos sin soldar: las patillas se insertan en los agujeros.</p>,
                <p key="b">Los cinco agujeros de cada <strong>columna</strong> están unidos por dentro. El canal central separa las dos mitades.</p>,
                <p key="c">Los <strong>carriles</strong> están unidos a lo largo. En ellos se conecta la pila: uno para el positivo y otro para el negativo.</p>,
              ]}
            >
              <InsideScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; montaje"
              title="Del esquema a la placa"
              beat={beat}
              steps={[
                <p key="a">La resistencia va del carril positivo a la columna 4. Toda esa columna queda unida a ella.</p>,
                <p key="b">El ánodo del LED entra en la misma columna y el cátodo, en la 7.</p>,
                <p key="c">Un cable une la columna 7 con el carril negativo. El camino queda completo y el LED luce.</p>,
              ]}
            >
              <BuildScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; averías"
              title="Tres errores muy frecuentes"
              beat={beat}
              steps={[
                <p key="a">Las dos patillas del LED en la <strong>misma columna</strong>: la corriente pasa por la lámina de metal y no por el LED.</p>,
                <p key="b">Una patilla a cada lado del <strong>canal</strong>: parecen la misma columna, pero no se tocan.</p>,
                <p key="c">Un cable en lugar de la <strong>resistencia</strong>: el LED recibe demasiada corriente y se funde.</p>,
              ]}
            >
              <MistakesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; método"
              title="Antes de conectar la pila"
              beat={beat}
              steps={[
                <p key="a">Primero, el esquema con los valores calculados. Después se prueba en un <strong>simulador</strong>.</p>,
                <p key="b">El montaje se hace siempre <strong>sin alimentación</strong>.</p>,
                <p key="c">Se revisa cada unión y la polaridad de LED, diodos y condensadores. Solo entonces se conecta la pila.</p>,
                <div key="d">
                  <p>Al final se mide con el <strong>polímetro</strong> y se compara con lo calculado.</p>
                  <Note tone="blue">En un LED rojo encendido deben medirse unos 2 V.</Note>
                </div>,
              ]}
            >
              <MethodScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="montar sin soldar"
            title="Monta el LED en la placa"
            lead={<>Coloca la resistencia, el LED y los cables que necesites para que el LED luzca con la pila de los carriles.</>}
            hint="Elige un componente y pulsa los dos agujeros de sus patillas. En el LED, la primera es la positiva. Se ilumina la columna a la que queda unida."
            action="Conectar la pila"
            onCheck={() => setState((s) => ({ ...s, pending: null, checked: true }))}
            result={result}
          >
            <BenchScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
