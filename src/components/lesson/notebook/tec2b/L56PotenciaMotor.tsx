"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";
import { CALIENTE, CALOR, Cilindro } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 7. Potencia y rendimiento de un motor. */

/** Potencia en kW: ciclos por segundo, aire que entra, gasolina que quema y parte que aprovecha. */
export const power = (rpm: number, litres: number, eta: number) => (rpm / 60 / 2) * litres * 0.0012 * (1 / 14.9) * 43700 * eta;
export const CYL = [2, 3, 4, 6] as const;
export const RPM = [2000, 3000, 4500, 6000] as const;
/** Litros de cada cilindro. */
const EACH = 0.5;
const [NEED, REV, BAY] = [75, 5000, 4];
export type Car = { cyl: number; rpm: number };
export const kw = (s: Car) => Math.round(power(RPM[s.rpm], CYL[s.cyl] * EACH, 0.3));

export function checkCar(s: Car) {
  const [c, r] = [CYL[s.cyl], RPM[s.rpm]];
  if (c > BAY) return { ok: false, message: `Bajo el capó caben ${BAY} cilindros en línea y has puesto ${c}.` };
  if (r > REV) return { ok: false, message: `A ${n(r)} rpm los pistones van demasiado deprisa: este motor admite hasta ${n(REV)} rpm.` };
  if (kw(s) < NEED) return { ok: false, message: `Con ${n(c * EACH)} litros a ${n(r)} rpm da ${kw(s)} kW, y hacen falta ${NEED} kW. Entra poco aire por segundo.` };
  return { ok: true, message: `Cuatro cilindros de medio litro a ${n(r)} rpm dan ${kw(s)} kW. Más giro o más cilindrada es lo mismo: más aire por segundo.` };
}

type State = Car & { checked: boolean };
const INITIAL: State = { cyl: 1, rpm: 1, checked: false };

function SizeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Diámetro y carrera de un cilindro" : "Cuatro cilindros de medio litro suman dos litros"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={150} y={94} width={130} height={104} fill={TPAL.waterSoft} />
              <path d="M148,266 V74 H282 V266" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
              <rect x={151} y={198} width={128} height={50} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M150,94 H280" stroke={TPAL.muted} strokeWidth={2} strokeDasharray="7 5" />
              <path d="M215,248 V288" stroke={TPAL.copperDark} strokeWidth={14} />
            </g>
            <Cota x1={150} y1={56} x2={280} y2={56} text="D = 89 mm" tx={215} ty={42} size={21} color={TPAL.accent} />
            <Cota x1={306} y1={94} x2={306} y2={198} text="C = 79,5 mm" tx={320} ty={153} size={21} anchor="start" color={TPAL.accent} />
            <T x={215} y={154} size={22} bold color={TPAL.water}>
              495 cm³
            </T>
          </>
        ) : (
          <>
            {[0, 1, 2, 3].map((k) => (
              <Cilindro key={k} x={90 + k * 100} y={70} w={76} stroke={58} deg={k % 3 ? 180 : 0} />
            ))}
            <T x={240} y={36} size={22} bold>
              4 × 0,5 litros = 2 litros
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ChainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En un segundo entran 60 gramos de aire y 4 gramos de gasolina" : "De 176 kW de calor salen 53 kW de trabajo"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={58}
            y={56}
            cols={["2 litros a 3000 rpm", "cada segundo"]}
            widths={[212, 152]}
            rowH={50}
            size={21}
            rows={[
              ["ciclos", "25"],
              ["aire", "60 g"],
              ["gasolina", "4 g"],
            ]}
          />
        ) : (
          <Barras
            x={156}
            y={74}
            w={220}
            max={176}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["calor", 176, "176 kW", CALOR],
              ["trabajo", 53, "53 kW", TPAL.ok],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function LossScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Los gases dan 107 kW al pistón y al eje llegan 80" : "Un diésel que gasta 9,5 kilos por hora da 34 kW"}>
      {() =>
        beat === 0 ? (
          <>
            <Cilindro x={110} y={70} w={90} stroke={66} deg={60} gas={CALIENTE} />
            <ForceArrow x1={174} y1={106} x2={250} y2={106} color={TPAL.warn} width={8} />
            <T x={262} y={102} size={21} bold color={TPAL.warn} anchor="start">
              107 kW
            </T>
            <T x={262} y={128} size={19} color={TPAL.muted} anchor="start">
              en el pistón
            </T>
            <ForceArrow x1={174} y1={226} x2={250} y2={226} color={TPAL.ok} width={6} />
            <T x={262} y={222} size={21} bold color={TPAL.ok} anchor="start">
              80 kW
            </T>
            <T x={262} y={248} size={19} color={TPAL.muted} anchor="start">
              en el eje
            </T>
          </>
        ) : (
          <Tabla
            x={58}
            y={56}
            cols={["motor diésel", "valor"]}
            widths={[212, 152]}
            rowH={50}
            size={21}
            hot={2}
            rows={[
              ["gasóleo", "9,5 kg/h"],
              ["calor", "114 kW"],
              ["potencia; 30 %", "34,2 kW"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function CarScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cyl, rpm, checked } = state;
  const ok = checkCar(state).ok;
  const c = CYL[cyl];
  const wide = c > BAY;
  const step = 37;
  return (
    <Lienzo label={`Motor de ${c} cilindros a ${RPM[rpm]} revoluciones por minuto`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor de un coche" />
          <path d="M44,60 H204" stroke={checked && wide ? TPAL.warn : TPAL.muted} strokeWidth={2.4} strokeDasharray="7 5" pointerEvents="none" />
          <T x={124} y={52} size={16} color={TPAL.muted}>
            hueco del capó
          </T>
          {Array.from({ length: c }, (_, k) => (
            <Cilindro key={k} x={124 + (k - (c - 1) / 2) * step} y={90} w={32} stroke={36} deg={k % 2 ? 180 : 0} gas={CALIENTE} />
          ))}
          <T x={124} y={236} size={18} bold>
            {`${n(c * EACH)} litros`}
          </T>
          <rect x={44} y={250} width={160} height={16} rx={3} fill={TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={1.6} pointerEvents="none" />
          {checked && <rect x={44} y={250} width={q(Math.min(1, kw(state) / 160) * 160)} height={16} rx={3} fill={ok ? TPAL.ok : TPAL.warn} pointerEvents="none" />}
          <path d={`M${44 + NEED},245 V271`} stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={124} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : wide ? "no cabe" : RPM[rpm] > REV ? "gira demasiado" : `da ${kw(state)} kW`}
          </T>
          <Mandos
            filas={[
              ["Cilindros de medio litro", "cilindros", CYL.map(String), cyl, (i) => change({ cyl: i })],
              ["Giro; rpm", "giro", RPM.map(String), rpm, (i) => change({ rpm: i })],
            ]}
            title="Motor"
            rows={[
              ["Potencia: 75 kW o más", checked ? `${kw(state)} kW` : "sin probar", mark(checked, kw(state) >= NEED)],
              ["Giro: hasta 5000 rpm", checked ? `${RPM[rpm]}` : "sin probar", mark(checked, RPM[rpm] <= REV)],
              ["Hueco: 4 cilindros", checked ? (wide ? "no cabe" : "cabe") : "sin probar", mark(checked, !wide)],
            ]}
            badge={checked ? (ok ? "motor aprobado" : "motor descartado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cilindrada",
    title: "Cuánto aire cabe",
    say: "La carrera es lo que recorre el pistón de arriba abajo.",
    doubt: ["¿Y el hueco que queda arriba?", "Es la cámara de combustión. Con una relación de compresión de 10,5, a este cilindro le quedan 495 / 9,5 = 52 cm³."],
    steps: [
      <div key="a">
        <p>El volumen que barre el pistón sale de su <strong>diámetro</strong> y su <strong>carrera</strong>.</p>
        <Formula tex="V_u=\frac{\pi\,D^2}{4}\,C\approx 495\ \text{cm}^3" />
      </div>,
      <p key="b">La <strong>cilindrada</strong> es la suma de todos los cilindros. Uno de cuatro tiempos se llena una vez cada <strong>dos vueltas</strong>.</p>,
    ],
    scene: (beat) => <SizeScene beat={beat} />,
  },
  {
    eyebrow: "de la gasolina al eje",
    title: "La potencia, paso a paso",
    say: "Se supone que el cilindro se llena del todo y que un kilo de gasolina da 43 700 kJ.",
    steps: [
      <div key="a">
        <p>A 3000&nbsp;rpm hay 25 ciclos por segundo. Cada litro de aire pesa 1,2&nbsp;g, y se necesitan <strong>14,9&nbsp;g de aire por gramo de gasolina</strong>.</p>
      </div>,
      <div key="b">
        <p>El calor de esa gasolina, por el <strong>rendimiento</strong>, es la potencia.</p>
        <Formula tex="P=176\cdot 0{,}3\approx 53\ \text{kW}" />
        <Note tone="purple">Son unos 72 caballos.</Note>
      </div>,
    ],
    scene: (beat) => <ChainScene beat={beat} />,
  },
  {
    eyebrow: "rendimientos",
    title: "Lo que se queda por el camino",
    say: "Para medir la potencia en el eje se frena el motor en un banco de pruebas.",
    doubt: ["¿Qué es el rendimiento volumétrico?", "La parte del cilindro que se llena de verdad. Sin turbo, como mucho llega al 95 %, porque el aire tiene poco tiempo para entrar."],
    steps: [
      <div key="a">
        <p>La potencia <strong>indicada</strong> es la que dan los gases. La <strong>efectiva</strong>, la que llega al eje. Entre ambas está el <strong>rendimiento mecánico</strong>.</p>
        <Formula tex="\eta_m=\frac{80}{107}\approx 0{,}75" />
      </div>,
      <div key="b">
        <p>También se puede partir del <strong>consumo</strong>. Con 43&nbsp;200&nbsp;kJ por kilo de gasóleo:</p>
        <Formula tex="P=\frac{9{,}5\cdot 43200}{3600}\cdot 0{,}3=34{,}2\ \text{kW}" />
      </div>,
    ],
    scene: (beat) => <LossScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "motor de un coche",
  title: "Aire por segundo",
  say: "Dos litros a 3000 rpm dan 53 kW. A partir de ahí, todo va en proporción.",
  pista: "El doble de cilindros, o el doble de giro, da el doble de potencia.",
  lead: <>Elige los cilindros y el giro para que el motor dé 75&nbsp;kW o más.</>,
  hint: "Caben 4 cilindros y el motor admite 5000 rpm. La raya de la barra marca los 75 kW.",
  action: "Probar en el banco",
  scene: (state, change) => <CarScene state={state} change={change} />,
};

export default function L56PotenciaMotor() {
  return <Leccion2 id="tec2b-56" title="Potencia y rendimiento de un motor" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cyl: 4, rpm: 4 })} check={checkCar} hojas={HOJAS} reto={RETO} />;
}
