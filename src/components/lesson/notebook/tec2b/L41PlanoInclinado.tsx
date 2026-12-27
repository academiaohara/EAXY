"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { Bloque, Cota, G, Suelo } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 2. Trabajo y plano inclinado. */

export const RAMPS = [1.6, 2.4, 3.2, 4.8] as const;
export const BOXES = [1, 2, 3] as const;
const BOX = 60;
const H = 0.8;
const MAX_F = 300;
const ROOM = 4;
const MIN_KG = 120;
export type Load = { ramp: number; boxes: number };
export const kilos = (s: Load) => BOXES[s.boxes] * BOX;
export const work = (kg: number, h: number) => kg * G * h;
/** Fuerza a lo largo de una rampa sin rozamiento, en N. */
export const pull = (s: Load) => Math.round(work(kilos(s), H) / RAMPS[s.ramp]);
/** Sitio que ocupa la rampa en el suelo, en metros. */
export const base = (s: Load) => Math.sqrt(RAMPS[s.ramp] ** 2 - H ** 2);

export function checkLoad(s: Load) {
  if (base(s) > ROOM) return { ok: false, message: `La rampa de ${n(RAMPS[s.ramp])} m pide poca fuerza, pero no cabe en los ${ROOM} m que hay hasta la pared.` };
  if (pull(s) > MAX_F) return { ok: false, message: `Hacen falta ${pull(s)} N y el cabrestante da ${MAX_F} N. El trabajo no se puede rebajar, pero sí repartirlo en más recorrido.` };
  if (kilos(s) < MIN_KG) return { ok: false, message: `Sube, pero solo ${kilos(s)} kg por viaje. Se piden ${MIN_KG} kg o más.` };
  return { ok: true, message: `Con 3,2 m bastan ${pull(s)} N. En vertical serían 1176 N: cuatro veces más fuerza en la cuarta parte de recorrido. El trabajo es el mismo, 941 J.` };
}

type State = Load & { checked: boolean };
const INITIAL: State = { ramp: 0, boxes: 2, checked: false };

function WorkScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una fuerza empuja una caja a lo largo de un espacio e" : "Solo trabaja la parte de la fuerza que va en la dirección del movimiento"}>
      {() =>
        beat === 0 ? (
          <>
            <Suelo x1={30} x2={450} y={214} />
            <Bloque x={136} y={212} w={76} h={66} />
            <rect x={302} y={146} width={76} height={66} rx={2} fill="none" stroke={TPAL.woodStroke} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
            <ForceArrow x1={34} y1={180} x2={94} y2={180} color={TPAL.warn} width={5} />
            <T x={60} y={164} size={24} bold color={TPAL.warn}>
              F
            </T>
            <Cota x1={136} y1={114} x2={340} y2={114} text="e" tx={238} ty={102} size={24} color={TPAL.blueprint} />
            <T x={240} y={270} size={22} bold>
              trabajo: fuerza por espacio
            </T>
          </>
        ) : (
          <>
            <Suelo x1={30} x2={450} y={234} />
            <Bloque x={120} y={232} w={90} h={70} />
            <path d="M330,100 V198" stroke={TPAL.muted} strokeWidth={1.8} strokeDasharray="5 5" pointerEvents="none" />
            <ForceArrow x1={166} y1={198} x2={330} y2={96} color={TPAL.warn} width={4.4} />
            <ForceArrow x1={166} y1={198} x2={332} y2={198} color={TPAL.blueprint} width={4.4} />
            <path d="M212,198 A46,46 0 0 0 205,174" fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />
            <T x={226} y={189} size={20} bold>
              α
            </T>
            <T x={234} y={128} size={24} bold color={TPAL.warn}>
              F
            </T>
            <T x={344} y={204} size={22} bold color={TPAL.blueprint} anchor="start">
              F cos α
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RampScene({ beat }: { beat: number }) {
  const deg = (Math.atan2(48, 360) * 180) / Math.PI;
  return (
    <Lienzo label={beat === 0 ? "Rampa de 6 m de base y 0,8 m de altura con un mueble de 120 kg" : "Dos rectángulos de fuerza por recorrido con la misma área"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M40,210 L400,162 V210 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
            <Bloque x={190} y={189} w={74} h={50} deg={-deg} text="120 kg" size={19} />
            <ForceArrow x1={232} y1={158} x2={302} y2={149} color={TPAL.warn} width={4.4} />
            <T x={274} y={136} size={22} bold color={TPAL.warn}>
              155 N
            </T>
            <Cota x1={418} y1={162} x2={418} y2={210} text="0,8 m" tx={428} ty={192} anchor="start" />
            <Cota x1={40} y1={232} x2={400} y2={232} text="6 m" tx={220} ty={256} />
            <T x={220} y={64} size={21} bold>
              la rampa mide 6,05 m
            </T>
          </>
        ) : (
          <>
            <path d="M40,40 V260 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            <rect x={41} y={66} width={40} height={193} fill={TPAL.warn} fillOpacity={0.55} stroke={TPAL.warn} strokeWidth={2} pointerEvents="none" />
            <rect x={110} y={233} width={302} height={26} fill={TPAL.blueprint} fillOpacity={0.45} stroke={TPAL.blueprint} strokeWidth={2} pointerEvents="none" />
            <T x={92} y={92} size={20} bold color={TPAL.warn} anchor="start">
              en vertical: 1176 N, 0,8 m
            </T>
            <T x={260} y={220} size={20} bold color={TPAL.blueprint}>
              por la rampa: 155 N, 6,05 m
            </T>
            <T x={260} y={156} size={23} bold>
              misma área: 941 J
            </T>
            <T x={440} y={284} size={18} color={TPAL.muted} anchor="end">
              recorrido
            </T>
            <T x={40} y={28} size={18} color={TPAL.muted}>
              fuerza
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RatioScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Más rampa, menos fuerza y el mismo trabajo" : "La fuerza y el peso guardan la proporción de la altura y la longitud"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={60}
            y={56}
            cols={["rampa", "fuerza", "trabajo"]}
            widths={[120, 120, 120]}
            rowH={48}
            size={22}
            rows={[
              ["2 m", "470 N", "941 J"],
              ["4 m", "235 N", "941 J"],
              ["8 m", "118 N", "941 J"],
            ]}
          />
        ) : (
          <>
            <path d="M60,226 L390,106 V226 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinejoin="round" pointerEvents="none" />
            <path d="M116,226 A56,56 0 0 0 112.6,207" fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />
            <T x={138} y={220} size={22} bold>
              β
            </T>
            <T x={206} y={150} size={23} bold color={TPAL.blueprint}>
              longitud
            </T>
            <T x={402} y={174} size={23} bold color={TPAL.accent} anchor="start">
              altura
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function LoadScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { ramp, boxes, checked } = state;
  const ok = checkLoad(state).ok;
  const k = 40;
  const [floor, bed, tail] = [226, 226 - H * k, 204];
  const foot = tail - base(state) * k;
  const deg = -(Math.asin(H / RAMPS[ramp]) * 180) / Math.PI;
  const fits = base(state) <= ROOM;
  const color = !checked ? TPAL.steelStroke : fits ? TPAL.steelStroke : TPAL.warn;
  return (
    <Lienzo label={`Rampa de ${n(RAMPS[ramp])} m con ${kilos(state)} kg`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Cargar un camión" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={`M${tail},110 H240 V${bed + 8} H${tail} Z`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
            <circle cx={224} cy={floor - 13} r={11} fill="#ffffff" stroke={TPAL.ink} strokeWidth={5} />
            <path d={`M${tail},${bed} H240`} stroke={TPAL.steelStroke} strokeWidth={4} />
            <rect x={28} y={130} width={tail - ROOM * k - 28} height={96} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={1.8} />
            <path d={`M${q(foot)},${floor} L${tail},${bed}`} stroke={color} strokeWidth={5} strokeLinecap="round" />
          </g>
          <Suelo x1={14} x2={240} y={floor} />
          <g transform={checked && ok ? `translate(223 ${bed - 1})` : `translate(${q((foot + tail) / 2)} ${q((floor + bed) / 2 - 2)}) rotate(${q(deg)})`} pointerEvents="none">
            {Array.from({ length: BOXES[boxes] }, (_, i) => (
              <rect key={i} x={q((i - BOXES[boxes] / 2) * 19)} y={-20} width={18} height={18} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.8} />
            ))}
          </g>
          <Cota x1={tail - ROOM * k} y1={250} x2={tail} y2={250} text="4 m libres" tx={tail - 80} ty={270} size={16} color={TPAL.muted} />
          <T x={124} y={302} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "se sube a 0,8 m" : !fits ? "la rampa no cabe" : pull(state) > MAX_F ? "la carga no se mueve" : `trabajo: ${Math.round(work(kilos(state), H))} J`}
          </T>
          <Mandos
            filas={[
              ["Longitud de la rampa; m", "rampa", RAMPS.map((v) => n(v)), ramp, (i) => change({ ramp: i })],
              ["Cajas de 60 kg por viaje", "cajas", BOXES.map(String), boxes, (i) => change({ boxes: i })],
            ]}
            title="Subida"
            rows={[
              ["Fuerza: hasta 300 N", checked ? `${pull(state)} N` : "sin probar", mark(checked, pull(state) <= MAX_F)],
              ["Cabe en 4 m", checked ? (fits ? "sí" : "no") : "sin probar", mark(checked, fits)],
              ["Por viaje: 120 kg o más", checked ? `${kilos(state)} kg` : "sin probar", mark(checked, kilos(state) >= MIN_KG)],
            ]}
            badge={checked ? (ok ? "carga arriba" : "otra combinación") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "trabajo",
    title: "Fuerza y desplazamiento",
    say: "Si empujas una pared y no se mueve, te cansas, pero en Física el trabajo es cero.",
    steps: [
      <div key="a">
        <p>Una fuerza hace <strong>trabajo</strong> cuando el cuerpo se desplaza. Se mide en julios.</p>
        <Formula tex="W=F\,e" />
      </div>,
      <div key="b">
        <p>Si la fuerza va inclinada, solo cuenta la parte que tira en la <strong>dirección del movimiento</strong>.</p>
        <Formula tex="W=F\,e\cos\alpha" />
      </div>,
    ],
    scene: (beat) => <WorkScene beat={beat} />,
  },
  {
    eyebrow: "plano inclinado",
    title: "Menos fuerza, más camino",
    say: "Aquí no hay rozamiento. Con él, la rampa costaría algo más de trabajo.",
    doubt: ["¿De dónde salen los 155 N?", "Del trabajo: 941 J repartidos en 6,05 m de rampa. También es la parte del peso que tira cuesta abajo."],
    steps: [
      <p key="a">Un mueble de 120&nbsp;kg <strong>pesa 1176&nbsp;N</strong>. Por la rampa se sube empujando con mucho menos.</p>,
      <div key="b">
        <p>A cambio, se recorre más. El <strong>trabajo</strong> solo depende de la altura.</p>
        <Formula tex="W=m\,g\,h=120\cdot 9{,}8\cdot 0{,}8\approx 941\ \text{J}" />
      </div>,
    ],
    scene: (beat) => <RampScene beat={beat} />,
  },
  {
    eyebrow: "ventaja mecánica",
    title: "Cuánta fuerza se ahorra",
    say: "Un tornillo es una rampa enrollada: por eso aprieta tanto con poca fuerza.",
    steps: [
      <p key="a">Con el doble de rampa hace falta la <strong>mitad de fuerza</strong>. El trabajo no cambia.</p>,
      <div key="b">
        <p>La fuerza es al peso como la altura a la longitud. Cuántas veces se reduce es la <strong>ventaja mecánica</strong>.</p>
        <Formula tex="\frac{F}{m\,g}=\frac{h}{\ell}=\operatorname{sen}\beta" />
        <Note tone="purple">Casi todos los mecanismos hacen lo mismo: cambian fuerza por recorrido.</Note>
      </div>,
    ],
    scene: (beat) => <RatioScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cargar un camión",
  title: "Una rampa que quepa",
  say: "El cabrestante tiene poca fuerza. Lo que le falta se compensa con recorrido.",
  pista: "Calcula el trabajo de subir la carga y divídelo entre la longitud de la rampa.",
  lead: <>Sube a 0,8&nbsp;m de altura 120&nbsp;kg o más por viaje, con un cabrestante de 300&nbsp;N.</>,
  hint: "Elige la rampa y cuántas cajas van en cada viaje. No hay rozamiento y hasta la pared quedan 4 m.",
  action: "Tirar de la carga",
  scene: (state, change) => <LoadScene state={state} change={change} />,
};

export default function L41PlanoInclinado() {
  return <Leccion2 id="tec2b-41" title="Trabajo y plano inclinado" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { ramp: 4, boxes: 3 })} check={checkLoad} hojas={HOJAS} reto={RETO} />;
}
