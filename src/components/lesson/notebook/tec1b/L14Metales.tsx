"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja, type Tone } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 6. Metales y aleaciones. */

export const CARBON = [0.05, 0.2, 0.5, 1] as const;
export const CHROME = [0, 5, 13, 16] as const;
export const NICKEL = [0, 8] as const;
export const MIN_CR = 10.5;
export const MIN_HRC = 54;
export type Alloy = { c: number; cr: number; ni: number };
/** Modelo orientativo: cada 1 % de carbono retira 10 puntos de cromo; con 8 % de níquel el acero no se endurece al templar. */
export const freeChrome = (a: Alloy) => Math.max(0, CHROME[a.cr] - 10 * CARBON[a.c]);
export const hardness = (a: Alloy) => (a.ni === 1 && CHROME[a.cr] >= 13 ? 15 : [20, 45, 56, 62][a.c]);

export function checkAlloy(a: Alloy) {
  const free = freeChrome(a);
  const hrc = hardness(a);
  if (a.ni === 1 && hrc === 15) return { ok: false, message: "Con tanto níquel sale un acero de fregadero: no se oxida, pero tampoco se endurece al templarlo. El filo se dobla." };
  if (hrc < MIN_HRC) return { ok: false, message: `El filo se queda en ${hrc} HRC y pierde el corte enseguida. La dureza del temple depende del carbono.` };
  if (free < MIN_CR) return { ok: false, message: `Quedan ${n(free, 1)} puntos de cromo libre y hacen falta 10,5. La hoja se oxida.${CHROME[a.cr] >= 13 ? " El carbono ha retirado el resto." : ""}` };
  return { ok: true, message: `Quedan ${n(free, 1)} puntos de cromo libre y el filo llega a ${hrc} HRC. Es parecido al acero de muchos cuchillos de cocina.` };
}

type State = Alloy & { checked: boolean };
const INITIAL: State = { c: 0, cr: 0, ni: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: index(s.c, 4, 0), cr: index(s.cr, 4, 0), ni: index(s.ni, 2, 0), checked: s.checked === true };
};

function CarbonScene({ beat }: { beat: number }) {
  const px = (c: number) => q(40 + c * 100);
  return (
    <Lienzo label={beat === 0 ? "Acero hasta 2,1 por ciento de carbono" : "Acero y fundición según el carbono"}>
      {() => (
        <>
          <rect x={px(0)} y={110} width={210} height={64} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          <T x={px(1.05)} y={150} size={24} bold color={TPAL.blueprint}>
            acero
          </T>
          {beat >= 1 && (
            <g>
              <rect x={px(2.1)} y={110} width={190} height={64} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
              <T x={px(3.05)} y={150} size={24} bold color={TPAL.warn}>
                fundición
              </T>
              <T x={px(3.05)} y={86} size={17} bold>
                se cuela en moldes
              </T>
            </g>
          )}
          <T x={px(1.05)} y={86} size={17} bold>
            se forja y se suelda
          </T>
          {(beat === 0 ? [0, 1, 2.1] : [0, 1, 2.1, 3, 4]).map((c) => (
            <g key={c}>
              <path d={`M${px(c)},174 v10`} stroke={TPAL.ink} strokeWidth={2} />
              <T x={px(c)} y={208} size={17} bold>
                {n(c)}
              </T>
            </g>
          ))}
          <T x={240} y={246} size={17} color={TPAL.muted}>
            carbono (%)
          </T>
        </>
      )}
    </Lienzo>
  );
}

function NonFerrousScene({ beat }: { beat: number }) {
  const rows: [string, string, Tone][] = [
    ["aluminio", "ligero", "blue"],
    ["cobre", "conduce muy bien", "warn"],
    ["titanio", "resistente, ligero y caro", "accent"],
    ["latón", "cobre y cinc", "ok"],
    ["bronce", "cobre y estaño", "ok"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Aluminio, cobre y titanio" : "Metales no ferrosos y dos aleaciones de cobre"}>
      {() =>
        rows.slice(0, beat === 0 ? 3 : 5).map(([a, b, tone], k) => (
          <g key={a}>
            <Caja x={24} y={14 + k * 60} w={150} h={48} text={a} tone={tone} size={19} />
            <T x={200} y={45 + k * 60} size={18} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function OxideScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Capa de óxido de cromo sobre el acero" : "La capa se vuelve a formar en la raya"}>
      {() => (
        <>
          <path d={beat === 0 ? "M40,130 H440 V250 H40 Z" : "M40,130 H200 L240,172 L280,130 H440 V250 H40 Z"} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d={beat === 0 ? "M40,126 H440" : "M40,126 H198 L240,168 L282,126 H440"} fill="none" stroke={TPAL.ok} strokeWidth={9} strokeLinejoin="round" />
          <T x={240} y={222} size={20} bold>
            acero con cromo
          </T>
          <T x={240} y={56} size={19} bold color={TPAL.ok}>
            óxido de cromo
          </T>
          <T x={240} y={84} size={17} color={TPAL.muted}>
            {beat === 0 ? "miles de veces más fino que un pelo" : "también dentro de la raya"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function StealScene({ beat }: { beat: number }) {
  const w = 30;
  return (
    <Lienzo label={beat === 0 ? "Trece puntos de cromo" : "El carbono retira dos y quedan once libres"}>
      {() => (
        <>
          <T x={48} y={82} size={18} bold anchor="start" color={TPAL.blueprint}>
            13 % de cromo
          </T>
          {Array.from({ length: 13 }, (_, k) => {
            const taken = beat >= 1 && k >= 11;
            return <rect key={k} x={48 + k * w} y={100} width={w - 3} height={56} rx={3} fill={taken ? TPAL.stoneMid : "#93b4e8"} stroke={taken ? TPAL.stoneStroke : TPAL.blueprintDark} strokeWidth={1.6} />;
          })}
          {beat >= 1 && (
            <g>
              <path d="M48,170 v8 H375 v-8 M378,170 v8 H435 v-8" fill="none" stroke={TPAL.ink} strokeWidth={1.8} />
              <T x={212} y={206} size={18} bold color={TPAL.ok}>
                11 protegen
              </T>
              <T x={406} y={206} size={18} bold color={TPAL.stoneStroke}>
                2 atrapados
              </T>
              <T x={406} y={232} size={16} color={TPAL.muted}>
                en carburos
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function KnifeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const free = freeChrome(state);
  const hrc = hardness(state);
  const ok = checked && checkAlloy(state).ok;
  const rust = checked && free < MIN_CR;
  const soft = checked && hrc < MIN_HRC;
  return (
    <Lienzo label={`Cuchillo con ${n(CARBON[state.c])} % de carbono, ${CHROME[state.cr]} % de cromo y ${NICKEL[state.ni]} % de níquel`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El cuchillo, tras un mes de uso" />
          <path d={soft ? "M88,92 H226 Q222,128 190,136 l-8,8 l-10,-7 l-14,9 l-14,-8 l-14,7 l-12,-6 H88 Z" : "M88,92 H226 Q222,130 176,140 H88 Z"} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
          <rect x={12} y={90} width={78} height={30} rx={8} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={2} />
          <circle cx={34} cy={105} r={3.4} fill={TPAL.steelMid} stroke={TPAL.ink} />
          <circle cx={68} cy={105} r={3.4} fill={TPAL.steelMid} stroke={TPAL.ink} />
          {rust &&
            [
              [112, 106, 8], [140, 118, 10], [166, 104, 7], [190, 116, 9], [124, 128, 6],
            ].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#b45309" fillOpacity={0.75} />)}
          {checked && (
            <T x={123} y={184} size={15} bold color={ok ? TPAL.ok : TPAL.warn}>
              {ok ? "corta y no se oxida" : rust && soft ? "oxidado y mellado" : rust ? "oxidado" : "filo mellado"}
            </T>
          )}
          {checked && <Badge x={123} y={230} text={ok ? "receta aprobada" : "otra colada"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Carbono" name="carbono" options={CARBON.map((v) => `${n(v)} %`)} active={state.c} onPick={(c) => change({ c })} />
          <Fila y={78} title="Cromo" name="cromo" options={CHROME.map((v) => `${v} %`)} active={state.cr} onPick={(cr) => change({ cr })} />
          <Fila y={130} title="Níquel" name="níquel" options={NICKEL.map((v) => `${v} %`)} active={state.ni} onPick={(ni) => change({ ni })} />
          <Caption x={256} y={188} text="Análisis" />
          <SpecRow x={256} y={196} w={206} label="cromo libre: 10,5 o más" value={checked ? n(free, 1) : "sin medir"} status={mark(checked, free >= MIN_CR)} />
          <SpecRow x={256} y={224} w={206} label="filo: 54 HRC o más" value={checked ? `${hrc}` : "sin medir"} status={mark(checked, hrc >= MIN_HRC)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ferrosos",
    title: "Hierro con carbono",
    say: "Un poco más de carbono cambia mucho el metal: de un clavo a una tapa de alcantarilla.",
    steps: [
      <p key="a">El <strong>acero</strong> es hierro con hasta un 2,1&nbsp;% de carbono. Con poco carbono se dobla y se suelda bien.</p>,
      <p key="b">Por encima de ese límite es <strong>fundición</strong>. Es dura y frágil, pero llena muy bien los moldes.</p>,
    ],
    scene: (beat) => <CarbonScene beat={beat} />,
  },
  {
    eyebrow: "no ferrosos",
    title: "Metales sin hierro",
    say: "El latón y el bronce tienen la misma base, el cobre. Cambia el compañero.",
    steps: [
      <p key="a">Cada metal <strong>no ferroso</strong> se elige por algo que el acero no da: ligereza, conductividad o resistencia por kilo.</p>,
      <p key="b">También se alean entre sí. El cobre con cinc es <strong>latón</strong> y con estaño, <strong>bronce</strong>.</p>,
    ],
    scene: (beat) => <NonFerrousScene beat={beat} />,
  },
  {
    eyebrow: "inoxidables",
    title: "Una capa que se repara sola",
    say: "El inoxidable sí se oxida, pero su óxido es una capa que lo protege.",
    steps: [
      <p key="a">Con un 10,5&nbsp;% de <strong>cromo</strong> o más, el acero se cubre de una capa finísima de óxido de cromo.</p>,
      <p key="b">Si se raya, el cromo reacciona con el aire y la capa vuelve a formarse. Una pintura no hace eso.</p>,
    ],
    scene: (beat) => <OxideScene beat={beat} />,
  },
  {
    eyebrow: "aceros aleados",
    title: "El carbono atrapa cromo",
    say: "Más carbono da dureza, pero le quita cromo a la capa que protege.",
    doubt: ["¿Y el níquel?", "Hace al acero más tenaz y mejora la resistencia a la corrosión. Con un 8 % y mucho cromo, el acero deja de endurecerse al templarlo."],
    steps: [
      <p key="a">Una herramienta de corte necesita carbono para que el filo sea duro, y cromo para no oxidarse.</p>,
      <div key="b">
        <p>Parte del cromo se une al carbono y deja de proteger. Con un 0,2&nbsp;% de carbono, en este modelo simplificado:</p>
        <Formula tex={String.raw`\text{Cr libre} = 13 - 10 \cdot 0{,}2 = 11\ \%`} />
        <Note tone="blue">Quedan más de 10,5, así que la capa se forma.</Note>
      </div>,
    ],
    scene: (beat) => <StealScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "acero para un cuchillo",
  title: "Que corte y no se oxide",
  say: "Carbono para el filo y cromo para la capa. Uno le resta al otro.",
  pista: "Empieza por el carbono que da 54 HRC. Después busca cromo suficiente para que, al restar lo atrapado, queden 10,5 puntos.",
  lead: <>Prepara el acero de un cuchillo de cocina. El filo debe llegar a 54&nbsp;HRC y la hoja no puede oxidarse.</>,
  hint: "Cada punto de carbono atrapa 10 de cromo. Las durezas son orientativas y se miden después del temple.",
  action: "Forjar y usar un mes",
  scene: (state, change) => <KnifeScene state={state} change={change} />,
};

export default function L14Metales() {
  return <Leccion id="tec1b-14" title="Metales y aleaciones" initial={INITIAL} validate={validate} check={checkAlloy} hojas={HOJAS} reto={RETO} />;
}
