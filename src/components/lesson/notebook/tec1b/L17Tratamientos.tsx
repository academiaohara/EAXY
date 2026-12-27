"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 02 Materiales · 9. Tratamientos y modificación de propiedades. */

export const STEELS = [0.15, 0.45] as const;
export const TEMPS = [700, 900, 1050] as const;
export const HOURS = [1, 4, 9] as const;
export const COOLS = ["en el horno", "en aceite"] as const;
/** Capa cementada (mm) = k · √horas, con k orientativo para cada temperatura. */
const K = [0.05, 0.5, 0.9] as const;
export const DEPTH = [0.8, 1.2] as const;
export type Cycle = { steel: number; temp: number; hours: number; cool: number };
export function tooth(c: Cycle) {
  const depth = K[c.temp] * Math.sqrt(HOURS[c.hours]);
  const quenched = c.cool === 1 && c.temp > 0;
  return { depth, skin: quenched ? 62 : c.temp > 0 ? 25 : 15, core: quenched ? [30, 55][c.steel] : 15 };
}

export function checkTooth(c: Cycle) {
  const t = tooth(c);
  if (c.temp === 0) return { ok: false, message: "A 700 °C el acero apenas admite carbono. La superficie se queda casi como estaba." };
  if (c.temp === 2) return { ok: false, message: "A 1050 °C los granos crecen mucho y todo el diente se vuelve frágil. Baja la temperatura." };
  if (t.depth < DEPTH[0]) return { ok: false, message: `La capa solo llega a ${n(t.depth, 1)} mm y se desgasta pronto. El carbono necesita más tiempo para entrar.` };
  if (t.depth > DEPTH[1]) return { ok: false, message: `La capa llega a ${n(t.depth, 1)} mm. Con tanto espesor duro, el diente se astilla.` };
  if (c.cool === 0) return { ok: false, message: "El carbono ha entrado, pero al enfriar despacio la superficie queda blanda. Falta el temple." };
  if (c.steel === 1) return { ok: false, message: "Este acero ya tenía carbono de sobra: el temple endurece también el núcleo y el diente se parte con un golpe." };
  return { ok: true, message: "Superficie de 62 HRC con 1 mm de capa y núcleo de 30 HRC. No se desgasta y aguanta los golpes." };
}

type State = Cycle & { checked: boolean };
const INITIAL: State = { steel: 1, temp: 0, hours: 0, cool: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { steel: index(s.steel, 2, 1), temp: index(s.temp, 3, 0), hours: index(s.hours, 3, 0), cool: index(s.cool, 2, 0), checked: s.checked === true };
};

function CycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Recocido: enfriar despacio" : "Recocido y temple: el mismo calentamiento y distinto enfriamiento"}>
      {() => (
        <>
          <path d="M54,24 V266 H460" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={66} y={34} size={16} bold anchor="start">
            temperatura
          </T>
          <T x={456} y={294} size={16} bold anchor="end">
            tiempo
          </T>
          <path d="M54,260 L140,84 H214 L436,236" fill="none" stroke={TPAL.blueprint} strokeWidth={4.5} strokeLinejoin="round" />
          <T x={356} y={128} size={18} bold anchor="start" color={TPAL.blueprint}>
            recocido
          </T>
          <T x={356} y={152} size={16} anchor="start" color={TPAL.muted}>
            queda blando
          </T>
          {beat >= 1 && (
            <g>
              <path d="M214,84 L230,256" fill="none" stroke={TPAL.warn} strokeWidth={4.5} strokeLinecap="round" />
              <T x={208} y={186} size={18} bold anchor="end" color={TPAL.warn}>
                temple
              </T>
              <T x={208} y={210} size={16} anchor="end" color={TPAL.muted}>
                queda duro
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const TOOTH = "M-70,80 L-56,30 Q-46,-20 -24,-66 H24 Q46,-20 56,30 L70,80";
/** Diente de engranaje centrado en el origen; `skin` es el grosor en pantalla de la capa dura, hacia dentro. */
const Tooth = ({ id, skin, core, shell }: { id: string; skin: number; core: string; shell: string }) => (
  <g strokeLinejoin="round" pointerEvents="none">
    <clipPath id={id}>
      <path d={`${TOOTH} Z`} />
    </clipPath>
    <path d={`${TOOTH} H120 V112 H-120 V80 Z`} fill={core} />
    <path d={TOOTH} fill="none" stroke={shell} strokeWidth={2 * skin} clipPath={`url(#${id})`} />
    <path d={`${TOOTH} H120 V112 H-120 V80 Z`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.2} />
  </g>
);

function SkinScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Diente de engranaje de acero tenaz" : "Diente con superficie dura y núcleo tenaz"}>
      {(id) => (
        <>
          <g transform="translate(160 140) scale(1.15)">
            <Tooth id={`${id}-tooth`} skin={beat === 0 ? 0 : 12} core={TPAL.steelMid} shell={TPAL.accent} />
          </g>
          <T x={160} y={220} size={18} bold>
            núcleo tenaz
          </T>
          <T x={318} y={72} size={18} bold anchor="start" color={beat === 0 ? TPAL.warn : TPAL.accent}>
            {beat === 0 ? "aquí roza" : "capa dura"}
          </T>
          <path d={beat === 0 ? "M310,66 L204,84" : "M310,66 L200,78"} stroke={beat === 0 ? TPAL.warn : TPAL.accent} strokeWidth={2} />
          {beat >= 1 && (
            <T x={318} y={98} size={16} anchor="start" color={TPAL.muted}>
              carbono añadido
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RootScene({ beat }: { beat: number }) {
  const bars = [
    [1, 0.5],
    [4, 1],
    [9, 1.5],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "En una hora entra medio milímetro" : "Para el doble de capa hace falta cuatro veces más tiempo"}>
      {() => (
        <>
          <path d="M60,250 H440" stroke={TPAL.ink} strokeWidth={2.4} />
          {bars.slice(0, beat === 0 ? 1 : 3).map(([h, d], k) => (
            <g key={h}>
              <rect x={90 + k * 124} y={q(250 - d * 120)} width={70} height={q(d * 120)} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
              <T x={125 + k * 124} y={236 - d * 120} size={20} bold color={TPAL.accent}>
                {`${n(d)} mm`}
              </T>
              <T x={125 + k * 124} y={280} size={19} bold>
                {`${h} h`}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function ToothScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const t = tooth(state);
  const ok = checked && checkTooth(state).ok;
  return (
    <Lienzo label={`Diente de acero con ${n(STEELS[state.steel])} % de carbono, ${HOURS[state.hours]} horas a ${TEMPS[state.temp]} grados`}>
      {(id) => (
        <>
          <Caption x={12} y={26} text="El diente, cortado" />
          <g transform="translate(123 132)">
            <Tooth id={`${id}-tooth`} skin={checked ? t.depth * 11 : 0} core={checked && t.core > 40 ? "#a78bba" : TPAL.steelMid} shell={checked && t.skin > 40 ? TPAL.accent : "#c9b3d6"} />
          </g>
          <T x={123} y={233} size={14} bold>
            {checked ? `núcleo: ${t.core} HRC` : "núcleo"}
          </T>
          {checked && (
            <T x={123} y={48} size={14} bold color={TPAL.accent}>
              {`superficie: ${t.skin} HRC`}
            </T>
          )}
          {checked && <Badge x={123} y={282} text={ok ? "al banco de pruebas" : "a la chatarra"} tone={ok ? "ok" : "warn"} />}
          <Fila y={24} title="Carbono del acero" name="acero" options={STEELS.map((v) => `${n(v)} %`)} active={state.steel} onPick={(steel) => change({ steel })} />
          <Fila y={72} title="Horno con carbono" name="temperatura" options={TEMPS.map((v) => `${v} °C`)} active={state.temp} onPick={(temp) => change({ temp })} />
          <Fila y={120} title="Tiempo" name="tiempo" options={HOURS.map((v) => `${v} h`)} active={state.hours} onPick={(hours) => change({ hours })} />
          <Fila y={168} title="Enfriar" name="enfriar" options={COOLS} active={state.cool} onPick={(cool) => change({ cool })} />
          <SpecRow x={256} y={218} w={206} label="capa: de 0,8 a 1,2 mm" value={checked ? n(t.depth, 2) : "sin medir"} status={mark(checked, t.depth >= DEPTH[0] && t.depth <= DEPTH[1])} />
          <SpecRow x={256} y={246} w={206} label="superficie: 58 HRC o más" value={checked ? `${t.skin}` : ""} status={mark(checked, t.skin >= 58)} />
          <SpecRow x={256} y={274} w={206} label="núcleo: hasta 35 HRC" value={checked ? `${t.core}` : ""} status={mark(checked, t.core <= 35)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "tratamientos térmicos",
    title: "Lo que decide es enfriar",
    say: "El acero es el mismo en las dos curvas. Lo que cambia es el tiempo que tienen sus átomos para ordenarse.",
    doubt: ["¿Y el revenido?", "Después de templar, el acero queda duro y frágil. Se vuelve a calentar a menos temperatura para ganar tenacidad, a cambio de algo de dureza."],
    steps: [
      <p key="a">En el <strong>recocido</strong> se calienta el acero y se deja enfriar dentro del horno. Queda blando y fácil de trabajar.</p>,
      <p key="b">En el <strong>temple</strong> se enfría de golpe en agua o aceite. Queda duro. La composición no ha cambiado.</p>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "tratamientos superficiales",
    title: "Duro por fuera, tenaz por dentro",
    say: "Un diente roza por fuera y recibe golpes. Necesita dos materiales en uno.",
    doubt: ["¿Y contra la corrosión?", "Para eso se recubre. El galvanizado pone una capa de cinc sobre el acero, y el anodizado engrosa el óxido que protege al aluminio."],
    steps: [
      <p key="a">Un acero con poco carbono es <strong>tenaz</strong> y absorbe golpes, pero se desgasta al rozar.</p>,
      <p key="b">En la <strong>cementación</strong> se calienta en un ambiente con carbono, que entra por la superficie. Después se templa, y solo endurece esa capa.</p>,
    ],
    scene: (beat) => <SkinScene beat={beat} />,
  },
  {
    eyebrow: "difusión",
    title: "Cada vez entra más despacio",
    say: "Cuanto más hondo tiene que llegar el carbono, más le cuesta.",
    steps: [
      <p key="a">A 900&nbsp;°C, el carbono entra cerca de medio milímetro en la primera hora.</p>,
      <div key="b">
        <p>La profundidad crece con la raíz del tiempo, en horas.</p>
        <Formula tex={String.raw`x = 0{,}5 \cdot \sqrt{t}`} />
        <Note tone="blue">Para doblar la capa hay que esperar cuatro veces más. El 0,5 es un valor orientativo.</Note>
      </div>,
    ],
    scene: (beat) => <RootScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cementa un engranaje",
  title: "Dos durezas en un diente",
  say: "Primero entra el carbono y después el temple lo aprovecha.",
  pista: "El núcleo solo queda blando si el acero de partida tiene poco carbono. Para el tiempo, usa x = 0,5 · √t.",
  lead: <>El diente necesita una capa dura de 1&nbsp;mm, aproximadamente, y un núcleo que no se rompa con los golpes.</>,
  hint: "Elige el acero, el horno, el tiempo y cómo se enfría. Después se corta el diente y se mide.",
  action: "Tratar y cortar",
  scene: (state, change) => <ToothScene state={state} change={change} />,
};

export default function L17Tratamientos() {
  return <Leccion id="tec1b-17" title="Tratamientos del acero" initial={INITIAL} validate={validate} check={checkTooth} hojas={HOJAS} reto={RETO} />;
}
