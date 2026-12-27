"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, Dot, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Res } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { ResIn } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 4. Asociación de resistencias. */

export const V = 12;
export const PADS = [10, 20] as const;
export const LINKS = ["serie", "solo 10", "solo 20", "paralelo"] as const;
export const LEVELS = ["suave", "media", "fuerte"] as const;
export const TARGET = [0.4, 0.6, 1.8] as const;
export const req = (link: number) => [PADS[0] + PADS[1], PADS[0], PADS[1], (PADS[0] * PADS[1]) / (PADS[0] + PADS[1])][link];
export const amps = (link: number) => V / req(link);
const good = (links: readonly number[], k: number) => Math.abs(amps(links[k]) - TARGET[k]) < 0.01;

export function checkVest(links: readonly number[]) {
  const bad = LEVELS.findIndex((_, k) => !good(links, k));
  if (bad < 0) return { ok: true, message: "En serie, 30 Ω y 0,4 A. La de 20 Ω sola, 0,6 A. En paralelo, 6,67 Ω y 1,8 A: menos ohmios que cualquiera de las dos." };
  const i = amps(links[bad]);
  const more = i > TARGET[bad];
  return { ok: false, message: `En la posición ${LEVELS[bad]} hay ${n(req(links[bad]))} Ω y pasan ${n(i, 1)} A. Tienen que ser ${n(TARGET[bad], 1)}: hace falta ${more ? "más" : "menos"} resistencia.` };
}

type State = { links: number[]; checked: boolean };
const INITIAL: State = { links: [1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { links: LEVELS.map((_, k) => index(Array.isArray(s.links) ? s.links[k] : undefined, 4, 1)), checked: s.checked === true };
};

function SeriesScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Dos resistencias en serie con 12 voltios" : "La tensión se reparte en 4 y 8 voltios"}>
      {() => (
        <>
          <CurrentFlow points={[[100, 165], [100, 80], [380, 80], [380, 250], [100, 250], [100, 165]]} active phase={t} width={3} />
          <TechBattery x={100} y={165} />
          <T x={68} y={171} size={20} bold anchor="end">
            12 V
          </T>
          <Res x={180} y={80} label="4 Ω" size={19} />
          <Res x={300} y={80} label="8 Ω" size={19} />
          <T x={240} y={278} size={21} bold color={TPAL.ok}>
            1 A en todo el circuito
          </T>
          {beat >= 1 && (
            <g>
              <T x={180} y={118} size={20} bold color={TPAL.warn}>
                4 V
              </T>
              <T x={300} y={118} size={20} bold color={TPAL.warn}>
                8 V
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ParallelScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Dos resistencias en paralelo, cada una con 12 voltios" : "Entran 3 amperios y equivale a 4 ohmios"}>
      {() => (
        <>
          <CurrentFlow points={[[90, 165], [90, 70], [230, 70]]} active phase={t} width={4.4} speed={56} />
          <CurrentFlow points={[[230, 70], [230, 260]]} active phase={t} speed={24} width={2.4} />
          <CurrentFlow points={[[230, 70], [360, 70], [360, 260], [230, 260]]} active phase={t} speed={42} width={3.4} />
          <CurrentFlow points={[[230, 260], [90, 260], [90, 165]]} active phase={t} width={4.4} speed={56} />
          <TechBattery x={90} y={165} />
          <T x={58} y={171} size={20} bold anchor="end">
            12 V
          </T>
          <Res x={230} y={165} v label="12 Ω" size={19} />
          <Res x={360} y={165} v label="6 Ω" size={19} />
          <Dot x={230} y={70} color={TPAL.accent} />
          <Dot x={230} y={260} color={TPAL.accent} />
          <T x={244} y={112} size={20} bold anchor="start" color={TPAL.ok}>
            1 A
          </T>
          <T x={374} y={112} size={20} bold anchor="start" color={TPAL.ok}>
            2 A
          </T>
          {beat >= 1 && (
            <T x={160} y={52} size={20} bold color={TPAL.ok}>
              3 A
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MixedScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={["Una resistencia en serie con dos en paralelo", "El paralelo equivale a 3 ohmios", "En total, 6 ohmios y 2 amperios"][Math.min(beat, 2)]}>
      {() => (
        <>
          {beat === 0 ? (
            <g>
              <CurrentFlow points={[[80, 160], [80, 80], [260, 80], [260, 240], [80, 240], [80, 160]]} active phase={t} width={3} />
              <CurrentFlow points={[[260, 80], [370, 80], [370, 240], [260, 240]]} active phase={t} width={3} />
              <Res x={260} y={160} v label="4 Ω" size={19} />
              <Res x={370} y={160} v label="12 Ω" size={19} />
              <Dot x={260} y={80} color={TPAL.accent} />
              <Dot x={260} y={240} color={TPAL.accent} />
            </g>
          ) : (
            <g>
              <CurrentFlow points={[[80, 160], [80, 80], [320, 80], [320, 240], [80, 240], [80, 160]]} active phase={t} width={3} />
              <Res x={320} y={160} v label="3 Ω" size={21} color={TPAL.accent} />
            </g>
          )}
          <TechBattery x={80} y={160} />
          <T x={48} y={166} size={20} bold anchor="end">
            12 V
          </T>
          <Res x={170} y={80} label="3 Ω" size={19} />
          {beat >= 2 && (
            <T x={200} y={272} size={21} bold color={TPAL.ok}>
              3 + 3 = 6 Ω; 2 A
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Las dos almohadillas entre los bornes + y −, unidas según `link`. */
function Union({ y, link, on, t }: { y: number; link: number; on: boolean; t: number }) {
  const [a, b] = [58, 192];
  return (
    <g>
      {link === 3 ? (
        <g>
          <CurrentFlow points={[[a, y], [82, y], [82, y - 13], [168, y - 13], [168, y], [b, y]]} active={on} phase={t} />
          <CurrentFlow points={[[82, y], [82, y + 13], [168, y + 13], [168, y]]} active={on} phase={t} speed={24} />
          <ResIn x={125} y={y - 13} text="10 Ω" />
          <ResIn x={125} y={y + 13} text="20 Ω" />
        </g>
      ) : (
        <g>
          <CurrentFlow points={[[a, y], [b, y]]} active={on} phase={t} />
          {link === 0 ? (
            <g>
              <ResIn x={96} y={y} text="10 Ω" />
              <ResIn x={154} y={y} text="20 Ω" />
            </g>
          ) : (
            <ResIn x={125} y={y} text={link === 1 ? "10 Ω" : "20 Ω"} />
          )}
        </g>
      )}
      <circle cx={a} cy={y} r={5} fill={TPAL.warn} />
      <circle cx={b} cy={y} r={5} fill={TPAL.ink} />
    </g>
  );
}

function VestScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { links, checked } = state;
  const ok = checked && checkVest(links).ok;
  const t = useLiveClock(checked, 1);
  return (
    <Lienzo label={`Chaleco: ${LEVELS.map((l, k) => `${l} en ${LINKS[links[k]]}`).join(", ")}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Las almohadillas entre + y −" />
          {LEVELS.map((name, k) => {
            const y = 76 + k * 66;
            return (
              <g key={name}>
                <rect x={12} y={y - 30} width={226} height={58} rx={8} fill={checked ? (good(links, k) ? TPAL.okSoft : TPAL.warnSoft) : TPAL.panel} />
                <T x={20} y={y - 14} size={13.5} bold anchor="start">
                  {name}
                </T>
                <Union y={y + 4} link={links[k]} on={checked} t={t} />
                <T x={218} y={y + 8} size={13} bold color={TPAL.muted}>
                  12 V
                </T>
              </g>
            );
          })}
          {checked && <Badge x={124} y={262} text={ok ? "tres niveles de calor" : "calienta mal"} tone={ok ? "ok" : "warn"} />}
          {LEVELS.map((name, k) => (
            <Fila key={name} y={26 + k * 50} title={`Posición ${name}`} name={name} options={LINKS} active={links[k]} onPick={(v) => change({ links: links.map((o, i) => (i === k ? v : o)) })} />
          ))}
          <Caption x={256} y={182} text="Corriente medida" />
          {LEVELS.map((name, k) => (
            <SpecRow key={name} x={256} y={190 + k * 28} w={206} label={`${name}: ${n(TARGET[k], 1)} A`} value={checked ? `${n(amps(links[k]), 1)} A` : "sin medir"} status={mark(checked, good(links, k))} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "serie",
    title: "Un solo camino",
    say: "Toda la corriente pasa por las dos resistencias, una detrás de otra.",
    steps: [
      <div key="a">
        <p><strong>En serie</strong> las resistencias se suman y la corriente es la misma en todas.</p>
        <Formula tex={String.raw`R = 4 + 8 = 12\ \Omega \qquad I = \frac{12}{12} = 1\ \text{A}`} />
      </div>,
      <div key="b">
        <p>La tensión se reparte: a la mayor le toca más.</p>
        <Formula tex={String.raw`1 \cdot 4 = 4\ \text{V} \qquad 1 \cdot 8 = 8\ \text{V}`} />
      </div>,
    ],
    scene: (beat) => <SeriesScene beat={beat} />,
  },
  {
    eyebrow: "paralelo",
    title: "Varios caminos",
    say: "Los dos extremos de cada resistencia están unidos a la pila, así que las dos reciben 12 V.",
    doubt: ["¿Por qué baja la resistencia al añadir otra?", "Porque se abre un camino más. La corriente de las demás ramas no cambia y la total aumenta."],
    steps: [
      <p key="a"><strong>En paralelo</strong> la tensión es la misma en todas. Por la menor pasa más corriente.</p>,
      <div key="b">
        <p>La fuente da la suma, 3&nbsp;A. El conjunto opone menos que la menor de las dos.</p>
        <Formula tex={String.raw`R = \frac{12 \cdot 6}{12 + 6} = 4\ \Omega`} />
      </div>,
    ],
    scene: (beat) => <ParallelScene beat={beat} />,
  },
  {
    eyebrow: "circuitos mixtos",
    title: "Reducir por partes",
    say: "Sustituye cada grupo por una sola resistencia hasta que quede una.",
    steps: [
      <p key="a">Hay una resistencia en serie con un grupo de dos en paralelo.</p>,
      <div key="b">
        <p>Primero, el paralelo:</p>
        <Formula tex={String.raw`\frac{4 \cdot 12}{4 + 12} = 3\ \Omega`} />
      </div>,
      <div key="c">
        <p>Después, la serie:</p>
        <Formula tex={String.raw`I = \frac{12}{3 + 3} = 2\ \text{A}`} />
        <Note tone="blue">Para saber qué pasa en cada rama, se deshace el camino.</Note>
      </div>,
    ],
    scene: (beat) => <MixedScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un chaleco calefactable",
  title: "Tres calores con dos resistencias",
  say: "Con dos almohadillas hay cuatro uniones posibles. Calcula cuántos ohmios da cada una.",
  pista: "Divide 12 V entre la corriente que se pide y tendrás los ohmios que hacen falta en esa posición.",
  lead: <>Un chaleco a 12&nbsp;V lleva dos almohadillas, de 10 y 20&nbsp;Ω. Consigue 0,4; 0,6 y 1,8&nbsp;A.</>,
  hint: "Elige cómo se unen las almohadillas en cada posición del mando.",
  action: "Medir la corriente",
  scene: (state, change) => <VestScene state={state} change={change} />,
};

export default function L34Asociacion() {
  return <Leccion id="tec1b-34" title="Asociación de resistencias" initial={INITIAL} validate={validate} check={(s) => checkVest(s.links)} hojas={HOJAS} reto={RETO} />;
}
