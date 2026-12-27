"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { TruthTable } from "../tec3/control";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 7. Lógica de control y automatismos. */

export type Wiring = { inv: number; one: number; two: number };
/** A: asiento ocupado; C: cuchilla girando; F: freno puesto. */
export type Mower = readonly [a: boolean, c: boolean, f: boolean];
export const ROWS: Mower[] = Array.from({ length: 8 }, (_, k) => [(k & 4) > 0, (k & 2) > 0, (k & 1) > 0] as const);
export const wanted = ([a, c, f]: Mower) => a || (!c && f);
/** Puertas: 0 es Y; 1 es O. `inv` 1 invierte la entrada de la cuchilla. */
export function motor(w: Wiring, [a, c, f]: Mower) {
  const blade = w.inv ? !c : c;
  const inner = w.one ? blade || f : blade && f;
  return w.two ? a || inner : a && inner;
}

export function checkWiring(w: Wiring) {
  const wrong = ROWS.filter((r) => motor(w, r) !== wanted(r));
  const danger = wrong.find((r) => !r[0] && r[1] && motor(w, r));
  if (danger) return { ok: false, message: `Peligro: sin nadie en el asiento y con la cuchilla girando, el motor sigue en marcha${danger[2] ? " aunque el freno esté puesto" : ""}. Mira cómo entra la cuchilla.` };
  if (wrong.some((r) => r[0])) return { ok: false, message: "Con el conductor sentado, el motor se para en algunos casos. Sentado tiene que bastar: es una cosa o la otra." };
  if (wrong.some((r) => motor(w, r))) return { ok: false, message: "Sin conductor y sin freno el motor sigue en marcha, y el cortacésped puede echar a rodar. Hacen falta la cuchilla parada y el freno, los dos." };
  if (wrong.length) return { ok: false, message: "Con la cuchilla parada y el freno puesto se puede bajar sin que se pare el motor. Tu circuito lo apaga." };
  return { ok: true, message: "Las ocho filas coinciden: el motor funciona con alguien sentado o, si no hay nadie, con la cuchilla parada y el freno puesto." };
}

type State = Wiring & { checked: boolean };
const INITIAL: State = { inv: 0, one: 1, two: 0, checked: false };

function GatesScene({ beat }: { beat: number }) {
  const rows = [
    ["Y", "S = A · B", "las dos a la vez", "blue"],
    ["O", "S = A + B", "al menos una", "accent"],
    ["NO", "S = A", "lo contrario", "warn"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "La puerta Y necesita las dos entradas" : "Las puertas Y, O y NO"}>
      {() =>
        rows.slice(0, beat === 0 ? 1 : 3).map(([t, f, d, tone], k) => (
          <g key={t}>
            {k < 2 ? <Via points={[[30, 58 + k * 90], [76, 58 + k * 90]]} /> : <Via points={[[30, 70 + k * 90], [76, 70 + k * 90]]} />}
            {k < 2 && <Via points={[[30, 82 + k * 90], [76, 82 + k * 90]]} />}
            <Caja x={82} y={40 + k * 90} w={78} h={60} text={t} tone={tone} size={26} />
            <Via points={[[164, 70 + k * 90], [206, 70 + k * 90]]} />
            <T x={224} y={77 + k * 90} size={21} bold anchor="start">
              {f}
            </T>
            {t === "NO" && <path d="M262,239 h12" stroke={TPAL.ink} strokeWidth={2} strokeLinecap="round" />}
            <T x={336} y={77 + k * 90} size={18.5} anchor="start" color={TPAL.muted}>
              {d}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function TableScene({ beat }: { beat: number }) {
  const press = [
    [false, false],
    [false, true],
    [true, false],
    [true, true],
  ].map((b) => ({ bits: b, want: b[0] && b[1] }));
  const alarm = ROWS.map((r) => ({ bits: [...r], want: r[0] && (r[1] || r[2]) }));
  return (
    <Lienzo label={beat === 0 ? "Tabla de una prensa con dos pulsadores" : "Tabla de una alarma con tres entradas"}>
      {() => (
        <>
          <T x={350} y={76} size={22} bold color={TPAL.accent}>
            {beat === 0 ? "prensa" : "alarma"}
          </T>
          {(beat === 0 ? ["A: mano izquierda", "B: mano derecha", "S: baja la prensa"] : ["A: está armada", "P: puerta abierta", "V: ventana abierta", "S: suena"]).map((s, k) => (
            <T key={s} x={270} y={116 + k * 32} size={19} anchor="start">
              {s}
            </T>
          ))}
          {beat === 0 ? <TruthTable x={30} y={52} w={210} rowH={40} heads={["A", "B"]} rows={press} /> : <TruthTable x={30} y={22} w={210} rowH={30} heads={["A", "P", "V"]} rows={alarm} />}
        </>
      )}
    </Lienzo>
  );
}

function TimerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Sin temporizador la luz se apaga al soltar el pulsador" : "Con temporizador la luz sigue encendida un minuto"}>
      {() => (
        <g pointerEvents="none">
          <T x={104} y={96} size={19} bold color={TPAL.blueprint} anchor="end">
            pulsador
          </T>
          <T x={104} y={196} size={19} bold color={TPAL.warn} anchor="end">
            luz
          </T>
          <path d="M118,112 H168 V68 H198 V112 H452" fill="none" stroke={TPAL.blueprint} strokeWidth={3.2} />
          {beat === 0 ? (
            <path d="M118,212 H168 V168 H198 V212 H452" fill="none" stroke={TPAL.warn} strokeWidth={3.2} />
          ) : (
            <g>
              <path d="M168,212 V168 H398 V212 Z" fill="#fef3c7" />
              <path d="M118,212 H168 V168 H398 V212 H452" fill="none" stroke={TPAL.warn} strokeWidth={3.2} />
              <path d="M198,240 H398 M198,232 v16 M398,232 v16" stroke={TPAL.accent} strokeWidth={2.4} />
              <T x={298} y={270} size={20} bold color={TPAL.accent}>
                1 minuto
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

const GATE = ["Y", "O"] as const;

function MowerScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { inv, one, two, checked } = state;
  const ok = checkWiring(state).ok;
  const box = (x: number, y: number, k: number, label: string, onPress: () => void) => (
    <Press label={`${label}: ${GATE[k]}`} onPress={onPress}>
      <rect x={x} y={y} width={52} height={56} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
      <T x={x + 26} y={y + 36} size={22} bold color={TPAL.accent}>
        {GATE[k]}
      </T>
    </Press>
  );
  return (
    <Lienzo label={`Cuchilla ${inv ? "invertida" : "directa"}, puerta ${GATE[one]} con el freno y puerta ${GATE[two]} con el asiento`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Motor de un cortacésped" />
          {[
            ["A", "alguien sentado", 62],
            ["C", "cuchilla girando", 142],
            ["F", "freno puesto", 206],
          ].map(([k, t, y]) => (
            <g key={k}>
              <T x={12} y={Number(y) + 6} size={19} bold color={TPAL.blueprint} anchor="start">
                {String(k)}
              </T>
              <T x={12} y={k === "C" ? 114 : Number(y) + 24} size={13.5} color={TPAL.muted} anchor="start">
                {String(t)}
              </T>
            </g>
          ))}
          <g pointerEvents="none" fill="none" stroke={TPAL.ink} strokeWidth={2.2}>
            <path d="M30,62 H204" />
            <path d="M30,142 H112" />
            <path d="M30,206 H96 V182 H112" />
            <path d="M164,162 H184 V94 H204" />
          </g>
          <Via points={[[256, 78], [280, 78]]} />
          <Press label={`cuchilla: ${inv ? "invertida" : "directa"}`} onPress={() => change({ inv: inv ? 0 : 1 })} pressed={inv === 1}>
            <rect x={46} y={122} width={46} height={38} rx={8} fill={inv ? TPAL.warnSoft : "#ffffff"} stroke={inv ? TPAL.warn : TPAL.steelDark} strokeWidth={2} strokeDasharray={inv ? undefined : "4 4"} />
            <T x={69} y={148} size={17} bold color={inv ? TPAL.warn : TPAL.muted}>
              {inv ? "NO" : "–"}
            </T>
          </Press>
          {box(112, 134, one, "primera puerta", () => change({ one: one ? 0 : 1 }))}
          {box(204, 50, two, "segunda puerta", () => change({ two: two ? 0 : 1 }))}
          <T x={236} y={132} size={15} bold color={TPAL.ok}>
            S: motor
          </T>
          <T x={132} y={262} size={14} color={TPAL.muted}>
            toca una pieza para cambiarla
          </T>
          <TruthTable x={300} y={24} w={170} rowH={25} heads={["A", "C", "F"]} rows={ROWS.map((r) => ({ bits: [...r], want: wanted(r), got: checked ? motor(state, r) : undefined }))} got="tuyo" />
          <T x={385} y={268} size={14} color={TPAL.muted}>
            S: lo que se pide
          </T>
          {checked && <Badge x={132} y={292} text={ok ? "circuito seguro" : "hay filas que fallan"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "puertas",
    title: "Y, O, NO",
    say: "Los signos de multiplicar y sumar son los de la lógica: aquí 1 + 1 también vale 1.",
    doubt: ["¿Se llaman así en los esquemas?", "En inglés: AND, OR y NOT. Es la misma idea."],
    steps: [
      <p key="a">La puerta <strong>Y</strong> solo da 1 si todas sus entradas valen&nbsp;1.</p>,
      <p key="b">A la puerta <strong>O</strong> le basta una. La puerta <strong>NO</strong> da la vuelta a su entrada.</p>,
    ],
    scene: (beat) => <GatesScene beat={beat} />,
  },
  {
    eyebrow: "tabla de verdad",
    title: "Todos los casos posibles",
    say: "La tabla obliga a pensar también en los casos raros.",
    steps: [
      <div key="a">
        <p>La <strong>tabla de verdad</strong> recorre todas las combinaciones. Esta prensa solo baja con las dos manos fuera de ella.</p>
        <Formula tex={String.raw`S = A \cdot B`} />
      </div>,
      <div key="b">
        <p>Cada entrada duplica las filas: con tres son ocho.</p>
        <Formula tex={String.raw`S = A \cdot (P + V)`} />
      </div>,
    ],
    scene: (beat) => <TableScene beat={beat} />,
  },
  {
    eyebrow: "memoria y tiempo",
    title: "Recordar lo que ha pasado",
    say: "Sin memoria, el sistema solo conoce el presente.",
    steps: [
      <p key="a">Con puertas solas, la salida depende de lo que ocurre ahora. Si sueltas el pulsador de la escalera, la luz se apaga.</p>,
      <div key="b">
        <p>Un <strong>temporizador</strong> la mantiene encendida un tiempo.</p>
        <Note tone="purple">Lo que el sistema recuerda se llama estado.</Note>
      </div>,
    ],
    scene: (beat) => <TimerScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un cortacésped",
  title: "Que se pare si te levantas",
  say: "Traduce la frase por partes: primero la cuchilla y el freno, después el asiento.",
  pista: "La cuchilla tiene que estar parada, pero su sensor da 1 cuando gira.",
  lead: <>El motor funciona si hay alguien sentado. Si no, solo con la cuchilla parada y el freno puesto.</>,
  hint: "Toca las puertas y la pieza de la cuchilla. Cada fila de la tabla es un caso.",
  action: "Probar los ocho casos",
  scene: (state, change) => <MowerScene state={state} change={change} />,
};

export default function L56Logica() {
  return <Leccion id="tec1b-56" title="Lógica de control y automatismos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { inv: 2, one: 2, two: 2 })} check={checkWiring} hojas={HOJAS} reto={RETO} />;
}
