"use client";

import { GateSymbol, combinations, gateOut } from "../interactivos/Puertas";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { TechLamp } from "../tec1/circuitos";
import { TPAL } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 7. Electrónica digital y álgebra de Boole. */

export const OPTIONS = ["AND", "OR", "NAND", "NOR"] as const;
/** Entradas de la primera puerta; la que falta va directa a la segunda. */
export const FIRST = [
  { name: "B y C", pair: [1, 2], rest: 0 },
  { name: "A y B", pair: [0, 1], rest: 2 },
  { name: "A y C", pair: [0, 2], rest: 1 },
] as const;
export type Pump = { sensor: number; first: number; g1: number; g2: number };
/** Situaciones: [hay agua, bancal 1 seco, bancal 2 seco]. */
export const CASES = combinations(3);
export const wanted = ([water, dry1, dry2]: readonly boolean[]) => water && (dry1 || dry2);
/** Señales A, B y C que llegan al circuito. Los sensores de tierra dan 1 si está seca (0) o si está húmeda (1). */
export const signals = (p: Pump, [water, dry1, dry2]: readonly boolean[]) => (p.sensor === 0 ? [water, dry1, dry2] : [water, !dry1, !dry2]);
export function pumpOut(p: Pump, c: readonly boolean[]) {
  const s = signals(p, c);
  const f = FIRST[p.first];
  return gateOut(OPTIONS[p.g2], gateOut(OPTIONS[p.g1], s[f.pair[0]], s[f.pair[1]]), s[f.rest]);
}
export const failures = (p: Pump) => CASES.filter((c) => pumpOut(p, c) !== wanted(c));

export function checkPump(p: Pump) {
  const bad = failures(p);
  if (bad.length === 0) return { ok: true, message: "La bomba acierta en las ocho situaciones con solo dos puertas." };
  // Se cuenta primero el fallo más grave: la bomba en marcha sin agua.
  const c = bad.find((x) => !x[0]) ?? bad[0];
  const soil = c[1] && c[2] ? "los dos bancales secos" : c[1] ? "el bancal 1 seco" : c[2] ? "el bancal 2 seco" : "los dos bancales húmedos";
  const water = c[0] ? "Con agua en el depósito" : "Con el depósito vacío";
  const what = !c[0] ? "la bomba arranca y se quema" : wanted(c) ? "la bomba no arranca y las plantas se secan" : "la bomba arranca y encharca el huerto";
  return { ok: false, message: `${water} y ${soil}, ${what}. Falla en ${bad.length} de las 8 situaciones.` };
}

type State = Pump & { checked: boolean };
const INITIAL: State = { sensor: 0, first: 1, g1: 0, g2: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sensor: index(s.sensor, 2, 0), first: index(s.first, 3, 1), g1: index(s.g1, 4, 0), g2: index(s.g2, 4, 1), checked: s.checked === true };
};

const ROWS: [number, number, number][] = [
  [0, 0, 0],
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0],
];

function Table({ x, y, beat }: { x: number; y: number; beat: number }) {
  return (
    <g>
      <rect x={x} y={y} width={168} height={176} rx={5} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <path d={`M${x},${y + 36} h168 M${x + 112},${y} v176`} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {["A", "B", "S"].map((h, k) => (
        <T key={h} x={x + 28 + k * 56} y={y + 26} size={20} bold color={k === 2 ? TPAL.ok : TPAL.blueprint}>
          {h}
        </T>
      ))}
      {ROWS.map((r, i) => (
        <g key={i}>
          {beat >= 1 && r[2] === 1 && <rect x={x + 2} y={y + 38 + i * 35} width={164} height={33} rx={3} fill={TPAL.okSoft} />}
          {r.map((v, k) =>
            k === 2 && beat < 1 ? null : (
              <T key={k} x={x + 28 + k * 56} y={y + 62 + i * 35} size={20} bold={k === 2} color={k === 2 && v ? TPAL.ok : TPAL.ink}>
                {String(v)}
              </T>
            ),
          )}
        </g>
      ))}
    </g>
  );
}

function StairScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una escalera con un interruptor abajo y otro arriba" : "La lámpara luce cuando los interruptores están en posiciones distintas"}>
      {() => (
        <>
          <path d="M24,250 H70 V214 H112 V178 H154 V142 H214" fill="none" stroke={TPAL.stoneStroke} strokeWidth={4} strokeLinejoin="round" />
          <TechLamp x={104} y={66} glow={beat >= 1 ? 1 : 0} />
          <path d="M104,30 V53" stroke={TPAL.ink} strokeWidth={2} />
          {(
            [
              [44, 196, "A = 0", false],
              [194, 92, "B = 1", true],
            ] as const
          ).map(([cx, cy, name, up]) => (
            <g key={name}>
              <rect x={cx - 12} y={cy - 17} width={24} height={34} rx={4} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
              <rect x={cx - 7} y={up ? cy - 12 : cy} width={14} height={12} rx={2} fill={up ? TPAL.ok : TPAL.steelDark} />
              <T x={cx} y={cy - 24} size={17} bold color={TPAL.blueprint}>
                {name}
              </T>
            </g>
          ))}
          <Table x={272} y={62} beat={beat} />
        </>
      )}
    </Lienzo>
  );
}

const wire = { fill: "none", stroke: TPAL.ink, strokeWidth: 2, strokeLinejoin: "round" as const };

function SumScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Cada fila con salida 1 es un producto" : "Dos puertas AND con inversores y una OR"}>
      {() => (
        <>
          {[
            { y: 90, name: "fila 0 1", a: true },
            { y: 200, name: "fila 1 0", a: false },
          ].map((r) => (
            <g key={r.y}>
              <path d={`M70,${r.y - 18} H206 M70,${r.y + 18} H206 M242,${r.y} H270`} {...wire} />
              <GateSymbol x={132} y={r.a ? r.y - 18 : r.y + 18} gate="NOT" />
              <GateSymbol x={222} y={r.y} gate="AND" k={1.3} />
              <T x={52} y={r.y - 12} size={20} bold color={TPAL.blueprint}>
                A
              </T>
              <T x={52} y={r.y + 25} size={20} bold color={TPAL.blueprint}>
                B
              </T>
              <T x={214} y={r.y + 48} size={17} bold color={TPAL.ok}>
                {r.name}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d="M270,90 H300 V133 H342 M270,200 H300 V157 H342 M380,145 H420" {...wire} />
              <GateSymbol x={356} y={145} gate="OR" k={1.3} />
              <T x={436} y={152} size={22} bold color={TPAL.ok}>
                S
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SimpleScene({ beat }: { beat: number }) {
  const row = (y: number, right: boolean) => (
    <g>
      <T x={40} y={y - 6} size={20} bold color={TPAL.blueprint}>
        A
      </T>
      <T x={40} y={y + 25} size={20} bold color={TPAL.blueprint}>
        B
      </T>
      {right ? (
        <g>
          <path d={`M56,${y - 12} H130 M56,${y + 18} H130 M166,${y + 3} H230`} {...wire} />
          <GateSymbol x={92} y={y - 12} gate="NOT" />
          <GateSymbol x={92} y={y + 18} gate="NOT" />
          <GateSymbol x={150} y={y + 3} gate="NAND" k={1.3} />
        </g>
      ) : (
        <g>
          <path d={`M56,${y - 9} H134 M56,${y + 15} H134 M170,${y + 3} H230`} {...wire} />
          <GateSymbol x={146} y={y + 3} gate="OR" k={1.3} />
        </g>
      )}
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Un circuito con cuatro puertas equivale a un simple cable" : "Una NAND con las entradas invertidas equivale a una OR"}>
      {() =>
        beat === 0 ? (
          <g>
            <path d="M50,78 H146 M50,108 H146 M50,188 H146 M50,218 H146 M182,93 H210 V136 H236 M182,203 H210 V160 H236 M270,148 H300" {...wire} />
            <GateSymbol x={160} y={93} gate="AND" k={1.2} />
            <GateSymbol x={160} y={203} gate="AND" k={1.2} />
            <GateSymbol x={100} y={218} gate="NOT" />
            <GateSymbol x={248} y={148} gate="OR" k={1.2} />
            {[84, 194].map((y) => (
              <T key={y} x={34} y={y} size={20} bold color={TPAL.blueprint}>
                A
              </T>
            ))}
            {[115, 225].map((y) => (
              <T key={y} x={34} y={y} size={20} bold color={TPAL.blueprint}>
                B
              </T>
            ))}
            <T x={322} y={157} size={28} bold color={TPAL.ok}>
              =
            </T>
            <path d="M368,148 H436" stroke={TPAL.ok} strokeWidth={4} strokeLinecap="round" />
            <T x={354} y={155} size={20} bold color={TPAL.blueprint}>
              A
            </T>
            <T x={452} y={155} size={20} bold color={TPAL.ok}>
              S
            </T>
          </g>
        ) : (
          <g>
            {row(90, true)}
            {row(220, false)}
            <T x={314} y={164} size={28} bold color={TPAL.ok}>
              iguales
            </T>
            <path d="M246,93 H262 V223 H246" fill="none" stroke={TPAL.ok} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        )
      }
    </Lienzo>
  );
}

function PumpScene({ state, onChange }: { state: State; onChange: (p: Pump) => void }) {
  const p: Pump = { sensor: state.sensor, first: state.first, g1: state.g1, g2: state.g2 };
  const tested = state.checked;
  const f = FIRST[p.first];
  const names = ["A", "B", "C"];
  const bad = failures(p).length;
  const dot = (x: number, y: number, on: boolean, color: string) => <circle cx={x} cy={y} r={5.4} fill={on ? color : "#ffffff"} stroke={color} strokeWidth={1.6} />;
  return (
    <Lienzo label={`Circuito de riego: ${f.name} entran en una ${OPTIONS[p.g1]} y ${names[f.rest]}, en una ${OPTIONS[p.g2]}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Bomba de riego" />
          <path d="M44,46 H86 M44,68 H86 M116,57 H142 V66 H166 M44,98 H142 V84 H166 M200,75 H222" {...wire} />
          <GateSymbol x={100} y={57} gate={OPTIONS[p.g1]} />
          <GateSymbol x={182} y={75} gate={OPTIONS[p.g2]} />
          {[f.pair[0], f.pair[1], f.rest].map((s, k) => (
            <T key={k} x={32} y={[51, 74, 103][k]} size={16} bold color={TPAL.blueprint}>
              {names[s]}
            </T>
          ))}
          <T x={232} y={81} size={16} bold color={TPAL.ok}>
            S
          </T>

          <rect x={12} y={118} width={230} height={194} rx={5} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          {["agua", "1 seco", "2 seco", "debe", "hace"].map((h, k) => (
            <T key={h} x={[34, 78, 122, 172, 218][k]} y={133} size={11.5} bold color={k === 3 ? TPAL.ok : TPAL.muted}>
              {h}
            </T>
          ))}
          <path d="M147,118 V312 M12,140 H242" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          {CASES.map((c, i) => {
            const y = 152 + i * 21;
            const got = pumpOut(p, c);
            const good = got === wanted(c);
            return (
              <g key={i}>
                {tested && !good && <rect x={14} y={y - 10} width={226} height={20} rx={3} fill={TPAL.warnSoft} />}
                {c.map((v, k) => (
                  <g key={k}>{dot([34, 78, 122][k], y, v, TPAL.blueprint)}</g>
                ))}
                {dot(172, y, wanted(c), TPAL.ok)}
                {tested ? (
                  dot(218, y, got, good ? TPAL.ok : TPAL.warn)
                ) : (
                  <T x={218} y={y + 4} size={12} color={TPAL.muted}>
                    ?
                  </T>
                )}
              </g>
            );
          })}

          <Fila y={20} title="Los sensores de tierra dan 1" options={["si está seca", "si está húmeda"]} active={p.sensor} name="sensor" onPick={(sensor) => onChange({ ...p, sensor })} />
          <Fila y={66} title="Entran en la 1.ª puerta" options={FIRST.map((x) => x.name)} active={p.first} name="primera puerta" onPick={(first) => onChange({ ...p, first })} />
          <Fila y={112} title="1.ª puerta" options={OPTIONS} active={p.g1} name="puerta 1" onPick={(g1) => onChange({ ...p, g1 })} />
          <Fila y={158} title="2.ª puerta" options={OPTIONS} active={p.g2} name="puerta 2" onPick={(g2) => onChange({ ...p, g2 })} />
          <SpecRow x={256} y={208} w={208} label="situaciones correctas" value={tested ? `${8 - bad} de 8` : "sin probar"} status={mark(tested, bad === 0)} />
          <T x={258} y={252} size={13} anchor="start" color={TPAL.muted}>
            A: agua en el depósito
          </T>
          <T x={258} y={270} size={13} anchor="start" color={TPAL.muted}>
            B: tierra del bancal 1
          </T>
          <T x={258} y={288} size={13} anchor="start" color={TPAL.muted}>
            C: tierra del bancal 2
          </T>
          <T x={258} y={308} size={12} anchor="start" color={TPAL.muted}>
            punto lleno, sí; punto vacío, no
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L27Boole() {
  const [state, setState] = useNotebookState("tec4-27", INITIAL, validate);
  const result = state.checked ? checkPump(state) : null;
  const pages: NotebookPage[] = [
    { title: "Del problema a la tabla", beats: 2, tutor: { say: ["Con dos entradas hay cuatro filas; con tres, ocho. Cada entrada nueva las duplica."] } },
    { title: "De la tabla a las puertas", beats: 2, tutor: { say: ["Solo cuentan las filas con un 1 en la salida."], doubts: [{ id: "raya", label: "¿Qué significa la raya?", message: "La negación. Si A vale 0, A con raya encima vale 1. La hace una puerta NOT." }] } },
    { title: "Simplificar ahorra puertas", beats: 2, tutor: { say: ["Si el resultado no depende de B, B sobra en el circuito."], doubts: [{ id: "nand", label: "¿Por qué se usa tanto la NAND?", message: "Porque con puertas NAND se puede construir cualquier otra. Un solo modelo de chip sirve para todo el circuito." }] } },
    { title: "Riega con dos puertas", done: result?.ok === true, tutor: { say: ["Escribe con palabras cuándo debe arrancar la bomba: las palabras «y» y «o» ya son puertas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hay agua, y además está seco el bancal 1 o el bancal 2. La parte de los bancales va en la primera puerta." }] } },
  ];
  return (
    <Notebook lessonId="tec4-27" title="Electrónica digital y álgebra de Boole" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tabla de verdad"
              title="Del problema a la tabla"
              beat={beat}
              steps={[
                <p key="a">La luz de una escalera tiene dos interruptores, A y B. En electrónica digital, cada uno vale <strong>0</strong> o <strong>1</strong>.</p>,
                <div key="b">
                  <p>La luz, S, se enciende cuando están en posiciones distintas. La <strong>tabla de verdad</strong> recoge todos los casos.</p>
                  <Note tone="blue">Con <em>n</em> entradas hay 2<sup>n</sup> filas.</Note>
                </div>,
              ]}
            >
              <StairScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; función lógica"
              title="De la tabla a las puertas"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Cada fila con salida 1 se escribe como un producto. La entrada que vale 0 lleva una raya encima:</p>
                  <Formula tex={String.raw`\overline{A} \cdot B \qquad A \cdot \overline{B}`} />
                </div>,
                <div key="b">
                  <p>La luz se enciende en una fila o en la otra. Los productos se suman:</p>
                  <Formula tex={String.raw`S = \overline{A} \cdot B + A \cdot \overline{B}`} />
                  <p>El punto es una puerta AND; el signo más, una OR; la raya, una NOT.</p>
                </div>,
              ]}
            >
              <SumScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; álgebra de Boole"
              title="Simplificar ahorra puertas"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Se puede sacar factor común. Como B o su contraria siempre vale 1:</p>
                  <Formula tex={String.raw`A \cdot B + A \cdot \overline{B} = A \cdot (B + \overline{B}) = A`} />
                  <p>Cuatro puertas se cambian por un cable.</p>
                </div>,
                <div key="b">
                  <p>También hay circuitos distintos que hacen lo mismo. Una NAND con las entradas invertidas equivale a una OR:</p>
                  <Formula tex={String.raw`\overline{\overline{A} \cdot \overline{B}} = A + B`} />
                </div>,
              ]}
            >
              <SimpleScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un riego automático"
            title="Riega con dos puertas"
            lead={<>La bomba arranca si hay agua en el depósito y está seco al menos un bancal. Solo tienes dos puertas lógicas.</>}
            hint="Elige los sensores, las conexiones y las puertas. La prueba recorre las ocho situaciones."
            action="Probar las 8 situaciones"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PumpScene state={state} onChange={(p) => setState({ ...p, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
