"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Campo, EjesPlano, Laminas, Linea, ORDEN, Zona, en, hexes, leeY, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 7. El diagrama hierro-carbono. */

/** Valores del temario: eutectoide en 0,89 % de C y 723 °C; la austenita admite hasta 1,76 % a 1 130 °C. */
export const EUTECTOID = 0.89;
export const A1 = 723;
const A3: readonly Punto[] = [[0, 910], [EUTECTOID, A1]];
const ACM: readonly Punto[] = [[EUTECTOID, A1], [1.76, 1130]];
/** Temperatura (°C) por encima de la cual un acero con un `c` % de carbono es todo austenita. */
export const austenite = (c: number) => leeY(c <= EUTECTOID ? A3 : ACM, c);
/** Fracción de perlita a temperatura ambiente; el resto es ferrita o, si hay más carbono, cementita. */
export const pearlite = (c: number) => (c <= EUTECTOID ? c / EUTECTOID : 1 - (c - EUTECTOID) / (6.67 - EUTECTOID));
export const HB = { ferrite: 90, pearlite: 200, cementite: 800 } as const;
/** Dureza estimada: media de los constituyentes según su cantidad. */
export const hardness = (c: number) => HB.pearlite * pearlite(c) + (c <= EUTECTOID ? HB.ferrite : HB.cementite) * (1 - pearlite(c));

export const CARBON = [0.2, 0.4, 0.5, 0.8, 1.2] as const;
export const OVEN = [750, 840, 950, 1100] as const;
export const AIM = [145, 155] as const;
export const EXTRA = 60;
export type Steel = { c: number; t: number };

export function checkSteel(s: Steel) {
  const c = CARBON[s.c];
  const hb = hardness(c);
  if (hb < AIM[0] || hb > AIM[1]) return { ok: false, message: `Con un ${n(c)} % de C hay un ${Math.round(pearlite(c) * 100)} % de perlita y salen unos ${Math.round(hb)} HB. ${hb < AIM[0] ? "Falta carbono" : "Sobra carbono"} para llegar a 150.` };
  const over = OVEN[s.t] - austenite(c);
  if (over < 0) return { ok: false, message: `A ${OVEN[s.t]} °C este acero todavía tiene ferrita: no es todo austenita hasta unos ${Math.round(austenite(c))} °C.` };
  if (over > EXTRA) return { ok: false, message: `${OVEN[s.t]} °C son ${Math.round(over)} °C por encima de la línea. Con tanto calor, los granos de austenita crecen y el acero pierde tenacidad.` };
  return { ok: true, message: "Con un 0,5 % de C hay un 56 % de perlita y un 44 % de ferrita: unos 152 HB. A 840 °C ya es todo austenita, con el grano todavía fino." };
}

type State = Steel & { checked: boolean };
const INITIAL: State = { c: 0, t: 0, checked: false };

/** Zona de los aceros del diagrama, por debajo de 1 130 °C. */
function Aceros({ p }: { p: Plano }) {
  return (
    <g pointerEvents="none">
      <Zona p={p} pts={[...A3, ...ACM, [0, 1130]]} fill={TPAL.copperLight} />
      <Zona p={p} pts={[...A3, [0, A1]]} fill={TPAL.accentSoft} />
      <Zona p={p} pts={[...ACM, [1.76, A1]]} fill={TPAL.accentSoft} />
      <Zona p={p} pts={[[0, A1], [1.76, A1], [1.76, p.y0], [0, p.y0]]} fill={TPAL.blueprintSoft} />
      <Linea p={p} pts={[...A3, ...ACM.slice(1)]} color={TPAL.copperMid} />
      <Linea p={p} pts={[[0, A1], [1.76, A1]]} color={TPAL.blueprint} />
    </g>
  );
}
const BIG: Plano = { x: 66, y: 256, w: 370, h: 214, x0: 0, x1: 1.76, y0: 550, y1: 1130 };
/** El mismo diagrama, más estrecho, para dejar sitio al microscopio. */
const MID: Plano = { ...BIG, w: 270 };
const SMALL: Plano = { x: 46, y: 176, w: 186, h: 136, x0: 0, x1: 1.76, y0: 600, y1: 1130 };

/** Acero al microscopio: `share` de los granos son perlita (rayada); los demás, del color `rest`. */
function Micro({ x, y, r, id, share, rest = "#ffffff" }: { x: number; y: number; r: number; id: string; share: number; rest?: string }) {
  const s = r * 0.36;
  const plain = Math.round(19 * (1 - share));
  return (
    <Campo x={x} y={y} r={r} id={id}>
      {hexes(x, y, s, 2).map((h, k) => {
        const clean = ORDEN.indexOf(k as (typeof ORDEN)[number]) < plain;
        return (
          <g key={k}>
            <path d={h.d} fill={clean ? rest : TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.6} />
            {!clean && <Laminas x={h.x} y={h.y} s={s} tilt={(k * 53) % 180} />}
          </g>
        );
      })}
    </Campo>
  );
}

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ferrita, cementita y perlita con su dureza" : "Austenita y martensita"}>
      {(id) =>
        beat === 0 ? (
          <>
            {(
              [
                ["ferrita", "90 HB", 0, "#ffffff"],
                ["perlita", "200 HB", 1, "#ffffff"],
              ] as const
            ).map(([name, hb, share, rest], k) => (
              <g key={name}>
                <Micro x={88 + k * 152} y={118} r={58} id={`${id}-${k}`} share={share} rest={rest} />
                <T x={88 + k * 152} y={212} size={21} bold>
                  {name}
                </T>
                <T x={88 + k * 152} y={240} size={19} color={TPAL.muted}>
                  {hb}
                </T>
              </g>
            ))}
            <Campo x={392} y={118} r={58} id={`${id}-c`} fill={TPAL.copperLight} />
            <T x={392} y={212} size={21} bold>
              cementita
            </T>
            <T x={392} y={240} size={19} color={TPAL.muted}>
              800 HB
            </T>
          </>
        ) : (
          <Tabla
            x={14}
            y={46}
            cols={["constituyente", "qué es", "cómo es"]}
            widths={[128, 184, 140]}
            rowH={46}
            size={18}
            rows={[
              ["ferrita", "hierro α, casi sin C", "blanda y dúctil"],
              ["cementita", "carburo de hierro", "dura y frágil"],
              ["austenita", "hierro γ con carbono", "no magnética"],
              ["martensita", "sale del temple", "muy dura"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function CoolScene({ beat }: { beat: number }) {
  const [x, y] = en(MID, 0.5, beat === 0 ? 1000 : 650);
  const cross = en(MID, 0.5, austenite(0.5))[1];
  const low = en(MID, 0.5, A1)[1];
  return (
    <Lienzo label={beat === 0 ? "Acero con un 0,5 % de C en la zona de la austenita" : "El mismo acero por debajo de 723 °C: ferrita y perlita"}>
      {(id) => (
        <>
          <Aceros p={MID} />
          <EjesPlano p={MID} xs={[0, 0.5, 0.89, 1.76]} ys={[723, 910]} xName="% de C" yName="°C" />
          <g pointerEvents="none">
            <path d={`M${x},${MID.y - MID.h} V${MID.y}`} stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="6 4" />
            <circle cx={x} cy={cross} r={5} fill={TPAL.warn} />
            <circle cx={x} cy={low} r={5} fill={TPAL.warn} />
            <circle cx={x} cy={y} r={8} fill={TPAL.accent} stroke="#ffffff" strokeWidth={2} />
          </g>
          {beat === 0 ? (
            <T x={208} y={78} size={20} bold color={TPAL.copperDark}>
              austenita
            </T>
          ) : (
            <>
              <Micro x={412} y={120} r={54} id={`${id}-m`} share={0.56} />
              <T x={412} y={202} size={18} bold color={TPAL.accent}>
                ferrita y perlita
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function AmountScene({ beat }: { beat: number }) {
  const items = [
    ["0,5 % de C", "ferrita y perlita", 0.56, "#ffffff"],
    ["0,89 % de C", "solo perlita", 1, "#ffffff"],
    ["1,2 % de C", "cementita y perlita", 0.95, TPAL.copperMid],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Aceros hipoeutectoide, eutectoide e hipereutectoide al microscopio" : "Palanca de los aceros con un 0,5 y un 1,2 % de C"}>
      {(id) =>
        beat === 0 ? (
          items.map(([name, sub, share, rest], k) => (
            <g key={name}>
              <Micro x={84 + k * 156} y={120} r={60} id={`${id}-${k}`} share={share} rest={rest} />
              <T x={84 + k * 156} y={214} size={21} bold>
                {name}
              </T>
              <T x={84 + k * 156} y={242} size={18} color={TPAL.muted}>
                {sub}
              </T>
            </g>
          ))
        ) : (
          (
            [
              ["0,5 % de C", 0.562, "perlita 56 %", "ferrita 44 %", TPAL.steelLight],
              ["1,2 % de C", 0.946, "perlita 94,6 %", "cementita 5,4 %", TPAL.copperMid],
            ] as const
          ).map(([name, f, a, b, fill], k) => {
            const y = 70 + k * 122;
            return (
              <g key={name}>
                <T x={40} y={y - 10} size={20} bold anchor="start">
                  {name}
                </T>
                <rect x={40} y={y} width={400 * f} height={40} fill={TPAL.steelDark} pointerEvents="none" />
                <rect x={40 + 400 * f} y={y} width={400 * (1 - f)} height={40} fill={fill} pointerEvents="none" />
                <rect x={40} y={y} width={400} height={40} rx={4} fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
                <T x={40} y={y + 64} size={19} bold color={TPAL.steelStroke} anchor="start">
                  {a}
                </T>
                <T x={440} y={y + 64} size={19} bold color={k ? TPAL.copperDark : TPAL.ink} anchor="end">
                  {b}
                </T>
              </g>
            );
          })
        )
      }
    </Lienzo>
  );
}

function SteelScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const c = CARBON[state.c];
  const t = OVEN[state.t];
  const hb = hardness(c);
  const over = t - austenite(c);
  const good = [hb >= AIM[0] && hb <= AIM[1], over >= 0, over <= EXTRA];
  const ok = checkSteel(state).ok;
  const [x, y] = en(SMALL, c, t);
  return (
    <Lienzo label={`Acero con un ${n(c)} % de C calentado a ${t} °C`}>
      {(id) => (
        <>
          <Aceros p={SMALL} />
          <EjesPlano p={SMALL} xs={[0, 0.89]} ys={[723, 910]} xName="% de C" yName="°C" />
          <T x={232} y={32} size={16} bold color={TPAL.copperDark} anchor="end">
            austenita
          </T>
          <g pointerEvents="none">
            <path d={`M${x},${SMALL.y} V${y}`} stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="5 4" />
            <circle cx={x} cy={y} r={8} fill={!checked ? TPAL.accent : good[1] && good[2] ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={2} />
          </g>
          <Micro x={60} y={266} r={42} id={`${id}-r`} share={checked ? pearlite(c) : 0} rest={checked && c > EUTECTOID ? TPAL.copperMid : "#ffffff"} />
          <T x={114} y={258} size={16} bold anchor="start">
            {checked ? "Ya frío:" : "Al microscopio:"}
          </T>
          <T x={114} y={280} size={16} color={TPAL.muted} anchor="start">
            {checked ? `${Math.round(pearlite(c) * 100)} % de perlita` : "sin enfriar"}
          </T>
          <Mandos
            filas={[
              ["Carbono; %", "carbono", CARBON.map((v) => n(v)), state.c, (v) => change({ c: v })],
              ["Horno; °C", "horno", OVEN.map(String), state.t, (v) => change({ t: v })],
            ]}
            title="Eje normalizado"
            rows={[
              ["145 a 155 HB", checked ? `${Math.round(hb)} HB` : "sin enfriar", mark(checked, good[0])],
              ["Todo austenita", checked ? (good[1] ? "sí" : "no") : "sin enfriar", mark(checked, good[1])],
              ["Exceso: hasta 60 °C", checked ? (good[1] ? `${Math.round(over)} °C` : "no llega") : "sin enfriar", mark(checked, good[1] && good[2])],
            ]}
            badge={checked ? (ok ? "eje aceptado" : "eje rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "constituyentes",
    title: "De qué está hecho un acero",
    say: "La perlita no es una fase nueva: son láminas de ferrita y de cementita.",
    doubt: ["¿Dónde está el carbono?", "Casi todo está combinado con el hierro en la cementita, que tiene un 6,67 % de carbono. La ferrita apenas admite un 0,008 %."],
    steps: [
      <p key="a">A temperatura ambiente, un acero enfriado despacio tiene <strong>ferrita</strong>, blanda, y <strong>cementita</strong>, muy dura. En láminas alternas forman la <strong>perlita</strong>.</p>,
      <p key="b">En caliente aparece la <strong>austenita</strong>, que disuelve mucho más carbono. La <strong>martensita</strong> solo sale con un enfriamiento rápido: el temple.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "enfriamiento lento",
    title: "Lo que cambia al enfriar",
    say: "El acero ya es sólido durante todo este recorrido. Lo que cambia es su red.",
    doubt: ["He visto otros números", "Muchos textos dan 0,77 % para el eutectoide y 2,11 % como máximo de la austenita. Aquí se usan 0,89 % y 1,76 %. El razonamiento es el mismo."],
    steps: [
      <p key="a">Un acero con un 0,5&nbsp;% de C es todo austenita por encima de 805&nbsp;°C. Al cruzar la línea aparecen granos de ferrita, y el carbono se queda en la austenita.</p>,
      <p key="b">A <strong>723&nbsp;°C</strong>, la austenita que queda tiene un 0,89&nbsp;% de C y se transforma entera en perlita. Es la reacción <strong>eutectoide</strong>.</p>,
    ],
    scene: (beat) => <CoolScene beat={beat} />,
  },
  {
    eyebrow: "cantidades",
    title: "Contar la perlita",
    say: "Con más carbono hay más perlita, hasta el 0,89 %. A partir de ahí sobra carbono y sale cementita.",
    steps: [
      <p key="a">Con menos de un 0,89&nbsp;% de C, el acero es <strong>hipoeutectoide</strong>. Con más, <strong>hipereutectoide</strong>.</p>,
      <div key="b">
        <Formula tex="W_{perlita}=\frac{0{,}5}{0{,}89}\approx 0{,}56" />
        <Formula tex="W_{cementita}=\frac{1{,}2-0{,}89}{6{,}67-0{,}89}\approx 0{,}054" />
        <Note tone="purple">Es la regla de la palanca otra vez.</Note>
      </div>,
    ],
    scene: (beat) => <AmountScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "normalizar",
  title: "Un eje de 150 HB",
  say: "La dureza la pone la cantidad de perlita. La temperatura del horno la marca la línea del diagrama.",
  pista: "Para 150 HB hace falta algo más de la mitad de perlita. Calcula qué parte de 0,89 es eso.",
  lead: <>Un eje debe tener unos 150&nbsp;HB. Elige el acero y caliéntalo hasta que sea todo austenita, sin pasarte más de 60&nbsp;°C, para enfriarlo después al aire.</>,
  hint: "Ferrita, 90 HB; perlita, 200; cementita, 800. La dureza se estima como su media, según la cantidad de cada una.",
  action: "Calentar y enfriar",
  scene: (state, change) => <SteelScene state={state} change={change} />,
};

export default function L22HierroCarbono() {
  return <Leccion2 id="tec2b-22" title="El diagrama hierro-carbono" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { c: 5, t: 4 })} check={checkSteel} hojas={HOJAS} reto={RETO} />;
}
