"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lista, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { CALOR, Equipo, Lazo } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 10. La instalación frigorífica. */

/** Presión (bar) y temperatura de ebullición (°C) del R-134a. */
const BOIL: readonly Punto[] = [[1, -26], [2, -10], [3, 1], [4, 9], [5, 16], [6, 22], [8, 31], [10, 39], [13, 50], [16, 58], [20, 67]];
const boil = (bar: number) => BOIL.find(([p]) => p === bar)![1];
export const LOW = [1, 2, 4] as const;
export const HIGH = [5, 10, 20] as const;
const [FRIDGE, KITCHEN, RATIO] = [4, 25, 6];
export type Circuit = { low: number; high: number };
const deg = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v)}`;

export function checkCircuit(s: Circuit) {
  const [l, h] = [LOW[s.low], HIGH[s.high]];
  if (boil(l) >= FRIDGE) return { ok: false, message: `A ${l} bar, el refrigerante hierve a ${deg(boil(l))} °C, más caliente que la nevera. No le quita calor.` };
  if (boil(h) <= KITCHEN) return { ok: false, message: `A ${h} bar, el vapor se condensa a ${boil(h)} °C, por debajo de los ${KITCHEN} °C de la cocina. No puede soltar el calor ni volver a líquido.` };
  if (h / l > RATIO) return { ok: false, message: `Enfriaría, pero pasar de ${l} a ${h} bar es multiplicar la presión por ${h / l}. El compresor llega a ${RATIO} veces.` };
  return { ok: true, message: `A ${l} bar hierve a ${deg(boil(l))} °C y enfría la nevera; a ${h} bar se condensa a ${boil(h)} °C y suelta el calor en la cocina.` };
}

type State = Circuit & { checked: boolean };
const INITIAL: State = { low: 2, high: 0, checked: false };
const TUBOS = [TPAL.copperMid, TPAL.water, TPAL.water, CALOR] as const;

function LoopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El evaporador absorbe calor y el condensador lo cede" : "El compresor sube la presión y la válvula la baja"}>
      {() => (
        <>
          <Lazo l={130} r={330} t={84} b={230} colors={TUBOS} />
          <Equipo kind="condensador" x={230} y={84} />
          <Equipo kind="valvula" x={330} y={157} />
          <Equipo kind="evaporador" x={230} y={230} />
          <Equipo kind="compresor" x={130} y={157} />
          {beat === 0 ? (
            <>
              <ForceArrow x1={284} y1={60} x2={284} y2={22} color={CALOR} width={5} />
              <ForceArrow x1={284} y1={292} x2={284} y2={254} color={TPAL.water} width={5} />
              <T x={210} y={48} size={20} bold color={TPAL.warn}>
                condensador
              </T>
              <T x={210} y={278} size={20} bold color={TPAL.water}>
                evaporador
              </T>
              <T x={300} y={44} size={19} color={TPAL.warn} anchor="start">
                cede calor
              </T>
              <T x={300} y={284} size={19} color={TPAL.water} anchor="start">
                absorbe calor
              </T>
            </>
          ) : (
            <>
              <T x={96} y={152} size={20} bold anchor="end">
                sube la
              </T>
              <T x={96} y={178} size={20} bold anchor="end">
                presión
              </T>
              <T x={362} y={152} size={20} bold color={TPAL.copperDark} anchor="start">
                baja la
              </T>
              <T x={362} y={178} size={20} bold color={TPAL.copperDark} anchor="start">
                presión
              </T>
              <T x={230} y={48} size={20} bold color={TPAL.warn}>
                alta presión
              </T>
              <T x={230} y={278} size={20} bold color={TPAL.water}>
                baja presión
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 340, h: 190, x0: 0, x1: 16, y0: -40, y1: 70 };
function BoilScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un frigorífico por dentro y por detrás" : "Temperatura a la que hierve el refrigerante según la presión"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={150} y={40} width={136} height={238} rx={7} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} />
              <rect x={164} y={54} width={106} height={46} rx={3} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
              <rect x={164} y={108} width={106} height={114} rx={3} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M164,146 H270 M164,184 H270" stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d="M170,60 H264" stroke={TPAL.water} strokeWidth={7} />
              <rect x={222} y={234} width={48} height={36} rx={12} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d={`M286,250 H302 V230 ${Array.from({ length: 7 }, (_, k) => `H${k % 2 ? 302 : 328} v-24`).join(" ")}`} fill="none" stroke={CALOR} strokeWidth={5} />
            </g>
            <T x={138} y={82} size={20} bold color={TPAL.water} anchor="end">
              evaporador
            </T>
            <T x={138} y={260} size={20} bold anchor="end">
              compresor
            </T>
            <T x={344} y={150} size={20} bold color={TPAL.warn} anchor="start">
              condensador
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={G} xs={[2, 6, 10, 14]} ys={[-20, 0, 20, 40, 60]} xName="presión; bar" yName="°C" size={16} />
            <Linea p={G} pts={BOIL.filter(([p]) => p <= 16)} color={TPAL.blueprint} width={4} />
            {([[2, "hierve a −10 °C", TPAL.water], [10, "condensa a 39 °C", TPAL.warn]] as const).map(([p, text, color]) => {
              const [x, y] = en(G, p, boil(p));
              return (
                <g key={p}>
                  <circle cx={x} cy={y} r={7} fill={color} pointerEvents="none" />
                  <T x={x + 12} y={y + 26} size={20} bold color={color} anchor="start">
                    {text}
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

function FluidScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Propiedades de un buen refrigerante" : "Refrigerantes antiguos y actuales"}>
      {() =>
        beat === 0 ? (
          <Lista x={64} y={64} gap={54} size={22} items={["hierve a baja temperatura", "absorbe mucho calor al hervir", "trabaja por encima de 1 bar", "no ataca los tubos"]} />
        ) : (
          <Tabla
            x={38}
            y={72}
            cols={["refrigerante", "ozono", "clima"]}
            widths={[152, 124, 128]}
            rowH={50}
            size={21}
            hot={2}
            rows={[
              ["R-12", "lo destruye", "muy malo"],
              ["R-134a", "no lo daña", "malo"],
              ["R-600a", "no lo daña", "casi nada"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function CircuitScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { low, high, checked } = state;
  const ok = checkCircuit(state).ok;
  const [l, h] = [LOW[low], HIGH[high]];
  const [cools, dumps, pumps] = [boil(l) < FRIDGE, boil(h) > KITCHEN, h / l <= RATIO];
  return (
    <Lienzo label={`Circuito entre ${l} y ${h} bar`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Circuito con R-134a" />
          <Lazo l={44} r={200} t={92} b={218} colors={TUBOS} />
          <Equipo kind="condensador" x={122} y={92} bad={checked && !dumps} />
          <Equipo kind="evaporador" x={122} y={218} bad={checked && !cools} />
          <Equipo kind="compresor" x={44} y={155} bad={checked && !pumps} />
          <Equipo kind="valvula" x={200} y={155} />
          <T x={122} y={60} size={17} bold color={TPAL.warn}>
            {checked ? `${h} bar; ${deg(boil(h))} °C` : `${h} bar`}
          </T>
          <T x={122} y={134} size={16} color={TPAL.muted}>
            cocina a 25 °C
          </T>
          <T x={122} y={188} size={16} color={TPAL.muted}>
            nevera a 4 °C
          </T>
          <T x={122} y={260} size={17} bold color={TPAL.water}>
            {checked ? `${l} bar; ${deg(boil(l))} °C` : `${l} bar`}
          </T>
          <T x={122} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "compresor parado" : !cools ? "la nevera no enfría" : !dumps ? "el vapor no condensa" : !pumps ? "el compresor no puede" : "la nevera enfría"}
          </T>
          <Mandos
            filas={[
              ["Presión baja; bar", "baja", LOW.map(String), low, (i) => change({ low: i })],
              ["Presión alta; bar", "alta", HIGH.map(String), high, (i) => change({ high: i })],
            ]}
            title="Circuito"
            rows={[
              ["Hierve bajo 4 °C", checked ? `${deg(boil(l))} °C` : "sin probar", mark(checked, cools)],
              ["Condensa sobre 25 °C", checked ? `${deg(boil(h))} °C` : "sin probar", mark(checked, dumps)],
              ["Compresor: hasta 6 veces", checked ? `${String(h / l).replace(".", ",")}` : "sin probar", mark(checked, pumps)],
            ]}
            badge={checked ? (ok ? "presiones correctas" : "presiones erróneas") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "circuito frigorífico",
    title: "Hervir en frío",
    say: "Es un ciclo de Rankine al revés, con una válvula donde estaría la turbina.",
    doubt: ["¿Por qué una válvula y no una turbina?", "El trabajo que se recuperaría es muy pequeño. La válvula es barata y, además, regula cuánto refrigerante pasa."],
    steps: [
      <p key="a">En el <strong>evaporador</strong>, el refrigerante hierve y absorbe calor. En el <strong>condensador</strong> vuelve a líquido y lo cede.</p>,
      <p key="b">El <strong>compresor</strong> aspira el vapor y le sube la presión. La <strong>válvula de expansión</strong> se la baja al líquido, que se enfría de golpe.</p>,
    ],
    scene: (beat) => <LoopScene beat={beat} />,
  },
  {
    eyebrow: "presión y temperatura",
    title: "La presión decide el frío",
    say: "Es lo que pasa con el agua en una olla a presión: hierve a más temperatura.",
    steps: [
      <p key="a">El evaporador está <strong>dentro</strong>, y a veces se cubre de escarcha. El condensador es la rejilla caliente de <strong>detrás</strong>.</p>,
      <p key="b">A más presión, el refrigerante hierve <strong>más caliente</strong>. Con poca presión hierve bajo cero; con mucha, se condensa en una cocina templada.</p>,
    ],
    scene: (beat) => <BoilScene beat={beat} />,
  },
  {
    eyebrow: "refrigerantes",
    title: "El fluido que da vueltas",
    say: "Los aviones usan otro sistema: comprimen y expanden aire, sin que cambie de estado.",
    steps: [
      <div key="a">
        <p>Casi todo el calor se absorbe <strong>al hervir</strong>. Interesa un fluido con mucho calor latente.</p>
        <Note tone="purple">Si trabajara por debajo de 1&nbsp;bar, entraría aire por cualquier fuga.</Note>
      </div>,
      <p key="b">El R&#8209;12 tiene <strong>cloro</strong> y lo retiró el Protocolo de Montreal. Lo sustituyó el R&#8209;134a, y las neveras nuevas de casa suelen llevar isobutano, el R&#8209;600a.</p>,
    ],
    scene: (beat) => <FluidScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una nevera por dentro",
  title: "Dos presiones",
  say: "Cada presión fija una temperatura. Una tiene que quedar por debajo de la nevera y otra, por encima de la cocina.",
  pista: "A 2 bar hierve a −10 °C y a 10 bar se condensa a 39 °C.",
  lead: <>Elige las dos presiones para que el circuito saque calor de la nevera y lo suelte en la cocina.</>,
  hint: "El compresor multiplica la presión por 6 como mucho.",
  action: "Encender el compresor",
  scene: (state, change) => <CircuitScene state={state} change={change} />,
};

export default function L59Frigorifico() {
  return <Leccion2 id="tec2b-59" title="La instalación frigorífica" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { low: 3, high: 3 })} check={checkCircuit} hojas={HOJAS} reto={RETO} />;
}
