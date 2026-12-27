"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 1. Metales no férreos y resistencia específica. */

export const METALS = [
  { name: "latón", yield: 345, rho: 8.5, fill: "#f5d67b", stroke: "#8a6a12" },
  { name: "acero", yield: 690, rho: 7.9, fill: TPAL.steelMid, stroke: TPAL.steelStroke },
  { name: "aluminio", yield: 275, rho: 2.7, fill: "#e6eef7", stroke: TPAL.blueprintDark },
] as const;
export const DIAMETERS = [10, 14, 16, 18] as const;
const LOAD = 50;
const LENGTH = 300;
const HOLE = 12;
const MAX_MASS = 170;
const area = (d: number) => (Math.PI * d * d) / 4;
/** Fuerza que aguanta un tirante sin pasar de su límite elástico, en kN, y su masa, en gramos. */
export function rod(m: number, d: number) {
  const a = area(DIAMETERS[d]);
  return { holds: (METALS[m].yield * a) / 1000, mass: (METALS[m].rho * a * LENGTH) / 1000 };
}
export type Rods = { am: number; ad: number; bm: number; bd: number };

export function checkRods(s: Rods) {
  for (const [id, m, d] of [["A", s.am, s.ad], ["B", s.bm, s.bd]] as const) {
    const r = rod(m, d);
    const who = `El tirante ${id}, de ${METALS[m].name} y ${DIAMETERS[d]} mm`;
    if (id === "A" && DIAMETERS[d] > HOLE) return { ok: false, message: `${who}, no pasa por el agujero de ${HOLE} mm. Con menos sección hace falta un metal con más límite elástico.` };
    if (r.holds < LOAD) return { ok: false, message: `${who}, solo aguanta ${n(r.holds, 0)} kN antes de quedar deformado. Necesita más sección o un metal más resistente.` };
    if (id === "B" && r.mass > MAX_MASS) return { ok: false, message: `${who}, aguanta la carga, pero pesa ${n(r.mass, 0)} g. ${m === 2 ? "Le sobra sección." : "Importa cuánto resiste por cada gramo, no cuánto resiste."}` };
  }
  return { ok: true, message: "Si falta sitio, gana el acero, que necesita menos sección. Si importa la masa, gana el aluminio: es más grueso y aun así pesa 163 g, frente a los 186 g del de acero." };
}

type State = Rods & { checked: boolean };
const INITIAL: State = { am: 0, ad: 0, bm: 0, bd: 0, checked: false };

const grey = TPAL.steelStroke;
function MetalsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Densidad de siete metales" : "Conductividad por unidad de masa del aluminio, del cobre y del hierro"}>
      {() => (
        <>
          <T x={24} y={36} size={20} bold anchor="start">
            {beat === 0 ? "masa de 1 dm³" : "conductividad entre densidad"}
          </T>
          {beat === 0 ? (
            <Barras
              x={128}
              y={56}
              w={250}
              max={11.36}
              h={22}
              gap={36}
              size={19}
              rows={[
                ["magnesio", 1.74, "1,74 kg", TPAL.blueprint],
                ["aluminio", 2.7, "2,7 kg", TPAL.blueprint],
                ["titanio", 4.51, "4,51 kg", TPAL.blueprint],
                ["cinc", 7.13, "7,13 kg", TPAL.blueprint],
                ["hierro", 7.87, "7,87 kg", TPAL.warn],
                ["cobre", 8.93, "8,93 kg", TPAL.blueprint],
                ["plomo", 11.36, "11,36 kg", TPAL.blueprint],
              ]}
            />
          ) : (
            <Barras
              x={128}
              y={78}
              w={250}
              max={13.96}
              h={36}
              gap={66}
              size={21}
              rows={[
                ["aluminio", 13.96, "14", TPAL.blueprint],
                ["cobre", 6.7, "6,7", TPAL.copperMid],
                ["hierro", 1.27, "1,3", TPAL.warn],
              ]}
            />
          )}
        </>
      )}
    </Lienzo>
  );
}

function SpecificScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tensión de rotura de cinco metales puros" : "Resistencia específica de los mismos metales"}>
      {() => (
        <>
          <T x={24} y={40} size={20} bold anchor="start">
            {beat === 0 ? "tensión de rotura; MPa" : "resistencia específica"}
          </T>
          <Barras
            x={128}
            y={66}
            w={260}
            max={beat === 0 ? 284 : 50.3}
            h={26}
            gap={46}
            size={20}
            rows={
              beat === 0
                ? [
                    ["hierro", 284, "284", TPAL.warn],
                    ["titanio", 227, "227", TPAL.blueprint],
                    ["cobre", 213, "213", grey],
                    ["aluminio", 118, "118", grey],
                    ["magnesio", 78, "78", grey],
                  ]
                : [
                    ["titanio", 50.3, "50,3", TPAL.blueprint],
                    ["magnesio", 44.8, "44,8", grey],
                    ["aluminio", 43.7, "43,7", grey],
                    ["hierro", 36.1, "36,1", TPAL.warn],
                    ["cobre", 23.9, "23,9", grey],
                  ]
            }
          />
        </>
      )}
    </Lienzo>
  );
}

function MinimumScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Barra de latón de 200 mm que soporta 20 kN" : "La sección necesaria es de 58 mm² y la masa, de 99 g"}>
      {() => (
        <>
          <g pointerEvents="none">
            <rect x={110} y={92} width={230} height={48} fill="#f5d67b" stroke="#8a6a12" strokeWidth={2} />
            <ellipse cx={340} cy={116} rx={12} ry={24} fill={beat ? TPAL.accentSoft : "#fbeec2"} stroke={beat ? TPAL.accent : "#8a6a12"} strokeWidth={beat ? 3 : 2} />
          </g>
          <ForceArrow x1={104} y1={116} x2={40} y2={116} color={TPAL.warn} width={4} />
          <ForceArrow x1={358} y1={116} x2={422} y2={116} color={TPAL.warn} width={4} />
          <T x={62} y={94} size={20} bold color={TPAL.warn}>
            20 kN
          </T>
          <T x={404} y={94} size={20} bold color={TPAL.warn}>
            20 kN
          </T>
          <path d="M110,160 H340 M110,153 v14 M340,153 v14" stroke={TPAL.blueprint} strokeWidth={1.6} pointerEvents="none" />
          <T x={225} y={186} size={19} color={TPAL.blueprint}>
            200 mm
          </T>
          {beat > 0 && (
            <>
              <T x={330} y={62} size={20} bold color={TPAL.accent}>
                A = 58 mm²
              </T>
              <T x={240} y={244} size={24} bold>
                masa: 99 g
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RodsScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkRods(state).ok;
  const cards = [
    { id: "A", need: "cabe en un hueco de 12 mm", m: state.am, d: state.ad, set: (m: number) => change({ am: m }), size: (d: number) => change({ ad: d }) },
    { id: "B", need: "pesa 170 g como máximo", m: state.bm, d: state.bd, set: (m: number) => change({ bm: m }), size: (d: number) => change({ bd: d }) },
  ] as const;
  return (
    <Lienzo label={cards.map((c) => `Tirante ${c.id}: ${METALS[c.m].name}, ${DIAMETERS[c.d]} mm`).join("; ")}>
      {() => (
        <>
          {cards.map((c, k) => {
            const x = 8 + k * 236;
            const r = rod(c.m, c.d);
            const good = r.holds >= LOAD && (c.id === "A" ? DIAMETERS[c.d] <= HOLE : r.mass <= MAX_MASS);
            const h = DIAMETERS[c.d] * 2.2;
            return (
              <g key={c.id}>
                <rect x={x} y={8} width={228} height={278} rx={9} fill={!checked ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.steelDark : good ? TPAL.ok : TPAL.warn} strokeWidth={2} pointerEvents="none" />
                <T x={x + 114} y={32} size={20} bold>
                  {`tirante ${c.id}`}
                </T>
                <T x={x + 114} y={53} size={17} color={TPAL.muted}>
                  {c.need}
                </T>
                {c.id === "A" && <path d={`M${x + 98},66 h32 V${q(118 - HOLE * 1.1)} h-32 Z M${x + 98},170 h32 V${q(118 + HOLE * 1.1)} h-32 Z`} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} pointerEvents="none" />}
                <rect x={x + 44} y={q(118 - h / 2)} width={140} height={q(h)} rx={2} fill={METALS[c.m].fill} fillOpacity={0.88} stroke={METALS[c.m].stroke} strokeWidth={2} pointerEvents="none" />
                <ForceArrow x1={x + 40} y1={118} x2={x + 10} y2={118} color={TPAL.warn} width={3} />
                <ForceArrow x1={x + 188} y1={118} x2={x + 218} y2={118} color={TPAL.warn} width={3} />
                <Fila x={x + 12} w={204} y={186} title="Metal" options={METALS.map((m) => m.name)} active={c.m} name={`metal de ${c.id}`} onPick={c.set} />
                <Fila x={x + 12} w={204} y={230} title="Diámetro; mm" options={DIAMETERS.map(String)} active={c.d} name={`diámetro de ${c.id}`} onPick={c.size} />
                {checked && (
                  <T x={x + 114} y={279} size={15} bold color={good ? TPAL.ok : TPAL.warn}>
                    {`aguanta ${n(r.holds, 0)} kN; pesa ${n(r.mass, 0)} g`}
                  </T>
                )}
              </g>
            );
          })}
          {checked && <Badge x={240} y={304} text={ok ? "los dos sirven" : "tirante rechazado"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "más allá del hierro",
    title: "Lo que el acero no da",
    say: "El acero es barato y resistente, pero pesa, se oxida y conduce mal.",
    doubt: ["¿Qué es un metal no férreo?", "El que no lleva hierro o lleva muy poco. Las aleaciones se nombran por el metal mayoritario: de cobre, de aluminio, de titanio…"],
    steps: [
      <p key="a">Los metales <strong>no férreos</strong> cubren lo que le falta al acero. Los hay muy ligeros, como el magnesio, y muy densos, como el plomo.</p>,
      <div key="b">
        <p>El cobre conduce mejor que el aluminio, pero a igual <strong>masa</strong> el aluminio conduce el doble.</p>
        <Note tone="purple">Por eso los tendidos de alta tensión llevan aluminio.</Note>
      </div>,
    ],
    scene: (beat) => <MetalsScene beat={beat} />,
  },
  {
    eyebrow: "resistencia por kilo",
    title: "Resistencia específica",
    say: "Mira cómo cambia el orden al dividir entre la densidad.",
    doubt: ["¿Por qué dividir entre la densidad?", "Porque en un avión la pieza también carga con su propia masa. Interesa saber cuánto aguanta cada kilo de material."],
    steps: [
      <p key="a">Si solo miras la tensión de rotura, el <strong>hierro</strong> gana a todos estos metales puros.</p>,
      <div key="b">
        <p>La <strong>resistencia específica</strong> divide esa tensión entre la densidad. El titanio pasa a ser el primero.</p>
        <Formula tex="R_e=\frac{\sigma_{\text{rotura}}}{\rho}" />
      </div>,
    ],
    scene: (beat) => <SpecificScene beat={beat} />,
  },
  {
    eyebrow: "masa mínima",
    title: "De la fuerza a la masa",
    say: "Primero, la sección que hace falta. Después, lo que pesa esa sección.",
    steps: [
      <div key="a">
        <p>Una barra no debe pasar de su <strong>límite elástico</strong>. Eso fija la sección mínima.</p>
        <Formula tex="A=\frac{F}{\sigma_e}" />
      </div>,
      <div key="b">
        <p>El latón tiene un límite de 345&nbsp;MPa y una densidad de 8,5&nbsp;g/cm³.</p>
        <Formula tex="A=\frac{20\,000}{345}\approx 58\text{ mm}^2" />
        <Formula tex="m=\rho\,A\,L\approx 99\text{ g}" />
      </div>,
    ],
    scene: (beat) => <MinimumScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "dos tirantes",
  title: "Uno sin sitio y otro sin peso",
  say: "Los dos soportan la misma fuerza, pero cada uno tiene un límite distinto.",
  pista: "Con 50 kN, el acero necesita unos 72 mm²; el latón, 145; y el aluminio, 182. Compáralo con la sección de cada diámetro.",
  lead: <>Dos tirantes de 300&nbsp;mm deben soportar 50&nbsp;kN sin quedar deformados. Elige el metal y el diámetro de cada uno.</>,
  hint: "Límite elástico, en MPa, y densidad, en g/cm³: latón, 345 y 8,5; acero, 690 y 7,9; aluminio, 275 y 2,7.",
  action: "Cargar los tirantes",
  scene: (state, change) => <RodsScene state={state} change={change} />,
};

export default function L24NoFerreos() {
  return <Leccion2 id="tec2b-24" title="Metales no férreos y resistencia específica" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { am: 3, ad: 4, bm: 3, bd: 4 })} check={checkRods} hojas={HOJAS} reto={RETO} />;
}
