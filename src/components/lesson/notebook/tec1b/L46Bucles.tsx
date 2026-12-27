"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Cells, CodeFila, Consola, K, Listing } from "../tec4/programacion";
import { Linea } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 05 Sistemas informáticos · 7. Bucles e iteraciones. */

export const FROM = [0, 20, 40] as const;
export const TO = [160, 180, 200] as const;
export const STEP = [20, 40, 60] as const;
export const DOWN = ["z > 12", "z < 12", "z <= 20"] as const;
/** Agujeros pedidos (mm), grosor de la chapa y profundidad a la que empieza la mesa. */
export const WANT = [20, 60, 100, 140, 180] as const;
export const THICK = 12;
export const TABLE = 18;
export type Drill = { from: number; to: number; step: number; down: number };

export function drill(d: Drill) {
  const holes: number[] = [];
  for (let x: number = FROM[d.from]; x < TO[d.to]; x += STEP[d.step]) holes.push(x);
  let z = 0;
  while (d.down === 0 ? z > 12 : d.down === 1 ? z < 12 : z <= 20) z += 5;
  return { holes, depth: z };
}

export function checkDrill(d: Drill) {
  const { holes, depth } = drill(d);
  const last = holes[holes.length - 1];
  if (depth === 0) return { ok: false, message: "La broca no baja. z empieza en 0, la condición ya es falsa y el while no da ninguna vuelta." };
  if (depth > TABLE) return { ok: false, message: `La broca baja ${depth} mm y taladra la mesa. El while tiene que parar en cuanto atraviese los 12 mm de la chapa.` };
  if (holes[0] !== WANT[0]) return { ok: false, message: `El primer agujero sale a ${holes[0]} mm del borde y tenía que estar a 20.` };
  if (STEP[d.step] !== 40) return { ok: false, message: `Salen ${holes.length} agujeros, uno cada ${STEP[d.step]} mm. Tienen que ser cinco, separados 40.` };
  if (last !== WANT[4]) return { ok: false, message: `El último agujero está a ${last} mm y falta el de 180. El valor final de range no se incluye.` };
  return { ok: true, message: "Cinco agujeros, de 20 a 180 mm. El for ya sabe cuántas vueltas da; el while baja hasta atravesar la chapa y para en 15 mm." };
}

type State = Drill & { checked: boolean };
const INITIAL: State = { from: 0, to: 0, step: 2, down: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { from: index(s.from, 3, 0), to: index(s.to, 3, 0), step: index(s.step, 3, 2), down: index(s.down, 3, 0), checked: s.checked === true };
};

function ForScene({ beat }: { beat: number }) {
  const rows = [
    ["range(4)", [0, 1, 2, 3]],
    ["range(1, 4)", [1, 2, 3]],
    ["range(0, 10, 3)", [0, 3, 6, 9]],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Un for con range 4 da cuatro vueltas: 0, 1, 2 y 3" : "Tres formas de escribir range"}>
      {() =>
        beat === 0 ? (
          <>
            <Listing x={50} y={50} w={380} lines={["for i in range(4):", "    print(i)"]} size={20} row={38} />
            <Cells x={100} y={182} w={72} h={58} size={28} values={[0, 1, 2, 3]} indexes={false} />
            <T x={240} y={276} size={20} bold color={TPAL.accent}>
              cuatro vueltas
            </T>
          </>
        ) : (
          <>
            {rows.map(([t, v], k) => (
              <g key={t}>
                <Linea x={24} y={49 + k * 88} w={212} text={t} />
                <Cells x={254} y={43 + k * 88} w={52} h={48} size={24} values={v} indexes={false} tones={() => "ok"} />
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function WhileScene({ beat }: { beat: number }) {
  const rows = [
    [40, true],
    [25, true],
    [10, true],
    [-5, false],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Mientras quede combustible se resta 15" : "Pasa por 40, 25, 10 y menos 5, y ahí se detiene"}>
      {() => (
        <>
          <Listing x={20} y={48} w={268} lines={["litros = 40", "while litros > 0:", "    litros = litros - 15", "print(\"vacío\")"]} size={16} row={36} active={beat === 0 ? [1, 2] : [3]} />
          {rows.slice(0, beat === 0 ? 1 : 4).map(([v, go], k) => (
            <g key={v}>
              <T x={352} y={82 + k * 54} size={26} bold color={go ? TPAL.blueprint : TPAL.warn}>
                {String(v).replace("-", "−")}
              </T>
              <T x={392} y={81 + k * 54} size={18} bold anchor="start" color={go ? TPAL.ok : TPAL.warn}>
                {go ? "sigue" : "para"}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function EndlessScene({ beat }: { beat: number }) {
  const cols = [
    { lines: ["n = 3", "while n > 0:", "    n = n + 1"], out: ["4", "5", "6", "7 ..."], tone: "bad" as const },
    { lines: ["n = 3", "while n > 0:", "    n = n - 1"], out: ["2", "1", "0"], tone: "ok" as const },
  ];
  return (
    <Lienzo label={beat === 0 ? "Si n crece, el bucle no termina" : "Si n disminuye, el bucle termina en 0"}>
      {() => (
        <>
          {cols.slice(0, beat + 1).map((c, k) => (
            <g key={k}>
              <Listing x={18 + k * 230} y={46} w={214} lines={c.lines} active={[2]} size={18} row={36} />
              <Consola x={78 + k * 230} y={182} w={94} lines={c.out} tone={c.tone} size={17} />
              <T x={125 + k * 230} y={300} size={20} bold color={k ? TPAL.ok : TPAL.warn}>
                {k ? "termina" : "no termina"}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

const SX = 2.1;
const X0 = 30;

function DrillScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { from, to, step, down, checked } = state;
  const d = drill(state);
  const ok = checkDrill(state).ok;
  const y0 = 232;
  const lines = [`for x in range(${FROM[from]}, ${TO[to]}, ${STEP[step]}):`, "    mover(x)", "    z = 0", `    while ${DOWN[down]}:`, "        z = z + 5", "        bajar(z)", "    subir()"];
  return (
    <Lienzo label={`Taladro que recorre ${lines[0].slice(9, -1)} y baja mientras ${DOWN[down]}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="El programa del taladro" />
          <Listing x={12} y={28} w={246} lines={lines} size={12.5} row={22} />
          <CodeFila x={272} y={20} w={196} title="Primer valor de x" options={FROM.map(String)} active={from} name="inicio" size={13} onPick={(k) => change({ from: k })} />
          <CodeFila x={272} y={64} w={196} title="Valor final de x" options={TO.map(String)} active={to} name="final" size={13} onPick={(k) => change({ to: k })} />
          <CodeFila x={272} y={108} w={196} title="Paso de x" options={STEP.map(String)} active={step} name="paso" size={13} onPick={(k) => change({ step: k })} />
          <CodeFila x={272} y={152} w={196} title="Bajar mientras" options={DOWN} active={down} name="mientras" size={11.5} onPick={(k) => change({ down: k })} />
          <g pointerEvents="none">
            <rect x={X0 - 12} y={y0 + THICK * 2} width={200 * SX + 24} height={26} fill="#e7c9a0" stroke="#92400e" strokeWidth={1.6} />
            <rect x={X0} y={y0} width={200 * SX} height={THICK * 2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            {checked &&
              d.depth > 0 &&
              d.holes.map((x) => <rect key={x} x={q(X0 + x * SX - 6)} y={y0 - 1} width={12} height={d.depth * 2 + 1} fill="#ffffff" stroke={d.depth > TABLE ? TPAL.warn : TPAL.ink} strokeWidth={1.6} />)}
            {WANT.map((x) => (
              <g key={x}>
                <path d={`M${q(X0 + x * SX)},${y0 - 4} l-5,-8 h10 Z`} fill={checked ? (d.depth > 0 && d.holes.includes(x) ? TPAL.ok : TPAL.warn) : TPAL.accent} />
                <T x={X0 + x * SX} y={y0 - 16} size={13} bold>
                  {String(x)}
                </T>
              </g>
            ))}
          </g>
          {checked ? (
            <Badge x={240} y={302} text={ok ? "chapa terminada" : d.depth === 0 ? "la broca no baja" : d.depth > TABLE ? "mesa taladrada" : "agujeros mal repartidos"} tone={ok ? "ok" : "warn"} />
          ) : (
            <T x={240} y={302} size={13.5} color={TPAL.muted}>
              chapa de 12 mm sobre la mesa; medidas en milímetros
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "for",
    title: "Una vuelta por cada valor",
    say: "Usa for cuando sabes de antemano sobre qué vas a repetir.",
    steps: [
      <p key="a"><K>for</K> repite un bloque una vez por cada valor. <K>range(4)</K> da cuatro, y empieza en 0.</p>,
      <div key="b">
        <p>También se puede indicar el inicio, el final y el paso.</p>
        <Note tone="red">El valor final nunca se incluye.</Note>
      </div>,
    ],
    scene: (beat) => <ForScene beat={beat} />,
  },
  {
    eyebrow: "while",
    title: "Mientras se cumpla",
    say: "La condición se mira al empezar cada vuelta, no a mitad.",
    doubt: ["¿Por qué llega a −5?", "Porque con 10 la condición todavía se cumple y se restan otros 15. Solo después se vuelve a preguntar."],
    steps: [
      <p key="a"><K>while</K> repite <strong>mientras</strong> la condición sea cierta. Se usa cuando no se sabe cuántas vueltas harán falta.</p>,
      <p key="b">Aquí son tres vueltas. Con −5 la condición falla y el programa sigue por debajo.</p>,
    ],
    scene: (beat) => <WhileScene beat={beat} />,
  },
  {
    eyebrow: "bucle infinito",
    title: "Algo tiene que cambiar",
    say: "Si un programa se queda parado sin dar error, sospecha de un while.",
    doubt: ["¿Cómo lo detengo?", "Con la tecla Control y la C a la vez en la terminal, o con el botón de parar del editor."],
    steps: [
      <p key="a">Aquí <em>n</em> crece en cada vuelta y siempre es mayor que 0. El bucle es <strong>infinito</strong>.</p>,
      <p key="b">Dentro del bucle, alguna línea debe acercar la condición a ser falsa.</p>,
    ],
    scene: (beat) => <EndlessScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un taladro automático",
  title: "Cinco agujeros en fila",
  say: "El for mueve la broca a lo largo de la chapa. El while la hace bajar de 5 en 5 milímetros.",
  pista: "Con range, el último valor queda fuera. Para llegar a 180 el final tiene que ser mayor.",
  lead: <>Taladra a 20, 60, 100, 140 y 180&nbsp;mm. La broca debe atravesar los 12&nbsp;mm de la chapa sin pasar de 18.</>,
  hint: "Elige los tres números de range y la condición que hace bajar la broca.",
  action: "Taladrar",
  scene: (state, change) => <DrillScene state={state} change={change} />,
};

export default function L46Bucles() {
  return <Leccion id="tec1b-46" title="Bucles" initial={INITIAL} validate={validate} check={checkDrill} hojas={HOJAS} reto={RETO} />;
}
