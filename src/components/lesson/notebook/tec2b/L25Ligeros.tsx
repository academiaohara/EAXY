"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 2. Cobre, aluminio, magnesio y titanio. */

/** Aleaciones corrientes de cada familia, con valores orientativos: densidad, resistencia y temperatura máxima. */
export const ALLOYS = [
  { id: "Cu-Sn", name: "bronce", rho: 8.8, mpa: 350, hot: 250, slides: true, fill: "#f0b873", stroke: TPAL.copperDark },
  { id: "Al", name: "aluminio", rho: 2.7, mpa: 300, hot: 200, slides: false, fill: "#e6eef7", stroke: TPAL.blueprintDark },
  { id: "Mg", name: "magnesio", rho: 1.74, mpa: 220, hot: 120, slides: false, fill: "#f8fafc", stroke: TPAL.steelStroke },
  { id: "Ti", name: "titanio", rho: 4.5, mpa: 900, hot: 500, slides: false, fill: TPAL.steelMid, stroke: TPAL.ink },
] as const;
export const PIECES = [
  { id: "wheel", name: "llanta", need: "200 MPa; 80 °C", mpa: 200, hot: 80, slides: false },
  { id: "head", name: "culata", need: "200 MPa; 180 °C", mpa: 200, hot: 180, slides: false },
  { id: "rod", name: "biela", need: "700 MPa; 150 °C", mpa: 700, hot: 150, slides: false },
  { id: "bush", name: "casquillo", need: "roza con acero", mpa: 100, hot: 120, slides: true },
] as const;
export type Bike = { wheel: number; head: number; rod: number; bush: number };
const serves = (a: number, p: (typeof PIECES)[number]) => ALLOYS[a].mpa >= p.mpa && ALLOYS[a].hot >= p.hot && (!p.slides || ALLOYS[a].slides);
/** La aleación más ligera que cumple lo que pide la pieza. */
export const lightest = (p: (typeof PIECES)[number]) => ALLOYS.map((_, k) => k).filter((k) => serves(k, p)).sort((a, b) => ALLOYS[a].rho - ALLOYS[b].rho)[0];

export function checkBike(s: Bike) {
  for (const p of PIECES) {
    const a = ALLOYS[s[p.id]];
    const who = `${p.id === "bush" ? "El" : "La"} ${p.name} de ${a.name}`;
    if (p.slides && !a.slides) return { ok: false, message: `${who} se agarra al eje de acero y lo desgasta. Aquí hace falta un metal que deslice bien.` };
    if (a.mpa < p.mpa) return { ok: false, message: `${who} aguanta unos ${a.mpa} MPa y hacen falta ${p.mpa}.` };
    if (a.hot < p.hot) return { ok: false, message: `${who} trabaja bien hasta unos ${a.hot} °C, y ahí se llega a ${p.hot} °C.` };
    const best = lightest(p);
    if (best !== s[p.id]) return { ok: false, message: `${who} serviría, pero hay otra aleación que también cumple y tiene menos densidad que ${n(a.rho)} g/cm³.` };
  }
  return { ok: true, message: "El magnesio aligera lo que no se calienta, el aluminio aguanta el calor de la culata y el titanio, el esfuerzo de la biela. El bronce pesa, pero es el único que desliza." };
}

type State = Bike & { checked: boolean };
const INITIAL: State = { wheel: 0, head: 0, rod: 0, bush: 1, checked: false };

function CopperScene({ beat }: { beat: number }) {
  const X = (z: number) => 40 + z * 8;
  return (
    <Lienzo label={beat === 0 ? "Latones según el porcentaje de cinc" : "Cobre, latón, bronce y cobre con berilio"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <rect x={X(0)} y={110} width={X(35) - X(0)} height={60} fill={TPAL.copperLight} />
              <rect x={X(35)} y={110} width={X(50) - X(35)} height={60} fill="#f5d67b" />
              <rect x={X(0)} y={110} width={X(50) - X(0)} height={60} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
              <path d={`M${X(35)},110 v60`} stroke={TPAL.ink} strokeWidth={2.2} />
            </g>
            <T x={X(17.5)} y={147} size={23} bold color={TPAL.copperDark}>
              α: blando y dúctil
            </T>
            <T x={X(42.5)} y={147} size={23} bold color="#6b5208">
              α + β
            </T>
            <T x={X(17.5)} y={92} size={20}>
              se trabaja en frío
            </T>
            <T x={X(42.5)} y={92} size={20}>
              en caliente
            </T>
            {[0, 35, 50].map((z) => (
              <T key={z} x={X(z)} y={194} size={18}>
                {String(z)}
              </T>
            ))}
            <T x={X(50)} y={222} size={19} bold anchor="end">
              % de cinc
            </T>
          </>
        ) : (
          <Tabla
            x={14}
            y={44}
            cols={["material", "lleva", "se usa en"]}
            widths={[116, 134, 202]}
            rowH={46}
            size={19}
            rows={[
              ["cobre", "casi puro", "cables y tubos"],
              ["latón", "cinc", "grifos, instrumentos"],
              ["bronce", "estaño", "cojinetes, engranajes"],
              ["Cu-Be", "2 % de berilio", "llaves sin chispas"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

const KILO = [
  ["acero", 7.9, TPAL.steelMid],
  ["titanio", 4.5, "#dbe3ee"],
  ["aluminio", 2.7, "#e6eef7"],
  ["magnesio", 1.74, "#f8fafc"],
] as const;
function AluminiumScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un kilo de acero, de titanio, de aluminio y de magnesio" : "Tres aleaciones de aluminio"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={24} y={44} size={21} bold anchor="start">
              1 kg de cada metal
            </T>
            {KILO.map(([name, rho, fill], k) => {
              const s = q(9.2 * Math.cbrt(1000 / rho));
              const x = [28, 122, 228, 350][k];
              const d = q(s * 0.28);
              return (
                <g key={name}>
                  <g fill={fill} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" pointerEvents="none">
                    <path d={`M${x},${q(212 - s)} h${s} v${s} h${-s} Z`} />
                    <path d={`M${x},${q(212 - s)} l${d},${-d} h${s} l${-d},${d} Z`} />
                    <path d={`M${q(x + s)},${q(212 - s)} l${d},${-d} v${s} l${-d},${d} Z`} />
                  </g>
                  <T x={x + s / 2} y={240} size={20} bold color={name === "aluminio" ? TPAL.accent : TPAL.ink}>
                    {name}
                  </T>
                  <T x={x + s / 2} y={264} size={18} color={TPAL.muted}>
                    {`${n(rho)} g/cm³`}
                  </T>
                </g>
              );
            })}
          </>
        ) : (
          <Tabla
            x={14}
            y={56}
            cols={["aleación", "destaca porque", "uso"]}
            widths={[150, 140, 162]}
            rowH={50}
            size={19}
            rows={[
              ["4,5 % de Mg", "no teme al mar", "latas, barcos"],
              ["4,4 % de Cu", "resiste más", "ruedas"],
              ["12 % Si, 1 % Mg", "dilata poco", "pistones"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function LightScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Comparación del magnesio y del titanio" : "Magnesio fundido bajo fundente y titanio soldado bajo argón"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={20}
            y={42}
            cols={["", "magnesio", "titanio"]}
            widths={[120, 160, 160]}
            rowH={47}
            size={20}
            rows={[
              ["densidad", "1,74 g/cm³", "4,5 g/cm³"],
              ["funde a", "650 °C", "1668 °C"],
              ["destaca", "por ligero", "por resistente"],
              ["uso", "carcasas, llantas", "aviones, química"],
            ]}
          />
        ) : (
          <>
            <g pointerEvents="none">
              <path d="M58,120 H182 L170,214 H70 Z" fill="#fff" stroke={TPAL.steelStroke} strokeWidth={6} strokeLinejoin="round" />
              <path d="M65,150 H175 L167,211 H73 Z" fill="#f7c98b" />
              <path d="M63,136 H177 L175,151 H65 Z" fill={TPAL.accent} />
              <path d="M262,196 H352 L346,214 H262 Z M446,196 H360 L354,214 H446 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
              <path d="M330,126 L304,196 H404 L378,126 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.6} strokeDasharray="5 4" />
              <path d="M330,72 H378 V126 H330 Z" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d="M351,126 h6 v26 l-3,8 l-3,-8 Z" fill={TPAL.ink} />
              <path d="M354,162 L346,196 H362 Z" fill={TPAL.copperMid} />
            </g>
            <T x={120} y={106} size={19} bold color={TPAL.accent}>
              fundente
            </T>
            <T x={120} y={190} size={19} bold color={TPAL.copperDark}>
              Mg líquido
            </T>
            <T x={410} y={160} size={19} bold color={TPAL.water} anchor="start">
              argón
            </T>
            <T x={354} y={242} size={19} bold>
              chapas de titanio
            </T>
            <T x={120} y={242} size={19} bold>
              crisol
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

/** Dibujo de cada pieza de la moto, centrado en (x, y). */
function Pieza({ id, x, y, fill, stroke }: { id: string; x: number; y: number; fill: string; stroke: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={fill} stroke={stroke} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none">
      {id === "wheel" && (
        <>
          <circle r={20} />
          <circle r={15} fill="#ffffff" />
          {[0, 60, 120].map((a) => (
            <path key={a} d="M-15,-2 H15 V2 H-15 Z" transform={`rotate(${a})`} />
          ))}
          <circle r={5} />
        </>
      )}
      {id === "head" && <path d="M-26,18 V8 H-22 V4 H-26 V-1 H-22 V-5 H-26 V-10 H-22 V-14 H-26 V-19 H26 V-14 H22 V-10 H26 V-5 H22 V-1 H26 V4 H22 V8 H26 V18 H12 Q0,2 -12,18 Z" />}
      {id === "rod" && (
        <>
          <path d="M-20,-4 L16,-7 V7 L-20,4 Z" />
          <circle cx={-24} r={8} />
          <circle cx={-24} r={3.6} fill="#ffffff" />
          <circle cx={20} r={14} />
          <circle cx={20} r={7.5} fill="#ffffff" />
        </>
      )}
      {id === "bush" && (
        <>
          <path d="M-14,-17 H12 A7,17 0 0 1 12,17 H-14 Z" />
          <ellipse cx={-14} rx={7} ry={17} />
          <ellipse cx={-14} rx={4} ry={11} fill="#ffffff" />
        </>
      )}
    </g>
  );
}

function BikeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkBike(state).ok;
  return (
    <Lienzo label={PIECES.map((p) => `${p.name} de ${ALLOYS[state[p.id]].name}`).join("; ")}>
      {() => (
        <>
          <Tabla
            x={8}
            y={4}
            cols={["", ...ALLOYS.map((a) => a.id)]}
            widths={[100, 91, 91, 91, 91]}
            rowH={23}
            size={15}
            rows={[
              ["g/cm³", ...ALLOYS.map((a) => n(a.rho))],
              ["MPa", ...ALLOYS.map((a) => String(a.mpa))],
              ["hasta; °C", ...ALLOYS.map((a) => String(a.hot))],
              ["sobre acero", ...ALLOYS.map((a) => (a.slides ? "desliza" : "se agarra"))],
            ]}
          />
          {PIECES.map((p, k) => {
            const x = 8 + k * 117;
            const at = state[p.id];
            const good = at === lightest(p);
            return (
              <g key={p.id}>
                <rect x={x} y={126} width={113} height={162} rx={8} fill={!checked ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.steelDark : good ? TPAL.ok : TPAL.warn} strokeWidth={2} pointerEvents="none" />
                <Pieza id={p.id} x={x + 56} y={152} fill={ALLOYS[at].fill} stroke={ALLOYS[at].stroke} />
                <T x={x + 56} y={193} size={18} bold>
                  {p.name}
                </T>
                <T x={x + 56} y={211} size={14} color={TPAL.muted}>
                  {p.need}
                </T>
                {ALLOYS.map((a, j) => (
                  <Chip key={a.id} x={x + 7 + (j % 2) * 51} y={222 + (j >> 1) * 31} w={48} h={26} text={a.id} label={`${p.name}: ${a.name}`} active={at === j} onPress={() => change({ [p.id]: j })} />
                ))}
              </g>
            );
          })}
          {checked && <Badge x={240} y={305} text={ok ? "moto aligerada" : "revisa las piezas"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cobre",
    title: "El cobre y sus aleaciones",
    say: "El cinc decide cómo se trabaja un latón: en frío o en caliente.",
    doubt: ["¿Cómo se endurece el latón?", "Deformándolo en frío, lo que se llama acritud. Casi ninguna aleación de cobre se endurece con un tratamiento térmico."],
    steps: [
      <p key="a">El <strong>latón</strong> es cobre con cinc. Hasta un 35&nbsp;% solo hay fase α, muy dúctil. Con más cinc aparece la fase β, más dura.</p>,
      <p key="b">El <strong>bronce</strong> lleva estaño: resiste mejor el desgaste y la corrosión. Con un poco de plomo se lubrica mejor.</p>,
    ],
    scene: (beat) => <CopperScene beat={beat} />,
  },
  {
    eyebrow: "aluminio",
    title: "Un kilo que ocupa el triple",
    say: "Un kilo de aluminio ocupa casi el triple que uno de acero.",
    doubt: ["¿Por qué no se usa en sitios muy calientes?", "Porque funde a unos 660 °C y pierde resistencia bastante antes."],
    steps: [
      <p key="a">El <strong>aluminio</strong> es ligero, dúctil, buen conductor y resiste la corrosión. Su punto débil es el calor: funde a unos 660&nbsp;°C.</p>,
      <p key="b">Sus aleaciones se dividen en las de <strong>moldeo</strong> y las de <strong>forja</strong>. Según lo que se añada, sirven para cosas muy distintas.</p>,
    ],
    scene: (beat) => <AluminiumScene beat={beat} />,
  },
  {
    eyebrow: "magnesio y titanio",
    title: "Ligero o resistente",
    say: "Los dos son difíciles de trabajar en caliente, porque reaccionan con el aire.",
    steps: [
      <p key="a">El <strong>magnesio</strong> es el metal estructural más ligero. El <strong>titanio</strong> pesa más, pero sus aleaciones resisten como un buen acero.</p>,
      <div key="b">
        <p>El magnesio líquido arde al aire: se funde bajo una capa de <strong>fundente</strong>. El titanio caliente se suelda rodeado de un gas <strong>inerte</strong>.</p>
        <Note tone="purple">Eso encarece mucho las piezas.</Note>
      </div>,
    ],
    scene: (beat) => <LightScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "aligerar una moto",
  title: "Cuatro piezas, cuatro razones",
  say: "Primero descarta lo que no cumple. De lo que quede, la más ligera.",
  pista: "La llanta y la culata piden la misma resistencia. Fíjate en la temperatura.",
  lead: <>Elige la aleación de cada pieza de una moto de carreras. Tiene que cumplir lo que pide y ser la menos densa posible.</>,
  hint: "Cu-Sn es bronce. Los valores de la tabla son orientativos, de aleaciones corrientes de cada familia.",
  action: "Probar la moto",
  scene: (state, change) => <BikeScene state={state} change={change} />,
};

export default function L25Ligeros() {
  return <Leccion2 id="tec2b-25" title="Cobre, aluminio, magnesio y titanio" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { wheel: 4, head: 4, rod: 4, bush: 4 })} check={checkBike} hojas={HOJAS} reto={RETO} />;
}
