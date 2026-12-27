"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 4. Ensayos y caracterización. */

/** Velocidad del sonido en el acero (mm/µs), espesor (mm) y grieta escondida. */
export const SPEED = 6;
export const THICK = 60;
export const CRACK = { pos: 5, depth: 24 } as const;
export const DEPTHS = [12, 24, 36, 48] as const;
export const PLACES = 8;
export type Mark = { pos: number; depth: number };
/** Tiempos (µs) de los ecos que recibe el palpador en una posición. */
export const echoes = (pos: number) => [...(pos === CRACK.pos ? [CRACK.depth] : []), THICK].map((d) => (2 * d) / SPEED);

export function checkMark(m: Mark) {
  if (m.pos !== CRACK.pos) return { ok: false, message: "Aquí solo vuelve el eco del fondo, a los 20 µs. El acero está sano en este punto." };
  if (DEPTHS[m.depth] === 2 * CRACK.depth) return { ok: false, message: "En 8 µs el sonido recorre 48 mm, pero eso es la ida y la vuelta." };
  if (DEPTHS[m.depth] !== CRACK.depth) return { ok: false, message: `A ${DEPTHS[m.depth]} mm no hay nada. Usa el tiempo del primer eco, 8 µs, para calcular la profundidad.` };
  return { ok: true, message: "La grieta está a 24 mm: 6 mm/µs por 8 µs son 48 mm, y la mitad son 24. La has localizado sin romper el eje." };
}

type State = Mark & { checked: boolean };
const INITIAL: State = { pos: 0, depth: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { pos: index(s.pos, PLACES, 0), depth: index(s.depth, 4, 0), checked: s.checked === true };
};

function CurveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Curva de tracción de un acero dúctil" : "Curvas de un material dúctil y otro frágil"}>
      {() => (
        <>
          <path d="M60,20 V270 H460" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={72} y={30} size={16} bold anchor="start">
            tensión
          </T>
          <T x={456} y={298} size={16} bold anchor="end">
            deformación
          </T>
          <path d="M60,270 L104,140" stroke={TPAL.blueprint} strokeWidth={5} strokeLinecap="round" />
          <path d="M104,140 C150,108 220,86 290,86 C340,86 380,100 410,124" fill="none" stroke={TPAL.accent} strokeWidth={4} />
          <path d="M403,117 l14,14 m0,-14 l-14,14" stroke={TPAL.warn} strokeWidth={3} />
          <T x={104} y={232} size={17} bold anchor="start" color={TPAL.blueprint}>
            elástica
          </T>
          <T x={290} y={118} size={17} bold color={TPAL.accent}>
            plástica
          </T>
          <T x={410} y={156} size={16} bold color={TPAL.warn}>
            rotura
          </T>
          {beat >= 1 && (
            <g>
              <path d="M60,270 L112,58" stroke={TPAL.ok} strokeWidth={4} strokeLinecap="round" />
              <path d="M105,51 l14,14 m0,-14 l-14,14" stroke={TPAL.warn} strokeWidth={3} />
              <T x={130} y={64} size={17} bold anchor="start" color={TPAL.ok}>
                frágil
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function KindsScene({ beat }: { beat: number }) {
  const cols = [
    ["destructivos", ["tracción", "dureza", "impacto"], "warn"],
    ["no destructivos", ["ultrasonidos", "radiografía", "líquidos penetrantes"], "ok"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Ensayos destructivos" : "Ensayos destructivos y no destructivos"}>
      {() =>
        cols.slice(0, beat + 1).map(([a, items, tone], k) => (
          <g key={a}>
            <Caja x={16 + k * 232} y={30} w={216} h={56} text={a} tone={tone} size={20} />
            {items.map((t, i) => (
              <T key={t} x={124 + k * 232} y={132 + i * 46} size={19} bold>
                {t}
              </T>
            ))}
          </g>
        ))
      }
    </Lienzo>
  );
}

function EchoScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El sonido baja hasta la grieta" : "El eco vuelve al palpador y tarda 10 microsegundos en total"}>
      {() => (
        <>
          <rect x={40} y={90} width={270} height={180} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <rect x={150} y={56} width={52} height={32} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={176} y={44} size={17} bold color={TPAL.accent}>
            palpador
          </T>
          <path d="M148,190 L164,184 L180,193 L204,186" fill="none" stroke={TPAL.warn} strokeWidth={4} strokeLinejoin="round" />
          <Flecha x1={166} y1={96} x2={166} y2={176} color={TPAL.blueprint} width={3} head={7} />
          {beat >= 1 && (
            <g>
              <Flecha x1={188} y1={178} x2={188} y2={96} color={TPAL.ok} width={3} head={7} />
              <T x={330} y={130} size={18} bold anchor="start" color={TPAL.ok}>
                ida y vuelta
              </T>
              <T x={330} y={158} size={20} bold anchor="start">
                10 µs
              </T>
              <T x={330} y={204} size={18} bold anchor="start" color={TPAL.warn}>
                a 30 mm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ProbeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { pos, checked } = state;
  const ok = checked && checkMark(state).ok;
  const cw = 27;
  const cx = (p: number) => 14 + cw * (p + 0.5);
  const yTop = 86;
  const depthY = yTop + DEPTHS[state.depth] * 2.6;
  const tx = (t: number) => q(266 + t * 8.2);
  return (
    <Lienzo label={`Palpador en la posición ${pos + 1}; ecos a ${echoes(pos).map((t) => n(t)).join(" y ")} microsegundos`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Pulsa donde poner el palpador" />
          <rect x={14} y={yTop} width={cw * PLACES} height={156} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          {Array.from({ length: PLACES }, (_, p) => (
            <Press key={p} label={`posición ${p + 1}`} pressed={p === pos} onPress={() => change({ pos: p })}>
              <rect x={q(cx(p) - cw / 2 + 1.5)} y={42} width={cw - 3} height={42} rx={4} fill={p === pos ? TPAL.accentSoft : "#ffffff"} stroke={p === pos ? TPAL.accent : TPAL.panelBorder} strokeWidth={p === pos ? 2.2 : 1.2} />
              <T x={cx(p)} y={68} size={13} bold color={p === pos ? TPAL.accent : TPAL.muted}>
                {`${p + 1}`}
              </T>
            </Press>
          ))}
          <path d={`M${q(cx(pos))},${yTop} V${q(depthY)}`} stroke={TPAL.blueprint} strokeWidth={1.8} strokeDasharray="5 4" />
          {ok && <path d={`M${q(cx(pos) - 12)},${q(depthY + 3)} l8,-5 l8,6 l9,-5`} fill="none" stroke={TPAL.ink} strokeWidth={3} />}
          <circle cx={q(cx(pos))} cy={q(depthY)} r={9} fill="none" stroke={TPAL.warn} strokeWidth={2.6} />
          <T x={122} y={262} size={13} color={TPAL.muted}>
            eje de acero, 60 mm de espesor
          </T>
          {checked && <Badge x={122} y={292} text={ok ? "aquí está la grieta" : "aquí no está"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={26} text="Pantalla del equipo" />
          <rect x={256} y={34} width={206} height={116} rx={6} fill="#0f2430" stroke={TPAL.ink} strokeWidth={2} />
          <path d={`M262,128 H${tx(0)} V52 L${tx(0) + 4},128 ${echoes(pos).map((t) => `H${tx(t) - 4} L${tx(t)},${t === 20 ? 74 : 92} L${tx(t) + 4},128`).join(" ")} H456`} fill="none" stroke="#5eead4" strokeWidth={2} strokeLinejoin="round" />
          {echoes(pos).map((t) => (
            <T key={t} x={tx(t)} y={t === 20 ? 66 : 84} size={12.5} bold color="#ffffff">
              {`${n(t)} µs`}
            </T>
          ))}
          <T x={tx(0) + 8} y={62} size={12} anchor="start" color="#cbd5e1">
            sale
          </T>
          <T x={359} y={174} size={14} bold color={TPAL.blueprint}>
            en el acero: 6 mm cada µs
          </T>
          <Fila y={204} title="Profundidad de la marca" name="profundidad" options={DEPTHS.map((v) => `${v} mm`)} active={state.depth} onPick={(depth) => change({ depth })} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ensayo de tracción",
    title: "Estirar hasta romper",
    say: "La pendiente del tramo recto es el módulo de Young. Cuanto más empinado, más rígido.",
    doubt: ["¿Cómo se calculan los ejes?", "La tensión es la fuerza entre la sección inicial. La deformación es el alargamiento entre la longitud inicial."],
    steps: [
      <p key="a">En la zona <strong>elástica</strong> la probeta recupera su longitud al soltarla. En la <strong>plástica</strong> ya no.</p>,
      <p key="b">Un material <strong>dúctil</strong> se alarga mucho y avisa. Uno <strong>frágil</strong> se rompe casi sin deformarse, aunque aguante más tensión.</p>,
    ],
    scene: (beat) => <CurveScene beat={beat} />,
  },
  {
    eyebrow: "tipos de ensayo",
    title: "Romper o mirar dentro",
    say: "Si rompes todas las piezas para comprobarlas, no te queda ninguna que vender.",
    steps: [
      <p key="a">Un ensayo <strong>destructivo</strong> mide una propiedad, pero daña la probeta. Se hace con unas pocas muestras.</p>,
      <p key="b">Uno <strong>no destructivo</strong> busca defectos sin dañar la pieza. Se puede hacer a todas, incluso en servicio.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "ultrasonidos",
    title: "Escuchar el eco",
    say: "Es lo mismo que hace una ecografía, con acero en vez de tejido.",
    steps: [
      <p key="a">El palpador emite un sonido muy agudo. Al llegar a una grieta, o al fondo de la pieza, rebota.</p>,
      <div key="b">
        <p>Con la velocidad <em>v</em> y el tiempo <em>t</em> se obtiene la profundidad <em>d</em>.</p>
        <Formula tex={String.raw`d = \frac{v \cdot t}{2} = \frac{6 \cdot 10}{2} = 30\ \text{mm}`} />
        <Note tone="blue">Se divide entre 2 porque el sonido baja y sube.</Note>
      </div>,
    ],
    scene: (beat) => <EchoScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "inspección de un eje",
  title: "Encuentra la grieta",
  say: "El eco del fondo sale siempre. Busca uno que llegue antes.",
  pista: "Recorre las ocho posiciones mirando la pantalla. Cuando veas dos ecos, usa el primero y acuérdate de la vuelta.",
  lead: <>Este eje tiene una grieta que no se ve por fuera. Mueve el palpador, localízala y marca a qué profundidad está.</>,
  hint: "El sonido avanza 6 mm cada microsegundo. El círculo rojo señala dónde crees que está.",
  action: "Comprobar la marca",
  scene: (state, change) => <ProbeScene state={state} change={change} />,
};

export default function L12Ensayos() {
  return <Leccion id="tec1b-12" title="Ensayos de materiales" initial={INITIAL} validate={validate} check={checkMark} hojas={HOJAS} reto={RETO} />;
}
