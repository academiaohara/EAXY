"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Chain, Worm } from "../tec3/mecanica";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 4. Cadenas y tornillo sin fin. */

export const STARTS = [1, 2] as const;
export const CROWN = [10, 14, 20, 30] as const;
/** Radio (mm) del eje en el que se enrolla la cuerda. */
export const POST = [3, 5] as const;
export type Peg = { starts: number; crown: number; post: number };
/** Milímetros de cuerda que recoge cada vuelta de la clavija. */
export const pull = (p: Peg) => (2 * Math.PI * POST[p.post] * STARTS[p.starts]) / CROWN[p.crown];
export const RANGE = [1.2, 1.5] as const;

export function checkPeg(p: Peg) {
  const mm = pull(p);
  if (mm > RANGE[1]) return { ok: false, message: `Cada vuelta recoge ${n(mm)} mm. Un giro pequeño cambia demasiado la nota y no hay forma de afinar.` };
  if (mm < RANGE[0]) return { ok: false, message: `Cada vuelta recoge ${n(mm)} mm. Se afina muy bien, pero hacen falta ${n(12 / mm, 0)} vueltas para tensar la cuerda. El máximo es 10.` };
  if (p.starts === 1) return { ok: false, message: `Recoge ${n(mm)} mm por vuelta, pero con dos entradas el filete va más inclinado. La cuerda hace girar el tornillo y se afloja sola.` };
  return { ok: true, message: `Recoge ${n(mm)} mm por vuelta y, con una sola entrada, la cuerda no puede mover el tornillo. La nota se mantiene.` };
}

type State = Peg & { checked: boolean };
const INITIAL: State = { starts: 1, crown: 0, post: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { starts: index(s.starts, 2, 1), crown: index(s.crown, 4, 0), post: index(s.post, 2, 1), checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Plato de 48 dientes y piñón de 16 unidos por una cadena">
      {() => (
        <>
          <Gear cx={120} cy={140} z={48} m={3.4} color={TPAL.warn} />
          <Gear cx={360} cy={140} z={16} m={3.4} />
          <Chain a={{ x: 120, y: 140, r: 82 }} b={{ x: 360, y: 140, r: 27.5 }} />
          <T x={120} y={258} size={19} bold color={TPAL.warn}>
            plato: 48
          </T>
          <T x={360} y={206} size={19} bold color={TPAL.blueprint}>
            piñón: 16
          </T>
          {beat >= 1 && (
            <g>
              <T x={120} y={286} size={19} bold color={TPAL.warn}>
                1 vuelta
              </T>
              <T x={360} y={234} size={19} bold color={TPAL.blueprint}>
                3 vueltas
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function WormScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tornillo sin fin sobre una corona de 36 dientes" : "Cada vuelta del tornillo pasa un diente de la corona"}>
      {(id) => (
        <>
          <Gear cx={170} cy={196} z={36} m={5} />
          <Worm id={id} x={90} y={86} w={160} h={34} pitch={15.7} />
          <T x={368} y={92} size={19} bold color={TPAL.warn}>
            tornillo
          </T>
          <T x={352} y={204} size={19} bold color={TPAL.blueprint}>
            corona: 36
          </T>
          {beat >= 1 && (
            <g>
              <T x={368} y={118} size={19} bold color={TPAL.warn}>
                1440 rpm
              </T>
              <T x={352} y={230} size={19} bold color={TPAL.blueprint}>
                40 rpm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Filete desenrollado: una rampa con la inclinación de la hélice y la carga encima. */
function Rampa({ y, deg, color, name, note, slides }: { y: number; deg: number; color: string; name: string; note: string; slides: boolean }) {
  const h = 200 * Math.tan((deg * Math.PI) / 180);
  return (
    <g>
      <path d={`M40,${y} H240 V${q(y - h)} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <g transform={`translate(150 ${q(y - (110 * h) / 200)}) rotate(${-deg})`}>
        <rect x={-20} y={-30} width={40} height={29} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
        {slides && <Flecha x1={-28} y1={-15} x2={-66} y2={-15} color={TPAL.warn} width={3} head={8} />}
      </g>
      <T x={360} y={y - 34} size={19} bold color={color}>
        {name}
      </T>
      <T x={360} y={y - 8} size={17} color={TPAL.ink}>
        {note}
      </T>
    </g>
  );
}

function HelixScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con una entrada, la rampa es suave y la carga no resbala" : "Con más entradas, la rampa es empinada y la carga resbala"}>
      {() => (
        <>
          <Rampa y={120} deg={5} color={TPAL.ok} name="1 entrada" note="la carga se queda" slides={false} />
          {beat >= 1 && <Rampa y={260} deg={19} color={TPAL.warn} name="4 entradas" note="la carga resbala" slides />}
        </>
      )}
    </Lienzo>
  );
}

function PegScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { starts, crown, post, checked } = state;
  const mm = pull(state);
  const good = mm >= RANGE[0] && mm <= RANGE[1];
  const ok = checked && checkPeg(state).ok;
  const z = CROWN[crown];
  const m = 88 / z;
  const r = POST[post] * 4;
  return (
    <Lienzo label={`Clavija con ${STARTS[starts]} ${starts === 0 ? "entrada" : "entradas"}, corona de ${z} dientes y eje de ${POST[post]} mm de radio`}>
      {(id) => (
        <>
          <Caption x={12} y={26} text="La clavija por dentro" />
          <Gear cx={112} cy={138} z={z} m={m} spokes={false} />
          <Worm id={id} x={58} y={76} w={108} h={26} pitch={13} starts={STARTS[starts]} />
          <ellipse cx={208} cy={76} rx={16} ry={20} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <circle cx={112} cy={138} r={r} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d={`M${112 - r},138 V236`} stroke={TPAL.copperDark} strokeWidth={2.6} />
          <Flecha x1={112 - r} y1={214} x2={112 - r} y2={248} color={TPAL.copperDark} width={2.4} head={7} />
          <T x={150} y={234} size={13} bold color={TPAL.copperDark}>
            cuerda tensa
          </T>
          <T x={208} y={114} size={13} bold>
            mando
          </T>
          {checked && <Badge x={118} y={282} text={ok ? "afinada" : mm > RANGE[1] ? "demasiado brusca" : mm < RANGE[0] ? "demasiado lenta" : "se afloja"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Entradas del tornillo" name="entradas" options={STARTS.map(String)} active={starts} onPick={(k) => change({ starts: k })} />
          <Fila y={76} title="Dientes de la corona" name="corona" options={CROWN.map(String)} active={crown} onPick={(k) => change({ crown: k })} />
          <Fila y={126} title="Radio del eje" name="eje" options={POST.map((v) => `${v} mm`)} active={post} onPick={(k) => change({ post: k })} />
          <Caption x={256} y={182} text="Prueba" />
          <SpecRow x={256} y={190} w={206} label="1,2 a 1,5 mm por vuelta" value={checked ? n(mm) : "sin medir"} status={mark(checked, good)} />
          <SpecRow x={256} y={218} w={206} label="no se afloja sola" status={mark(checked, starts === 0)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cadenas",
    title: "A distancia y sin patinar",
    say: "La cadena reúne lo mejor de la correa y del engranaje: llega lejos y no desliza. A cambio, hay que engrasarla.",
    steps: [
      <p key="a">Una <strong>cadena</strong> engrana con dos ruedas dentadas separadas. Las dos giran en el mismo sentido.</p>,
      <div key="b">
        <p>Pasan los mismos eslabones por las dos, como en un engranaje.</p>
        <Formula tex={String.raw`\frac{n_2}{n_1} = \frac{48}{16} = 3`} />
        <Note tone="blue">Con una rueda de 2,1 m de perímetro, cada pedalada avanza 6,3 m.</Note>
      </div>,
    ],
    scene: (beat) => <ChainScene beat={beat} />,
  },
  {
    eyebrow: "tornillo sin fin",
    title: "Una vuelta, un diente",
    say: "Para reducir 36 veces con engranajes harían falta dos o tres parejas. Aquí basta una pieza.",
    doubt: ["¿Qué son las entradas?", "Son los filetes que tiene el tornillo. Con dos entradas hay dos hélices enrolladas a la vez y cada vuelta pasa dos dientes."],
    steps: [
      <p key="a">El <strong>tornillo sin fin</strong> mueve una rueda dentada, la <strong>corona</strong>. Sus ejes se cruzan a 90°.</p>,
      <div key="b">
        <p>Con una entrada, cada vuelta del tornillo pasa un solo diente.</p>
        <Formula tex={String.raw`n_2 = n_1 \cdot \frac{\text{entradas}}{z} = 1440 \cdot \frac{1}{36} = 40\ \text{rpm}`} />
      </div>,
    ],
    scene: (beat) => <WormScene beat={beat} />,
  },
  {
    eyebrow: "irreversibilidad",
    title: "Por qué no retrocede",
    say: "Imagina el filete desenrollado: es una rampa. Si es suave, el rozamiento sujeta la carga.",
    doubt: ["¿Tiene algún inconveniente?", "El rozamiento que lo bloquea también gasta energía. Un sinfín de una entrada suele aprovechar entre el 50 y el 70 % de la potencia."],
    steps: [
      <p key="a">Con una entrada el filete tiene poca inclinación. La corona empuja, pero el rozamiento impide que el tornillo gire: es <strong>irreversible</strong>.</p>,
      <p key="b">Con más entradas la hélice se inclina más. La carga puede hacer girar el tornillo y el mecanismo retrocede.</p>,
    ],
    scene: (beat) => <HelixScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "la clavija de una guitarra",
  title: "Que no se desafine",
  say: "La cuerda tira siempre. La clavija tiene que ser precisa y, además, aguantar cuando la sueltas.",
  pista: "En cada vuelta de la corona se enrolla el perímetro del eje. Divídelo entre las vueltas de mando que hacen falta para dar esa vuelta.",
  lead: <>Cada vuelta del mando debe recoger entre 1,2 y 1,5&nbsp;mm de cuerda. Al soltarlo, la cuerda no puede aflojarse.</>,
  hint: "Elige el tornillo, la corona y el eje donde se enrolla la cuerda.",
  action: "Tensar y soltar",
  scene: (state, change) => <PegScene state={state} change={change} />,
};

export default function L24SinFin() {
  return <Leccion id="tec1b-24" title="Cadenas y tornillo sin fin" initial={INITIAL} validate={validate} check={checkPeg} hojas={HOJAS} reto={RETO} />;
}
