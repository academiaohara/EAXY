"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { CALIENTE, CALOR, Ciclo, Equipo, GAMMA, K0, politropica } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 4. Turbina de gas: el ciclo Brayton. */

/** Cuántas veces sube la temperatura al comprimir `r` veces la presión. */
const heat = (r: number) => r ** ((GAMMA - 1) / GAMMA);
/** Rendimiento ideal, en %, según la relación de presiones. */
export const brayton = (r: number) => (1 - 1 / heat(r)) * 100;
export const RATIO = [5, 10, 40] as const;
export const GAS = [800, 1200, 1500] as const;
const [T1, NET, ETA, BLADE] = [300, 420, 45, 1250];
export type Turbine = { r: number; t: number };
/** Trabajo del compresor y de la turbina, en kJ por kg de aire (cp = 1 kJ/kg·K). */
export const spent = (s: Turbine) => Math.round(T1 * (heat(RATIO[s.r]) - 1));
export const given = (s: Turbine) => Math.round(((GAS[s.t] + K0) * brayton(RATIO[s.r])) / 100);
export const net = (s: Turbine) => given(s) - spent(s);
export const eta = (s: Turbine) => Math.round(brayton(RATIO[s.r]));

export function checkTurbine(s: Turbine) {
  if (GAS[s.t] > BLADE) return { ok: false, message: `Los gases entran a ${GAS[s.t]} °C y los álabes aguantan ${BLADE} °C. Se deforman.` };
  if (eta(s) < ETA) return { ok: false, message: `Comprimiendo solo ${RATIO[s.r]} veces, el rendimiento ideal es del ${eta(s)} %, y se pide el ${ETA} %.` };
  if (net(s) < NET) return { ok: false, message: `La turbina da ${given(s)} kJ, pero el compresor se queda ${spent(s)} kJ. Sobran ${net(s)} kJ y hacen falta ${NET} kJ. ${s.r === 2 ? "Comprimir tanto gasta demasiado." : "Los gases entran poco calientes."}` };
  return { ok: true, message: `Cada kilo de aire da ${given(s)} kJ en la turbina, y el compresor consume ${spent(s)} kJ. Quedan ${net(s)} kJ para el alternador.` };
}

type State = Turbine & { checked: boolean };
const INITIAL: State = { r: 0, t: 0, checked: false };

/** Turbina de gas en línea: compresor, cámara y turbina en el mismo eje. */
function Grupo({ x, y, s = 1, bad = false }: { x: number; y: number; s?: number; bad?: boolean }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${s})`} pointerEvents="none">
      <path d="M-86,0 H86" stroke={TPAL.ink} strokeWidth={6} />
      <path d="M-50,-14 V-52 H-30 M30,-52 H50 V-14" fill="none" stroke={TPAL.steelStroke} strokeWidth={7} strokeLinejoin="round" />
      <Equipo kind="compresor" x={-64} y={0} />
      <Equipo kind="camara" x={0} y={-52} />
      <Equipo kind="turbina" x={64} y={0} bad={bad} />
    </g>
  );
}

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Compresor, cámara de combustión y turbina en un mismo eje" : "Turborreactor: los gases salen a gran velocidad"}>
      {() =>
        beat === 0 ? (
          <>
            <Grupo x={226} y={188} s={1.35} />
            <ForceArrow x1={50} y1={188} x2={102} y2={188} color={TPAL.water} width={4} />
            <ForceArrow x1={350} y1={224} x2={400} y2={224} color={CALOR} width={4} />
            <T x={74} y={172} size={20} bold color={TPAL.water}>
              aire
            </T>
            <T x={226} y={76} size={20} bold color={TPAL.warn}>
              cámara
            </T>
            <T x={140} y={250} size={20} bold>
              compresor
            </T>
            <T x={306} y={250} size={20} bold color={TPAL.blueprint}>
              turbina
            </T>
            <T x={410} y={230} size={20} bold color={TPAL.warn} anchor="start">
              gases
            </T>
          </>
        ) : (
          <>
            <path d="M92,92 H300 L356,124 V184 L300,216 H92 Z" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} strokeLinejoin="round" pointerEvents="none" />
            <path d="M110,154 H302" stroke={TPAL.ink} strokeWidth={7} pointerEvents="none" />
            <g transform="translate(142 154) scale(1.3)">
              <Equipo kind="compresor" x={0} y={0} />
            </g>
            <g transform="translate(270 154) scale(1.3)">
              <Equipo kind="turbina" x={0} y={0} />
            </g>
            <rect x={182} y={102} width={48} height={26} rx={10} fill={CALIENTE} stroke={TPAL.warn} strokeWidth={2} pointerEvents="none" />
            <rect x={182} y={180} width={48} height={26} rx={10} fill={CALIENTE} stroke={TPAL.warn} strokeWidth={2} pointerEvents="none" />
            <ForceArrow x1={30} y1={154} x2={84} y2={154} color={TPAL.water} width={4} />
            <ForceArrow x1={364} y1={154} x2={452} y2={154} color={CALOR} width={8} />
            <ForceArrow x1={260} y1={262} x2={150} y2={262} color={TPAL.ok} width={6} />
            <T x={272} y={269} size={22} bold color={TPAL.ok} anchor="start">
              empuje
            </T>
            <T x={406} y={132} size={20} bold color={TPAL.warn}>
              chorro
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const V: Plano = { x: 70, y: 256, w: 360, h: 200, x0: 0, x1: 10, y0: 0, y1: 7 };
const V2 = 4 * (1 / 6) ** (1 / GAMMA);
const V4 = 2.6 * 6 ** (1 / GAMMA);
const TRAMOS = [politropica(4, 1, V2, GAMMA), [[V2, 6], [2.6, 6]] as const, politropica(2.6, 6, V4, GAMMA), [[V4, 1], [4, 1]] as const];
const E: Plano = { x: 74, y: 250, w: 350, h: 180, x0: 0, x1: 22, y0: 0, y1: 70 };
function CycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ciclo Brayton: dos adiabáticas y dos isobáricas" : "El rendimiento ideal crece con la relación de presiones"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={V} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
            <Ciclo p={V} tramos={TRAMOS} colors={[TPAL.steelStroke, TPAL.warn, TPAL.blueprint, TPAL.water]} fill={TPAL.okSoft} puntos={[[0, 22], [-14, 10], [14, 2], [12, -8]]} />
            <T x={142} y={66} size={20} bold color={TPAL.warn}>
              cámara
            </T>
            <T x={234} y={156} size={20} bold color={TPAL.blueprint} anchor="start">
              turbina
            </T>
            <T x={80} y={222} size={18} bold color={TPAL.steelStroke} anchor="start">
              compresor
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={E} xs={[1, 5, 10, 20]} ys={[20, 40, 60]} xName="relación de presiones" yName="%" size={16} />
            <Linea p={E} pts={Array.from({ length: 43 }, (_, k) => [1 + k / 2, brayton(1 + k / 2)] as const)} color={TPAL.blueprint} width={4} />
            {[5, 10].map((r) => {
              const [x, y] = en(E, r, brayton(r));
              return (
                <g key={r}>
                  <circle cx={x} cy={y} r={7} fill={TPAL.warn} pointerEvents="none" />
                  <T x={x + 12} y={y + 24} size={21} bold color={TPAL.warn} anchor="start">
                    {`${Math.round(brayton(r))} %`}
                  </T>
                </g>
              );
            })}
          </>
        )
      }
    </Lienzo>
  );
}

function RealScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 710 kJ que da la turbina, el compresor se queda 279" : "El regenerador calienta el aire comprimido con los gases de escape"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={158}
            y={52}
            w={216}
            max={710}
            h={42}
            gap={74}
            size={21}
            rows={[
              ["da la turbina", 710, "710 kJ", TPAL.blueprint],
              ["usa el compresor", 279, "279 kJ", TPAL.steelStroke],
              ["queda libre", 431, "431 kJ", TPAL.ok],
            ]}
          />
        ) : (
          <>
            <path d="M152,190 V150 M152,106 V78 H196 M262,78 H318 V186" fill="none" stroke={TPAL.steelStroke} strokeWidth={6} strokeLinejoin="round" pointerEvents="none" />
            <path d="M340,190 H400 V128 H176 M128,128 H70" fill="none" stroke={CALOR} strokeWidth={6} strokeLinejoin="round" pointerEvents="none" />
            <path d="M120,204 H320" stroke={TPAL.ink} strokeWidth={6} pointerEvents="none" />
            <Equipo kind="compresor" x={140} y={204} />
            <Equipo kind="camara" x={229} y={78} />
            <Equipo kind="turbina" x={318} y={204} />
            <rect x={126} y={104} width={52} height={48} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.6} pointerEvents="none" />
            <ForceArrow x1={92} y1={128} x2={48} y2={128} color={CALOR} width={4} />
            <T x={152} y={262} size={20} bold>
              compresor
            </T>
            <T x={326} y={262} size={20} bold color={TPAL.blueprint}>
              turbina
            </T>
            <T x={229} y={42} size={20} bold color={TPAL.warn}>
              cámara
            </T>
            <T x={112} y={96} size={20} bold color={TPAL.accent} anchor="end">
              regenerador
            </T>
            <T x={62} y={160} size={19} color={TPAL.warn}>
              escape
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function TurbineScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { r, t, checked } = state;
  const ok = checkTurbine(state).ok;
  const melts = checked && GAS[t] > BLADE;
  const w = (v: number) => q((v / 1200) * 150);
  return (
    <Lienzo label={`Turbina de gas: presión por ${RATIO[r]} y gases a ${GAS[t]} °C`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Turbina de una central" />
          <Grupo x={122} y={134} bad={melts} />
          <T x={48} y={184} size={17} bold>
            {`por ${RATIO[r]}`}
          </T>
          <T x={190} y={184} size={17} bold color={TPAL.warn}>
            {`${GAS[t]} °C`}
          </T>
          <T x={122} y={48} size={17} color={TPAL.muted}>
            por kilo de aire
          </T>
          {checked && !melts && (
            <g pointerEvents="none">
              <rect x={30} y={206} width={w(given(state))} height={18} fill={TPAL.blueprint} fillOpacity={0.8} />
              <rect x={30} y={236} width={w(spent(state))} height={18} fill={TPAL.steelStroke} fillOpacity={0.8} />
              <T x={36 + w(given(state))} y={221} size={16} bold color={TPAL.blueprint} anchor="start">
                {`${given(state)} kJ`}
              </T>
              <T x={36 + w(spent(state))} y={251} size={16} bold color={TPAL.steelStroke} anchor="start">
                {`compresor: ${spent(state)} kJ`}
              </T>
            </g>
          )}
          <T x={122} y={296} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "turbina parada" : melts ? "los álabes se deforman" : `quedan ${net(state)} kJ`}
          </T>
          <Mandos
            filas={[
              ["Relación de presiones", "presiones", RATIO.map(String), r, (i) => change({ r: i })],
              ["Gases a la entrada; °C", "gases", GAS.map(String), t, (i) => change({ t: i })],
            ]}
            title="Turbina"
            rows={[
              ["Rendimiento: 45 % o más", checked ? `${eta(state)} %` : "sin probar", mark(checked, eta(state) >= ETA)],
              ["Queda: 420 kJ o más", checked ? `${net(state)} kJ` : "sin probar", mark(checked, net(state) >= NET)],
              ["Álabes: hasta 1250 °C", checked ? `${GAS[t]} °C` : "sin probar", mark(checked, GAS[t] <= BLADE)],
            ]}
            badge={checked ? (ok ? "turbina en marcha" : "turbina descartada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "turbina de gas",
    title: "Un fuego que no para",
    say: "En la cámara entra mucho más aire del que hace falta para quemar: el sobrante enfría los gases.",
    steps: [
      <p key="a">El <strong>compresor</strong> mete aire a presión, en la <strong>cámara</strong> se quema el combustible y los gases mueven la <strong>turbina</strong>. La combustión es continua.</p>,
      <p key="b">En un <strong>turborreactor</strong>, la turbina solo mueve el compresor. El resto de la energía sale como un chorro muy rápido, y el avión avanza por reacción.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "ciclo Brayton",
    title: "Comprimir más rinde más",
    say: "También se llama ciclo Joule.",
    doubt: ["¿Por qué dos adiabáticas?", "Porque el aire cruza el compresor y la turbina tan deprisa que casi no intercambia calor. En la cámara, en cambio, se calienta sin que varíe la presión."],
    steps: [
      <p key="a">Son <strong>dos adiabáticas</strong>, en el compresor y en la turbina, y <strong>dos isobáricas</strong>, en la cámara y en el aire exterior.</p>,
      <div key="b">
        <p>El rendimiento ideal depende de la <strong>relación de presiones</strong>. De 1 a 10&nbsp;bar:</p>
        <Formula tex="\eta=1-\frac{1}{r_p^{\,0{,}286}}=1-\frac{1}{1{,}93}\approx 0{,}48" />
      </div>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "de lo ideal a lo real",
    title: "El compresor también come",
    say: "Una turbina sencilla aprovecha entre el 30 y el 35 % del combustible.",
    steps: [
      <p key="a">Parte del trabajo de la turbina se gasta en <strong>mover el compresor</strong>. Al alternador solo llega la diferencia.</p>,
      <div key="b">
        <p>Los gases de escape salen muy calientes. En el <strong>ciclo regenerativo</strong> calientan el aire ya comprimido.</p>
        <Note tone="purple">El aire llega más caliente a la cámara y hace falta menos combustible.</Note>
      </div>,
    ],
    scene: (beat) => <RealScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "turbina de una central",
  title: "Lo que queda para el alternador",
  say: "Más presión da más rendimiento, pero el compresor se lleva una parte mayor.",
  pista: "Compara lo que da la turbina con lo que pide el compresor. Comprimir 40 veces sale caro.",
  lead: <>Ajusta la turbina para que queden 420&nbsp;kJ o más por kilo de aire, con un rendimiento ideal del 45&nbsp;%.</>,
  hint: "Los álabes aguantan 1250 °C. Las barras muestran lo que da la turbina y lo que gasta el compresor.",
  action: "Poner en marcha",
  scene: (state, change) => <TurbineScene state={state} change={change} />,
};

export default function L53Brayton() {
  return <Leccion2 id="tec2b-53" title="Turbina de gas: el ciclo Brayton" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { r: 3, t: 3 })} check={checkTurbine} hojas={HOJAS} reto={RETO} />;
}
