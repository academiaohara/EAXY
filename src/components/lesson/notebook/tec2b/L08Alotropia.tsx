"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { index } from "../tec3/hoja";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { BCC, Bola, Celda, FCC, Ficha, Leccion2, leerReparto, poner, type Reparto } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 8. Alotropía y materiales amorfos. */

export const TEMPS = [20, 300, 500, 750] as const;
/** Cada metal: temperatura a la que pasa de FCC a BCC (si lo hace) y temperatura de fusión. */
export const METALS = [
  { name: "aluminio", change: Infinity, melt: 660 },
  { name: "calcio", change: 447, melt: 842 },
  { name: "níquel", change: Infinity, melt: 1455 },
] as const;
/** Metal que hay en cada muestra A, B y C. */
export const HIDDEN = [2, 0, 1] as const;
export type Look = "FCC" | "BCC" | "líquido";
export const look = (metal: number, t: number): Look => (t >= METALS[metal].melt ? "líquido" : t >= METALS[metal].change ? "BCC" : "FCC");
const TAG = ["A", "B", "C"];

export function checkSamples(place: readonly number[]) {
  if (place.some((v) => v < 0)) return { ok: false, message: "Falta ponerle nombre a alguna muestra." };
  const slot = HIDDEN.findIndex((metal, s) => place[metal] !== s);
  if (slot < 0) return { ok: true, message: "El calcio pasa a BCC a 447 °C, el aluminio funde a 660 °C y el níquel sigue igual. A 20 °C las tres eran FCC." };
  const said = place.indexOf(slot);
  const t = TEMPS.find((v) => look(said, v) !== look(HIDDEN[slot], v))!;
  const words = { FCC: "FCC", BCC: "BCC", líquido: "líquida" } as const;
  return { ok: false, message: `La muestra ${TAG[slot]} no es ${METALS[said].name}: a ${t} °C está ${words[look(HIDDEN[slot], t)]}, y el ${METALS[said].name} estaría ${words[look(said, t)].replace("líquida", "líquido")}.` };
}

type State = Reparto & { temp: number };
const INITIAL: State = { sel: -1, place: [-1, -1, -1], temp: 0, checked: false };
const validate = (raw: unknown): State => ({ ...leerReparto(raw, 3, 3), temp: index((raw as Partial<State> | null)?.temp, TEMPS.length, 0) });

function IronScene({ beat }: { beat: number }) {
  const y = (t: number) => q(276 - (t / 1538) * 236);
  const bands = [[0, 912, "BCC", TPAL.steelMid], [912, 1394, "FCC", TPAL.accentSoft], [1394, 1538, "BCC", TPAL.steelMid]] as const;
  return (
    <Lienzo label={beat === 0 ? "El hierro frío tiene celda BCC" : "El hierro pasa a FCC a 912 grados y vuelve a BCC a 1394"}>
      {() => (
        <>
          {bands.slice(0, beat ? 3 : 1).map(([a, b, name, fill]) => (
            <g key={a}>
              <rect x={150} y={y(b)} width={86} height={y(a) - y(b)} fill={fill} stroke={TPAL.steelStroke} strokeWidth={2} />
              <T x={193} y={(y(a) + y(b)) / 2 + 6} size={18} bold>
                {name}
              </T>
              <T x={140} y={y(b) + 6} size={18} anchor="end" color={TPAL.warn}>
                {`${b} °C`}
              </T>
            </g>
          ))}
          <T x={193} y={304} size={19} bold>
            hierro
          </T>
          {beat === 0 ? (
            <Celda x={294} y={224} s={100} groups={BCC} r={11} />
          ) : (
            <g>
              <Celda x={318} y={130} s={72} groups={FCC} r={8} />
              <Celda x={318} y={282} s={72} groups={BCC} r={8} />
              <T x={300} y={104} size={18} bold anchor="end" color={TPAL.accent}>
                FCC
              </T>
              <T x={300} y={252} size={18} bold anchor="end">
                BCC
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ListScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Metales que cambian de celda" : "Metales que cambian de celda y metales que no"}>
      {() => (
        <Tabla
          x={40}
          y={beat ? 24 : 60}
          cols={["metal", "en frío", "al calentar"]}
          widths={[120, 100, 180]}
          rowH={42}
          size={20}
          rows={[
            ["titanio", "HCP", "BCC a 883 °C"],
            ["calcio", "FCC", "BCC a 447 °C"],
            ["sodio", "HCP", "BCC a −193 °C"],
            ...(beat >= 1
              ? [
                  ["aluminio", "FCC", "no cambia"],
                  ["cobre", "FCC", "no cambia"],
                ]
              : []),
          ]}
        />
      )}
    </Lienzo>
  );
}

/** Red de anillos: regular en el cuarzo y deformada en el vidrio. */
function Rings({ x, y, wild }: { x: number; y: number; wild: boolean }) {
  const s = 23;
  const w = s * Math.sqrt(3);
  const at = (cx: number, cy: number, k: number) => {
    const a = (k * Math.PI) / 3 + Math.PI / 6;
    const [px, py] = [cx + s * Math.cos(a), cy + s * Math.sin(a)];
    // Índices de la red, para que un vértice compartido se mueva igual en sus tres anillos.
    const seed = Math.round(px / (w / 2)) * 13 + Math.round(py / (s / 2)) * 7;
    return [q(x + px + (wild ? 8 * Math.sin(seed) : 0)), q(y + py + (wild ? 8 * Math.cos(seed * 1.7) : 0))] as const;
  };
  const cells = [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => [c * w + (r % 2 ? w / 2 : 0), r * s * 1.5] as const));
  const rings = cells.map(([cx, cy]) => [0, 1, 2, 3, 4, 5].map((k) => at(cx, cy, k)));
  const color = wild ? TPAL.ok : TPAL.blueprint;
  return (
    <g pointerEvents="none">
      {rings.map((r, k) => (
        <path key={k} d={`M${r.map((p) => p.join(",")).join("L")}Z`} fill="none" stroke={color} strokeWidth={2.4} strokeLinejoin="round" />
      ))}
      {[...new Set(rings.flat().map((p) => p.join(",")))].map((p) => (
        <circle key={p} cx={p.split(",")[0]} cy={p.split(",")[1]} r={4} fill={color} />
      ))}
    </g>
  );
}

function GlassScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Red ordenada del cuarzo" : "Red ordenada del cuarzo y desordenada del vidrio"}>
      {() => (
        <>
          <Rings x={48} y={76} wild={false} />
          <T x={124} y={256} size={22} bold color={TPAL.blueprint}>
            cuarzo
          </T>
          <T x={124} y={284} size={18} color={TPAL.muted}>
            cristalino
          </T>
          {beat >= 1 && (
            <g>
              <Rings x={278} y={76} wild />
              <T x={354} y={256} size={22} bold color={TPAL.ok}>
                vidrio
              </T>
              <T x={354} y={284} size={18} color={TPAL.muted}>
                amorfo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const DROPS = [[24, 78], [52, 84], [80, 76], [38, 58], [68, 60], [96, 62], [14, 44], [54, 38], [84, 40]] as const;
function OvenScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { sel, place, temp, checked } = state;
  const t = TEMPS[temp];
  const ok = checkSamples(place).ok;
  return (
    <Lienzo label={`Horno a ${t} °C; ${HIDDEN.map((m, s) => `muestra ${TAG[s]}: ${look(m, t)}`).join("; ")}`}>
      {() => (
        <>
          <Fila x={14} w={452} y={20} title="Temperatura del horno" name="horno" options={TEMPS.map((v) => `${v} °C`)} active={temp} onPick={(k) => change({ temp: k })} />
          {HIDDEN.map((metal, s) => {
            const x = 14 + s * 154;
            const named = place.indexOf(s);
            const state3 = look(metal, t);
            const tone = !checked || named < 0 ? (sel >= 0 ? TPAL.accent : TPAL.steelDark) : named === metal ? TPAL.ok : TPAL.warn;
            return (
              <Press key={s} label={`hueco: muestra ${TAG[s]}`} onPress={() => change(poner(state, s, 1))}>
                <rect x={x} y={58} width={144} height={164} rx={9} fill={!checked || named < 0 ? TPAL.panel : named === metal ? TPAL.okSoft : TPAL.warnSoft} stroke={tone} strokeWidth={2} />
                <T x={x + 14} y={82} size={20} bold anchor="start">
                  {TAG[s]}
                </T>
                <T x={x + 130} y={82} size={18} bold anchor="end" color={TPAL.accent}>
                  {state3}
                </T>
                {state3 === "líquido" ? DROPS.map(([a, b]) => <Bola key={a} x={x + 18 + a} y={90 + b} r={8} fill="#fed7aa" stroke={TPAL.warn} />) : <Celda x={x + 26} y={178} s={62} groups={state3 === "BCC" ? BCC : FCC} r={7} />}
                <T x={x + 72} y={212} size={18} bold color={named < 0 ? TPAL.steelDark : TPAL.ink}>
                  {named < 0 ? "¿qué es?" : METALS[named].name}
                </T>
              </Press>
            );
          })}
          <Caption x={14} y={242} text="Elige un nombre y ponlo en su muestra" />
          {METALS.map((m, k) => (
            <Ficha key={m.name} x={14 + k * 106} y={250} w={98} h={46} text={m.name} sub={`funde a ${m.melt}`} name={m.name} active={sel === k} used={place[k] >= 0} onPress={() => change({ sel: sel === k ? -1 : k })} />
          ))}
          {checked && <Badge x={400} y={273} text={ok ? "identificadas" : "todavía no"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "alotropía",
    title: "Un metal, varias celdas",
    say: "Con esto se templa el acero: calentarlo cambia su celda y el carbono cabe mejor en la FCC.",
    steps: [
      <p key="a">El hierro frío tiene celda BCC. Si se calienta por encima de 912&nbsp;°C, sus átomos se recolocan.</p>,
      <p key="b">Es la <strong>alotropía</strong> o polimorfismo: un mismo elemento cambia de estructura con la temperatura o la presión. Al cambiar la celda, cambian las propiedades.</p>,
    ],
    scene: (beat) => <IronScene beat={beat} />,
  },
  {
    eyebrow: "otros metales",
    title: "Unos cambian y otros no",
    say: "El sodio cambia a −193 °C: a temperatura ambiente siempre lo verás como BCC.",
    steps: [
      <p key="a">Cada metal cambia a una temperatura fija. El titanio, por ejemplo, pasa de HCP a BCC a 883&nbsp;°C.</p>,
      <p key="b">El aluminio, el cobre, el níquel y el cromo no cambian a presión atmosférica. Mantienen su celda hasta fundirse.</p>,
    ],
    scene: (beat) => <ListScene beat={beat} />,
  },
  {
    eyebrow: "amorfos",
    title: "Sólido sin orden",
    say: "En el lenguaje común se llama cristal al vidrio. Para un ingeniero es justo lo contrario.",
    steps: [
      <p key="a">El cuarzo es óxido de silicio <strong>cristalino</strong>: sus átomos forman una red que se repite.</p>,
      <div key="b">
        <p>El vidrio tiene la misma composición, pero es <strong>amorfo</strong>. Sus enlaces no siguen un orden regular.</p>
        <Note tone="purple">Recuerda a un líquido que se ha quedado quieto. También se llama líquido subenfriado.</Note>
      </div>,
    ],
    scene: (beat) => <GlassScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "tres muestras sin etiqueta",
  title: "Descúbrelas con el horno",
  say: "En frío las tres son iguales. Busca una temperatura que las distinga.",
  pista: "Sube el horno y observa cuál cambia de celda y cuál se funde. La que no hace nada también dice algo.",
  lead: <>Las muestras A, B y C son aluminio, calcio y níquel, sin orden. Averigua cuál es cada una.</>,
  hint: "El calcio pasa de FCC a BCC a 447 °C. Los otros dos no cambian de celda. Cada nombre lleva su temperatura de fusión en °C.",
  action: "Comprobar los nombres",
  scene: (state, change) => <OvenScene state={state} change={change} />,
};

export default function L08Alotropia() {
  return <Leccion2 id="tec2b-08" title="Alotropía y materiales amorfos" initial={INITIAL} validate={validate} check={(s) => checkSamples(s.place)} hojas={HOJAS} reto={RETO} />;
}
