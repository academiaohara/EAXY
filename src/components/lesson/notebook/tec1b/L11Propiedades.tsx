"use client";

import { Formula, Note } from "../primitives";
import { Badge, DimLine, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja, type Tone } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 3. Propiedades físicas, químicas, mecánicas y tecnológicas. */

export const GEAR_T = [20, 80, 140, 200] as const;
export const SHAFT_T = [20, -20, -78] as const;
export const HOLE = 50;
export const SHAFT = 50.06;
export const MIN_GAP = 0.04;
export const MAX_T = 180;
const ALPHA = 12e-6;
export type Fit = { gear: number; shaft: number };
/** Diámetros (mm) a la temperatura elegida, partiendo de 20 °C, y holgura entre los dos. */
export function sizes(f: Fit) {
  const hole = HOLE * (1 + ALPHA * (GEAR_T[f.gear] - 20));
  const shaft = SHAFT * (1 + ALPHA * (SHAFT_T[f.shaft] - 20));
  return { hole, shaft, gap: hole - shaft };
}

export function checkFit(f: Fit) {
  const { gap } = sizes(f);
  if (GEAR_T[f.gear] > MAX_T) return { ok: false, message: "A 200 °C los dientes templados pierden dureza. El límite es 180 °C; busca lo que falta en la otra pieza." };
  if (gap <= 0) return { ok: false, message: `El eje sigue siendo ${n(-gap, 3)} mm más grande que el agujero. No entra.` };
  if (gap < MIN_GAP) return { ok: false, message: `Solo hay ${n(gap, 3)} mm de holgura. El eje se atasca a medio camino, porque las piezas se igualan de temperatura enseguida.` };
  return { ok: true, message: `Entra con ${n(gap, 3)} mm de holgura. Al volver los dos a 20 °C, el eje queda apretado sin tornillos.` };
}

type State = Fit & { checked: boolean };
const INITIAL: State = { gear: 0, shaft: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { gear: index(s.gear, 4, 0), shaft: index(s.shaft, 3, 0), checked: s.checked === true };
};

function GroupsScene({ beat }: { beat: number }) {
  const rows: [string, string, string, Tone][] = [
    ["físicas", "densidad", "conductividad", "blue"],
    ["químicas", "resistencia a", "la corrosión", "accent"],
    ["mecánicas", "dureza", "tenacidad", "warn"],
    ["tecnológicas", "se suelda bien", "se mecaniza bien", "ok"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Propiedades físicas y químicas" : "Los cuatro grupos de propiedades"}>
      {() =>
        rows.slice(0, beat === 0 ? 2 : 4).map(([a, b, c, tone], k) => (
          <g key={a}>
            <Caja x={24} y={16 + k * 76} w={180} h={56} text={a} tone={tone} size={20} />
            <T x={232} y={40 + k * 76} size={18} bold anchor="start">
              {b}
            </T>
            <T x={232} y={64 + k * 76} size={18} bold anchor="start">
              {c}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function HardScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El vidrio raya el cobre" : "De un golpe, el vidrio se rompe y el cobre se abolla"}>
      {() => (
        <>
          <T x={120} y={36} size={20} bold color={TPAL.ok}>
            vidrio
          </T>
          <T x={360} y={36} size={20} bold color={TPAL.copperDark}>
            cobre
          </T>
          <rect x={40} y={54} width={160} height={40} rx={4} fill="#d6f0e0" stroke={TPAL.ok} strokeWidth={2.2} />
          <rect x={280} y={54} width={160} height={40} rx={4} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} />
          <path d="M306,84 L414,62 M316,88 L424,66" stroke={TPAL.copperDark} strokeWidth={2} />
          <T x={120} y={122} size={17}>
            sin marca
          </T>
          <T x={360} y={122} size={17}>
            rayado
          </T>
          {beat >= 1 && (
            <g>
              <path d="M36,200 H104 L116,222 L98,244 H36 Z M122,200 H204 V244 H112 L128,222 Z" fill="#d6f0e0" stroke={TPAL.ok} strokeWidth={2.2} strokeLinejoin="round" />
              <path d="M276,200 H336 Q360,230 384,200 H444 V244 H276 Z" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} strokeLinejoin="round" />
              <Flecha x1={114} y1={156} x2={114} y2={194} color={TPAL.warn} width={3.4} head={7} />
              <Flecha x1={360} y1={156} x2={360} y2={208} color={TPAL.warn} width={3.4} head={7} />
              <T x={120} y={276} size={18} bold color={TPAL.warn}>
                se rompe
              </T>
              <T x={360} y={276} size={18} bold color={TPAL.ok}>
                aguanta
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RingScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Anillo de acero a 20 grados" : "A 120 grados el agujero mide 0,06 mm más"}>
      {() => (
        <>
          <circle cx={122} cy={146} r={86} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <circle cx={122} cy={146} r={46} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <T x={122} y={152} size={18} bold>
            50 mm
          </T>
          <T x={122} y={270} size={20} bold color={TPAL.blueprint}>
            20 °C
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={352} cy={146} r={98} fill="#fbc9a8" stroke={TPAL.warn} strokeWidth={2.4} />
              <circle cx={352} cy={146} r={53} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2.4} />
              <circle cx={352} cy={146} r={46} fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 4" />
              <T x={352} y={152} size={17} bold color={TPAL.warn}>
                50,06 mm
              </T>
              <T x={352} y={270} size={20} bold color={TPAL.warn}>
                120 °C
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function FitScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const s = sizes(state);
  const ok = checked && checkFit(state).ok;
  const gearColor = [TPAL.steelMid, "#f3d9c8", "#f6b48c", "#ee7d4a"][state.gear];
  const shaftColor = [TPAL.steelMid, "#cfe3fb", "#8fbdf3"][state.shaft];
  // Media anchura en pantalla: la diferencia entre las piezas se dibuja 70 veces mayor.
  const hole = 34;
  const half = q(hole - (s.gap * 70) / 2);
  const top = !checked || s.gap <= 0 ? 42 : ok || s.gap >= MIN_GAP ? 128 : 78;
  return (
    <Lienzo label={`Rueda a ${GEAR_T[state.gear]} grados y eje a ${SHAFT_T[state.shaft]} grados`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Eje y rueda, en corte" />
          <rect x={q(120 - half)} y={top} width={q(2 * half)} height={104} rx={3} fill={shaftColor} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <path d={`M24,150 H${120 - hole} V206 H24 Z M${120 + hole},150 H216 V206 H${120 + hole} Z`} fill={gearColor} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <path d="M24,150 h16 v56 h-16 Z M200,150 h16 v56 h-16 Z" fill={TPAL.steelStroke} fillOpacity={0.35} />
          <DimLine x1={120 - hole} y1={234} x2={120 + hole} y2={234} offset={10} label={`${n(s.hole, 3)} mm`} />
          {checked && <Badge x={120} y={290} text={ok ? "montado" : "no vale"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Temperatura de la rueda" name="rueda" options={GEAR_T.map((v) => `${v} °C`)} active={state.gear} onPick={(gear) => change({ gear })} />
          <Fila y={82} title="Temperatura del eje" name="eje" options={["20 °C", "−20 °C", "−78 °C"]} active={state.shaft} onPick={(shaft) => change({ shaft })} />
          <T x={256} y={136} size={12} anchor="start" color={TPAL.muted}>
            −20 °C: congelador; −78 °C: hielo seco
          </T>
          <Caption x={256} y={166} text="Al montar" />
          <SpecRow x={256} y={174} w={206} label="holgura: 0,04 mm o más" value={checked ? n(s.gap, 3) : "sin medir"} status={mark(checked, s.gap >= MIN_GAP)} />
          <SpecRow x={256} y={202} w={206} label="rueda hasta 180 °C" value={`${GEAR_T[state.gear]} °C`} status={mark(checked, GEAR_T[state.gear] <= MAX_T)} />
          <T x={359} y={250} size={12.5} color={TPAL.muted}>
            la diferencia está exagerada
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "propiedades",
    title: "Cuatro preguntas a un material",
    say: "Para elegir un material casi nunca basta con una sola propiedad.",
    steps: [
      <p key="a">Las <strong>físicas</strong> dicen cómo es el material. Las <strong>químicas</strong>, cómo reacciona con lo que lo rodea.</p>,
      <p key="b">Las <strong>mecánicas</strong> dicen cómo responde a una fuerza. Las <strong>tecnológicas</strong>, cómo se deja trabajar.</p>,
    ],
    scene: (beat) => <GroupsScene beat={beat} />,
  },
  {
    eyebrow: "mecánicas",
    title: "Duro no es tenaz",
    say: "Una ventana es difícil de rayar y muy fácil de romper.",
    doubt: ["¿Elástico y plástico?", "Si al soltar recupera la forma, la deformación es elástica. Si se queda deformado, es plástica."],
    steps: [
      <p key="a">La <strong>dureza</strong> mide la resistencia a ser rayado. El vidrio raya el cobre.</p>,
      <p key="b">La <strong>tenacidad</strong> mide la energía que absorbe antes de romperse. Aquí gana el cobre, y el vidrio es <strong>frágil</strong>.</p>,
    ],
    scene: (beat) => <HardScene beat={beat} />,
  },
  {
    eyebrow: "dilatación",
    title: "Los agujeros también crecen",
    say: "Todo el anillo se agranda a la vez, como en una foto ampliada. El hueco también.",
    steps: [
      <p key="a">Casi todos los sólidos se dilatan al calentarse. El hueco de un anillo crece igual que el metal que lo rodea.</p>,
      <div key="b">
        <Formula tex={String.raw`\Delta D = \alpha \cdot D \cdot \Delta T`} />
        <Formula tex={String.raw`12 \cdot 10^{-6} \cdot 50 \cdot 100 = 0{,}06\ \text{mm}`} />
        <Note tone="blue">El primer número es el coeficiente del acero, por cada grado.</Note>
      </div>,
    ],
    scene: (beat) => <RingScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "calado en caliente",
  title: "Mete el eje en la rueda",
  say: "A 20 °C el eje es 0,06 mm mayor que el agujero. Es a propósito, para que quede apretado.",
  pista: "Puedes agrandar el agujero y también encoger el eje. Cada 100 °C cambian el diámetro 0,06 mm.",
  lead: <>El eje mide 50,06&nbsp;mm y el agujero, 50&nbsp;mm. Consigue 0,04&nbsp;mm de holgura para montarlos sin golpes.</>,
  hint: "Las dos piezas son de acero. Los dientes de la rueda están templados y no deben pasar de 180 °C.",
  action: "Bajar el eje",
  scene: (state, change) => <FitScene state={state} change={change} />,
};

export default function L11Propiedades() {
  return <Leccion id="tec1b-11" title="Propiedades de los materiales" initial={INITIAL} validate={validate} check={checkFit} hojas={HOJAS} reto={RETO} />;
}
