"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Huso, LIQ, SOL, en, leeX, leeY, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 5. Aleaciones isomorfas: Cu-Ni. */

export const NICKEL = [20, 30, 40, 50, 60] as const;
export const HEAT = [1200, 1250, 1275, 1300] as const;
export const SERVICE = 1200;
export type Cast = { ni: number; heat: number };
export const solidus = (c: number) => leeY(SOL, c);
export const liquidus = (c: number) => leeY(LIQ, c);
/** Fracción de líquido de una aleación con un `c` % de Ni a `t` °C. */
export function liquid(c: number, t: number) {
  if (t >= liquidus(c)) return 1;
  if (t <= solidus(c)) return 0;
  const [cl, cs] = [leeX(LIQ, t), leeX(SOL, t)];
  return (cs - c) / (cs - cl);
}

export function checkCast(s: Cast) {
  const c = NICKEL[s.ni];
  const t = HEAT[s.heat];
  if (solidus(c) <= SERVICE) return { ok: false, message: `Con un ${c} % de Ni, la aleación empieza a fundir a unos ${Math.round(solidus(c))} °C. A 1200 °C la pieza ya no es del todo sólida: falta níquel.` };
  if (liquid(c, t) < 1) return { ok: false, message: `Con un ${c} % de Ni, el último cristal funde a unos ${Math.round(liquidus(c))} °C. A ${t} °C todavía queda sólido${liquidus(c) > HEAT[3] ? ", y este horno no pasa de 1300 °C" : ""}.` };
  return { ok: true, message: "Con un 40 % de Ni empieza a fundir a 1238 °C y termina a unos 1281 °C. Trabaja sólida a 1200 °C y se cuela líquida a 1300 °C." };
}

type State = Cast & { checked: boolean };
const INITIAL: State = { ni: 0, heat: 0, checked: false };

const BIG: Plano = { x: 66, y: 256, w: 370, h: 214, x0: 0, x1: 100, y0: 1000, y1: 1500 };
const SMALL: Plano = { x: 52, y: 250, w: 180, h: 200, x0: 10, x1: 70, y0: 1100, y1: 1400 };
/** Recorta una línea del diagrama al intervalo de composiciones del recuadro pequeño. */
const cut = (pts: readonly Punto[]): Punto[] => [[10, leeY(pts, 10)], ...pts.filter(([c]) => c > 10 && c < 70), [70, leeY(pts, 70)]];
const LIQ2 = cut(LIQ);
const SOL2 = cut(SOL);

function TwinsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Datos del cobre y del níquel" : "Comparación de tres parejas de metales"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={20}
            y={56}
            cols={["", "cobre", "níquel"]}
            widths={[160, 140, 140]}
            rowH={50}
            size={20}
            rows={[
              ["red", "FCC", "FCC"],
              ["radio", "0,128 nm", "0,125 nm"],
              ["funde a", "1085 °C", "1455 °C"],
            ]}
          />
        ) : (
          <Tabla
            x={20}
            y={56}
            cols={["pareja", "red", "radio", "¿se disuelven?"]}
            widths={[96, 96, 108, 140]}
            rowH={50}
            size={20}
            hot={0}
            rows={[
              ["Cu y Ni", "igual", "parecido", "del todo"],
              ["Cu y W", "distinta", "parecido", "no"],
              ["Na y K", "igual", "distinto", "no del todo"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function PointScene({ beat }: { beat: number }) {
  const [ax, ay] = en(BIG, 60, 1100);
  const [bx, by] = en(BIG, 35, 1250);
  const [lx] = en(BIG, 32, 1250);
  const [sx] = en(BIG, 43, 1250);
  return (
    <Lienzo label={beat === 0 ? "Punto A: 60 % de Ni a 1100 °C, todo sólido" : "Punto B: 35 % de Ni a 1250 °C, con líquido y sólido"}>
      {() => (
        <>
          <Huso p={BIG} liq={LIQ} sol={SOL} />
          <EjesPlano p={BIG} xs={beat ? [0, 100] : [0, 60, 100]} ys={beat ? [1000, 1250, 1500] : [1000, 1100, 1500]} xName="% de Ni" yName="°C" />
          <T x={130} y={82} size={19} bold color={TPAL.copperDark}>
            líquido
          </T>
          <T x={370} y={226} size={19} bold color={TPAL.blueprint}>
            sólido α
          </T>
          {beat === 0 ? (
            <g>
              <path d={`M${BIG.x},${ay} H${ax} V${BIG.y}`} fill="none" stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
              <circle cx={ax} cy={ay} r={7} fill={TPAL.warn} pointerEvents="none" />
              <T x={ax + 14} y={ay - 6} size={20} bold color={TPAL.warn} anchor="start">
                A
              </T>
            </g>
          ) : (
            <g>
              <g pointerEvents="none">
                <path d={`M${lx},${by} V${BIG.y} M${sx},${by} V${BIG.y}`} stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="4 4" />
                <path d={`M${lx},${by} H${sx}`} stroke={TPAL.accent} strokeWidth={5} />
                <circle cx={bx} cy={by} r={6} fill={TPAL.warn} />
              </g>
              <T x={bx - 2} y={by - 14} size={20} bold color={TPAL.warn} anchor="end">
                B
              </T>
              <T x={lx - 2} y={274} size={15} bold color={TPAL.copperDark} anchor="end">
                32
              </T>
              <T x={sx} y={274} size={15} bold color={TPAL.blueprint}>
                43
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MeltScene({ beat }: { beat: number }) {
  const x = en(BIG, 50, 1000)[0];
  const [y1, y2] = [en(BIG, 0, 1280)[1], en(BIG, 0, 1320)[1]];
  return (
    <Lienzo label={beat === 0 ? "Aleación con un 50 % de Ni: funde entre 1280 y 1320 °C" : "Fracción de líquido al calentar la aleación"}>
      {() =>
        beat === 0 ? (
          <>
            <Huso p={BIG} liq={LIQ} sol={SOL} />
            <EjesPlano p={BIG} xs={[0, 50, 100]} ys={[1000, 1500]} xName="% de Ni" yName="°C" />
            <g pointerEvents="none">
              <path d={`M${x},${BIG.y} V${BIG.y - BIG.h}`} stroke={TPAL.ink} strokeWidth={2} strokeDasharray="6 4" />
              <path d={`M${x},${y1} V${y2}`} stroke={TPAL.warn} strokeWidth={7} />
              <circle cx={x} cy={y1} r={6} fill={TPAL.warn} />
              <circle cx={x} cy={y2} r={6} fill={TPAL.warn} />
            </g>
            <T x={x + 14} y={y1 + 24} size={18} bold color={TPAL.warn} anchor="start">
              empieza: 1280 °C
            </T>
            <T x={x - 14} y={y2 - 12} size={18} bold color={TPAL.warn} anchor="end">
              termina: 1320 °C
            </T>
          </>
        ) : (
          (
            [
              ["1270 °C", 0],
              ["1290 °C", liquid(50, 1290)],
              ["1310 °C", liquid(50, 1310)],
              ["1330 °C", 1],
            ] as const
          ).map(([name, f], k) => {
            const bx = 40 + k * 108;
            const h = 150;
            return (
              <g key={name}>
                <rect x={bx} y={70} width={76} height={h} fill={TPAL.blueprintSoft} pointerEvents="none" />
                <rect x={bx} y={70} width={76} height={h * f} fill={TPAL.copperLight} pointerEvents="none" />
                <rect x={bx} y={70} width={76} height={h} rx={4} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
                <T x={bx + 38} y={248} size={19} bold>
                  {name}
                </T>
                <T x={bx + 38} y={f > 0.5 ? 100 : 206} size={18} bold color={f > 0.5 ? TPAL.copperDark : TPAL.blueprint}>
                  {f > 0.5 ? "líquido" : "sólido"}
                </T>
              </g>
            );
          })
        )
      }
    </Lienzo>
  );
}

function CastScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { ni, heat, checked } = state;
  const c = NICKEL[ni];
  const t = HEAT[heat];
  const ok = checkCast(state).ok;
  const solid = solidus(c) > SERVICE;
  const fluid = liquid(c, t) === 1;
  const [x, ys] = en(SMALL, c, SERVICE);
  const yt = en(SMALL, c, t)[1];
  return (
    <Lienzo label={`Aleación con un ${c} % de Ni, en servicio a 1200 °C y colada a ${t} °C`}>
      {() => (
        <>
          <Huso p={SMALL} liq={LIQ2} sol={SOL2} />
          <EjesPlano p={SMALL} xs={[20, 40, 60]} ys={[1100, 1200, 1300, 1400]} xName="% de Ni" yName="°C" />
          <g pointerEvents="none">
            <path d={`M${SMALL.x},${ys} H${SMALL.x + SMALL.w}`} stroke={TPAL.blueprintDark} strokeWidth={1.6} strokeDasharray="6 4" />
            <path d={`M${x},${ys} V${yt} M${x},${SMALL.y} v-9`} stroke={TPAL.ink} strokeWidth={2} />
            <circle cx={x} cy={yt} r={8} fill={!checked ? TPAL.accent : fluid ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={2} />
            <circle cx={x} cy={ys} r={5} fill={!checked ? TPAL.blueprintDark : solid ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={1.4} />
          </g>
          <T x={SMALL.x + 8} y={76} size={16} bold color={TPAL.copperDark} anchor="start">
            líquido
          </T>
          <T x={SMALL.x + SMALL.w - 8} y={238} size={16} bold color={TPAL.blueprint} anchor="end">
            sólido α
          </T>
          <Caption x={14} y={308} text="Punto grande: colada; pequeño: servicio" />
          <Mandos
            filas={[
              ["Níquel; %", "níquel", NICKEL.map(String), ni, (v) => change({ ni: v })],
              ["Temperatura de colada; °C", "colada", HEAT.map(String), heat, (v) => change({ heat: v })],
            ]}
            title="Pieza de horno"
            rows={[
              ["1200 °C: sólida", checked ? (solid ? "sí" : "funde") : "sin probar", mark(checked, solid)],
              ["Colada: sin cristales", checked ? (fluid ? "sí" : "queda sólido") : "sin probar", mark(checked, fluid)],
            ]}
            badge={checked ? (ok ? "aleación válida" : "aleación rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "solubilidad total",
    title: "Dos metales casi gemelos",
    say: "Si los átomos se parecen, uno puede ocupar el sitio del otro en cualquier proporción.",
    doubt: ["¿Qué quiere decir isomorfo?", "Que en estado sólido hay una sola fase, con la misma red en todas las composiciones."],
    steps: [
      <p key="a">El cobre y el níquel se disuelven en cualquier proporción, también en sólido. Forman siempre una única fase, α: es un sistema <strong>isomorfo</strong>.</p>,
      <p key="b">Hacen falta la misma <strong>red</strong>, un <strong>tamaño</strong> parecido, la misma <strong>valencia</strong> y electronegatividades cercanas. Si algo falla, la disolución no es total.</p>,
    ],
    scene: (beat) => <TwinsScene beat={beat} />,
  },
  {
    eyebrow: "diagrama Cu-Ni",
    title: "Un punto, dos lecturas",
    say: "Primero mira en qué zona cae el punto. Solo necesitas la palanca si hay dos fases.",
    doubt: ["¿Composición o cantidad?", "La composición de cada fase se lee en los extremos de la isoterma. La cantidad se calcula con la palanca."],
    steps: [
      <p key="a">El punto A cae en una zona de <strong>una fase</strong>. Todo es sólido α y su composición es la de la aleación: 60&nbsp;% de Ni.</p>,
      <div key="b">
        <p>El punto B tiene un 35&nbsp;% de Ni y cae entre las dos líneas. El líquido lleva un 32&nbsp;% y el sólido, un 43&nbsp;%.</p>
        <Formula tex="W_L=\frac{43-35}{43-32}\approx 0{,}73" />
      </div>,
    ],
    scene: (beat) => <PointScene beat={beat} />,
  },
  {
    eyebrow: "intervalo de fusión",
    title: "Fundir poco a poco",
    say: "Entre las dos líneas la aleación es una pasta: cristales dentro de un líquido.",
    steps: [
      <p key="a">Con un 50&nbsp;% de Ni, la aleación <strong>empieza</strong> a fundir al cruzar el solidus y <strong>termina</strong> al cruzar el liquidus.</p>,
      <div key="b">
        <p>Entre medias, la parte líquida crece con la temperatura.</p>
        <Note tone="purple">Para usar la pieza importa el solidus. Para colarla, el liquidus.</Note>
      </div>,
    ],
    scene: (beat) => <MeltScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "elegir la aleación",
  title: "Sólida en uso, líquida al colar",
  say: "Son dos condiciones opuestas: más níquel aguanta más calor, pero cuesta más fundirlo.",
  pista: "A 1200 °C, el punto debe quedar por debajo del solidus. En la colada, por encima del liquidus.",
  lead: <>Una pieza de Cu-Ni trabajará a 1200&nbsp;°C y debe seguir del todo sólida. El horno llega a 1300&nbsp;°C y hay que colarla sin ningún cristal.</>,
  hint: "Elige el níquel y la temperatura de colada. Los dos puntos se mueven en el diagrama.",
  action: "Colar y probar",
  scene: (state, change) => <CastScene state={state} change={change} />,
};

export default function L20CobreNiquel() {
  return <Leccion2 id="tec2b-20" title="Aleaciones isomorfas: Cu-Ni" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { ni: 5, heat: 4 })} check={checkCast} hojas={HOJAS} reto={RETO} />;
}
