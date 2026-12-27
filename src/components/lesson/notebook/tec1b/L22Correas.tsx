"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { beltPath } from "../tec3/mecanica";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Polea, crossPath } from "./maquinas";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 2. Poleas, correas y ruedas de fricción. */

export const D1 = [40, 60, 100] as const;
export const D2 = [60, 90, 150] as const;
export const BELTS = ["abierta", "cruzada"] as const;
export const MOTOR = { rpm: 1500, watts: 1100 } as const;
/** Fuerza (N) a partir de la cual esta correa patina. */
export const GRIP = 150;
export type Drive = { d1: number; d2: number; belt: number };
export function drive({ d1, d2 }: Drive) {
  const speed = (Math.PI * D1[d1] * MOTOR.rpm) / 60 / 1000;
  return { rpm: (MOTOR.rpm * D1[d1]) / D2[d2], speed, force: MOTOR.watts / speed };
}

export function checkDrive(s: Drive) {
  const r = drive(s);
  if (r.rpm < 950 || r.rpm > 1050) return { ok: false, message: `El ventilador gira a ${n(r.rpm, 0)} rpm y necesita 1000. Cambia la proporción entre las dos poleas.` };
  if (r.force > GRIP) return { ok: false, message: `La proporción es buena, pero la correa va a ${n(r.speed, 1)} m/s y tiene que tirar con ${n(r.force, 0)} N. Patina. Con poleas más grandes iría más deprisa y tiraría menos.` };
  if (s.belt === 0) return { ok: false, message: "Gira a 1000 rpm, pero en el mismo sentido que el motor. Las aspas soplan hacia dentro en vez de sacar el aire." };
  return { ok: true, message: `Gira a 1000 rpm en sentido contrario al motor. La correa tira con ${n(r.force, 0)} N y no patina.` };
}

type State = Drive & { checked: boolean };
const INITIAL: State = { d1: 0, d2: 2, belt: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d1: index(s.d1, 3, 0), d2: index(s.d2, 3, 2), belt: index(s.belt, 2, 0), checked: s.checked === true };
};

function SenseScene({ beat }: { beat: number }) {
  const rows = [
    { y: 80, name: "abierta", d: beltPath({ x: 90, y: 80, r: 28 }, { x: 290, y: 80, r: 48 }), to: 1 },
    { y: 230, name: "cruzada", d: crossPath({ x: 90, y: 230, r: 28 }, { x: 290, y: 230, r: 48 }), to: -1 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Correa abierta: las dos poleas giran igual" : "Correa abierta y correa cruzada"}>
      {() =>
        rows.slice(0, beat + 1).map((r) => (
          <g key={r.name}>
            <Polea x={90} y={r.y} r={28} color={TPAL.warn} turn={-0.7} />
            <Polea x={290} y={r.y} r={48} turn={-0.7} />
            <path d={r.d} fill="none" stroke={TPAL.ink} strokeWidth={4.5} />
            <Turn cx={90} cy={r.y} r={42} from={-160} to={-90} color={TPAL.warn} width={3} />
            <Turn cx={290} cy={r.y} r={62} from={r.to > 0 ? -60 : 0} to={r.to > 0 ? 0 : -60} color={TPAL.blueprint} width={3} />
            <T x={412} y={r.y + 7} size={20} bold>
              {r.name}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function RatioScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Polea motriz de 50 milímetros y conducida de 150">
      {() => (
        <>
          <Polea x={100} y={150} r={26} color={TPAL.warn} turn={-0.7} />
          <Polea x={320} y={150} r={78} turn={-0.7} />
          <path d={beltPath({ x: 100, y: 150, r: 26 }, { x: 320, y: 150, r: 78 })} fill="none" stroke={TPAL.ink} strokeWidth={4.5} />
          <T x={100} y={206} size={19} bold color={TPAL.warn}>
            50 mm
          </T>
          <T x={320} y={256} size={19} bold color={TPAL.blueprint}>
            150 mm
          </T>
          {beat >= 1 && (
            <g>
              <T x={100} y={232} size={19} bold color={TPAL.warn}>
                1440 rpm
              </T>
              <T x={320} y={282} size={19} bold color={TPAL.blueprint}>
                480 rpm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function GripScene({ beat }: { beat: number }) {
  const rows = [
    ["polea de 50 mm", 4, 250, TPAL.warn, TPAL.warnSoft, 22],
    ["polea de 100 mm", 8, 125, TPAL.ok, TPAL.okSoft, 44],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Con la polea pequeña la correa tira con 250 newtons" : "Con el doble de diámetro tira con la mitad"}>
      {() =>
        rows.slice(0, beat + 1).map(([name, v, f, color, soft, r], k) => (
          <g key={name}>
            <Polea x={70} y={84 + k * 144} r={r} color={color} turn={-0.7} />
            <T x={136} y={62 + k * 144} size={18} bold anchor="start">
              {`${name}; ${v} m/s`}
            </T>
            <rect x={136} y={74 + k * 144} width={f} height={38} fill={soft} stroke={color} strokeWidth={2.4} />
            <T x={148 + f} y={100 + k * 144} size={20} bold anchor="start" color={color}>
              {`${f} N`}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function FanScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { d1, d2, belt, checked } = state;
  const r = drive(state);
  const speedOk = r.rpm >= 950 && r.rpm <= 1050;
  const ok = checked && checkDrive(state).ok;
  const a = { x: 56, y: 150, r: D1[d1] * 0.24 };
  const b = { x: 180, y: 150, r: D2[d2] * 0.24 };
  return (
    <Lienzo label={`Polea del motor de ${D1[d1]} mm, polea del ventilador de ${D2[d2]} mm y correa ${BELTS[belt]}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El extractor" />
          {[0, 72, 144, 216, 288].map((g) => (
            <path key={g} d="M0,0 C14,-22 14,-50 -2,-60 C-18,-48 -14,-20 0,0 Z" transform={`translate(180 150) rotate(${g})`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintGrid} strokeWidth={1.6} />
          ))}
          <Polea {...a} color={TPAL.warn} turn={-0.7} />
          <Polea {...b} turn={-0.7} />
          <path d={belt === 0 ? beltPath(a, b) : crossPath(a, b)} fill="none" stroke={checked && speedOk && r.force > GRIP ? TPAL.warn : TPAL.ink} strokeWidth={3.4} />
          <Turn cx={56} cy={150} r={34} from={-150} to={-80} color={TPAL.warn} width={2.4} />
          {checked && <Turn cx={180} cy={150} r={50} from={belt === 0 ? -80 : -10} to={belt === 0 ? -10 : -80} color={TPAL.blueprintDark} width={2.4} />}
          <T x={56} y={206} size={13.5} bold color={TPAL.warn}>
            motor
          </T>
          <T x={180} y={234} size={13.5} bold color={TPAL.blueprint}>
            ventilador
          </T>
          {checked && <Badge x={118} y={276} text={ok ? "saca el aire" : !speedOk ? "velocidad mala" : r.force > GRIP ? "la correa patina" : "sopla al revés"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Polea del motor" name="motor" options={D1.map((d) => `${d} mm`)} active={d1} onPick={(k) => change({ d1: k })} />
          <Fila y={76} title="Polea del ventilador" name="ventilador" options={D2.map((d) => `${d} mm`)} active={d2} onPick={(k) => change({ d2: k })} />
          <Fila y={126} title="Correa" name="correa" options={BELTS} active={belt} onPick={(k) => change({ belt: k })} />
          <Caption x={256} y={182} text="Prueba" />
          <SpecRow x={256} y={190} w={206} label="de 950 a 1050 rpm" value={checked ? n(r.rpm, 0) : "sin medir"} status={mark(checked, speedOk)} />
          <SpecRow x={256} y={218} w={206} label="tiro: hasta 150 N" value={checked ? `${n(r.force, 0)} N` : ""} status={mark(checked, r.force <= GRIP)} />
          <SpecRow x={256} y={246} w={206} label="giro contrario al motor" status={mark(checked, belt === 1)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "correas",
    title: "Rozamiento que arrastra",
    say: "La correa mueve la segunda polea por rozamiento. Si algo se atasca, patina y protege al motor.",
    doubt: ["¿Y las ruedas de fricción?", "Son dos ruedas que se tocan y se arrastran por rozamiento, sin correa. Siempre giran en sentidos contrarios y también pueden patinar."],
    steps: [
      <p key="a">Una <strong>correa abierta</strong> une dos ejes separados y mantiene el sentido de giro.</p>,
      <p key="b">Si se <strong>cruza</strong>, la segunda polea gira al revés. A cambio, los ramales se rozan y se gasta antes.</p>,
    ],
    scene: (beat) => <SenseScene beat={beat} />,
  },
  {
    eyebrow: "relación de transmisión",
    title: "La grande va más lenta",
    say: "Los dos bordes van a la velocidad de la correa. La polea grande tarda más en dar una vuelta.",
    steps: [
      <div key="a">
        <p>La correa recorre lo mismo en las dos poleas, así que el producto de vueltas por diámetro no cambia.</p>
        <Formula tex={String.raw`n_1 \, d_1 = n_2 \, d_2`} />
      </div>,
      <div key="b">
        <Formula tex={String.raw`n_2 = \frac{1440 \cdot 50}{150} = 480\ \text{rpm}`} />
        <Note tone="blue">Tres veces más diámetro, tres veces menos vueltas.</Note>
      </div>,
    ],
    scene: (beat) => <RatioScene beat={beat} />,
  },
  {
    eyebrow: "deslizamiento",
    title: "Deprisa se tira menos",
    say: "Por eso los motores potentes llevan poleas grandes, aunque la proporción sea la misma.",
    doubt: ["¿Y si no puede patinar nada?", "Se usa una correa dentada, que engrana con la polea. La relación es exacta, como en el árbol de levas de un coche."],
    steps: [
      <div key="a">
        <p>Para llevar una potencia, la correa tira con una fuerza que depende de su velocidad.</p>
        <Formula tex={String.raw`F = \frac{P}{v} = \frac{1000}{4} = 250\ \text{N}`} />
      </div>,
      <p key="b">Con una polea del doble de diámetro, la correa va al doble de velocidad y tira con la mitad de fuerza. Así es más difícil que <strong>patine</strong>.</p>,
    ],
    scene: (beat) => <GripScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un extractor de taller",
  title: "Mil vueltas sin patinar",
  say: "Hay varias parejas de poleas con la misma proporción. No todas aguantan la potencia del motor.",
  pista: "De 1500 a 1000 rpm, la polea del ventilador debe ser 1,5 veces la del motor. Entre las parejas que cumplen eso, busca la que lleva la correa más deprisa.",
  lead: <>El motor da 1100&nbsp;W a 1500&nbsp;rpm. El ventilador debe girar a unas 1000&nbsp;rpm, en sentido contrario, y sin que la correa patine.</>,
  hint: "Elige las dos poleas y cómo se pone la correa. Esta correa patina si tira con más de 150 N.",
  action: "Encender el extractor",
  scene: (state, change) => <FanScene state={state} change={change} />,
};

export default function L22Correas() {
  return <Leccion id="tec1b-22" title="Poleas y correas" initial={INITIAL} validate={validate} check={checkDrive} hojas={HOJAS} reto={RETO} />;
}
