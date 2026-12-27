"use client";

import { Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Bulb } from "../tec3/energia";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { ANION, Bola, CATION, Capa, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 4. Enlace iónico. */

export const MG = [1, 2, 3] as const;
export const CL = [2, 3, 4, 6] as const;
export const TEMP = [25, 500, 750, 1500] as const;
export const MELTS = 714;
export const BOILS = 1412;
export type Bath = { mg: number; cl: number; temp: number };
export const charge = (b: Bath) => 2 * MG[b.mg] - CL[b.cl];

export function checkBath(b: Bath) {
  const c = charge(b);
  const t = TEMP[b.temp];
  if (c !== 0) return { ok: false, message: `${c > 0 ? "Sobran" : "Faltan"} ${Math.abs(c)} ${Math.abs(c) === 1 ? "carga positiva" : "cargas positivas"}. Cada ion de magnesio necesita dos de cloro para que el cristal sea neutro.` };
  if (t < MELTS) return { ok: false, message: `A ${t} °C la sal sigue sólida: funde a ${MELTS} °C. Los iones están fijos y no pasa corriente.` };
  if (t > BOILS) return { ok: false, message: `A ${t} °C la sal hierve y se escapa de la cuba. Basta con fundirla.` };
  return { ok: true, message: "Fundida, los iones se mueven: los de magnesio van al polo negativo y los de cloro, al positivo. Así se obtiene magnesio metálico." };
}

type State = Bath & { checked: boolean };
const INITIAL: State = { mg: 2, cl: 0, temp: 0, checked: false };

function GiveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El sodio cede un electrón al cloro" : "Los iones sodio y cloruro se atraen"}>
      {() => (
        <>
          <Capa x={beat ? 150 : 120} y={136} r={70} text={beat ? "Na⁺" : "Na"} e={beat ? 0 : 1} {...CATION} />
          <Capa x={beat ? 330 : 360} y={136} r={70} text={beat ? "Cl⁻" : "Cl"} e={beat ? 8 : 7} {...ANION} />
          {beat === 0 ? (
            <g>
              <Flecha x1={202} y1={116} x2={278} y2={116} color={TPAL.accent} width={3.4} head={8} />
              <T x={240} y={98} size={19} bold color={TPAL.accent}>
                1 electrón
              </T>
            </g>
          ) : (
            <T x={240} y={254} size={22} bold color={TPAL.ok}>
              cargas opuestas: se atraen
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SizeScene({ beat }: { beat: number }) {
  const row = [
    ["Na", 186, 120, CATION],
    ["Na⁺", 102, 330, CATION],
  ] as const;
  const row2 = [
    ["Cl", 99, 120, ANION],
    ["Cl⁻", 181, 330, ANION],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "El ion sodio es menor que su átomo" : "El ion cloruro es mayor que su átomo"}>
      {() => (
        <>
          {[...row, ...(beat >= 1 ? row2 : [])].map(([s, r, x, c], k) => (
            <g key={s}>
              <Bola x={x} y={k < 2 ? 78 : 222} r={r * 0.31} text={s} {...c} size={20} />
              <T x={x + r * 0.31 + 10} y={(k < 2 ? 78 : 222) + 6} size={18} color={TPAL.muted} anchor="start">
                {`${r} pm`}
              </T>
            </g>
          ))}
          <Flecha x1={254} y1={78} x2={288} y2={78} color={TPAL.ink} width={2.4} head={7} />
          {beat >= 1 && <Flecha x1={222} y1={222} x2={260} y2={222} color={TPAL.ink} width={2.4} head={7} />}
        </>
      )}
    </Lienzo>
  );
}

const LOOSE = [
  [14, 30], [50, 12], [86, 40], [122, 18], [30, 66], [70, 78], [108, 70], [142, 56], [18, 102], [56, 112], [94, 104], [134, 96],
] as const;
/** Iones de una sal: en red si está sólida, sueltos si está fundida. */
function Sal({ x, y, melted }: { x: number; y: number; melted: boolean }) {
  return Array.from({ length: 12 }, (_, k) => {
    const row = Math.floor(k / 4);
    const plus = (row + (k % 4)) % 2 === 0;
    const [dx, dy] = melted ? LOOSE[k] : [28 + (k % 4) * 34, 40 + row * 34];
    return <Bola key={k} x={x + dx} y={y + dy} r={plus ? 12 : 16} text={plus ? "+" : "−"} {...(plus ? CATION : ANION)} size={18} />;
  });
}

function ConductScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La sal sólida no conduce" : "La sal fundida conduce"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M150,130 V282 H330 V130" fill={beat ? "#fef3c7" : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={3} />
            <path d="M160,250 V60 H212 M320,250 V60 H268" fill="none" stroke={TPAL.ink} strokeWidth={4} />
          </g>
          <Bulb x={240} y={60} r={24} on={beat >= 1} />
          <Sal x={160} y={142} melted={beat >= 1} />
          <T x={404} y={196} size={21} bold color={beat ? TPAL.ok : TPAL.warn}>
            {beat ? "conduce" : "aísla"}
          </T>
          <T x={404} y={224} size={18} color={TPAL.muted}>
            {beat ? "a 801 °C" : "a 25 °C"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function BathScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mg, cl, temp, checked } = state;
  const t = TEMP[temp];
  const melted = t > MELTS;
  const gas = t > BOILS;
  const c = charge(state);
  const ok = checkBath(state).ok;
  const ions = [...Array<number>(MG[mg]).fill(2), ...Array<number>(CL[cl]).fill(-1)];
  // El orden alterna iones de los dos signos para que la red se lea como tal.
  const order = ions.map((v, k) => ({ v, key: v > 0 ? k * (ions.length / MG[mg]) : ((k - MG[mg] + 0.5) * ions.length) / CL[cl] })).sort((a, b) => a.key - b.key);
  return (
    <Lienzo label={`Cuba con ${MG[mg]} iones magnesio y ${CL[cl]} iones cloruro a ${t} grados`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Cuba de electrólisis" />
          <g pointerEvents="none">
            <path d="M34,112 V268 H224 V112" fill={checked && melted ? "#fef3c7" : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={3} />
            <path d="M48,250 V56 H104 M210,250 V56 H154" fill="none" stroke={TPAL.ink} strokeWidth={4} />
          </g>
          <T x={34} y={74} size={20} bold color={ANION.stroke}>
            −
          </T>
          <T x={224} y={74} size={20} bold color={CATION.stroke}>
            +
          </T>
          <Bulb x={129} y={56} r={20} on={ok && checked} />
          {order.map(({ v }, k) => {
            const col = k % 3;
            const x = !checked || !melted ? 88 + col * 40 : [80, 129, 178][col] + [4, -5, 3, -4, 5, -3, 2, -5, 4][k];
            const y = !checked || !melted ? 160 + Math.floor(k / 3) * 40 - (ions.length > 6 ? 16 : 0) : (gas ? 116 : 142) + Math.floor(k / 3) * 42 + [0, 12, -4][col];
            return <Bola key={k} x={q(x)} y={q(y)} r={v > 0 ? 14 : 18} text={v > 0 ? "2+" : "−"} {...(v > 0 ? CATION : ANION)} size={15} />;
          })}
          <T x={129} y={292} size={17} bold>
            {`${t} °C`}
          </T>
          <Mandos
            filas={[
              ["Iones de magnesio, con dos cargas", "magnesio", MG.map(String), mg, (k) => change({ mg: k })],
              ["Iones de cloro, con una carga", "cloro", CL.map(String), cl, (k) => change({ cl: k })],
              ["Temperatura", "temperatura", TEMP.map((v) => `${v} °C`), temp, (k) => change({ temp: k })],
            ]}
            title="Al conectar"
            rows={[
              ["carga total: 0", checked ? (c > 0 ? `+${c}` : c < 0 ? `−${-c}` : "0") : "sin probar", mark(checked, c === 0)],
              ["líquida", checked ? (gas ? "hierve" : melted ? "sí" : "sólida") : "sin probar", mark(checked, melted && !gas)],
              ["pasa corriente", checked ? (ok ? "sí" : "no") : "sin probar", mark(checked, ok)],
            ]}
            badge={checked ? (ok ? "sale magnesio" : "no funciona") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "formación",
    title: "Un electrón cambia de dueño",
    say: "Es lo que pasa en la sal de cocina.",
    doubt: ["¿Qué son los enlaces primarios?", "Los fuertes: iónico, covalente y metálico. Los secundarios, como los puentes de hidrógeno, son mucho más débiles."],
    steps: [
      <p key="a">El <strong>enlace iónico</strong> une un metal y un no metal. El primero cede electrones y el segundo los acepta.</p>,
      <p key="b">Quedan dos iones de signo contrario que se atraen. La atracción actúa en todas las direcciones, así que cada ion se rodea de los contrarios y forma un cristal.</p>,
    ],
    scene: (beat) => <GiveScene beat={beat} />,
  },
  {
    eyebrow: "tamaño",
    title: "El catión encoge",
    say: "Un picómetro (pm) es la milésima parte de un nanómetro.",
    steps: [
      <p key="a">El sodio pierde su capa externa entera. El núcleo atrae con más fuerza los electrones que quedan y el ion <strong>encoge</strong>.</p>,
      <p key="b">El cloro gana un electrón. Los electrones se repelen más entre sí y el ion <strong>crece</strong>.</p>,
    ],
    scene: (beat) => <SizeScene beat={beat} />,
  },
  {
    eyebrow: "propiedades",
    title: "Sólido aísla, fundido conduce",
    say: "El MgO resiste hasta 2800 °C porque sus iones tienen carga doble. Se usa en ladrillos de horno.",
    doubt: ["¿Por qué es frágil?", "Un golpe desplaza una capa de iones. Quedan enfrentados los del mismo signo, se repelen y el cristal se parte."],
    steps: [
      <p key="a">Un cristal iónico es duro, frágil y difícil de fundir. No conduce porque sus iones están <strong>fijos</strong>.</p>,
      <div key="b">
        <p>Al fundirlo o disolverlo, los iones quedan libres y transportan la carga.</p>
        <Note tone="purple">Para que haya corriente hacen falta cargas que se muevan.</Note>
      </div>,
    ],
    scene: (beat) => <ConductScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una cuba industrial",
  title: "Sacar magnesio de una sal",
  say: "El cloruro de magnesio es la sal de la que se obtiene este metal.",
  pista: "Cada ion de magnesio compensa a dos de cloro. Y recuerda en qué estado conduce una sal.",
  lead: <>Prepara una sal neutra de magnesio y cloro, y consigue que deje pasar la corriente.</>,
  hint: "Esta sal funde a 714 °C y hierve a 1412 °C.",
  action: "Conectar la corriente",
  scene: (state, change) => <BathScene state={state} change={change} />,
};

export default function L04Ionico() {
  return <Leccion2 id="tec2b-04" title="Enlace iónico" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { mg: 3, cl: 4, temp: 4 })} check={checkBath} hojas={HOJAS} reto={RETO} />;
}
