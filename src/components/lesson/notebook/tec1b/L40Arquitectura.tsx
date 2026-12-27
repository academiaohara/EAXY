"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Integrado, Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 1. Arquitectura de los sistemas informáticos. */

/** Datos que llegan cada segundo (KB), bloque de la memoria flash (KB) y escrituras que aguanta cada bloque. */
export const RATE = 8;
export const BLOCK = 256;
export const CYCLES = 3000;
export const EVERY = [1, 10, 60] as const;
export const RAM = [
  { kb: 64, cost: 1 },
  { kb: 256, cost: 3 },
  { kb: 1024, cost: 8 },
] as const;
export const FLASH = [
  { gb: 1, cost: 2 },
  { gb: 4, cost: 5 },
  { gb: 16, cost: 14 },
] as const;
export const MAX_LOSS = 15;
export const MIN_YEARS = 8;
export const BUDGET = 10;
export type Box = { every: number; ram: number; flash: number };

export function blackBox(b: Box) {
  const secs = EVERY[b.every];
  const need = RATE * secs;
  const blocks = (FLASH[b.flash].gb * 1024 * 1024) / BLOCK;
  const years = (blocks * CYCLES * secs) / Math.ceil(need / BLOCK) / (365.25 * 86400);
  return { secs, need, years, cost: RAM[b.ram].cost + FLASH[b.flash].cost, fits: need <= RAM[b.ram].kb };
}

export function checkBox(b: Box) {
  const { secs, need, years, cost, fits } = blackBox(b);
  if (!fits) return { ok: false, message: `En ${secs} s llegan ${need} KB y en la RAM solo caben ${RAM[b.ram].kb}. Se pierden datos antes de copiarlos.` };
  if (secs > MAX_LOSS) return { ok: false, message: `Si se corta la corriente se borra la RAM, y con ella los últimos ${secs} s. Son justo los del accidente.` };
  if (years < MIN_YEARS) return { ok: false, message: `La flash se gasta en ${n(years, 1)} años. Cada copia ocupa un bloque entero, aunque lleve pocos datos: copia menos veces o reparte el desgaste entre más bloques.` };
  if (cost > BUDGET) return { ok: false, message: `Funciona, pero cuesta ${cost} € y el límite son ${BUDGET}. Sobra memoria.` };
  return { ok: true, message: `La RAM reúne ${need} KB y los copia de una vez. En un corte se pierden como mucho ${secs} s, y la flash aguanta ${n(years, 1)} años.` };
}

type State = Box & { checked: boolean };
const INITIAL: State = { every: 0, ram: 0, flash: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { every: index(s.every, 3, 0), ram: index(s.ram, 3, 0), flash: index(s.flash, 3, 0), checked: s.checked === true };
};

function PathScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El teclado envía datos al procesador y este a la pantalla" : "El procesador también lee y guarda en el almacenamiento"}>
      {() => (
        <>
          <g fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round">
            <rect x={24} y={76} width={106} height={48} rx={6} />
            <path d="M36,90 h8 M52,90 h8 M68,90 h8 M84,90 h8 M100,90 h16 M36,101 h8 M52,101 h8 M68,101 h8 M84,101 h8 M108,101 h8 M54,113 h46" strokeWidth={5} />
          </g>
          <Integrado x={194} y={66} w={92} h={68} text="CPU" />
          <g fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round">
            <rect x={350} y={62} width={106} height={66} rx={4} />
            <path d="M403,128 v12 M382,141 h42" />
          </g>
          <Via points={[[138, 100], [178, 100]]} />
          <Via points={[[302, 100], [342, 100]]} />
          {[
            [77, "entrada"],
            [240, "proceso"],
            [403, "salida"],
          ].map(([x, t]) => (
            <T key={t} x={Number(x)} y={42} size={20} bold color={TPAL.blueprint}>
              {String(t)}
            </T>
          ))}
          {beat >= 1 && (
            <g>
              <Via points={[[228, 148], [228, 204]]} color={TPAL.ok} />
              <Via points={[[252, 204], [252, 148]]} color={TPAL.ok} />
              <Caja x={160} y={212} w={160} h={58} text="almacenamiento" sub="RAM y disco" tone="ok" size={19} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CycleScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const now = Math.floor(t) % 3;
  const nodes = [
    { x: 165, y: 40, text: "captar", sub: "trae la orden" },
    { x: 300, y: 170, text: "decodificar", sub: "la entiende" },
    { x: 30, y: 170, text: "ejecutar", sub: "la cumple" },
  ];
  return (
    <Lienzo label={beat === 0 ? "La CPU capta, decodifica y ejecuta cada instrucción" : "A 3 gigahercios hay 3000 millones de ciclos por segundo"}>
      {() => (
        <>
          <Via points={[[322, 84], [380, 160]]} />
          <Via points={[[292, 200], [188, 200]]} />
          <Via points={[[100, 160], [158, 84]]} />
          {nodes.map((c, k) => (
            <Caja key={c.text} x={c.x} y={c.y} w={150} h={60} text={c.text} sub={c.sub} tone={k === now ? "accent" : "blue"} size={20} />
          ))}
          {beat >= 1 && (
            <T x={240} y={286} size={21} bold color={TPAL.ok}>
              3 GHz: 3000 millones por segundo
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PyramidScene({ beat }: { beat: number }) {
  const rows = [
    { t: "caché", size: "8 MB", time: "1 s", a: 34, b: 62, tone: TPAL.accent, soft: TPAL.accentSoft },
    { t: "RAM", size: "16 GB", time: "80 s", a: 66, b: 94, tone: TPAL.blueprint, soft: TPAL.blueprintSoft },
    { t: "disco SSD", size: "1 TB", time: "28 horas", a: 98, b: 126, tone: TPAL.ok, soft: TPAL.okSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "Caché, RAM y disco, de menor a mayor capacidad" : "Si la caché tardase 1 segundo, el disco tardaría 28 horas"}>
      {() => (
        <>
          {rows.map((r, k) => {
            const y = 60 + k * 76;
            return (
              <g key={r.t}>
                <path d={`M${140 - r.a},${y} H${140 + r.a} L${140 + r.b},${y + 66} H${140 - r.b} Z`} fill={r.soft} stroke={r.tone} strokeWidth={2.4} strokeLinejoin="round" />
                <T x={140} y={y + 30} size={19} bold color={r.tone}>
                  {r.t}
                </T>
                <T x={140} y={y + 52} size={16}>
                  {r.size}
                </T>
                {beat >= 1 && (
                  <T x={380} y={y + 42} size={24} bold color={r.tone}>
                    {r.time}
                  </T>
                )}
              </g>
            );
          })}
          {beat >= 1 && (
            <T x={380} y={40} size={17} color={TPAL.muted}>
              si la caché tardase 1 s
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BoxScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { every, ram, flash, checked } = state;
  const b = blackBox(state);
  const res = checkBox(state);
  const fill = Math.min(1, b.need / RAM[ram].kb);
  return (
    <Lienzo label={`Caja negra que copia ${b.need} kilobytes de la RAM a la flash cada ${b.secs} segundos`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La caja negra de un tren" />
          <rect x={16} y={38} width={212} height={214} rx={14} fill="#fb923c" fillOpacity={0.28} stroke="#c2410c" strokeWidth={2.6} />
          <T x={122} y={60} size={13.5}>
            {`llegan ${RATE} KB cada segundo`}
          </T>
          <Integrado x={54} y={72} w={136} h={48} text={`RAM ${RAM[ram].kb} KB`} />
          <rect x={54} y={126} width={136} height={9} rx={3} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <rect x={54} y={126} width={q(136 * fill)} height={9} rx={3} fill={b.fits ? TPAL.blueprint : TPAL.warn} />
          <Via points={[[122, 142], [122, 178]]} color={TPAL.accent} />
          <T x={132} y={164} size={14} bold anchor="start" color={TPAL.accent}>
            {`cada ${b.secs} s`}
          </T>
          <Integrado x={54} y={184} w={136} h={48} text={`flash ${FLASH[flash].gb} GB`} color={TPAL.ok} />
          {checked && <Badge x={122} y={276} text={res.ok ? "registro a salvo" : !b.fits ? "la RAM se desborda" : b.secs > MAX_LOSS ? "falta el accidente" : b.years < MIN_YEARS ? "flash gastada" : "demasiado cara"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="Copiar de la RAM a la flash cada" name="copiar cada" options={EVERY.map((v) => `${v} s`)} active={every} onPick={(k) => change({ every: k })} />
          <Fila y={74} title="Memoria RAM" name="RAM" options={RAM.map((v) => `${v.kb} KB`)} active={ram} onPick={(k) => change({ ram: k })} />
          <Fila y={122} title="Memoria flash" name="flash" options={FLASH.map((v) => `${v.gb} GB`)} active={flash} onPick={(k) => change({ flash: k })} />
          <Caption x={256} y={176} text="Prueba" />
          <SpecRow x={256} y={184} w={206} label="caben los datos" value={checked ? `${b.need} KB` : "sin probar"} status={mark(checked, b.fits)} />
          <SpecRow x={256} y={210} w={206} label={`se pierden hasta ${MAX_LOSS} s`} value={checked ? `${b.secs} s` : "sin probar"} status={mark(checked, b.secs <= MAX_LOSS)} />
          <SpecRow x={256} y={236} w={206} label={`dura ${MIN_YEARS} años o más`} value={checked ? `${n(b.years, 1)} años` : "sin probar"} status={mark(checked, b.years >= MIN_YEARS)} />
          <SpecRow x={256} y={262} w={206} label={`cuesta hasta ${BUDGET} €`} value={`${b.cost} €`} status={mark(checked, b.cost <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sistema",
    title: "De la tecla a la pantalla",
    say: "Un móvil, un coche o un cajero siguen el mismo esquema que tu ordenador.",
    doubt: ["¿Y el software?", "El hardware son las piezas que se tocan. El software son los programas que les dicen qué hacer."],
    steps: [
      <p key="a">Un sistema informático recibe datos, los procesa y muestra un resultado. De procesar se encarga la <strong>CPU</strong>.</p>,
      <p key="b">Los programas y los datos se guardan en el <strong>almacenamiento</strong>, y la CPU los lee y los escribe sin parar.</p>,
    ],
    scene: (beat) => <PathScene beat={beat} />,
  },
  {
    eyebrow: "procesador",
    title: "Tres pasos que se repiten",
    say: "Cada orden es muy sencilla: sumar, comparar, copiar. La potencia está en la cantidad.",
    doubt: ["¿Una orden por ciclo?", "No siempre. Algunas necesitan varios ciclos y un procesador moderno también adelanta varias a la vez."],
    steps: [
      <p key="a">La CPU <strong>capta</strong> una instrucción de la memoria, la <strong>decodifica</strong> y la <strong>ejecuta</strong>. Después pasa a la siguiente.</p>,
      <div key="b">
        <p>Un reloj marca el ritmo:</p>
        <Formula tex={String.raw`3\ \text{GHz} = 3 \cdot 10^9\ \text{ciclos/s}`} />
        <p>Con más núcleos se atienden más tareas a la vez.</p>
      </div>,
    ],
    scene: (beat) => <CycleScene beat={beat} />,
  },
  {
    eyebrow: "memorias",
    title: "Rápida y pequeña, lenta y grande",
    say: "Ninguna memoria es rápida, grande y barata a la vez. Por eso se combinan varias.",
    steps: [
      <p key="a">Cerca de la CPU hay poca memoria, pero muy rápida. Lejos hay mucha y más lenta.</p>,
      <p key="b">En realidad la caché tarda 1&nbsp;ns, la RAM unos 80 y el disco SSD unos 100&nbsp;000.</p>,
      <Note key="c" tone="blue">La caché y la RAM son volátiles: se borran al quedarse sin corriente. El disco conserva los datos.</Note>,
    ],
    scene: (beat) => <PyramidScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una caja negra",
  title: "Que no se pierda el accidente",
  say: "La RAM no se gasta, pero se borra. La flash no se borra, pero se gasta.",
  pista: "Multiplica 8 KB por los segundos que pasan entre dos copias: eso tiene que caber en la RAM.",
  lead: <>En un corte de corriente se pueden perder 15&nbsp;s de datos como mucho. La caja debe durar 8 años y costar hasta 10&nbsp;€.</>,
  hint: "Los datos se reúnen en la RAM y se copian a la flash. Cada bloque de la flash aguanta 3000 escrituras.",
  action: "Cortar la corriente",
  scene: (state, change) => <BoxScene state={state} change={change} />,
};

export default function L40Arquitectura() {
  return <Leccion id="tec1b-40" title="Arquitectura de un ordenador" initial={INITIAL} validate={validate} check={checkBox} hojas={HOJAS} reto={RETO} />;
}
