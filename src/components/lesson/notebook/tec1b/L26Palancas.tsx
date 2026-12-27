"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Hoist } from "../tec3/mecanica";
import { Caption, SpecRow } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Apoyo, Barra } from "./maquinas";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 6. Palancas, poleas y equilibrio. */

/** Contrapeso (t) y distancia a la torre (m). Una tonelada pesa unos 10 kN. */
export const MASS = [2, 3, 4, 5, 6] as const;
export const ARM = [8, 10, 12] as const;
/** Momentos (kN·m) de la pluma vacía y de la carga máxima: 2 t a 30 m. */
export const BOOM = 100;
export const LOAD = 600;
export const TOWER = 350;
export type Counter = { mass: number; arm: number };
/** Momento sobre la torre sin carga y con ella; positivo si vence hacia la pluma. */
export function moments(c: Counter) {
  const back = MASS[c.mass] * 10 * ARM[c.arm];
  return { back, empty: BOOM - back, full: BOOM + LOAD - back };
}

export function checkCrane(c: Counter) {
  const m = moments(c);
  if (m.full > TOWER) return { ok: false, message: `Con la carga colgada, la torre recibe ${m.full} kN·m hacia la pluma y aguanta 350. Falta momento en el contrapeso.` };
  if (-m.empty > TOWER) return { ok: false, message: `Con carga aguanta. Al soltarla, el contrapeso tira de la torre hacia atrás con ${-m.empty} kN·m, y el límite es 350.` };
  return { ok: true, message: `Con carga recibe ${m.full} kN·m hacia delante y, sin ella, ${-m.empty} hacia atrás. La torre aguanta en los dos casos.` };
}

type State = Counter & { checked: boolean };
const INITIAL: State = { mass: 0, arm: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mass: index(s.mass, 5, 0), arm: index(s.arm, 3, 0), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  const rows = [
    { name: "1.er género", tool: "tijeras", pivot: 160, load: 60, force: 260, up: false },
    { name: "2.º género", tool: "carretilla", pivot: 60, load: 130, force: 260, up: true },
    { name: "3.er género", tool: "pinzas", pivot: 60, load: 260, force: 130, up: true },
  ];
  return (
    <Lienzo label={beat === 0 ? "Palanca de primer género" : "Los tres géneros de palanca"}>
      {() =>
        rows.slice(0, beat === 0 ? 1 : 3).map((r, k) => {
          const y = 62 + k * 100;
          return (
            <g key={r.name}>
              <Barra from={[50, y]} to={[270, y]} w={9} color={TPAL.steelDark} />
              <Apoyo x={r.pivot} y={y + 5} k={0.9} />
              <Flecha x1={r.load} y1={y - 40} x2={r.load} y2={y - 6} color={TPAL.warn} width={3.4} head={8} />
              <Flecha x1={r.force} y1={r.up ? y + 40 : y - 40} x2={r.force} y2={r.up ? y + 6 : y - 6} color={TPAL.blueprint} width={3.4} head={8} />
              <T x={r.load + 18} y={y - 20} size={18} bold color={TPAL.warn}>
                Q
              </T>
              <T x={r.force + 18} y={r.up ? y + 34 : y - 20} size={18} bold color={TPAL.blueprint}>
                F
              </T>
              <T x={388} y={y - 4} size={19} bold>
                {r.name}
              </T>
              <T x={388} y={y + 20} size={17} color={TPAL.muted}>
                {r.tool}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function MomentScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una carga de 600 newtons a 20 centímetros del apoyo" : "La equilibran 150 newtons a 80 centímetros"}>
      {() => (
        <>
          <Barra from={[60, 170]} to={[430, 170]} w={11} color={TPAL.steelDark} />
          <Apoyo x={140} y={176} k={1.3} />
          <rect x={48} y={116} width={48} height={48} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
          <T x={72} y={100} size={19} bold color={TPAL.warn}>
            600 N
          </T>
          <path d="M72,230 V250 M140,230 V250 M72,240 H140" stroke={TPAL.ink} strokeWidth={2} />
          <T x={104} y={272} size={18} bold>
            20 cm
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={412} y1={96} x2={412} y2={162} color={TPAL.blueprint} width={4} head={9} />
              <T x={412} y={84} size={19} bold color={TPAL.blueprint}>
                150 N
              </T>
              <path d="M412,230 V250 M140,240 H412" stroke={TPAL.ink} strokeWidth={2} />
              <T x={276} y={272} size={18} bold>
                80 cm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function HoistScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Polea fija: la fuerza es igual a la carga" : "Polipasto de cuatro tramos: la cuarta parte de fuerza"}>
      {(id) => (
        <>
          <Hoist id={id} x={70} top={30} bottom={190} n={1} s={44} pullTo={170} width={3} />
          <rect x={46} y={198} width={48} height={44} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
          <T x={70} y={266} size={18} bold color={TPAL.warn}>
            800 N
          </T>
          <T x={132} y={194} size={18} bold color={TPAL.blueprint}>
            800 N
          </T>
          <T x={98} y={300} size={17}>
            polea fija
          </T>
          {beat >= 1 && (
            <g>
              <Hoist id={id} x={280} top={30} bottom={190} n={4} s={26} pullTo={170} width={3} />
              <rect x={295} y={198} width={48} height={44} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
              <T x={319} y={266} size={18} bold color={TPAL.warn}>
                800 N
              </T>
              <T x={400} y={194} size={18} bold color={TPAL.blueprint}>
                200 N
              </T>
              <T x={330} y={300} size={17}>
                polipasto de 4 tramos
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CraneScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mass, arm, checked } = state;
  const m = moments(state);
  const ok = checked && checkCrane(state).ok;
  const cx = 86 - ARM[arm] * 5;
  const count = MASS[mass];
  return (
    <Lienzo label={`Grúa con un contrapeso de ${count} toneladas a ${ARM[arm]} metros`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La grúa" />
          <path d="M80,236 V72 M92,236 V72" stroke={TPAL.copperMid} strokeWidth={3} />
          <path d="M80,236 L92,212 L80,188 L92,164 L80,140 L92,116 L80,92 L92,74" stroke={TPAL.copperMid} strokeWidth={1.8} fill="none" />
          <rect x={54} y={236} width={64} height={12} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={1.8} />
          <path d="M20,72 H240 M86,46 L226,72 M86,46 L24,72 M86,46 V72" stroke={TPAL.copperMid} strokeWidth={3} fill="none" />
          {Array.from({ length: count }, (_, k) => (
            <rect key={k} x={q(cx - 9)} y={74 + k * 11} width={18} height={11} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          ))}
          <path d="M224,72 V120" stroke={TPAL.ink} strokeWidth={2} />
          <rect x={208} y={120} width={32} height={26} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
          <T x={224} y={164} size={13.5} bold color={TPAL.warn}>
            2 t
          </T>
          <T x={160} y={92} size={13.5} bold color={TPAL.warn}>
            30 m
          </T>
          <T x={cx} y={90 + count * 11} size={13.5} bold>
            {`${count} t`}
          </T>
          {checked && <Badge x={118} y={280} text={ok ? "torre estable" : m.full > TOWER ? "vence con la carga" : "vence sin la carga"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Contrapeso" name="contrapeso" options={MASS.map((v) => `${v} t`)} active={mass} onPick={(k) => change({ mass: k })} />
          <Fila y={76} title="Distancia a la torre" name="distancia" options={ARM.map((v) => `${v} m`)} active={arm} onPick={(k) => change({ arm: k })} />
          <Caption x={256} y={136} text="Momento en la torre" />
          <SpecRow x={256} y={144} w={206} label="con carga: hasta 350" value={checked ? `${Math.abs(m.full)}` : "sin medir"} status={mark(checked, m.full <= TOWER)} />
          <SpecRow x={256} y={172} w={206} label="sin carga: hasta 350" value={checked ? `${Math.abs(m.empty)}` : "sin medir"} status={mark(checked, -m.empty <= TOWER)} />
          <T x={359} y={222} size={13} color={TPAL.muted}>
            la pluma vacía: 100 kN·m
          </T>
          <T x={359} y={242} size={13} color={TPAL.muted}>
            la carga: 600 kN·m
          </T>
          <T x={359} y={262} size={13} color={TPAL.muted}>
            1 t pesa unos 10 kN
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "palancas",
    title: "Qué queda en medio",
    say: "Mira cuál de los tres puntos está en el centro: apoyo, carga o fuerza.",
    steps: [
      <p key="a">Una <strong>palanca</strong> es una barra que gira sobre un apoyo. En el primer género, el apoyo está entre la carga Q y la fuerza F.</p>,
      <p key="b">En el segundo, la carga está en medio y siempre se gana fuerza. En el tercero, la fuerza está en medio: se pierde fuerza y se gana recorrido.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "equilibrio",
    title: "Fuerza por distancia",
    say: "Lo que equilibra no son las fuerzas, sino sus momentos respecto al apoyo.",
    doubt: ["¿Y si hay varias cargas?", "Se suman los momentos que hacen girar hacia un lado y se comparan con los del otro. Es lo que harás con la grúa."],
    steps: [
      <div key="a">
        <p>El <strong>momento</strong> es la fuerza por su distancia al apoyo.</p>
        <Formula tex={String.raw`600 \cdot 0{,}20 = 120\ \text{N·m}`} />
      </div>,
      <div key="b">
        <p>Hay equilibrio si los dos lados hacen el mismo momento.</p>
        <Formula tex={String.raw`F = \frac{120}{0{,}80} = 150\ \text{N}`} />
        <Note tone="blue">Cuatro veces más lejos, cuatro veces menos fuerza.</Note>
      </div>,
    ],
    scene: (beat) => <MomentScene beat={beat} />,
  },
  {
    eyebrow: "poleas y polipastos",
    title: "El trabajo no se ahorra",
    say: "Tiras con menos fuerza, pero recoges más cuerda. El producto de las dos cosas no cambia.",
    steps: [
      <p key="a">La <strong>polea fija</strong> solo cambia la dirección en la que tiras.</p>,
      <div key="b">
        <p>En un <strong>polipasto</strong>, los tramos que sujetan la carga se reparten el peso. Para subirla 1&nbsp;m con cuatro tramos hay que recoger 4&nbsp;m.</p>
        <Formula tex={String.raw`800 \cdot 1 = 200 \cdot 4 = 800\ \text{J}`} />
      </div>,
    ],
    scene: (beat) => <HoistScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una grúa torre",
  title: "Con carga y sin ella",
  say: "La grúa no puede equilibrarse del todo: unas veces lleva carga y otras no. Busca un término medio.",
  pista: "El contrapeso tiene que compensar parte de la carga, no toda. Calcula su momento: 10 kN por cada tonelada, por la distancia.",
  lead: <>La torre aguanta 350&nbsp;kN·m hacia cada lado. Elige un contrapeso que sirva con la carga colgada y también al soltarla.</>,
  hint: "Elige la masa del contrapeso y a qué distancia de la torre se cuelga. Hay más de una solución.",
  action: "Colgar y soltar la carga",
  scene: (state, change) => <CraneScene state={state} change={change} />,
};

export default function L26Palancas() {
  return <Leccion id="tec1b-26" title="Palancas, poleas y equilibrio" initial={INITIAL} validate={validate} check={checkCrane} hojas={HOJAS} reto={RETO} />;
}
