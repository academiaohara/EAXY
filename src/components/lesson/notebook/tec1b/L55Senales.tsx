"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Grafica } from "../tec4/control";
import { Fila, mark } from "../tec4/fila";
import { Pliego, leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 6. Señales analógicas y digitales. */

export const ON = [0.5, 1.5, 3] as const;
export const OFF = [1, 2, 3, 4.5] as const;
/** Tensión que añade la propia farola al sensor cuando está encendida. */
export const GLOW = 0.8;
export type Lamp = { on: number; off: number };

const FROM = 16;
const TO = 34;
const STEP = 0.02;
const rise = (u: number) => 1 / (1 + Math.exp(-u));
/** Luz del cielo en voltios, de las 16 h de un día a las 10 h del siguiente (h = 34), con nubes. */
export const sky = (h: number) => 0.2 + 4.4 * (1 - rise((h - 19) * 2.6)) + 4.4 * rise((h - 31) * 2.6) + 0.18 * Math.sin(h * 9) + 0.1 * Math.sin(h * 23);

export function night(l: Lamp) {
  let lit: boolean = false;
  let changes = 0;
  let first = 0;
  let last = 0;
  const seen: number[] = [];
  const state: number[] = [];
  const steps = Math.round((TO - FROM) / STEP);
  for (let k = 0; k <= steps; k += 1) {
    const s = sky(FROM + k * STEP);
    const v: number = s + (lit ? GLOW : 0);
    const next: boolean = v < ON[l.on] ? true : v > OFF[l.off] ? false : lit;
    if (next !== lit) {
      if (!changes) first = s;
      last = s;
      changes += 1;
      lit = next;
    }
    seen.push(v);
    state.push(lit ? 1 : 0);
  }
  return { changes, first, last, seen, state };
}

export function checkLamp(l: Lamp) {
  const { changes, last } = night(l);
  if (OFF[l.off] <= ON[l.on]) return { ok: false, message: `Cambia ${changes} veces. Para apagar basta con ${n(OFF[l.off])} V, y la farola se enciende con ${n(ON[l.on])}: entre las dos órdenes no hay margen.` };
  if (changes > 2) return { ok: false, message: `Parpadea: cambia ${changes} veces. Al encenderse ilumina su propio sensor, que sube 0,8 V y pasa de ${n(OFF[l.off])}. Separa más los umbrales.` };
  if (l.on === 0) return { ok: false, message: "No parpadea, pero espera a que sea casi de noche. La calle lleva un buen rato a oscuras." };
  if (l.on === 2) return { ok: false, message: "No parpadea, pero se enciende con 3 V, cuando todavía hay luz de sobra." };
  if (last > 3) return { ok: false, message: "No parpadea, pero por la mañana espera a 4,5 V. Sigue encendida a plena luz." };
  return { ok: true, message: "Solo cambia dos veces: al anochecer y al amanecer. El margen de 1,5 V es mayor que los 0,8 que añade su propia luz." };
}

type State = Lamp & { checked: boolean };
const INITIAL: State = { on: 1, off: 1, checked: false };

const wave = (u: number) => 2.5 + 1.5 * Math.sin(u * 7) + 0.7 * Math.sin(u * 15);

function KindsScene({ beat }: { beat: number }) {
  const pts = Array.from({ length: 121 }, (_, k) => `${k ? "L" : "M"}${q(130 + k * 2.6)},${q(128 - wave(k / 120) * 18)}`).join(" ");
  return (
    <Lienzo label={beat === 0 ? "Una señal analógica pasa por todos los valores" : "Una señal digital solo tiene dos valores"}>
      {() => (
        <g pointerEvents="none">
          <T x={62} y={86} size={20} bold color={TPAL.blueprint}>
            analógica
          </T>
          <path d="M130,28 V134 H448" fill="none" stroke={TPAL.steelDark} strokeWidth={2} />
          <path d={pts} fill="none" stroke={TPAL.blueprint} strokeWidth={3.2} />
          {beat >= 1 && (
            <g>
              <T x={62} y={236} size={20} bold color={TPAL.accent}>
                digital
              </T>
              <path d="M130,178 V284 H448" fill="none" stroke={TPAL.steelDark} strokeWidth={2} />
              <path d="M130,272 H176 V194 H236 V272 H268 V194 H298 V272 H372 V194 H442" fill="none" stroke={TPAL.accent} strokeWidth={3.2} />
              <T x={118} y={201} size={19} bold anchor="end">
                1
              </T>
              <T x={118} y={279} size={19} bold anchor="end">
                0
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function StepsScene({ beat }: { beat: number }) {
  const bits = beat === 0 ? 2 : 4;
  const levels = 2 ** bits;
  const f = (u: number) => 0.3 + 4.4 * Math.sin((u * Math.PI) / 2);
  const X = (u: number) => 70 + u * 370;
  const Y = (v: number) => 238 - v * 38;
  const quant = Array.from({ length: 241 }, (_, k) => {
    const v = (Math.min(levels - 1, Math.floor((f(k / 240) / 5) * levels)) * 5) / levels;
    return `${k ? "L" : "M"}${q(X(k / 240))},${q(Y(v))}`;
  }).join(" ");
  const real = Array.from({ length: 81 }, (_, k) => `${k ? "L" : "M"}${q(X(k / 80))},${q(Y(f(k / 80)))}`).join(" ");
  return (
    <Lienzo label={`Con ${bits} bits la señal se reparte en ${levels} niveles`}>
      {() => (
        <g pointerEvents="none">
          <path d="M70,40 V238 H444" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={60} y={54} size={18} anchor="end">
            5 V
          </T>
          <T x={60} y={244} size={18} anchor="end">
            0 V
          </T>
          <path d={real} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} strokeDasharray="7 5" />
          <path d={quant} fill="none" stroke={TPAL.accent} strokeWidth={3.2} />
          <T x={250} y={284} size={22} bold color={TPAL.accent}>
            {`${bits} bits: ${levels} niveles`}
          </T>
        </g>
      )}
    </Lienzo>
  );
}

const NOISY = Array.from({ length: 161 }, (_, k) => 0.8 + (k / 160) * 3.4 + 0.5 * Math.sin(k * 0.62) + 0.22 * Math.sin(k * 1.7));
export function threshold(up: number, down: number) {
  let on = false;
  return NOISY.map((v) => {
    on = v > up ? true : v < down ? false : on;
    return on ? 1 : 0;
  });
}

function NoiseScene({ beat }: { beat: number }) {
  const [up, down] = beat === 0 ? [2.5, 2.5] : [3, 2];
  const Y = (v: number) => 186 - ((v - 0) / 5) * 140;
  return (
    <Lienzo label={beat === 0 ? "Con un solo umbral el ruido hace cambiar la salida varias veces" : "Con dos umbrales la salida cambia una sola vez"}>
      {(id) => (
        <>
          <Grafica id={`${id}-ruido`} x={96} y={40} w={350} h={150} min={0} max={5} series={[{ pts: NOISY, color: TPAL.blueprint }]}>
            {[...new Set([up, down])].map((v) => (
              <path key={v} d={`M96,${q(Y(v))} H446`} stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="8 5" />
            ))}
          </Grafica>
          <Grafica id={`${id}-salida`} x={96} y={222} w={350} h={58} min={0} max={1} series={[{ pts: threshold(up, down), color: TPAL.accent, width: 3 }]} />
          <T x={86} y={102} size={18} bold color={TPAL.blueprint} anchor="end">
            señal
          </T>
          <T x={86} y={257} size={18} bold color={TPAL.accent} anchor="end">
            salida
          </T>
          <T x={271} y={28} size={18} bold color={TPAL.warn}>
            {beat === 0 ? "un umbral" : "dos umbrales"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const thin = (a: readonly number[], every: number) => a.filter((_, k) => k % every === 0);

function LampScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { on, off, checked } = state;
  const r = night(state);
  const ok = checkLamp(state).ok;
  const X = (h: number) => 44 + ((h - FROM) / (TO - FROM)) * 424;
  const Y = (v: number) => 143 - (v / 6) * 110;
  const plain = Array.from({ length: 181 }, (_, k) => sky(FROM + k * 0.1));
  return (
    <Lienzo label={`Farola que se enciende por debajo de ${n(ON[on])} voltios y se apaga por encima de ${n(OFF[off])}`}>
      {(id) => (
        <>
          <Caption x={44} y={20} text="Lo que ve el sensor de una farola" />
          <Grafica id={`${id}-cielo`} x={44} y={28} w={424} h={120} min={0} max={6} cols={6} series={[{ pts: checked ? thin(r.seen, 3) : plain, color: TPAL.blueprint, width: 2.2 }]}>
            <path d={`M44,${q(Y(ON[on]))} H468`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="7 5" />
            <path d={`M44,${q(Y(OFF[off]))} H468`} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="7 5" />
          </Grafica>
          {[0, 5].map((v) => (
            <T key={v} x={38} y={Y(v) + 5} size={14} anchor="end">
              {`${v} V`}
            </T>
          ))}
          <g pointerEvents="none">
            <rect x={44} y={156} width={424} height={16} rx={3} fill="#334155" />
            {checked &&
              r.state.map((s, k) => {
                if (!s || (k > 0 && r.state[k - 1])) return null;
                const end = r.state.indexOf(0, k);
                const a = X(FROM + k * STEP);
                return <rect key={k} x={q(a)} y={157} width={q(Math.max(0.6, X(FROM + (end < 0 ? r.state.length : end) * STEP) - a))} height={14} fill="#fde047" />;
              })}
          </g>
          <T x={38} y={169} size={14} anchor="end">
            luz
          </T>
          {[18, 24, 30].map((h) => (
            <T key={h} x={X(h)} y={189} size={14} color={TPAL.muted}>
              {`${h % 24} h`}
            </T>
          ))}
          <Fila x={14} w={200} y={208} title="Se enciende por debajo de" options={ON.map((v) => `${n(v)} V`)} active={on} name="encender" onPick={(k) => change({ on: k })} />
          <Fila x={14} w={200} y={254} title="Se apaga por encima de" options={OFF.map((v) => `${n(v)} V`)} active={off} name="apagar" onPick={(k) => change({ off: k })} />
          <Caption x={236} y={208} text="La noche completa" />
          <Pliego
            x={236}
            y={214}
            w={232}
            gap={25}
            rows={[
              ["cambia dos veces", checked ? String(r.changes) : "sin probar", mark(checked, r.changes === 2)],
              ["enciende entre 1 y 2 V", checked ? `${n(r.first, 1)} V` : "sin probar", mark(checked, r.first >= 1 && r.first <= 2)],
              ["apaga antes de 3 V", checked ? `${n(r.last, 1)} V` : "sin probar", mark(checked, r.last < 2.95)],
            ]}
          />
          {checked && <Badge x={352} y={304} text={ok ? "calle bien iluminada" : r.changes > 2 ? "parpadea" : "mal momento"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "señales",
    title: "Sin saltos o a saltos",
    say: "Un termómetro de mercurio es analógico. Un interruptor, digital.",
    doubt: ["¿Y si llega una tensión intermedia?", "En una entrada de 5 V, por debajo de 1,5 V se lee 0 y por encima de 3,5 V se lee 1, aproximadamente. En medio no se sabe qué saldrá, así que se evita."],
    steps: [
      <p key="a">Una señal <strong>analógica</strong> puede tener cualquier valor dentro de su rango, como la de un micrófono.</p>,
      <p key="b">Una señal <strong>digital</strong> solo tiene valores separados. Lo habitual es que sean dos: 0 y 1.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "conversión",
    title: "Una escalera de números",
    say: "El conversor redondea la tensión al escalón de abajo.",
    steps: [
      <div key="a">
        <p>Un <strong>conversor</strong> reparte la tensión en niveles. Con 2 bits solo hay cuatro.</p>
        <Formula tex={String.raw`2^2 = 4`} />
      </div>,
      <div key="b">
        <p>Cada bit duplica los niveles y el escalón se hace más fino.</p>
        <Formula tex={String.raw`\frac{5\ \text{V}}{2^{10}} \approx 4{,}9\ \text{mV}`} />
      </div>,
    ],
    scene: (beat) => <StepsScene beat={beat} />,
  },
  {
    eyebrow: "histéresis",
    title: "Dos umbrales contra el ruido",
    say: "Entre los dos umbrales, la salida se queda como estaba.",
    steps: [
      <p key="a">Toda señal real tiembla un poco: es el <strong>ruido</strong>. Cerca de un umbral, cada temblor cambia la salida.</p>,
      <div key="b">
        <p>Con <strong>histéresis</strong> hay un umbral para subir y otro más bajo para volver.</p>
        <Note tone="purple">La distancia entre los dos debe ser mayor que el temblor.</Note>
      </div>,
    ],
    scene: (beat) => <NoiseScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una farola",
  title: "Que no parpadee al anochecer",
  say: "La farola ilumina su propio sensor. Al encenderse, cree que se ha hecho de día.",
  pista: "Si se enciende con 1,5 V, su luz sube la lectura a 2,3. ¿Dónde tiene que estar el umbral de apagado?",
  lead: <>La farola debe encenderse una vez al anochecer y apagarse una vez al amanecer. Encendida, suma 0,8&nbsp;V a su propio sensor.</>,
  hint: "Elige los dos umbrales. La línea morada es la de encender y la naranja, la de apagar.",
  action: "Pasar la noche",
  scene: (state, change) => <LampScene state={state} change={change} />,
};

export default function L55Senales() {
  return <Leccion id="tec1b-55" title="Señales analógicas y digitales" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { on: 3, off: 4 })} check={checkLamp} hojas={HOJAS} reto={RETO} />;
}
