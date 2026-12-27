"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Bola, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 2. Fuerzas y energía de enlace. */

/** Distancias (nm) y energías (kcal/mol) que se pueden elegir. El hierro necesita 97. */
export const DIST = [0.22, 0.26, 0.3, 0.36, 0.44] as const;
export const GIVE = [16, 97, 203] as const;
export const EQ = 0.3;
export const DEPTH = 97;
const K = 8;
/** Modelo de Morse: atracción, repulsión y energía total a una distancia r (nm). */
export function bond(r: number) {
  const u = Math.exp(-K * (r - EQ));
  return { pull: u, push: u * u, attract: -2 * DEPTH * u, repel: DEPTH * u * u, total: DEPTH * (u * u - 2 * u) };
}
export type Pair = { pos: number; give: number };

export function checkPair({ pos, give }: Pair) {
  if (DIST[pos] < EQ) return { ok: false, message: "Están demasiado cerca y gana la repulsión. Al soltarlo, el átomo sale despedido hacia fuera." };
  if (DIST[pos] > EQ) return { ok: false, message: "Están demasiado lejos y gana la atracción. Al soltarlo, el átomo vuelve hacia el otro." };
  if (GIVE[give] < DEPTH) return { ok: false, message: `Con ${GIVE[give]} kcal/mol sube un poco por el pozo y vuelve a caer. La curva marca cuánto hay que subir hasta el cero.` };
  if (GIVE[give] > DEPTH) return { ok: false, message: `Se separan, pero sobran ${GIVE[give] - DEPTH} kcal/mol. Mira la profundidad del pozo.` };
  return { ok: true, message: "A 0,3 nm las dos fuerzas se compensan. Con 97 kcal/mol sale justo del pozo: esa es la energía de enlace del hierro." };
}

type State = Pair & { checked: boolean };
const INITIAL: State = { pos: 4, give: 2, checked: false };

/** Pasa distancia y energía a coordenadas; el eje horizontal está en energía cero. */
type Frame = { x: number; y: number; w: number; h: number; top: number };
const px = (f: Frame, r: number) => q(f.x + ((r - 0.18) / 0.5) * f.w);
const py = (f: Frame, e: number) => q(f.y - (e / f.top) * f.h);
const line = (f: Frame, get: (r: number) => number) => Array.from({ length: 81 }, (_, k) => 0.18 + (k * 0.5) / 80).map((r, k) => `${k ? "L" : "M"}${px(f, r)},${py(f, get(r))}`).join(" ");

function Pozo({ id, f, parts, size = 17 }: { id: string; f: Frame; parts: boolean; size?: number }) {
  return (
    <g pointerEvents="none">
      <clipPath id={`${id}-pozo`}>
        <rect x={f.x} y={f.y - f.h} width={f.w} height={f.h * 2} />
      </clipPath>
      <path d={`M${f.x},${f.y - f.h - 6} V${f.y + f.h} M${f.x},${f.y} H${f.x + f.w + 6}`} stroke={TPAL.ink} strokeWidth={2} fill="none" />
      <g clipPath={`url(#${id}-pozo)`} fill="none">
        {parts && <path d={line(f, (r) => bond(r).repel)} stroke={TPAL.warn} strokeWidth={2.6} strokeDasharray="7 5" />}
        {parts && <path d={line(f, (r) => bond(r).attract)} stroke={TPAL.ok} strokeWidth={2.6} strokeDasharray="7 5" />}
        <path d={line(f, (r) => bond(r).total)} stroke={TPAL.blueprint} strokeWidth={3.4} />
      </g>
      <T x={f.x + f.w} y={f.y - 9} size={size} bold anchor="end">
        distancia
      </T>
    </g>
  );
}

function ForceScene({ beat }: { beat: number }) {
  const atom = (x: number) => (
    <g>
      <circle cx={x} cy={140} r={62} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} strokeDasharray="5 5" />
      <Bola x={x} y={140} r={17} text="+" fill={TPAL.copperLight} stroke={TPAL.copperDark} size={24} />
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Cada núcleo atrae la nube del otro átomo" : "Los núcleos se repelen y las nubes también"}>
      {() => (
        <>
          {atom(160)}
          {atom(320)}
          <Flecha x1={184} y1={222} x2={226} y2={222} color={TPAL.ok} width={4} head={8} />
          <Flecha x1={296} y1={222} x2={254} y2={222} color={TPAL.ok} width={4} head={8} />
          <T x={240} y={254} size={20} bold color={TPAL.ok}>
            atracción: núcleo y nube
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={128} y1={62} x2={82} y2={62} color={TPAL.warn} width={4} head={8} />
              <Flecha x1={352} y1={62} x2={398} y2={62} color={TPAL.warn} width={4} head={8} />
              <T x={240} y={48} size={20} bold color={TPAL.warn}>
                repulsión: cargas iguales
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const F1: Frame = { x: 70, y: 150, w: 360, h: 120, top: 200 };
function WellScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Curvas de energía de atracción, de repulsión y total" : "El mínimo marca la distancia de equilibrio y la energía de enlace"}>
      {(id) => (
        <>
          <Pozo id={id} f={F1} parts={beat === 0} size={19} />
          <T x={62} y={26} size={18} bold anchor="start">
            energía
          </T>
          {beat === 0 ? (
            <g>
              <T x={px(F1, 0.325)} y={62} size={19} bold color={TPAL.warn} anchor="start">
                repulsión
              </T>
              <T x={px(F1, 0.41)} y={252} size={19} bold color={TPAL.ok} anchor="start">
                atracción
              </T>
              <T x={px(F1, 0.47)} y={194} size={19} bold color={TPAL.blueprint} anchor="start">
                suma
              </T>
            </g>
          ) : (
            <g>
              <circle cx={px(F1, EQ)} cy={py(F1, -DEPTH)} r={6} fill={TPAL.accent} />
              <path d={`M${px(F1, EQ)},${py(F1, 0)} V${py(F1, -DEPTH) - 8}`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="5 4" />
              <T x={px(F1, EQ)} y={136} size={20} bold color={TPAL.accent}>
                a₀ = 0,3 nm
              </T>
              <T x={px(F1, EQ) + 10} y={248} size={20} bold color={TPAL.accent} anchor="start">
                energía de enlace
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MeltScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Energías de enlace del mercurio, el hierro y el wolframio" : "A más energía de enlace, más temperatura de fusión"}>
      {() => (
        <>
          <T x={240} y={52} size={20} bold>
            energía de enlace, en kcal/mol
          </T>
          <Barras
            x={130}
            y={80}
            w={beat ? 150 : 250}
            max={203}
            h={30}
            gap={58}
            size={20}
            rows={[
              ["mercurio", 16, "16", TPAL.steelStroke],
              ["hierro", 97, "97", TPAL.blueprint],
              ["wolframio", 203, "203", TPAL.accent],
            ]}
          />
          {beat >= 1 &&
            ["−39 °C", "1536 °C", "3410 °C"].map((t, k) => (
              <T key={t} x={446} y={102 + k * 58} size={20} bold color={TPAL.warn} anchor="end">
                {t}
              </T>
            ))}
          {beat >= 1 && (
            <T x={446} y={262} size={18} color={TPAL.warn} anchor="end">
              funde a
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const F2: Frame = { x: 28, y: 188, w: 204, h: 54, top: 110 };
function PairScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { pos, give, checked } = state;
  const r = DIST[pos];
  const b = bond(r);
  const ok = checkPair(state).ok;
  const still = r === EQ;
  const free = checked && still && GIVE[give] >= DEPTH;
  const x2 = free ? 214 : 44 + r * 230;
  const level = checked && still ? Math.min(-DEPTH + GIVE[give], 40) : b.total;
  return (
    <Lienzo label={`Dos átomos de hierro a ${n(r)} nanómetros; energía aportada: ${GIVE[give]} kilocalorías por mol`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Dos átomos de hierro" />
          <Bola x={44} y={72} r={24} text="Fe" fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          <Bola x={x2} y={72} r={24} text="Fe" fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          {free ? (
            <T x={129} y={78} size={17} bold color={TPAL.ok}>
              separados
            </T>
          ) : (
            <g>
              <Flecha x1={x2} y1={40} x2={x2 - 30 * b.pull - 8} y2={40} color={TPAL.ok} width={4} head={6} />
              <Flecha x1={x2} y1={106} x2={x2 + 30 * b.push + 8} y2={106} color={TPAL.warn} width={4} head={6} />
              <T x={x2 + 6} y={45} size={15} bold color={TPAL.ok} anchor="start">
                atracción
              </T>
              <T x={x2 - 6} y={111} size={15} bold color={TPAL.warn} anchor="end">
                repulsión
              </T>
            </g>
          )}
          <Pozo id={id} f={F2} parts={false} size={15} />
          <T x={34} y={140} size={15} bold anchor="start">
            energía
          </T>
          <path d={`M${F2.x},${py(F2, -DEPTH)} h${F2.w}`} stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="4 4" pointerEvents="none" />
          <T x={232} y={py(F2, -DEPTH) - 5} size={15} color={TPAL.muted} anchor="end">
            −97 kcal/mol
          </T>
          <circle cx={px(F2, r)} cy={py(F2, level)} r={6} fill={TPAL.accent} pointerEvents="none" />
          <Mandos
            filas={[
              ["Distancia entre centros", "distancia", DIST.map((v) => n(v)), pos, (k) => change({ pos: k })],
              ["Energía que das", "energía", GIVE.map((v) => `${v} kcal`), give, (k) => change({ give: k })],
            ]}
            title="Al soltarlo"
            rows={[
              ["se queda quieto", checked ? (still ? "sí" : r < EQ ? "se aleja" : "se acerca") : "sin probar", mark(checked, still)],
              ["se separa con lo justo", checked ? (!still ? "no se sabe" : GIVE[give] < DEPTH ? "no llega" : ok ? "sí" : "sobra") : "sin probar", mark(checked, ok)],
            ]}
            badge={checked ? (ok ? "enlace roto" : "todavía no") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "fuerzas",
    title: "Dos fuerzas enfrentadas",
    say: "La gravedad entre dos átomos existe, pero es tan pequeña que no cuenta.",
    steps: [
      <p key="a">Cuando dos átomos se acercan, cada núcleo <strong>atrae</strong> la nube de electrones del otro.</p>,
      <p key="b">A la vez, las cargas iguales se <strong>repelen</strong>. Si los átomos se acercan demasiado, la repulsión crece muy deprisa.</p>,
    ],
    scene: (beat) => <ForceScene beat={beat} />,
  },
  {
    eyebrow: "equilibrio",
    title: "El fondo del pozo",
    say: "En el fondo del pozo la energía no es cero: es negativa, la más baja posible.",
    doubt: ["¿Por qué se enlazan los átomos?", "Porque juntos tienen menos energía que separados, y lo que tiene menos energía es más estable."],
    steps: [
      <p key="a">Al sumar la energía de atracción y la de repulsión sale una curva con un <strong>mínimo</strong>.</p>,
      <p key="b">En ese punto, a la distancia <em>a</em><sub>0</sub>, las fuerzas se compensan. La <strong>energía de enlace</strong> es la que hace falta para salir del pozo, es decir, para separar los átomos del todo.</p>,
    ],
    scene: (beat) => <WellScene beat={beat} />,
  },
  {
    eyebrow: "temperatura de fusión",
    title: "Más unidos, más calor",
    say: "El filamento de las bombillas antiguas era de wolframio. Ya ves por qué.",
    doubt: ["¿Cuántos átomos hay en una tonelada de hierro?", "Un mol de hierro pesa 55,8 g, así que hay 1 000 000 / 55,8 = 17 921 moles. Por el número de Avogadro, 6,02·10²³, salen 1,08·10²⁸ átomos."],
    steps: [
      <div key="a">
        <p>La energía de enlace se da por <strong>mol</strong>, es decir, por cada 6,02&nbsp;·&nbsp;10<sup>23</sup> partículas.</p>
      </div>,
      <div key="b">
        <p>Para fundir un sólido hay que vencer sus enlaces. Con más energía de enlace, la temperatura de fusión es mayor.</p>
        <Formula tex={String.raw`E_{\text{enlace}} \uparrow \;\Rightarrow\; T_{\text{fusión}} \uparrow`} />
        <Note tone="purple">Es una tendencia, no una proporción exacta.</Note>
      </div>,
    ],
    scene: (beat) => <MeltScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "dos átomos",
  title: "Quieto y luego libre",
  say: "Compara las dos flechas: si miden lo mismo, el átomo no se mueve.",
  pista: "Mueve el átomo hasta que las flechas sean iguales. Luego lee en la curva la profundidad del pozo.",
  lead: <>Coloca el átomo donde se quede quieto al soltarlo. Después, da la energía justa para separarlo.</>,
  hint: "La distancia está en nanómetros y la energía es por mol. El punto morado marca la energía del átomo.",
  action: "Soltar el átomo",
  scene: (state, change) => <PairScene state={state} change={change} />,
};

export default function L02Enlace() {
  return <Leccion2 id="tec2b-02" title="Fuerzas y energía de enlace" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { pos: 5, give: 3 })} check={checkPair} hojas={HOJAS} reto={RETO} />;
}
