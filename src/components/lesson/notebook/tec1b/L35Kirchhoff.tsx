"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, Dot, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha, Res } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 5. Leyes de Kirchhoff con dos fuentes. */

export const CHARGER = [13, 14, 15] as const;
export const WIRE = [0.1, 0.2, 0.4] as const;
export const BATTERY = { v: 12, r: 0.2 } as const;
export const FRIDGE = 3;
export const BAND: readonly [number, number] = [2.5, 4];
export type Van = { charger: number; wire: number };
/** Tensión entre los nudos y corrientes de cargador, batería (positiva si se descarga) y nevera. */
export function solve(s: Van) {
  const [e, r] = [CHARGER[s.charger], WIRE[s.wire]];
  const v = (e / r + BATTERY.v / BATTERY.r) / (1 / r + 1 / BATTERY.r + 1 / FRIDGE);
  return { v, i1: (e - v) / r, i2: (BATTERY.v - v) / BATTERY.r, i3: v / FRIDGE };
}

export function checkVan(s: Van) {
  const { i1, i2, i3 } = solve(s);
  const charge = -i2;
  if (charge < 0) return { ok: false, message: `La batería también empuja hacia la nevera: pone ${n(i2, 2)} A y se descarga. El cargador solo aporta ${n(i1, 2)} de los ${n(i3, 2)} que hacen falta.` };
  if (charge < BAND[0]) return { ok: false, message: `La batería recibe ${n(charge, 2)} A. Se carga, pero demasiado despacio: ${s.wire > 0 ? "el cable se queda con parte de la tensión o falta tensión en el cargador." : "falta tensión en el cargador."}` };
  if (charge > BAND[1]) return { ok: false, message: `La batería recibe ${n(charge, 2)} A y se calienta: el máximo son 4. Baja la tensión o usa un cable con más resistencia.` };
  return { ok: true, message: `El cargador da ${n(i1, 2)} A: ${n(i3, 2)} para la nevera y ${n(charge, 2)} para la batería. En las ecuaciones, la corriente de la batería sale negativa porque entra en ella.` };
}

type State = Van & { checked: boolean };
const INITIAL: State = { charger: 0, wire: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { charger: index(s.charger, 3, 0), wire: index(s.wire, 3, 2), checked: s.checked === true };
};

function NodeScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Un nudo con tres cables, dos nudos y tres ramas" : "Entran 2 y 3 amperios y salen 5"}>
      {() => (
        <>
          <CurrentFlow points={[[50, 70], [230, 160]]} active phase={t} speed={30} width={2.8} />
          <CurrentFlow points={[[50, 250], [230, 160]]} active phase={t} speed={44} width={3.8} />
          <CurrentFlow points={[[230, 160], [430, 160]]} active phase={t} speed={62} width={5.4} />
          <circle cx={230} cy={160} r={10} fill={TPAL.accent} />
          <T x={230} y={134} size={20} bold color={TPAL.accent}>
            nudo
          </T>
          {beat >= 1 && (
            <g>
              <T x={116} y={78} size={22} bold color={TPAL.blueprint}>
                2 A
              </T>
              <T x={140} y={256} size={22} bold color={TPAL.blueprint}>
                3 A
              </T>
              <T x={340} y={144} size={22} bold color={TPAL.ok}>
                5 A
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LoopScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Una malla con una fuente de 24 voltios" : "Las tres caídas suman 24 voltios"}>
      {() => (
        <>
          <CurrentFlow points={[[100, 160], [100, 70], [370, 70], [370, 250], [100, 250], [100, 160]]} active phase={t} width={3} />
          <TechBattery x={100} y={160} />
          <T x={68} y={166} size={20} bold anchor="end" color={TPAL.blueprint}>
            24 V
          </T>
          <Res x={235} y={70} />
          <Res x={370} y={160} v />
          <Res x={235} y={250} />
          <Turn cx={235} cy={160} r={42} from={-200} to={60} color={TPAL.accent} width={3} />
          <T x={235} y={166} size={18} bold color={TPAL.accent}>
            malla
          </T>
          {beat >= 1 && (
            <g>
              <T x={235} y={52} size={20} bold color={TPAL.warn}>
                6 V
              </T>
              <T x={390} y={166} size={20} bold anchor="start" color={TPAL.warn}>
                10 V
              </T>
              <T x={235} y={284} size={20} bold color={TPAL.warn}>
                8 V
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TwoScene({ beat }: { beat: number }) {
  const solved = beat >= 2;
  const t = useLiveClock(solved, 1);
  const xs = [90, 230, 370];
  return (
    <Lienzo label={["Dos fuentes y tres ramas con sentidos supuestos", "Una ecuación de nudo y dos de malla", "La segunda corriente sale negativa"][Math.min(beat, 2)]}>
      {() => (
        <>
          <CurrentFlow points={[[90, 250], [90, 60], [230, 60]]} active={solved} phase={t} width={3} />
          <CurrentFlow points={[[230, 60], [230, 250]]} active={solved} phase={t} width={3} speed={24} />
          <CurrentFlow points={[[230, 60], [370, 60], [370, 250], [230, 250]]} active={solved} phase={t} width={3} speed={24} />
          <CurrentFlow points={[[230, 250], [90, 250]]} active={solved} phase={t} width={3} />
          <TechBattery x={90} y={205} />
          <TechBattery x={230} y={205} />
          <T x={56} y={211} size={18} bold anchor="end">
            12 V
          </T>
          <T x={196} y={211} size={18} bold anchor="end">
            6 V
          </T>
          <Res x={90} y={130} v label="2 Ω" size={17} />
          <Res x={230} y={130} v label="2 Ω" size={17} />
          <Res x={370} y={165} v label="8 Ω" size={17} />
          <Dot x={230} y={60} color={TPAL.accent} />
          <Dot x={230} y={250} color={TPAL.accent} />
          {xs.map((x, k) => (
            <g key={x}>
              <Flecha x1={x - 24} y1={k === 2 ? 84 : 112} x2={x - 24} y2={k === 2 ? 112 : 84} color={TPAL.blueprint} width={3} head={7} />
              <T x={x - 36} y={104} size={18} bold anchor="end" color={TPAL.blueprint}>
                {["I₁", "I₂", "I₃"][k]}
              </T>
              {solved && (
                <T x={x} y={284} size={21} bold color={k === 1 ? TPAL.warn : TPAL.ok}>
                  {["2 A", "−1 A", "1 A"][k]}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function VanScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { charger, wire, checked } = state;
  const { v, i1, i2, i3 } = solve(state);
  const charge = -i2;
  const good = charge >= BAND[0] && charge <= BAND[1];
  const t = useLiveClock(checked, 1);
  const down: [number, number][] = [[124, 62], [124, 218]];
  return (
    <Lienzo label={`Cargador de ${CHARGER[charger]} voltios con un cable de ${n(WIRE[wire])} ohmios, batería y nevera`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La instalación de la furgoneta" />
          <CurrentFlow points={[[124, 218], [48, 218], [48, 62], [124, 62]]} active={checked} phase={t} />
          <CurrentFlow points={charge >= 0 ? down : [down[1], down[0]]} active={checked} phase={t} speed={30} />
          <CurrentFlow points={[[124, 62], [204, 62], [204, 218], [124, 218]]} active={checked} phase={t} speed={30} />
          <Res x={48} y={106} v label={`${n(WIRE[wire])} Ω`} size={13} />
          <TechBattery x={48} y={174} />
          <Res x={124} y={106} v label="0,2 Ω" size={13} />
          <TechBattery x={124} y={174} />
          <Res x={204} y={140} v label="" />
          <T x={184} y={136} size={13} bold anchor="end">
            3 Ω
          </T>
          <Dot x={124} y={62} color={TPAL.accent} />
          <Dot x={124} y={218} color={TPAL.accent} />
          <T x={48} y={238} size={13} bold>
            {`${CHARGER[charger]} V`}
          </T>
          <T x={124} y={238} size={13} bold>
            12 V
          </T>
          <T x={48} y={50} size={13} bold color={TPAL.muted}>
            cargador
          </T>
          <T x={124} y={50} size={13} bold color={TPAL.muted}>
            batería
          </T>
          <T x={204} y={50} size={13} bold color={TPAL.muted}>
            nevera
          </T>
          {checked && (
            <g>
              <T x={48} y={258} size={14.5} bold color={TPAL.blueprint}>
                {`${n(i1, 2)} A`}
              </T>
              <T x={124} y={258} size={14.5} bold color={good ? TPAL.ok : TPAL.warn}>
                {`${charge >= 0 ? "entran" : "salen"} ${n(Math.abs(i2), 2)} A`}
              </T>
              <T x={204} y={258} size={14.5} bold color={TPAL.blueprint}>
                {`${n(i3, 2)} A`}
              </T>
              <Badge x={122} y={284} text={good ? "se carga bien" : charge < 0 ? "se descarga" : charge < BAND[0] ? "carga lenta" : "se calienta"} tone={good ? "ok" : "warn"} />
            </g>
          )}
          <Fila y={26} title="Tensión del cargador" name="cargador" options={CHARGER.map((o) => `${o} V`)} active={charger} onPick={(k) => change({ charger: k })} />
          <Fila y={76} title="Cable del cargador" name="cable" options={WIRE.map((o) => `${n(o)} Ω`)} active={wire} onPick={(k) => change({ wire: k })} />
          <Caption x={256} y={134} text="Prueba" />
          <SpecRow x={256} y={142} w={206} label="nevera: 12 V o más" value={checked ? `${n(v, 1)} V` : "sin medir"} status={mark(checked, v >= 12)} />
          <SpecRow x={256} y={170} w={206} label="carga: de 2,5 a 4 A" value={checked ? (charge >= 0 ? `${n(charge, 2)} A` : "se vacía") : "sin medir"} status={mark(checked, good)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ley de los nudos",
    title: "La carga no se acumula",
    say: "Lo que llega al empalme en un segundo tiene que salir en ese mismo segundo.",
    doubt: ["¿Qué es una rama?", "El tramo entre dos nudos. Todo lo que hay en una rama está en serie, así que lleva la misma corriente."],
    steps: [
      <p key="a">Un <strong>nudo</strong> es un punto donde se unen tres o más cables.</p>,
      <div key="b">
        <p>La suma de las corrientes que entran es igual a la suma de las que salen.</p>
        <Formula tex={String.raw`2 + 3 = 5\ \text{A}`} />
      </div>,
    ],
    scene: (beat) => <NodeScene beat={beat} />,
  },
  {
    eyebrow: "ley de las mallas",
    title: "La vuelta completa suma cero",
    say: "Recorre el circuito con el dedo: subes en la fuente y bajas en cada resistencia.",
    steps: [
      <p key="a">Una <strong>malla</strong> es un camino cerrado del circuito.</p>,
      <div key="b">
        <p>Lo que da la fuente es igual a la suma de lo que cae en las resistencias.</p>
        <Formula tex={String.raw`24 - 6 - 10 - 8 = 0`} />
      </div>,
    ],
    scene: (beat) => <LoopScene beat={beat} />,
  },
  {
    eyebrow: "dos fuentes",
    title: "Un signo menos no es un error",
    say: "Con dos fuentes no siempre se ve hacia dónde irá la corriente. Se supone un sentido y el signo lo confirma.",
    doubt: ["¿Qué le pasa a la pila de 6 V?", "La corriente entra por su polo positivo. Si es una batería recargable, se está cargando."],
    steps: [
      <p key="a">Se dibuja un <strong>sentido supuesto</strong> para la corriente de cada rama.</p>,
      <div key="b">
        <p>Se escribe un nudo y dos mallas:</p>
        <Formula tex={String.raw`I_1 + I_2 = I_3`} />
        <Formula tex={String.raw`12 = 2 I_1 + 8 I_3`} />
        <Formula tex={String.raw`6 = 2 I_2 + 8 I_3`} />
      </div>,
      <Note key="c" tone="blue">I₂ sale −1 A: va al revés de como se había dibujado.</Note>,
    ],
    scene: (beat) => <TwoScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "la batería de una furgoneta",
  title: "Cargar y enfriar a la vez",
  say: "El cargador alimenta la nevera y, si le sobra tensión, también carga la batería.",
  pista: "Si a la batería entran 3 A, la tensión entre los nudos es 12 + 3 · 0,2 V. Con ella puedes hallar la corriente de la nevera y la del cargador.",
  lead: <>El cargador debe mantener la nevera y, al mismo tiempo, cargar la batería con 2,5 a 4&nbsp;A.</>,
  hint: "Elige la tensión del cargador y la resistencia de su cable. La batería tiene 0,2 Ω por dentro.",
  action: "Conectar",
  scene: (state, change) => <VanScene state={state} change={change} />,
};

export default function L35Kirchhoff() {
  return <Leccion id="tec1b-35" title="Leyes de Kirchhoff" initial={INITIAL} validate={validate} check={checkVan} hojas={HOJAS} reto={RETO} />;
}
