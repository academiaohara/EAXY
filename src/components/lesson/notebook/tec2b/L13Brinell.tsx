"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 13. Dureza Brinell. */

/** Chapa de latón de 2 mm y 100 HB. Bolas en mm, cargas en kp; la huella debe medir 1 mm o más para leerla. */
export const HB = 100;
export const THICK = 2;
export const READ = 1;
export const BALLS = [2.5, 5, 10] as const;
export const LOADS = [62.5, 250, 1000] as const;
export type Press1 = { ball: number; load: number };
/** Huella que deja la bola: profundidad, diámetro y si se queda en la zona válida D/4 < d < D/2. */
export function dent({ ball, load }: Press1) {
  const D = BALLS[ball];
  const f = LOADS[load] / HB / (Math.PI * D);
  const d = f >= D / 2 ? D : 2 * Math.sqrt(f * (D - f));
  return { D, f, d, valid: d > D / 4 && d < D / 2, thick: 10 * f <= THICK };
}

export function checkBrinell(p: Press1) {
  const { D, f, d, valid, thick } = dent(p);
  const range = `entre ${n(D / 4)} y ${n(D / 2)} mm`;
  if (!thick) return { ok: false, message: `La huella tiene ${n(f)} mm de profundidad y harían falta ${n(10 * f, 1)} mm de chapa. Se mediría también la mesa que hay debajo.` };
  if (!valid) return { ok: false, message: `La huella mide ${n(d)} mm y con esta bola debe estar ${range}. ${d < D / 4 ? "Falta carga" : "Sobra carga"}: para el latón, P = 10 · D².` };
  if (d < READ) return { ok: false, message: `El ensayo es válido, pero la huella mide ${n(d)} mm. La lupa necesita 1 mm como mínimo.` };
  return { ok: true, message: "Con la bola de 5 mm y 250 kp, la huella mide 1,76 mm. Sale 100 HB y sobra espesor: 0,16 · 10 = 1,6 mm." };
}

type State = Press1 & { checked: boolean };
const INITIAL: State = { ball: 2, load: 2, checked: false };

function Bola3({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={q(x)} cy={q(y)} r={q(r)} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2} />
      <path d={`M${q(x - r * 0.55)},${q(y - r * 0.3)} A${q(r * 0.62)},${q(r * 0.62)} 0 0 1 ${q(x - r * 0.05)},${q(y - r * 0.62)}`} fill="none" stroke="#ffffff" strokeWidth={Math.max(1.5, r * 0.09)} strokeLinecap="round" />
    </g>
  );
}

/** Pieza cortada con una huella esférica de radio `r` y profundidad `f`; arriba en `y`. */
function Corte({ x, y, w, h, r, f }: { x: number; y: number; w: number; h: number; r: number; f: number }) {
  const a = Math.sqrt(Math.max(0, f * (2 * r - f)));
  return <path d={`M${x},${y} H${q(x + w / 2 - a)} A${q(r)},${q(r)} 0 0 0 ${q(x + w / 2 + a)},${y} H${x + w} V${y + h} H${x} Z`} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} strokeLinejoin="round" pointerEvents="none" />;
}

function PressScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una bola de acero presiona la pieza" : "La bola deja una huella de diámetro d y profundidad f"}>
      {() => (
        <>
          <Corte x={60} y={176} w={250} h={90} r={76} f={26} />
          {beat === 0 ? (
            <g>
              <Bola3 x={185} y={126} r={76} />
              <Flecha x1={185} y1={6} x2={185} y2={44} color={TPAL.blueprint} width={5} head={9} />
              <T x={202} y={30} size={21} bold color={TPAL.blueprint} anchor="start">
                carga F
              </T>
              <T x={290} y={120} size={21} bold anchor="start">
                bola de diámetro D
              </T>
            </g>
          ) : (
            <g>
              <path d="M129,168 V126 M241,168 V126 M129,134 H241" stroke={TPAL.accent} strokeWidth={2.2} pointerEvents="none" />
              <T x={185} y={118} size={23} bold color={TPAL.accent}>
                d
              </T>
              <path d="M320,176 h26 M200,202 H346 M336,176 V202" stroke={TPAL.warn} strokeWidth={2.2} pointerEvents="none" />
              <T x={362} y={196} size={23} bold color={TPAL.warn}>
                f
              </T>
              <T x={185} y={296} size={20}>
                se mide la huella con una lupa
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ValidScene({ beat }: { beat: number }) {
  const cell = (x: number, f: number, text: string, sub: string, color: string) => (
    <g>
      <Corte x={x} y={160} w={136} h={60} r={50} f={f} />
      <Bola3 x={x + 68} y={160 + f - 50} r={50} />
      <T x={x + 68} y={252} size={20} bold color={color}>
        {text}
      </T>
      <T x={x + 68} y={280} size={17} color={TPAL.muted}>
        {sub}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Huella con el tamaño adecuado" : "Huellas demasiado pequeña, adecuada y demasiado grande"}>
      {() => (
        <>
          {cell(172, 5, "válida", "entre D/4 y D/2", TPAL.ok)}
          {beat >= 1 && cell(16, 1, "no se lee bien", "poca carga", TPAL.warn)}
          {beat >= 1 && cell(328, 26, "se hunde", "mucha carga", TPAL.warn)}
        </>
      )}
    </Lienzo>
  );
}

function LoadScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Constante K de cada familia de materiales" : "Bolas distintas con cargas proporcionales dan la misma dureza"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={50}
            y={40}
            cols={["material", "K"]}
            widths={[280, 100]}
            rowH={46}
            size={20}
            rows={[
              ["hierro y acero", "30"],
              ["cobre, bronce y latón", "10"],
              ["aleaciones ligeras", "5"],
              ["estaño y plomo", "1,5"],
            ]}
          />
        ) : (
          <>
            {[
              [110, 36, "D = 5 mm", "750 kp"],
              [330, 72, "D = 10 mm", "3000 kp"],
            ].map(([x, r, a, b]) => (
              <g key={a as string}>
                <Corte x={(x as number) - 90} y={176} w={180} h={46} r={r as number} f={(r as number) * 0.07} />
                <Bola3 x={x as number} y={176 - (r as number) * 0.93} r={r as number} />
                <T x={x as number} y={252} size={20} bold>
                  {a as string}
                </T>
                <T x={x as number} y={280} size={20} color={TPAL.blueprint}>
                  {b as string}
                </T>
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function BrinellScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { ball, load, checked } = state;
  const { D, f, d, valid, thick } = dent(state);
  const ok = checkBrinell(state).ok;
  const k = 15;
  const r = (D / 2) * k;
  const depth = checked ? Math.min(f, 1.7) * k : 0;
  return (
    <Lienzo label={`Bola de ${n(D)} mm con ${n(LOADS[load])} kp sobre una chapa de latón de 2 mm`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Chapa de latón de 2 mm" />
          <rect x={14} y={236} width={222} height={24} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} pointerEvents="none" />
          <Corte x={24} y={206} w={202} h={30} r={r} f={depth} />
          <Bola3 x={125} y={206 + depth - r} r={r} />
          <Flecha x1={125} y1={30} x2={125} y2={Math.max(46, 206 + depth - 2 * r - 2)} color={TPAL.blueprint} width={4} head={7} />
          <T x={140} y={44} size={18} bold color={TPAL.blueprint} anchor="start">
            {`${n(LOADS[load])} kp`}
          </T>
          <T x={125} y={288} size={18} bold color={TPAL.accent}>
            {checked ? `huella: ${n(d)} mm` : "sin huella"}
          </T>
          <Mandos
            filas={[
              ["Diámetro de la bola", "bola", BALLS.map((v) => `${n(v)} mm`), ball, (v) => change({ ball: v })],
              ["Carga", "carga", LOADS.map((v) => `${n(v)} kp`), load, (v) => change({ load: v })],
            ]}
            title="Resultado"
            rows={[
              ["chapa: 10 f o más", checked ? `10 f = ${n(10 * f, 1)}` : "sin probar", mark(checked, thick)],
              ["huella: de D/4 a D/2", checked ? (valid ? "sí" : d < D / 4 ? "pequeña" : "grande") : "sin probar", mark(checked, valid)],
              ["se lee: 1 mm o más", checked ? `${n(d)} mm` : "sin probar", mark(checked, d >= READ)],
            ]}
            badge={checked ? (ok ? "100 HB" : "medida no válida") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "el ensayo",
    title: "Una bola y una huella",
    say: "Más huella, menos dureza.",
    doubt: ["¿Cómo se calcula la profundidad?", "Con la geometría de la bola: f = (D − √(D² − d²)) / 2. Con D = 5 mm y d = 2,3 mm, f = 0,28 mm."],
    steps: [
      <p key="a">Una bola de acero templado de diámetro <em>D</em> presiona la pieza con una carga <em>F</em> durante unos segundos.</p>,
      <div key="b">
        <p>La dureza <strong>Brinell</strong> es la carga, en kp, entre la superficie de la huella, en mm².</p>
        <Formula tex={String.raw`HB = \frac{F}{S} = \frac{F}{\pi \cdot D \cdot f}`} />
      </div>,
    ],
    scene: (beat) => <PressScene beat={beat} />,
  },
  {
    eyebrow: "validez",
    title: "Ni poca ni mucha",
    say: "La huella ideal mide unas tres octavas partes de la bola: d ≈ 0,375 · D.",
    steps: [
      <div key="a">
        <p>El ensayo solo vale si la huella tiene un tamaño razonable.</p>
        <Formula tex={String.raw`\frac{D}{4} < d < \frac{D}{2}`} />
      </div>,
      <p key="b">Además, la chapa debe ser bastante más gruesa que la huella: al menos unas diez veces su profundidad. Si no, influye el apoyo.</p>,
    ],
    scene: (beat) => <ValidScene beat={beat} />,
  },
  {
    eyebrow: "carga",
    title: "La carga sigue a la bola",
    say: "Solo se pueden comparar durezas medidas con la misma K.",
    steps: [
      <div key="a">
        <p>La carga <em>P</em>, en kp, depende del material y del cuadrado del diámetro.</p>
        <Formula tex={String.raw`P = K \cdot D^2`} />
      </div>,
      <div key="b">
        <p>Con el doble de diámetro hace falta cuatro veces más carga. La huella es el doble de ancha y la dureza sale igual.</p>
        <Note tone="purple">La bola se deforma en materiales muy duros. Para ellos hay otros ensayos.</Note>
      </div>,
    ],
    scene: (beat) => <LoadScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "chapa fina",
  title: "Mide una chapa de latón",
  say: "La bola grande es la más cómoda de leer, pero mira cuánto se hunde.",
  pista: "Para el latón, K = 10. Calcula la carga que le toca a cada bola y descarta las que no sirvan por espesor o por lectura.",
  lead: <>Elige la bola y la carga para medir esta chapa de 2&nbsp;mm sin que el resultado sea falso.</>,
  hint: "La chapa debe tener 10 veces la profundidad f de la huella. La lupa lee huellas de 1 mm o más.",
  action: "Bajar la bola",
  scene: (state, change) => <BrinellScene state={state} change={change} />,
};

export default function L13Brinell() {
  return <Leccion2 id="tec2b-13" title="Dureza Brinell" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { ball: 3, load: 3 })} check={checkBrinell} hojas={HOJAS} reto={RETO} />;
}
