"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Bornero } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 16. Conexión, curvas y balance del motor trifásico. */

export const KINDS = ["estrella", "triángulo"] as const;
export const RELAYS = [6, 10.4, 18] as const;
const NETS = [230, 400] as const;
/** Conexión y relé correctos en cada red, para un motor 230/400 V de 18/10,4 A. */
const RIGHT = [{ kind: 1, relay: 2 }, { kind: 0, relay: 1 }] as const;
export type Plate = { a: number; ra: number; b: number; rb: number };
/** Tensión de cada devanado, en V. */
export const winding = (net: number, kind: number) => Math.round(kind ? NETS[net] : NETS[net] / Math.sqrt(3));

export function checkPlate(s: Plate) {
  const v = [[s.a, s.ra], [s.b, s.rb]] as const;
  for (const [i, [kind]] of v.entries())
    if (kind !== RIGHT[i].kind) return { ok: false, message: i ? `En la red de 400 V y en triángulo, cada devanado recibe 400 V. Está hecho para 230 y se quema.` : `En la red de 230 V y en estrella, a cada devanado le llegan ${winding(0, 0)} V de los 230 que necesita. El motor no puede con su carga.` };
  for (const [i, [, relay]] of v.entries()) {
    const want = RELAYS[RIGHT[i].relay];
    if (RELAYS[relay] < want) return { ok: false, message: `En la red de ${NETS[i]} V, el motor toma ${n(want)} A trabajando bien. Un relé a ${n(RELAYS[relay])} A lo pararía sin motivo.` };
    if (RELAYS[relay] > want) return { ok: false, message: `En la red de ${NETS[i]} V, el motor toma ${n(want)} A. Con el relé a ${n(RELAYS[relay])} A, una sobrecarga lo quemaría sin que saltara.` };
  }
  return { ok: true, message: "Los devanados reciben 230 V en los dos talleres. Cada relé está a la corriente de su línea: 18 A en triángulo y 10,4 A en estrella." };
}

type State = Plate & { checked: boolean };
const INITIAL: State = { a: 0, ra: 0, b: 0, rb: 0, checked: false };

function LinkScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Placas de la caja de bornes en estrella y en triángulo" : "Placa de características de un motor"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 126 + k * 228;
            return (
              <g key={k}>
                <Bornero x={x} y={166} kind={KINDS[k]} k={1.2} />
                <T x={x} y={66} size={22} bold color={TPAL.copperDark}>
                  {KINDS[k]}
                </T>
                <T x={x} y={272} size={20}>
                  {k ? "tres placas" : "una placa"}
                </T>
              </g>
            );
          })
        ) : (
          <>
            <rect x={90} y={56} width={300} height={190} rx={8} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} pointerEvents="none" />
            {[[104, 70], [376, 70], [104, 232], [376, 232]].map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r={4.5} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.4} pointerEvents="none" />
            ))}
            {([["△ / Y", "230 / 400 V"], ["corriente", "18 / 10,4 A"], ["cos φ", "0,78"], ["50 Hz", "1440 rpm"]] as const).map(([a, b], i) => (
              <g key={a}>
                <T x={128} y={98 + i * 42} size={21} anchor="start" color={TPAL.steelStroke}>
                  {a}
                </T>
                <T x={354} y={98 + i * 42} size={22} bold anchor="end">
                  {b}
                </T>
              </g>
            ))}
            <T x={240} y={286} size={21} bold color={TPAL.accent}>
              cada devanado aguanta la menor
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 0, x1: 1500, y0: 0, y1: 60 };
/** Par de un motor asíncrono de cuatro polos según el giro; `u` es la tensión respecto a la nominal. */
export const torque = (rpm: number, u = 1) => {
  const s = Math.max(1e-6, (1500 - rpm) / 1500);
  return (u * u * 2 * 52) / (s / 0.2 + 0.2 / s);
};
const LOAD = 18;
const curve = (u: number): Punto[] => Array.from({ length: 76 }, (_, k) => [k * 20, torque(k * 20, u)]);
function CurveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Par del motor y par de la carga" : "Con el 70 por ciento de la tensión, la mitad de par"}>
      {() => (
        <>
          <EjesPlano abierto p={G} xs={[500, 1000, 1500]} ys={[20, 40, 60]} xName="giro; rpm" yName="par; N·m" size={16} />
          <Linea p={G} pts={curve(1)} color={TPAL.blueprint} width={4.4} />
          {beat === 0 ? (
            <>
              <Linea p={G} pts={[[0, LOAD], [1500, LOAD]]} color={TPAL.warn} width={3.4} dash="9 6" />
              <circle cx={en(G, 1447, LOAD)[0]} cy={en(G, 1447, LOAD)[1]} r={7} fill={TPAL.accent} pointerEvents="none" />
              <T x={136} y={128} size={21} bold color={TPAL.blueprint} anchor="start">
                motor
              </T>
              <T x={160} y={222} size={21} bold color={TPAL.warn}>
                carga
              </T>
              <T x={392} y={224} size={21} bold color={TPAL.accent} anchor="end">
                trabaja aquí
              </T>
            </>
          ) : (
            <>
              <Linea p={G} pts={curve(0.7)} color={TPAL.warn} width={4.4} />
              <T x={136} y={128} size={21} bold color={TPAL.blueprint} anchor="start">
                400 V
              </T>
              <T x={214} y={242} size={21} bold color={TPAL.warn}>
                280 V
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BalanceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pérdidas del motor trifásico" : "De 5593 vatios quedan 4378"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={156}
            y={70}
            w={210}
            max={486}
            h={42}
            gap={72}
            size={21}
            rows={[
              ["estator", 486, "486 W", TPAL.copperMid],
              ["rotor", 486, "486 W", TPAL.warn],
              ["hierro y roce", 243, "243 W", TPAL.steelStroke],
            ]}
          />
        ) : (
          <>
            <Barras
              x={132}
              y={62}
              w={230}
              max={5593}
              h={46}
              gap={84}
              size={21}
              rows={[
                ["de la red", 5593, "5593 W", TPAL.blueprint],
                ["en el eje", 4378, "4378 W", TPAL.ok],
              ]}
            />
            <T x={240} y={254} size={24} bold color={TPAL.ok}>
              rendimiento: 78 %
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function PlateScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { a, ra, b, rb, checked } = state;
  const ok = checkPlate(state).ok;
  const [kinds, relays] = [[a, b], [ra, rb]];
  const volts = kinds.map((k, i) => winding(i, k));
  const [vOk, rOk] = [kinds.every((k, i) => k === RIGHT[i].kind), relays.every((r, i) => r === RIGHT[i].relay)];
  return (
    <Lienzo label={`Red de 230 V en ${KINDS[a]}; red de 400 V en ${KINDS[b]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor 230/400 V; 18/10,4 A" />
          {kinds.map((k, i) => {
            const y = 98 + i * 124;
            const good = k === RIGHT[i].kind;
            return (
              <g key={i}>
                <T x={22} y={y - 46} size={17} bold anchor="start">
                  {`red de ${NETS[i]} V`}
                </T>
                <Bornero x={86} y={y + 10} kind={KINDS[k]} k={0.76} bad={checked && !good} />
                <T x={160} y={y + 4} size={17} bold color={checked ? (good ? TPAL.ok : TPAL.warn) : TPAL.muted} anchor="start">
                  {checked ? `${volts[i]} V` : "¿V?"}
                </T>
                <T x={160} y={y + 26} size={15} color={TPAL.muted} anchor="start">
                  por devanado
                </T>
              </g>
            );
          })}
          <T x={124} y={306} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motores parados" : !vOk ? "tensión equivocada" : !rOk ? "relé mal ajustado" : "los dos motores van bien"}
          </T>
          <Mandos
            filas={[
              ["Red de 230 V; conexión", "red de 230, conexión", KINDS, a, (i) => change({ a: i })],
              ["Red de 230 V; relé en A", "red de 230, relé", RELAYS.map((r) => n(r)), ra, (i) => change({ ra: i })],
              ["Red de 400 V; conexión", "red de 400, conexión", KINDS, b, (i) => change({ b: i })],
              ["Red de 400 V; relé en A", "red de 400, relé", RELAYS.map((r) => n(r)), rb, (i) => change({ rb: i })],
            ]}
            title="Los dos motores"
            rows={[
              ["230 V por devanado", checked ? (vOk ? "sí" : "no") : "sin probar", mark(checked, vOk)],
              ["Relés ajustados", checked ? (rOk ? "sí" : "no") : "sin probar", mark(checked, rOk)],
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
    eyebrow: "caja de bornes",
    title: "Lo que dice la placa",
    say: "En cada color están el principio y el final de un devanado.",
    steps: [
      <p key="a">Los seis extremos salen a una caja. Una placa une tres bornes y hace la <strong>estrella</strong>. Tres placas hacen el <strong>triángulo</strong>.</p>,
      <p key="b">De las dos tensiones de la placa, el <strong>devanado soporta la menor</strong>. Red de 230&nbsp;V: triángulo. Red de 400&nbsp;V: estrella.</p>,
    ],
    scene: (beat) => <LinkScene beat={beat} />,
  },
  {
    eyebrow: "curva de par",
    title: "Dónde trabaja el motor",
    say: "Para que el motor arranque, su par a cero vueltas tiene que ser mayor que el de la carga.",
    doubt: ["¿Y en vacío?", "Gira casi a la velocidad del campo y toma entre un 25 y un 50 % de la corriente normal, con un factor de potencia muy bajo: cerca de 0,2."],
    steps: [
      <p key="a">El motor se queda en el <strong>cruce</strong> de su curva con la de la carga. Si la carga crece, gira un poco más despacio y da más par.</p>,
      <div key="b">
        <p>El par depende del <strong>cuadrado</strong> de la tensión. Con el 70&nbsp;%, queda la mitad.</p>
        <Formula tex="0{,}7^2=0{,}49" />
        <Note tone="purple">Si no llega al par de la carga, el motor se cala.</Note>
      </div>,
    ],
    scene: (beat) => <CurveScene beat={beat} />,
  },
  {
    eyebrow: "balance",
    title: "De la red al eje",
    say: "Es el motor de la placa, en triángulo a 230 voltios. Cada devanado tiene 1,5 ohmios.",
    steps: [
      <div key="a">
        <p>En el <strong>cobre del estator</strong> se pierde calor en los tres devanados, con la corriente de fase.</p>
        <Formula tex="P_{Cu}=3\cdot 1{,}5\cdot 10{,}39^2\approx 486\ \text{W}" />
      </div>,
      <div key="b">
        <p>De la red toma la potencia activa. Al quitar 1215&nbsp;W de pérdidas queda la <strong>útil</strong>.</p>
        <Formula tex="P=\sqrt{3}\cdot 230\cdot 18\cdot 0{,}78\approx 5593\ \text{W}" />
      </div>,
    ],
    scene: (beat) => <BalanceScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "dos talleres",
  title: "El mismo motor en dos redes",
  say: "Los devanados son los mismos en los dos talleres: siempre necesitan 230 voltios.",
  pista: "En estrella, a cada devanado le llega la tensión de la red dividida entre 1,73.",
  lead: <>Coloca las placas y ajusta el relé térmico del mismo motor en cada red.</>,
  hint: "El relé se ajusta a la corriente de la línea: 18 A en triángulo y 10,4 A en estrella.",
  action: "Conectar los motores",
  scene: (state, change) => <PlateScene state={state} change={change} />,
};

export default function L77Placa() {
  return <Leccion2 id="tec2b-77" title="Conexión, curvas y balance del motor trifásico" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { a: 2, ra: 3, b: 2, rb: 3 })} check={checkPlate} hojas={HOJAS} reto={RETO} />;
}
