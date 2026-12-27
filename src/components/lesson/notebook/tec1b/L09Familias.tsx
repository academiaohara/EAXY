"use client";

import { Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Fila } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja, type Tone } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 1. Clasificación de los materiales técnicos. */

export const ITEMS = ["acero", "aluminio", "polietileno", "vidrio"] as const;
export const STATIONS = ["imán", "inducción", "baño de agua", "soplador"] as const;
/** Qué aparta cada puesto. El de inducción también retiene el acero si aún no se ha quitado. */
const TAKES = [[0], [0, 1], [2], [1, 2]] as const;

/** Piezas que caen en cada uno de los tres cajones y, al final, las que nadie ha apartado. */
export function bins(line: readonly number[]): number[][] {
  let left = [0, 1, 2, 3];
  const out = line.map((s) => {
    const taken = s < 0 ? [] : left.filter((i) => (TAKES[s] as readonly number[]).includes(i));
    left = left.filter((i) => !taken.includes(i));
    return taken;
  });
  return [...out, left];
}

export function checkLine(line: readonly number[]) {
  const empty = line.findIndex((s) => s < 0);
  if (empty >= 0) return { ok: false, message: `El puesto ${empty + 1} está vacío: nadie aparta nada allí.` };
  const b = bins(line);
  const names = (x: number[]) => x.map((i) => ITEMS[i]).join(" y ");
  const eddy = line.findIndex((s, k) => s === 1 && b[k].includes(0));
  if (eddy >= 0) return { ok: false, message: "El acero llega al puesto de inducción y se queda pegado a su imán giratorio. Hay que quitarlo antes." };
  const mixed = b.findIndex((x) => x.length > 1);
  if (mixed >= 0) return { ok: false, message: `${mixed < 3 ? `En el cajón del puesto ${mixed + 1}` : "En el cajón final"} caen juntos ${names(b[mixed])}. Busca una propiedad que los distinga.` };
  return { ok: true, message: "Cada cajón tiene un solo material. Has usado una propiedad distinta en cada puesto." };
}

type State = { line: number[]; checked: boolean };
const INITIAL: State = { line: [-1, -1, -1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.line) && s.line.length === 3 && s.line.every((v) => Number.isInteger(v) && v >= -1 && v < 4);
  return { line: ok ? [...s.line!] : INITIAL.line, checked: s.checked === true };
};

const COLOR = [TPAL.steelDark, TPAL.steelLight, "#3b82f6", "#86cfa8"] as const;
function Pieza({ k, x, y, s = 1 }: { k: number; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${s})`} stroke={TPAL.ink} strokeWidth={1.3} strokeLinejoin="round" pointerEvents="none">
      {k < 2 && <path d="M-7,-10 V8 A7,2.6 0 0 0 7,8 V-10" fill={COLOR[k]} />}
      {k < 2 && <ellipse cx={0} cy={-10} rx={7} ry={2.6} fill={k ? "#ffffff" : TPAL.steelMid} />}
      {k === 2 && <rect x={-9} y={-5} width={18} height={12} rx={2.5} fill={COLOR[2]} />}
      {k === 3 && <path d="M-9,8 L-5,-9 L3,-4 L9,8 Z" fill={COLOR[3]} />}
    </g>
  );
}

function FamiliesScene({ beat }: { beat: number }) {
  const rows: [string, string, Tone][] = [
    ["metálicos", "acero, cobre", "blue"],
    ["poliméricos", "PVC, polietileno", "accent"],
    ["cerámicos", "vidrio, porcelana", "warn"],
    ["compuestos", "hormigón armado", "ok"],
    ["naturales", "madera, corcho", "plain"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Metálicos, poliméricos y cerámicos" : "Las cinco familias de materiales"}>
      {() =>
        rows.slice(0, beat === 0 ? 3 : 5).map(([a, b, tone], k) => (
          <g key={a}>
            <Caja x={24} y={14 + k * 60} w={170} h={48} text={a} tone={tone} size={19} />
            <T x={222} y={45 + k * 60} size={19} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function PropsScene({ beat }: { beat: number }) {
  const cols = ["lo atrae el imán", "conduce", "flota"];
  const has = [
    [true, true, false],
    [false, true, false],
    [false, false, true],
    [false, false, false],
  ];
  return (
    <Lienzo label={`Cuatro materiales y ${beat === 0 ? "una propiedad" : "tres propiedades"}`}>
      {() => (
        <>
          {cols.slice(0, beat === 0 ? 1 : 3).map((c, j) => (
            <T key={c} x={[232, 350, 432][j]} y={34} size={15} bold color={TPAL.muted}>
              {c}
            </T>
          ))}
          {ITEMS.map((m, k) => (
            <g key={m}>
              <path d={`M20,${52 + k * 64} H464`} stroke={TPAL.panelBorder} strokeWidth={1.4} />
              <Pieza k={k} x={42} y={86 + k * 64} s={1.6} />
              <T x={68} y={92 + k * 64} size={18} bold anchor="start">
                {m}
              </T>
              {has[k].slice(0, beat === 0 ? 1 : 3).map((v, j) => (
                <T key={j} x={[232, 350, 432][j]} y={93 + k * 64} size={19} bold color={v ? TPAL.ok : TPAL.steelDark}>
                  {v ? "sí" : "no"}
                </T>
              ))}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function EddyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El imán levanta la lata de acero" : "El imán giratorio lanza la lata de aluminio fuera de la cinta"}>
      {() => (
        <>
          <rect x={30} y={36} width={120} height={34} rx={5} fill="#dc2626" stroke={TPAL.ink} strokeWidth={2} />
          <T x={90} y={59} size={17} bold color="#ffffff">
            imán
          </T>
          <Pieza k={0} x={90} y={92} s={1.8} />
          <rect x={20} y={190} width={270} height={14} rx={7} fill={TPAL.steelStroke} />
          <Pieza k={1} x={180} y={172} s={1.8} />
          <T x={90} y={150} size={16} bold color={TPAL.muted}>
            acero
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={290} cy={212} r={22} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={3} />
              <T x={290} y={258} size={16} bold color={TPAL.accent}>
                imán que gira
              </T>
              <path d="M302,166 Q350,96 400,176" fill="none" stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="6 5" />
              <Pieza k={1} x={404} y={200} s={1.8} />
              <T x={404} y={244} size={16} bold>
                aluminio
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LineScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const b = bins(state.line);
  const X = [66, 180, 294, 412];
  return (
    <Lienzo label={`Línea de separación: ${state.line.map((s) => (s < 0 ? "vacío" : STATIONS[s])).join("; ")}`}>
      {() => (
        <>
          <rect x={8} y={74} width={356} height={9} rx={4.5} fill={TPAL.steelStroke} />
          <Flecha x1={366} y1={78} x2={392} y2={92} width={2} />
          {ITEMS.map((m, k) => (
            <Pieza key={m} k={k} x={20 + k * 24} y={64} s={0.85} />
          ))}
          {state.line.map((s, k) => (
            <g key={k}>
              <rect x={X[k] - 50} y={12} width={100} height={28} rx={6} fill={s < 0 ? "#ffffff" : TPAL.accentSoft} stroke={s < 0 ? TPAL.panelBorder : TPAL.accent} strokeWidth={1.6} strokeDasharray={s < 0 ? "5 4" : undefined} />
              <T x={X[k]} y={31} size={12.5} bold color={s < 0 ? TPAL.muted : TPAL.accent}>
                {s < 0 ? `puesto ${k + 1}` : STATIONS[s]}
              </T>
            </g>
          ))}
          {X.map((x, k) => {
            const bad = state.checked && b[k].length !== 1;
            return (
              <g key={x}>
                <path d={`M${x - 48},98 V168 H${x + 48} V98`} fill={state.checked ? (bad ? TPAL.warnSoft : TPAL.okSoft) : "#ffffff"} stroke={state.checked ? (bad ? TPAL.warn : TPAL.ok) : TPAL.steelStroke} strokeWidth={2} />
                {state.checked ? (
                  b[k].map((i, j) => (
                    <g key={i}>
                      <rect x={x - 41} y={105 + j * 15} width={9} height={9} rx={2} fill={COLOR[i]} stroke={TPAL.ink} strokeWidth={0.8} />
                      <T x={x - 28} y={114 + j * 15} size={12} bold anchor="start">
                        {ITEMS[i]}
                      </T>
                    </g>
                  ))
                ) : (
                  <T x={x} y={138} size={12} color={TPAL.muted}>
                    {k < 3 ? `cajón ${k + 1}` : "cajón final"}
                  </T>
                )}
              </g>
            );
          })}
          {state.line.map((s, k) => (
            <Fila key={k} x={12} w={456} y={192 + k * 42} title={`Puesto ${k + 1}`} name={`puesto ${k + 1}`} options={STATIONS} active={s} onPick={(v) => change({ line: state.line.map((o, i) => (i === k ? v : o)) })} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "clasificación",
    title: "Cinco familias",
    say: "La familia depende de cómo se unen los átomos por dentro.",
    doubt: ["¿Renovable es lo mismo que sostenible?", "No. La madera se regenera, pero si se tala más deprisa de lo que crece el bosque se agota."],
    steps: [
      <p key="a">Los <strong>metales</strong> comparten electrones libres. Los <strong>polímeros</strong> son cadenas largas. Los <strong>cerámicos</strong> tienen enlaces fuertes y rígidos.</p>,
      <p key="b">Un <strong>compuesto</strong> une dos materiales que se complementan. Los <strong>naturales</strong> se usan casi como salen de la naturaleza.</p>,
    ],
    scene: (beat) => <FamiliesScene beat={beat} />,
  },
  {
    eyebrow: "propiedades",
    title: "Se reconocen por lo que hacen",
    say: "Fíjate en que ninguna propiedad por sí sola distingue los cuatro.",
    steps: [
      <p key="a">Un imán atrae el acero común porque es <strong>ferroso</strong>: su base es el hierro. El aluminio no lo es.</p>,
      <p key="b">Con dos propiedades más ya se distinguen los cuatro. El vidrio es el que responde «no» a todo.</p>,
    ],
    scene: (beat) => <PropsScene beat={beat} />,
  },
  {
    eyebrow: "reciclaje",
    title: "Separar metales",
    say: "La lata de aluminio no se pega al imán, pero un imán que gira muy rápido la empuja.",
    steps: [
      <p key="a">En una planta de reciclaje, un imán levanta el acero de la cinta.</p>,
      <div key="b">
        <p>El puesto de <strong>inducción</strong> tiene un imán que gira. Crea corrientes en el aluminio y lo lanza fuera de la cinta.</p>
        <Note tone="blue">Si queda acero en la cinta, se pega a ese imán. El orden de los puestos importa.</Note>
      </div>,
    ],
    scene: (beat) => <EddyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una planta de reciclaje",
  title: "Un material en cada cajón",
  say: "Sigue la cinta pieza a pieza y mira qué queda después de cada puesto.",
  pista: "El soplador arrastra las piezas ligeras: el aluminio y el polietileno. Solo sirve si uno de los dos ya se ha quitado.",
  lead: <>Por la cinta llegan mezclados acero, aluminio, polietileno y vidrio. Monta la línea para que salga cada uno en su cajón.</>,
  hint: "Elige una máquina para cada puesto. Lo que nadie aparta cae en el cajón final.",
  action: "Poner la cinta en marcha",
  scene: (state, change) => <LineScene state={state} change={change} />,
};

export default function L09Familias() {
  return <Leccion id="tec1b-09" title="Familias de materiales" initial={INITIAL} validate={validate} check={(s) => checkLine(s.line)} hojas={HOJAS} reto={RETO} />;
}
