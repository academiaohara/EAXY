"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { CALIENTE, CALOR, CARNOT, CARNOT_P, Ciclo, Focos, K0 } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 9. Refrigeración: ciclo de Carnot y eficiencia. */

/** Eficiencia máxima de una máquina frigorífica entre dos temperaturas en °C. */
export const cop = (cold: number, hot: number) => (cold + K0) / (hot - cold);
export const COLD = [-10, -25, -40] as const;
export const HOT = [20, 35, 55] as const;
/** Congelador a −18 °C, cocina a 25 °C, 100 W de calor que sacar, mitad de la eficiencia de Carnot. */
const [INSIDE, KITCHEN, LOAD, LIMIT] = [-18, 25, 100, 50];
export type Freezer = { cold: number; hot: number };
export const watts = (s: Freezer) => Math.round(LOAD / (cop(COLD[s.cold], HOT[s.hot]) / 2));
const deg = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v)}`;

export function checkFreezer(s: Freezer) {
  const [c, h] = [COLD[s.cold], HOT[s.hot]];
  if (c > INSIDE) return { ok: false, message: `La placa fría está a ${deg(c)} °C y el congelador a ${deg(INSIDE)} °C: el calor entraría en vez de salir.` };
  if (h < KITCHEN) return { ok: false, message: `La rejilla está a ${h} °C y la cocina a ${KITCHEN} °C. No puede soltar calor a un sitio más caliente.` };
  if (watts(s) > LIMIT) return { ok: false, message: `Enfría, pero salvar ${h - c} grados de diferencia pide ${watts(s)} W, y el límite son ${LIMIT} W. ${s.cold === 2 && s.hot === 2 ? "Los dos focos están" : s.cold === 2 ? "El foco frío está" : "El foco caliente está"} más lejos de lo necesario.` };
  return { ok: true, message: `Entre ${deg(c)} y ${h} °C bastan ${watts(s)} W para sacar ${LOAD} W de calor. Cada foco pasa unos pocos grados de lo justo.` };
}

type State = Freezer & { checked: boolean };
const INITIAL: State = { cold: 0, hot: 2, checked: false };

/** Ciclo de Carnot recorrido al revés. */
const TRAMOS: Punto[][] = [...CARNOT].reverse().map((t) => [...t].reverse());
function CycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Máquina frigorífica entre dos focos" : "Ciclo de Carnot recorrido al revés"}>
      {() =>
        beat === 0 ? (
          <Focos x={210} hot="cocina" cold="nevera" name="frigorífico" qc="Q_c" qf="Q_f" w="W" reverse />
        ) : (
          <>
            <EjesPlano abierto p={CARNOT_P} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
            <Ciclo p={CARNOT_P} tramos={TRAMOS} colors={[TPAL.steelStroke, TPAL.water, TPAL.steelStroke, TPAL.warn]} fill={TPAL.accentSoft} puntos={[[0, -13], [-6, 23], [16, 6], [14, -8]]} />
            <T x={176} y={104} size={20} bold color={TPAL.warn} anchor="start">
              cede calor
            </T>
            <T x={256} y={243} size={20} bold color={TPAL.water}>
              absorbe calor
            </T>
            <ForceArrow x1={126} y1={214} x2={169} y2={152} color={TPAL.accent} width={2.6} />
            <T x={114} y={234} size={20} bold color={TPAL.accent}>
              trabajo
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function CopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con 100 J de trabajo se sacan 300 J de calor" : "Cuanto mayor es el salto de temperatura, menor la eficiencia"}>
      {() =>
        beat === 0 ? (
          <Focos x={210} hot="cocina" cold="nevera" name="frigorífico" qc="400 J" qf="300 J" w="100 J" reverse widths={[10, 8, 3]} />
        ) : (
          <Tabla
            x={42}
            y={72}
            cols={["frío", "caliente", "salto", "máxima"]}
            widths={[98, 106, 92, 100]}
            rowH={50}
            size={21}
            hot={1}
            rows={[
              ["23 °C", "35 °C", "12", "24,7"],
              ["−10 °C", "28 °C", "38", "6,9"],
              ["−25 °C", "35 °C", "60", "4,1"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function RealScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una máquina real gasta más que la ideal" : "Pista de hielo: 100 kW de frío con 34 kW de trabajo"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={52}
            y={72}
            cols={["para sacar 194 W", "gasta"]}
            widths={[236, 140]}
            rowH={52}
            size={21}
            rows={[
              ["máquina de Carnot", "28 W"],
              ["una real; al 60 %", "47 W"],
            ]}
          />
        ) : (
          <Focos x={210} hot="42 °C" cold="hielo a −4 °C" name="equipo" qc="134 kW" qf="100 kW" w="34 kW" reverse widths={[10, 8, 3]} />
        )
      }
    </Lienzo>
  );
}

function FreezerScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cold, hot, checked } = state;
  const ok = checkFreezer(state).ok;
  const [c, h] = [COLD[cold], HOT[hot]];
  const [cools, dumps] = [c < INSIDE, h > KITCHEN];
  const enough = cools && dumps && watts(state) <= LIMIT;
  return (
    <Lienzo label={`Placa fría a ${c} grados y rejilla a ${h} grados`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Congelador en la cocina" />
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={28} y={64} width={128} height={190} rx={6} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} />
            <rect x={42} y={78} width={100} height={124} rx={3} fill={checked && !cools ? CALIENTE : TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
            <rect x={128} y={86} width={9} height={108} fill={TPAL.water} />
            <rect x={96} y={212} width={46} height={32} rx={10} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d={`M176,84 ${Array.from({ length: 6 }, (_, k) => `H${k % 2 ? 172 : 192} v${k < 5 ? 22 : 0}`).join(" ")}`} fill="none" stroke={CALOR} strokeWidth={4} />
          </g>
          {checked && <ForceArrow x1={cools ? 84 : 126} y1={176} x2={cools ? 126 : 84} y2={176} color={cools ? TPAL.water : TPAL.warn} width={4} />}
          {checked && <ForceArrow x1={dumps ? 200 : 236} y1={176} x2={dumps ? 236 : 200} y2={176} color={dumps ? CALOR : TPAL.warn} width={4} />}
          <T x={84} y={108} size={17} bold color={TPAL.water}>
            −18 °C
          </T>
          <T x={84} y={144} size={16}>
            {`placa ${deg(c)}`}
          </T>
          <T x={196} y={56} size={17} bold color={TPAL.warn}>
            {`${h} °C`}
          </T>
          <T x={204} y={230} size={16} color={TPAL.muted}>
            cocina
          </T>
          <T x={204} y={254} size={16} color={TPAL.muted}>
            25 °C
          </T>
          <T x={122} y={296} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "desenchufado" : !cools ? "la comida se calienta" : !dumps ? "el calor no sale" : ok ? "congela con poco gasto" : "congela, pero gasta mucho"}
          </T>
          <Mandos
            filas={[
              ["Placa fría; °C", "placa", COLD.map(deg), cold, (i) => change({ cold: i })],
              ["Rejilla trasera; °C", "rejilla", HOT.map(String), hot, (i) => change({ hot: i })],
            ]}
            title="Congelador"
            rows={[
              ["Saca calor de dentro", checked ? (cools ? "sí" : "no") : "sin probar", mark(checked, cools)],
              ["Lo suelta en la cocina", checked ? (dumps ? "sí" : "no") : "sin probar", mark(checked, dumps)],
              ["Gasto: hasta 50 W", checked ? (cools && dumps ? `${q(watts(state))} W` : "no enfría") : "sin probar", mark(checked, enough)],
            ]}
            badge={checked ? (ok ? "ajuste correcto" : "ajuste descartado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "máquina frigorífica",
    title: "Subir calor cuesta trabajo",
    say: "El frío no se fabrica: lo que se hace es sacar calor.",
    doubt: ["¿Se enfría la cocina si dejo la nevera abierta?", "No. Lo que sale por detrás es el calor de dentro más el trabajo del motor. La cocina acaba más caliente."],
    steps: [
      <div key="a">
        <p>El calor va solo de lo caliente a lo frío. Para llevarlo <strong>al revés</strong> hay que gastar trabajo.</p>
        <Formula tex="Q_c=Q_f+W" />
      </div>,
      <p key="b">El modelo ideal es el ciclo de Carnot <strong>recorrido al revés</strong>. El gas absorbe calor en frío y lo cede en caliente. El área es el trabajo que hay que darle.</p>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "eficiencia",
    title: "Puede pasar de uno",
    say: "Se llama eficiencia o COP. No es un rendimiento, porque el calor no se crea: se traslada.",
    steps: [
      <div key="a">
        <p>La <strong>eficiencia</strong> compara el calor que se saca con el trabajo que cuesta.</p>
        <Formula tex="\varepsilon=\frac{Q_f}{W}=\frac{300}{100}=3" />
      </div>,
      <div key="b">
        <p>La mayor posible depende de los focos, <strong>en kelvin</strong>. Entre −10 y 28&nbsp;°C:</p>
        <Formula tex="\varepsilon=\frac{T_f}{T_c-T_f}=\frac{263}{38}\approx 6{,}9" />
      </div>,
    ],
    scene: (beat) => <CopScene beat={beat} />,
  },
  {
    eyebrow: "máquinas reales",
    title: "La ideal y la real",
    say: "En la pista de hielo, el equipo gasta el doble que uno de Carnot.",
    steps: [
      <div key="a">
        <p>Una máquina real tiene rozamientos y necesita focos más separados. <strong>Gasta más</strong> que la de Carnot.</p>
        <Note tone="purple">Cada grado de más en el salto se paga en electricidad.</Note>
      </div>,
      <p key="b">A una pista de hielo le entran 100&nbsp;kW de calor. Con 34&nbsp;kW de trabajo se sacan, y fuera se ceden <strong>134&nbsp;kW de calor</strong>, que pueden calentar una piscina.</p>,
    ],
    scene: (beat) => <RealScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "ajustar un congelador",
  title: "El salto justo",
  say: "Las flechas muestran hacia dónde va el calor.",
  pista: "El calor solo pasa de lo caliente a lo frío. Asegura eso y deja el salto más pequeño.",
  lead: <>Ajusta la placa y la rejilla para mantener −18&nbsp;°C gastando 50&nbsp;W como mucho.</>,
  hint: "Hay que sacar 100 W de calor. El equipo tiene la mitad de la eficiencia de Carnot.",
  action: "Enchufar",
  scene: (state, change) => <FreezerScene state={state} change={change} />,
};

export default function L58Frio() {
  return <Leccion2 id="tec2b-58" title="Refrigeración: ciclo de Carnot y eficiencia" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cold: 3, hot: 3 })} check={checkFreezer} hojas={HOJAS} reto={RETO} />;
}
