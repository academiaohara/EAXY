"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { CALIENTE, CARNOT, CARNOT_P, Ciclo, K0 } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 2. El ciclo de Carnot. */

/** Rendimiento máximo, en %, entre dos temperaturas en °C. */
export const carnot = (hot: number, cold: number) => (1 - (cold + K0) / (hot + K0)) * 100;
export const HOT = [300, 500, 700, 900] as const;
export const COLD = [10, 40, 90] as const;
const [GOAL, METAL, RIVER] = [65, 750, 15];
export type Foci = { hot: number; cold: number };
export const limit = (s: Foci) => Math.round(carnot(HOT[s.hot], COLD[s.cold]));

export function checkFoci(s: Foci) {
  const [h, c] = [HOT[s.hot], COLD[s.cold]];
  if (c < RIVER) return { ok: false, message: `El río está a ${RIVER} °C. No puede enfriar nada hasta ${c} °C: el calor no pasa de lo frío a lo caliente.` };
  if (h > METAL) return { ok: false, message: `A ${h} °C el rendimiento sería mayor, pero los tubos pierden resistencia a partir de ${METAL} °C.` };
  if (limit(s) < GOAL) return { ok: false, message: `En kelvin, 1 − ${c + K0}/${h + K0} da un máximo del ${limit(s)} %, y se pide el ${GOAL} %. ${s.cold === 2 ? "El foco frío está demasiado caliente." : "Falta temperatura en el foco caliente."}` };
  return { ok: true, message: `1 − 313/973 da un ${limit(s)} %. Es el techo de cualquier motor entre 700 y 40 °C; uno real se queda bastante por debajo.` };
}

type State = Foci & { checked: boolean };
const INITIAL: State = { hot: 1, cold: 2, checked: false };

function CycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Expansión: primero isoterma y después adiabática" : "Ciclo de Carnot completo"}>
      {() => (
        <>
          <EjesPlano abierto p={CARNOT_P} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
          {beat === 0 ? (
            <>
              <Linea p={CARNOT_P} pts={CARNOT[0]} color={TPAL.warn} width={4} />
              <Linea p={CARNOT_P} pts={CARNOT[1]} color={TPAL.steelStroke} width={4} />
            </>
          ) : (
            <Ciclo p={CARNOT_P} tramos={CARNOT} colors={[TPAL.warn, TPAL.steelStroke, TPAL.water, TPAL.steelStroke]} fill={TPAL.okSoft} puntos={[[0, -13], [14, -8], [16, 6], [-6, 23]]} />
          )}
          <T x={176} y={104} size={20} bold color={TPAL.warn} anchor="start">
            recibe calor
          </T>
          <T x={268} y={174} size={20} bold color={TPAL.steelStroke} anchor="start">
            se enfría solo
          </T>
          {beat > 0 && (
            <>
              <T x={250} y={243} size={20} bold color={TPAL.water}>
                cede calor
              </T>
              <ForceArrow x1={126} y1={214} x2={169} y2={152} color={TPAL.ok} width={2.6} />
              <T x={114} y={234} size={20} bold color={TPAL.ok}>
                trabajo
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function KelvinScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Entre 900 y 20 °C, el máximo es el 75 %" : "Las diferencias coinciden en grados y en kelvin; los cocientes, no"}>
      {() =>
        beat === 0 ? (
          <>
            <Barras
              x={128}
              y={60}
              w={230}
              max={1173}
              h={44}
              gap={84}
              size={22}
              rows={[
                ["caliente", 1173, "1173 K", TPAL.warn],
                ["frío", 293, "293 K", TPAL.water],
              ]}
            />
            <T x={240} y={256} size={24} bold color={TPAL.ok}>
              rendimiento máximo: 75 %
            </T>
          </>
        ) : (
          <Tabla
            x={50}
            y={62}
            cols={["60 y 20 grados", "en °C", "en K"]}
            widths={[164, 100, 116]}
            rowH={50}
            size={21}
            rows={[
              ["valores", "60; 20", "333; 293"],
              ["diferencia", "40", "40"],
              ["cociente", "3", "1,14"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function LimitScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al subir el foco caliente o bajar el frío, el máximo crece" : "Una central entre 540 y 40 °C no puede pasar del 62 %"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={50}
            y={48}
            cols={["caliente", "frío", "máximo"]}
            widths={[126, 126, 126]}
            rowH={48}
            size={22}
            hot={2}
            rows={[
              ["300 °C", "40 °C", "45 %"],
              ["540 °C", "90 °C", "55 %"],
              ["540 °C", "40 °C", "62 %"],
              ["900 °C", "40 °C", "73 %"],
            ]}
          />
        ) : (
          <>
            <T x={240} y={58} size={21} bold>
              central entre 540 y 40 °C
            </T>
            <Barras
              x={150}
              y={96}
              w={250}
              max={100}
              h={44}
              gap={80}
              size={22}
              rows={[
                ["Carnot", 62, "62 %", TPAL.ok],
                ["una real", 40, "unos 40 %", TPAL.blueprint],
              ]}
            />
          </>
        )
      }
    </Lienzo>
  );
}

function FociScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { hot, cold, checked } = state;
  const ok = checkFoci(state).ok;
  const y = (t: number) => q(262 - ((t + K0) / 1200) * 206);
  const [a, b] = [y(HOT[hot]), y(COLD[cold])];
  const melts = checked && HOT[hot] > METAL;
  const river = checked && COLD[cold] < RIVER;
  return (
    <Lienzo label={`Focos a ${HOT[hot]} y ${COLD[cold]} °C`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Temperatura en kelvin" />
          <g pointerEvents="none">
            <rect x={56} y={a} width={62} height={262 - a} fill={melts ? TPAL.warn : CALIENTE} stroke={TPAL.warn} strokeWidth={2} />
            <rect x={150} y={b} width={62} height={262 - b} fill={TPAL.waterSoft} stroke={river ? TPAL.warn : TPAL.water} strokeWidth={2} />
            <path d={`M56,${b} H150`} stroke={TPAL.water} strokeWidth={2} strokeDasharray="6 5" />
            <path d="M34,262 H234" stroke={TPAL.ink} strokeWidth={2.4} />
          </g>
          <T x={87} y={a - 9} size={18} bold color={TPAL.warn}>
            {`${HOT[hot] + K0} K`}
          </T>
          <T x={181} y={b - 9} size={18} bold color={TPAL.water}>
            {`${COLD[cold] + K0} K`}
          </T>
          <T x={87} y={282} size={17}>
            caliente
          </T>
          <T x={181} y={282} size={17}>
            frío
          </T>
          <T x={130} y={310} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "central sin encender" : river ? "el río no enfría tanto" : melts ? "los tubos ceden" : `máximo: ${limit(state)} %`}
          </T>
          <Mandos
            filas={[
              ["Foco caliente; °C", "caliente", HOT.map(String), hot, (i) => change({ hot: i })],
              ["Foco frío; °C", "frío", COLD.map(String), cold, (i) => change({ cold: i })],
            ]}
            title="Central"
            rows={[
              ["Máximo: 65 % o más", checked ? `${limit(state)} %` : "sin probar", mark(checked, limit(state) >= GOAL)],
              ["Tubos: hasta 750 °C", checked ? `${HOT[hot]} °C` : "sin probar", mark(checked, HOT[hot] <= METAL)],
              ["Río a 15 °C", checked ? (river ? "no llega" : "enfría") : "sin probar", mark(checked, COLD[cold] >= RIVER)],
            ]}
            badge={checked ? (ok ? "central viable" : "central descartada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "un ciclo ideal",
    title: "Dos isotermas y dos adiabáticas",
    say: "Carnot lo propuso en 1824 para averiguar cuánto trabajo se puede sacar del calor, sin entrar en cómo es la máquina.",
    steps: [
      <p key="a">El gas se expande tocando el foco caliente, sin cambiar de temperatura. Después sigue <strong>aislado</strong> y se enfría hasta la del foco frío.</p>,
      <p key="b">Al volver, cede calor al foco frío. La última compresión, también aislada, lo <strong>calienta</strong> hasta el principio. El área es el trabajo.</p>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "rendimiento de Carnot",
    title: "Solo importan las temperaturas",
    say: "No aparecen ni el gas, ni el tamaño, ni el combustible.",
    doubt: ["¿Por qué se simplifica tanto?", "El calor de cada isoterma es proporcional a su temperatura en kelvin. Al dividir uno entre otro, todo lo demás se va."],
    steps: [
      <div key="a">
        <p>El rendimiento máximo depende de los <strong>dos focos</strong>. Entre 900 y 20&nbsp;°C:</p>
        <Formula tex="\eta=1-\frac{T_f}{T_c}=1-\frac{293}{1173}\approx 0{,}75" />
      </div>,
      <div key="b">
        <p>Las temperaturas van <strong>en kelvin</strong>. Con grados Celsius el cociente no significa nada.</p>
        <Note tone="purple">Suma 273 antes de dividir.</Note>
      </div>,
    ],
    scene: (beat) => <KelvinScene beat={beat} />,
  },
  {
    eyebrow: "un techo para todos",
    title: "Ningún motor lo supera",
    say: "Llegar al 100 % exigiría un foco frío a cero kelvin.",
    doubt: ["¿Y si alguien lo superase?", "Podría mover con él un frigorífico de Carnot y pasar calor de lo frío a lo caliente sin gastar nada. Eso no ocurre nunca."],
    steps: [
      <p key="a">Para subir el techo hay dos caminos: <strong>calentar más</strong> el foco caliente o <strong>enfriar</strong> el frío.</p>,
      <p key="b">Los motores reales se quedan por debajo: tienen <strong>rozamiento</strong> y el calor pasa con saltos de temperatura.</p>,
    ],
    scene: (beat) => <LimitScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "central junto a un río",
  title: "Un techo del 65 %",
  say: "Las barras están en kelvin. Cuanto más distintas sean, mejor.",
  pista: "Suma 273 a las dos temperaturas, divide la fría entre la caliente y réstalo de 1.",
  lead: <>Elige los dos focos para que el rendimiento máximo sea del 65&nbsp;% o más.</>,
  hint: "Los tubos aguantan 750 °C. El foco frío se enfría con un río que está a 15 °C.",
  action: "Encender la central",
  scene: (state, change) => <FociScene state={state} change={change} />,
};

export default function L51Carnot() {
  return <Leccion2 id="tec2b-51" title="El ciclo de Carnot" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { hot: 4, cold: 3 })} check={checkFoci} hojas={HOJAS} reto={RETO} />;
}
