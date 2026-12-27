"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Consola, K } from "../tec4/programacion";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 2. Sistemas operativos y gestión de recursos. */

export const WHO = ["dueña", "grupo", "visitantes"] as const;
export const DO = ["leer", "cambiar", "ejecutar"] as const;
/** Nueve permisos: leer, cambiar y ejecutar para la dueña, el grupo y los visitantes. */
export type Bits = readonly boolean[];
export const mode = (b: Bits) => [0, 3, 6].map((k) => (b[k] ? 4 : 0) + (b[k + 1] ? 2 : 0) + (b[k + 2] ? 1 : 0)).join("");

export function people(b: Bits) {
  return {
    fix: b[0] && b[1],
    run: b[0] && b[2],
    groupRun: b[3] && b[5],
    groupSafe: !b[4],
    out: !b[6] && !b[7] && !b[8],
  };
}

export function checkMode(b: Bits) {
  const p = people(b);
  if (!p.out) return { ok: false, message: `Un visitante puede ${DO.filter((_, k) => b[6 + k]).join(", ").replace(/, ([^,]*)$/, " y $1")} el programa. No debe poder hacer nada con él.` };
  if (!p.groupSafe) return { ok: false, message: "Leo es del grupo y ha cambiado las horas de riego sin querer. El grupo no debe poder cambiarlo." };
  if (!p.fix) return { ok: false, message: "Ana es la dueña y no puede corregir el programa: necesita leerlo y cambiarlo." };
  if (!p.run) return { ok: false, message: "Ana puede corregirlo, pero no ponerlo en marcha para probarlo." };
  if (!p.groupRun) return { ok: false, message: "Leo no puede poner el riego en marcha. Para ejecutar un programa de Python hay que poder leerlo y ejecutarlo." };
  return { ok: true, message: `El permiso es ${mode(b)}: 7 para Ana, 5 para el grupo y 0 para los demás. Cada uno puede hacer lo que necesita y nada más.` };
}

type State = { bits: boolean[]; checked: boolean };
const INITIAL: State = { bits: Array.from({ length: 9 }, () => true), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bits: INITIAL.bits.map((d, k) => (Array.isArray(s.bits) && typeof s.bits[k] === "boolean" ? s.bits[k] : d)), checked: s.checked === true };
};

function TurnsScene({ beat }: { beat: number }) {
  const rows = [
    { t: "navegador", c: TPAL.blueprint },
    { t: "música", c: TPAL.ok },
    { t: "juego", c: TPAL.accent },
  ];
  return (
    <Lienzo label={beat === 0 ? "El sistema operativo está entre los programas y las piezas" : "Tres programas se turnan en un núcleo cada pocos milisegundos"}>
      {() =>
        beat === 0 ? (
          <>
            {[
              { t: "programas", s: "navegador, música, juego", c: TPAL.accent, f: TPAL.accentSoft },
              { t: "sistema operativo", s: "reparte y vigila", c: TPAL.blueprint, f: TPAL.blueprintSoft },
              { t: "hardware", s: "CPU, memoria, disco, pantalla", c: TPAL.steelStroke, f: TPAL.steelLight },
            ].map((r, k) => (
              <g key={r.t}>
                <rect x={70} y={36 + k * 86} width={340} height={72} rx={8} fill={r.f} stroke={r.c} strokeWidth={2.4} />
                <T x={240} y={68 + k * 86} size={22} bold color={r.c}>
                  {r.t}
                </T>
                <T x={240} y={92 + k * 86} size={16}>
                  {r.s}
                </T>
              </g>
            ))}
          </>
        ) : (
          <>
            {rows.map((r, k) => (
              <g key={r.t}>
                <T x={112} y={92 + k * 62} size={19} bold anchor="end" color={r.c}>
                  {r.t}
                </T>
                <line x1={128} x2={452} y1={104 + k * 62} y2={104 + k * 62} stroke={TPAL.steelMid} strokeWidth={1.4} />
                {[0, 1, 2].map((j) => (
                  <rect key={j} x={130 + (j * 3 + k) * 35} y={68 + k * 62} width={34} height={36} rx={3} fill={r.c} fillOpacity={0.8} />
                ))}
              </g>
            ))}
            <path d="M128,254 H452 m-8,-5 l8,5 l-8,5" fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />
            <T x={452} y={282} size={17} bold anchor="end">
              tiempo
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function RamScene({ beat }: { beat: number }) {
  const px = 40;
  return (
    <Lienzo label={beat === 0 ? "Navegador y juego ocupan 7 de los 8 gigas" : "Con el vídeo hacen falta 10 gigas y 2 pasan al disco"}>
      {() => (
        <>
          <T x={60} y={60} size={20} bold anchor="start">
            RAM: 8 GB
          </T>
          <rect x={60} y={74} width={3 * px} height={56} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={60 + 1.5 * px} y={108} size={17} bold color={TPAL.blueprint}>
            navegador
          </T>
          <rect x={60 + 3 * px} y={74} width={4 * px} height={56} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
          <T x={60 + 5 * px} y={108} size={17} bold color={TPAL.accent}>
            juego
          </T>
          {beat >= 1 && <rect x={60 + 7 * px} y={74} width={px} height={56} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />}
          <rect x={60} y={74} width={8 * px} height={56} fill="none" stroke={TPAL.ink} strokeWidth={3} />
          {beat >= 1 && (
            <g>
              <T x={60} y={196} size={20} bold anchor="start">
                disco
              </T>
              <rect x={60} y={210} width={2 * px} height={56} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
              <T x={60 + px} y={244} size={17} bold color={TPAL.warn}>
                vídeo
              </T>
              <T x={164} y={245} size={19} bold anchor="start" color={TPAL.warn}>
                unas mil veces más lento
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RwxScene({ beat }: { beat: number }) {
  const rows = [
    { who: "dueña", bits: [1, 1, 1], sum: "7" },
    { who: "grupo", bits: [1, 1, 0], sum: "6" },
    { who: "otros", bits: [1, 0, 0], sum: "4" },
  ];
  return (
    <Lienzo label={beat === 0 ? "La dueña lee, cambia y ejecuta; el grupo lee y cambia; los otros solo leen" : "Los permisos suman 7, 6 y 4"}>
      {() => (
        <>
          {["leer", "cambiar", "ejecutar"].map((t, k) => (
            <g key={t}>
              <T x={150 + k * 86} y={48} size={18} bold>
                {t}
              </T>
              {beat >= 1 && (
                <T x={150 + k * 86} y={80} size={19} bold color={TPAL.accent}>
                  {["4", "2", "1"][k]}
                </T>
              )}
            </g>
          ))}
          {rows.map((r, i) => (
            <g key={r.who}>
              <T x={94} y={122 + i * 64} size={19} bold anchor="end">
                {r.who}
              </T>
              {r.bits.map((b, k) => (
                <g key={k}>
                  <rect x={126 + k * 86} y={92 + i * 64} width={48} height={46} rx={7} fill={b ? TPAL.okSoft : "#ffffff"} stroke={b ? TPAL.ok : TPAL.steelMid} strokeWidth={2.2} />
                  {b === 1 && <path d={`M${139 + k * 86},${115 + i * 64} l8,9 l14,-17`} fill="none" stroke={TPAL.ok} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />}
                </g>
              ))}
              {beat >= 1 && (
                <T x={418} y={126 + i * 64} size={30} bold color={TPAL.accent}>
                  {r.sum}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function PermissionScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { bits, checked } = state;
  const p = people(bits);
  const ok = checkMode(bits).ok;
  const tests = [
    ["Ana lo corrige", p.fix],
    ["Ana lo pone en marcha", p.run],
    ["Leo lo pone en marcha", p.groupRun],
    ["Leo no puede cambiarlo", p.groupSafe],
    ["un visitante, nada", p.out],
  ] as const;
  return (
    <Lienzo label={`Permisos del programa de riego: ${mode(bits)}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Permisos de regar.py" />
          {DO.map((d, k) => (
            <T key={d} x={106 + k * 52} y={56} size={13} bold>
              {d}
            </T>
          ))}
          {WHO.map((w, i) => (
            <g key={w}>
              <T x={74} y={89 + i * 48} size={14} bold anchor="end">
                {w}
              </T>
              {DO.map((d, k) => {
                const at = i * 3 + k;
                const on = bits[at];
                return (
                  <Press key={d} label={`${w}: ${d}`} pressed={on} onPress={() => change({ bits: bits.map((b, j) => (j === at ? !b : b)) })}>
                    <rect x={86 + k * 52} y={66 + i * 48} width={40} height={36} rx={7} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.steelMid} strokeWidth={1.8} />
                    {on && <path d={`M${97 + k * 52},${84 + i * 48} l6,7 l12,-14`} fill="none" stroke={TPAL.accent} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />}
                  </Press>
                );
              })}
            </g>
          ))}
          <Consola x={16} y={222} w={216} lines={[`chmod ${mode(bits)} regar.py`]} size={13} />
          {checked && <Badge x={124} y={282} text={ok ? "cada uno, lo suyo" : !p.out ? "abierto a cualquiera" : !p.groupSafe ? "lo cambia cualquiera del grupo" : "alguien no puede trabajar"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={26} text="Quién es quién" />
          <T x={256} y={50} size={14} bold anchor="start">
            Ana es la dueña del programa
          </T>
          <T x={256} y={72} size={14} bold anchor="start">
            Leo y Noa están en el grupo
          </T>
          <Caption x={256} y={106} text="Prueba" />
          {tests.map(([label, good], k) => (
            <SpecRow key={label} x={256} y={114 + k * 28} w={206} label={label} value={checked ? (good ? "sí" : "falla") : "sin probar"} status={mark(checked, good)} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "procesos",
    title: "Un reparto por turnos",
    say: "Tienes decenas de programas abiertos y solo unos pocos núcleos. Alguien tiene que repartir.",
    doubt: ["¿Y si un programa se cuelga?", "El sistema le quita el turno igualmente. Por eso puedes cerrarlo sin apagar el ordenador."],
    steps: [
      <p key="a">El <strong>sistema operativo</strong> reparte el hardware entre los programas. Ninguno toca las piezas directamente.</p>,
      <p key="b">Cada programa en marcha es un <strong>proceso</strong>. En un núcleo se turnan cada pocos milisegundos y parece que van a la vez.</p>,
    ],
    scene: (beat) => <TurnsScene beat={beat} />,
  },
  {
    eyebrow: "memoria",
    title: "Cuando la RAM se llena",
    say: "Si el ordenador va a tirones y el disco no para, mira primero la memoria.",
    steps: [
      <p key="a">El sistema da a cada proceso su parte de la RAM e impide que lea la de otro.</p>,
      <p key="b">Si no cabe todo, usa el disco como <strong>memoria virtual</strong>. Evita que falle, pero el equipo va mucho más despacio.</p>,
    ],
    scene: (beat) => <RamScene beat={beat} />,
  },
  {
    eyebrow: "archivos",
    title: "Quién puede hacer qué",
    say: "Da solo los permisos que hagan falta. Así un descuido causa menos daño.",
    doubt: ["¿Dónde se cambian?", "En las propiedades del archivo o, en Linux y macOS, escribiendo la orden chmod en la terminal."],
    steps: [
      <p key="a">Cada archivo tiene permisos de leer, cambiar y ejecutar para su dueña, para un grupo y para los demás.</p>,
      <div key="b">
        <p>Cada permiso vale 4, 2 o 1, y se suman. Este archivo tiene el modo 764.</p>
        <Note tone="blue">
          En la terminal se escribe <K>chmod 764</K> y el nombre del archivo.
        </Note>
      </div>,
    ],
    scene: (beat) => <RwxScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "el riego de un invernadero",
  title: "Un programa que varios usan",
  say: "Ahora mismo cualquiera puede hacer de todo con el programa.",
  pista: "Empieza por quitar lo que sobra. Después comprueba que cada persona conserva lo que necesita.",
  lead: "Ana corrige el programa y lo pone en marcha. Su grupo solo lo pone en marcha. Los visitantes no deben poder hacer nada.",
  hint: "Toca una casilla para dar o quitar un permiso.",
  action: "Probar los permisos",
  scene: (state, change) => <PermissionScene state={state} change={change} />,
};

export default function L41SistemaOperativo() {
  return <Leccion id="tec1b-41" title="Sistemas operativos" initial={INITIAL} validate={validate} check={(s) => checkMode(s.bits)} hojas={HOJAS} reto={RETO} />;
}
