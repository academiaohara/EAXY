"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { CALOR, Focos, K0 } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 11. La bomba de calor. */

/** Eficiencia en calefacción de un equipo que llega al 40 % de la ideal. */
export const heating = (out: number, water: number) => (0.4 * (water + K0)) / (water - out);
export const VALVE = ["verano", "invierno"] as const;
export const MOTOR = [1, 2, 3] as const;
export const WATER = [35, 50, 65] as const;
const [NEED, SUPPLY, OUTSIDE] = [6, 2.5, 0];
export type House = { valve: number; motor: number; water: number };
export const factor = (s: House) => Math.round(heating(OUTSIDE, WATER[s.water]) * 10) / 10;
/** Calor que llega a la casa, en kW. */
export const warmth = (s: House) => Math.round(MOTOR[s.motor] * factor(s) * 10) / 10;

export function checkHouse(s: House) {
  const [m, w] = [MOTOR[s.motor], WATER[s.water]];
  if (s.valve === 0) return { ok: false, message: "La válvula está en verano: el equipo saca calor de la casa y lo echa a la calle. Dentro hace cada vez más frío." };
  if (m > SUPPLY) return { ok: false, message: `El motor pide ${m} kW y la instalación admite ${n(SUPPLY)} kW. Salta el automático.` };
  if (warmth(s) < NEED) return { ok: false, message: `Con el agua a ${w} °C, cada kW eléctrico da ${n(factor(s))} kW de calor. Llegan ${n(warmth(s))} kW y la casa pierde ${NEED} kW.` };
  return { ok: true, message: `Con el agua a ${w} °C, ${m} kW eléctricos dan ${n(warmth(s))} kW de calor. Los ${n(Math.round((warmth(s) - m) * 10) / 10)} kW de diferencia salen del aire de la calle.` };
}

type State = House & { checked: boolean };
const INITIAL: State = { valve: 0, motor: 0, water: 2, checked: false };

/** Casa en sección con el tejado y una unidad exterior a la izquierda. */
function Casa({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  return (
    <g strokeLinejoin="round" pointerEvents="none">
      <path d={`M${x},${y} H${x + w} V${y + h} H${x} Z`} fill={fill} stroke={TPAL.steelStroke} strokeWidth={3} />
      <path d={`M${x - 12},${y} L${x + w / 2},${y - h * 0.42} L${x + w + 12},${y} Z`} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={3} />
    </g>
  );
}
function Exterior({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 27} y={y - 22} width={54} height={44} rx={4} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
      <circle cx={x - 5} cy={y} r={16} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
      <path d={`M${x - 18},${y} H${x + 8} M${x - 5},${y - 13} V${y + 13}`} stroke={TPAL.steelStroke} strokeWidth={2.4} />
    </g>
  );
}

function SeasonScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En invierno, el calor de la calle entra en casa" : "En verano, el calor de casa sale a la calle"}>
      {() => (
        <>
          <Casa x={240} y={124} w={180} h={138} fill={beat ? TPAL.waterSoft : "#fdeee6"} />
          <path d="M20,264 H460" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
          <Exterior x={182} y={240} />
          <ForceArrow x1={beat ? 320 : 138} y1={190} x2={beat ? 138 : 320} y2={190} color={CALOR} width={8} />
          <T x={96} y={168} size={21} bold color={beat ? TPAL.warn : TPAL.water}>
            {beat ? "calle a 35 °C" : "calle a 5 °C"}
          </T>
          <T x={344} y={160} size={21} bold color={beat ? TPAL.water : TPAL.warn}>
            {beat ? "casa a 25 °C" : "casa a 21 °C"}
          </T>
          <T x={96} y={54} size={24} bold>
            {beat ? "verano" : "invierno"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function FactorScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con 1 kWh eléctrico entran 4 kWh de calor en casa" : "Una estufa da 1 kWh por cada kWh; la bomba de calor, 4"}>
      {() =>
        beat === 0 ? (
          <Focos x={210} hot="casa" cold="calle" name="bomba" qc="4 kWh" qf="3 kWh" w="1 kWh" reverse widths={[11, 8, 3]} />
        ) : (
          <>
            <T x={240} y={52} size={21} bold>
              calor con 1 kWh eléctrico
            </T>
            <Barras
              x={176}
              y={88}
              w={210}
              max={4}
              h={46}
              gap={86}
              size={22}
              rows={[
                ["estufa", 1, "1 kWh", TPAL.steelStroke],
                ["bomba de calor", 4, "4 kWh", TPAL.ok],
              ]}
            />
          </>
        )
      }
    </Lienzo>
  );
}

const G: Plano = { x: 74, y: 250, w: 350, h: 180, x0: -10, x1: 15, y0: 0, y1: 6 };
function ColdScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La eficiencia baja cuando fuera hace más frío" : "Un mismo equipo enfría la pista de hielo y calienta la piscina"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={G} xs={[-10, 0, 10]} ys={[2, 4, 6]} xName="temperatura de la calle; °C" yName="eficiencia" size={16} />
            <Linea p={G} pts={Array.from({ length: 24 }, (_, k) => [-10 + k, heating(-10 + k, 35)] as const)} color={TPAL.ok} width={4} />
            <Linea p={G} pts={Array.from({ length: 26 }, (_, k) => [-10 + k, heating(-10 + k, 55)] as const)} color={TPAL.warn} width={4} />
            <T x={en(G, 5, 0)[0]} y={en(G, 5, heating(5, 35))[1] - 16} size={20} bold color={TPAL.ok} anchor="end">
              suelo a 35 °C
            </T>
            <T x={en(G, 4, 0)[0]} y={en(G, 4, heating(4, 55))[1] + 34} size={20} bold color={TPAL.warn}>
              radiador a 55 °C
            </T>
          </>
        ) : (
          <Focos x={210} hot="piscina" cold="pista de hielo" name="equipo" qc="134 kW" qf="100 kW" w="34 kW" reverse widths={[10, 8, 3]} />
        )
      }
    </Lienzo>
  );
}

function HouseScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { valve, motor, water, checked } = state;
  const ok = checkHouse(state).ok;
  const winter = valve === 1;
  const trips = MOTOR[motor] > SUPPLY;
  const heat = winter && !trips ? warmth(state) : 0;
  return (
    <Lienzo label={`Válvula en ${VALVE[valve]}, motor de ${MOTOR[motor]} kW y agua a ${WATER[water]} grados`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Casa en enero" />
          <Casa x={104} y={110} w={122} h={122} fill={checked ? (ok ? "#fdeee6" : TPAL.waterSoft) : "#ffffff"} />
          <path d="M10,234 H240" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
          <Exterior x={56} y={210} />
          {checked && !trips && <ForceArrow x1={winter ? 34 : 152} y1={168} x2={winter ? 152 : 34} y2={168} color={winter ? CALOR : TPAL.warn} width={winter ? Math.max(3, heat) : 5} />}
          <T x={46} y={136} size={17} bold color={TPAL.water}>
            0 °C
          </T>
          <T x={166} y={140} size={17} bold>
            {`agua ${WATER[water]} °C`}
          </T>
          {checked && winter && !trips && (
            <T x={184} y={206} size={18} bold color={ok ? TPAL.ok : TPAL.warn}>
              {`${n(heat)} kW`}
            </T>
          )}
          <T x={56} y={258} size={17} bold color={TPAL.blueprint}>
            {`${MOTOR[motor]} kW`}
          </T>
          <T x={122} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "equipo apagado" : !winter ? "enfría la casa" : trips ? "salta el automático" : ok ? "la casa está caliente" : "la casa se enfría"}
          </T>
          <Mandos
            filas={[
              ["Válvula de cuatro vías", "válvula", VALVE, valve, (i) => change({ valve: i })],
              ["Motor; kW", "motor", MOTOR.map(String), motor, (i) => change({ motor: i })],
              ["Agua de calefacción; °C", "agua", WATER.map(String), water, (i) => change({ water: i })],
            ]}
            title="Bomba de calor"
            rows={[
              ["Calor: 6 kW o más", checked ? `${n(heat)} kW` : "sin probar", mark(checked, heat >= NEED)],
              ["Motor: hasta 2,5 kW", checked ? `${MOTOR[motor]} kW` : "sin probar", mark(checked, !trips)],
            ]}
            badge={null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "bomba de calor",
    title: "Una nevera al revés",
    say: "Incluso a 5 °C, el aire de la calle tiene calor que se puede sacar.",
    doubt: ["¿Cómo cambia de invierno a verano?", "Una válvula de cuatro vías invierte el paso del refrigerante. El aparato que era condensador pasa a ser evaporador, y al contrario."],
    steps: [
      <p key="a">Es la misma máquina que un frigorífico, con otro <strong>objetivo</strong>: aquí interesa el calor que se cede. En invierno, el foco frío es la <strong>calle</strong>.</p>,
      <p key="b">En verano se invierte el circuito. El foco frío es la <strong>casa</strong>, y el calor se echa fuera.</p>,
    ],
    scene: (beat) => <SeasonScene beat={beat} />,
  },
  {
    eyebrow: "eficiencia en calefacción",
    title: "Un kilovatio hora que da cuatro",
    say: "No se crea energía: tres de cada cuatro partes vienen de la calle.",
    steps: [
      <div key="a">
        <p>Ahora se compara el calor <strong>cedido</strong> con el trabajo. Siempre es uno más que la eficiencia en frío.</p>
        <Formula tex="\varepsilon=\frac{Q_c}{W}=\frac{4}{1}=4=\frac{Q_f}{W}+1" />
      </div>,
      <div key="b">
        <p>Una <strong>estufa eléctrica</strong> convierte cada kWh en un kWh de calor. Su eficiencia es 1.</p>
        <Note tone="purple">La bomba da el mismo calor con la cuarta parte de electricidad.</Note>
      </div>,
    ],
    scene: (beat) => <FactorScene beat={beat} />,
  },
  {
    eyebrow: "cuándo rinde más",
    title: "Cuanto menos salto, mejor",
    say: "La gráfica es para un equipo que alcanza el 40 % de la eficiencia ideal.",
    steps: [
      <p key="a">Con más frío fuera o el agua más caliente, el <strong>salto</strong> crece y la eficiencia baja. Por eso el suelo radiante, con agua a 35&nbsp;°C, le va tan bien.</p>,
      <p key="b">A veces sirven <strong>los dos lados</strong>. Un polideportivo puede enfriar la pista de hielo y calentar la piscina con el mismo equipo.</p>,
    ],
    scene: (beat) => <ColdScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "calentar una casa",
  title: "Enero, a cero grados",
  say: "La flecha enseña hacia dónde va el calor y cuánto llega.",
  pista: "Con el agua menos caliente, cada kilovatio eléctrico mueve más calor.",
  lead: <>La casa pierde 6&nbsp;kW de calor. Ajusta la bomba para que los reponga.</>,
  hint: "La instalación eléctrica admite 2,5 kW. En la calle hay 0 °C.",
  action: "Encender",
  scene: (state, change) => <HouseScene state={state} change={change} />,
};

export default function L60BombaCalor() {
  return <Leccion2 id="tec2b-60" title="La bomba de calor" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { valve: 2, motor: 3, water: 3 })} check={checkHouse} hojas={HOJAS} reto={RETO} />;
}
