"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Pliego, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 4. Actuadores y elementos de salida. */

/** Motor: par (N·m), velocidad (rpm), corriente al trabajar y al quedar bloqueado (A). Barrera: par que pide (N·m) y tiempo máximo (s). */
export const TORQUE = 0.2;
export const RPM = 3000;
export const WORK = 3;
export const STALL = 12;
export const LOAD = 30;
export const MAX_TIME = 3;
export const RATIOS = [50, 200, 1000] as const;
export const DRIVES = ["un pin", "transistor", "puente H"] as const;
export const LIMITS = [2, 5, 15] as const;
export type Gate = { ratio: number; drive: number; limit: number };

export function gate(g: Gate) {
  const ratio = RATIOS[g.ratio];
  return { torque: TORQUE * ratio, secs: 60 / (RPM / ratio) / 4 };
}

export function checkGate(g: Gate) {
  const { torque, secs } = gate(g);
  if (g.drive === 0) return { ok: false, message: "Un pin entrega 0,02 A y el motor pide 3. No se mueve y el pin puede quemarse." };
  if (torque < LOAD) return { ok: false, message: `Con 1:${RATIOS[g.ratio]} la reductora da ${n(torque, 0)} N·m y la barrera pide 30. No llega a levantarla.` };
  if (secs > MAX_TIME) return { ok: false, message: `Sobra fuerza, pero tarda ${n(secs, 0)} s en subir. Lo que se gana en par se pierde en velocidad.` };
  if (g.drive === 1) return { ok: false, message: "La barrera sube y ya no baja. Un transistor solo deja pasar la corriente en un sentido." };
  if (LIMITS[g.limit] < WORK) return { ok: false, message: "El motor necesita 3 A para trabajar y la protección corta a los 2. La barrera se para en cuanto arranca." };
  if (LIMITS[g.limit] > STALL) return { ok: false, message: "Si la barrera choca con un coche, el motor se bloquea y pide 12 A. La protección espera a 15 y el motor sigue empujando." };
  return { ok: true, message: `Sube en ${n(secs, 0)} s, baja al invertir la corriente y, si choca, la protección corta antes de los 12 A.` };
}

type State = Gate & { checked: boolean };
const INITIAL: State = { ratio: 0, drive: 0, limit: 2, checked: false };

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Motor de continua, servo y motor paso a paso" : "También hay actuadores que empujan en línea recta o abren paso a un líquido"}>
      {() => (
        <g pointerEvents="none">
          {[80, 240, 400].map((x) => (
            <circle key={x} cx={x} cy={86} r={40} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          ))}
          <Turn cx={80} cy={86} r={26} from={-60} to={230} color={TPAL.blueprint} width={3.4} />
          <path d="M240,86 L272,86 A32,32 0 0 0 256,58 Z" fill={TPAL.accentSoft} />
          <path d="M240,86 L256,58" stroke={TPAL.accent} strokeWidth={5} strokeLinecap="round" />
          <circle cx={240} cy={86} r={4} fill={TPAL.accent} />
          {Array.from({ length: 12 }, (_, k) => {
            const a = (k * Math.PI) / 6;
            return <path key={k} d={`M${q(400 + 28 * Math.cos(a))},${q(86 + 28 * Math.sin(a))} L${q(400 + 36 * Math.cos(a))},${q(86 + 36 * Math.sin(a))}`} stroke={TPAL.ok} strokeWidth={3} />;
          })}
          <path d="M400,86 L423,86" stroke={TPAL.ok} strokeWidth={5} strokeLinecap="round" />
          {[
            [80, "motor", "gira sin parar"],
            [240, "servo", "va a un ángulo"],
            [400, "paso a paso", "avanza a saltos"],
          ].map(([x, t, d]) => (
            <g key={t}>
              <T x={Number(x)} y={150} size={20} bold>
                {String(t)}
              </T>
              <T x={Number(x)} y={172} size={16.5} color={TPAL.muted}>
                {String(d)}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <rect x={70} y={212} width={70} height={30} rx={3} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d="M140,227 H186" stroke={TPAL.steelDark} strokeWidth={8} />
              <Via points={[[150, 206], [184, 206]]} color={TPAL.warn} />
              <T x={128} y={274} size={20} bold>
                cilindro
              </T>
              <T x={128} y={296} size={16.5} color={TPAL.muted}>
                empuja en línea recta
              </T>
              <path d="M292,214 v28 l30,-14 l30,14 v-28 l-30,14 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.4} strokeLinejoin="round" />
              <path d="M270,228 H290 M354,228 H376" stroke={TPAL.water} strokeWidth={6} />
              <T x={322} y={274} size={20} bold>
                electroválvula
              </T>
              <T x={322} y={296} size={16.5} color={TPAL.muted}>
                abre o cierra el paso
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function GearScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Motor de 3000 vueltas por minuto y 0,2 newton metro" : "Con una reductora de 1 a 100 gira cien veces más despacio y con cien veces más par"}>
      {() => (
        <>
          <Caja x={20} y={70} w={104} h={62} text="motor" size={22} />
          <T x={72} y={170} size={20} bold color={TPAL.blueprint}>
            3000 rpm
          </T>
          <T x={72} y={200} size={20} bold color={TPAL.accent}>
            0,2 N·m
          </T>
          {beat >= 1 && (
            <g>
              <Via points={[[130, 101], [166, 101]]} />
              <Caja x={172} y={70} w={126} h={62} text="reductora" sub="1:100" tone="plain" size={20} />
              <Via points={[[304, 101], [342, 101]]} />
              <Caja x={348} y={70} w={112} h={62} text="eje" tone="ok" size={22} />
              <T x={404} y={170} size={20} bold color={TPAL.blueprint}>
                30 rpm
              </T>
              <T x={404} y={200} size={20} bold color={TPAL.accent}>
                20 N·m
              </T>
              <T x={238} y={170} size={18} color={TPAL.muted}>
                entre 100
              </T>
              <T x={238} y={200} size={18} color={TPAL.muted}>
                por 100
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StallScene({ beat }: { beat: number }) {
  const X = (v: number) => 84 + v * 0.086;
  const Y = (i: number) => 256 - i * 16;
  return (
    <Lienzo label={beat === 0 ? "Un motor pide 3 amperios cuando gira a 3000 vueltas por minuto" : "Bloqueado, el mismo motor pide 12 amperios"}>
      {() => (
        <g pointerEvents="none">
          <path d="M84,40 V256 H450" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={84} y={28} size={17}>
            corriente
          </T>
          <T x={450} y={280} size={17} anchor="end">
            velocidad
          </T>
          <path d={`M${X(0)},${Y(12)} L${X(4000)},${Y(0)}`} stroke={TPAL.blueprint} strokeWidth={3.2} />
          <circle cx={X(3000)} cy={Y(3)} r={6.5} fill={TPAL.ok} />
          <T x={X(3000) + 4} y={Y(3) - 16} size={19} bold color={TPAL.ok} anchor="start">
            gira: 3 A
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={X(0)} cy={Y(12)} r={6.5} fill={TPAL.warn} />
              <T x={X(0) + 18} y={Y(12) + 4} size={19} bold color={TPAL.warn} anchor="start">
                bloqueado: 12 A
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function BarrierScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { ratio, drive, limit, checked } = state;
  const { torque, secs } = gate(state);
  const ok = checkGate(state).ok;
  const lifts = drive > 0 && torque >= LOAD;
  const turns = lifts && LIMITS[limit] >= WORK;
  const a = checked && turns ? -70 : 0;
  const tested = (needs: boolean, text: string) => (!checked ? "sin probar" : needs ? text : "no se mueve");
  return (
    <Lienzo label={`Barrera con reductora 1 a ${RATIOS[ratio]}, motor conectado a ${DRIVES[drive]} y protección de ${LIMITS[limit]} amperios`}>
      {() => (
        <>
          <Caption x={130} y={20} text="Una barrera" />
          <g pointerEvents="none">
            <path d="M8,238 H246" stroke={TPAL.steelStroke} strokeWidth={3} />
            <g transform={`rotate(${a} 44 176)`}>
              <rect x={28} y={169} width={206} height={13} rx={4} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
              {[70, 116, 162, 208].map((x) => (
                <rect key={x} x={x} y={170} width={20} height={11} fill="#dc2626" />
              ))}
            </g>
            <rect x={26} y={184} width={36} height={54} rx={4} fill="#fbbf24" stroke={TPAL.ink} strokeWidth={2} />
            <circle cx={44} cy={176} r={8} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2} />
            <path d="M118,228 v-14 l12,-2 l12,-14 h44 l12,14 l18,3 v13 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
            <circle cx={140} cy={229} r={8} fill={TPAL.ink} />
            <circle cx={194} cy={229} r={8} fill={TPAL.ink} />
          </g>
          <T x={126} y={264} size={14} color={TPAL.muted}>
            motor: 3000 rpm y 0,2 N·m
          </T>
          <Fila y={20} title="Reductora" options={RATIOS.map((r) => `1:${r}`)} active={ratio} name="reductora" onPick={(k) => change({ ratio: k })} />
          <Fila y={66} title="El motor se conecta a" options={DRIVES} active={drive} name="conectar" onPick={(k) => change({ drive: k })} />
          <Fila y={112} title="La protección corta a" options={LIMITS.map((v) => `${v} A`)} active={limit} name="cortar" onPick={(k) => change({ limit: k })} />
          <Caption x={256} y={166} text="Prueba" />
          <Pliego
            x={256}
            y={174}
            w={206}
            rows={[
              ["levanta 30 N·m", !checked ? "sin probar" : drive === 0 ? "no se mueve" : `${n(torque, 0)} N·m`, mark(checked, lifts)],
              ["sube en 3 s", tested(turns, `${n(secs, secs < 1 ? 2 : 0)} s`), mark(checked, turns && secs <= MAX_TIME)],
              ["sube y baja", tested(turns, drive === 2 ? "sí" : "solo sube"), mark(checked, turns && drive === 2)],
              ["si choca, se para", tested(turns, LIMITS[limit] < STALL ? "sí" : "empuja"), mark(checked, turns && LIMITS[limit] < STALL)],
            ]}
          />
          {checked && <Badge x={126} y={292} text={ok ? "barrera lista" : turns ? "todavía no vale" : "no se mueve"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "actuadores",
    title: "Cada uno, su movimiento",
    say: "Pregúntate qué necesitas: girar sin parar, llegar a un ángulo o empujar.",
    steps: [
      <p key="a">Un <strong>actuador</strong> convierte la orden en una acción. Un motor gira, un servo se coloca en un ángulo y uno paso a paso avanza a saltos iguales.</p>,
      <p key="b">Un cilindro empuja con aire o aceite. Una electroválvula abre el paso a un líquido.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "reductora",
    title: "Más fuerza, menos velocidad",
    say: "Es lo mismo que una marcha corta en la bici: pedaleas mucho y avanzas poco, pero subes la cuesta.",
    doubt: ["¿Se gana potencia?", "No. La potencia es par por velocidad angular. Uno sube cien veces y la otra baja cien. En la práctica se pierde algo por rozamiento."],
    steps: [
      <p key="a">Un motor pequeño gira muy deprisa y con poco <strong>par</strong>, la fuerza de giro.</p>,
      <div key="b">
        <p>Una reductora cambia una cosa por la otra.</p>
        <Formula tex={String.raw`0{,}2 \cdot 100 = 20\ \text{N}\cdot\text{m}`} />
      </div>,
    ],
    scene: (beat) => <GearScene beat={beat} />,
  },
  {
    eyebrow: "bloqueo",
    title: "Parado consume más",
    say: "Un motor atascado no descansa: es cuando peor lo pasa.",
    steps: [
      <p key="a">Al girar, el motor genera una tensión contraria que limita la corriente.</p>,
      <div key="b">
        <p>Si se <strong>bloquea</strong>, esa tensión desaparece y la corriente se dispara.</p>
        <Note tone="red">Una protección que corte entre esos dos valores evita que se queme.</Note>
      </div>,
    ],
    scene: (beat) => <StallScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una barrera",
  title: "Subir, bajar y no aplastar",
  say: "Primero la fuerza, después la velocidad y, al final, qué ocurre si algo se cruza.",
  pista: "Divide 30 entre 0,2: es la reducción mínima. Para bajar, la corriente tiene que cambiar de sentido.",
  lead: <>La barrera pide 30&nbsp;N·m y debe subir en 3&nbsp;s como máximo. Si toca un coche, tiene que pararse.</>,
  hint: "El motor pide 3 A al trabajar y 12 A si se bloquea. Elige reductora, conexión y protección.",
  action: "Probar la barrera",
  scene: (state, change) => <BarrierScene state={state} change={change} />,
};

export default function L53Actuadores() {
  return <Leccion id="tec1b-53" title="Actuadores y elementos de salida" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { ratio: 3, drive: 3, limit: 3 })} check={checkGate} hojas={HOJAS} reto={RETO} />;
}
