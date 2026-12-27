"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 7. Fabricación sostenible y ecodiseño. */

export const THICK = [2, 4, 8] as const;
export const FILLS = ["cartón", "porexpán"] as const;
export const BOXES = ["ajustada", "grande"] as const;
/** Platos rotos de cada 100 según el grosor, y gramos de CO₂ de cada milímetro, de un plato y del viaje. */
export const BROKEN = [10, 1, 0.5] as const;
export const PER_MM = [20, 45] as const;
export const PLATE = 1000;
export const TRIP = [60, 150] as const;
export const LIMIT = 160;
export type Pack = { thick: number; fill: number; box: number };

/** Gramos de CO₂ por plato entregado. */
export function pack(p: Pack) {
  const wrap = THICK[p.thick] * PER_MM[p.fill];
  const broken = (BROKEN[p.thick] / 100) * PLATE;
  const trip = TRIP[p.box];
  return { wrap, broken, trip, total: wrap + broken + trip };
}

export function checkPack(p: Pack) {
  const r = pack(p);
  if (p.box === 1) return { ok: false, message: `La caja grande lleva sobre todo aire. Caben menos en cada camión y el viaje emite ${r.trip} g por plato.` };
  if (p.fill === 1) return { ok: false, message: `El porexpán emite 45 g por milímetro, más del doble que el cartón. Solo la protección ya son ${r.wrap} g.` };
  if (p.thick === 0) return { ok: false, message: "Has ahorrado cartón, pero se rompen 10 platos de cada 100. Volver a fabricarlos emite más de lo ahorrado." };
  if (p.thick === 2) return { ok: false, message: "Casi no se rompe ninguno, pero has gastado 80 g de cartón más para salvar 5 g en platos." };
  return { ok: true, message: `En total, ${n(r.total)} g por plato. Con menos cartón se rompen más platos; con más, el cartón pesa más que lo que salva.` };
}

type State = Pack & { checked: boolean };
const INITIAL: State = { thick: 0, fill: 1, box: 1, checked: false };

function WhenScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al principio se puede cambiar casi todo" : "Cambiar tarde sale muy caro"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M60,46 V246 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            <path d="M60,66 C170,76 200,226 430,236" fill="none" stroke={TPAL.ok} strokeWidth={3.6} />
            {beat >= 1 && <path d="M60,238 C260,230 330,190 430,62" fill="none" stroke={TPAL.warn} strokeWidth={3.6} />}
          </g>
          <T x={158} y={82} size={19} bold color={TPAL.ok} anchor="start">
            lo que puedes cambiar
          </T>
          {beat >= 1 && (
            <T x={436} y={48} size={19} bold color={TPAL.warn} anchor="end">
              lo que cuesta cambiarlo
            </T>
          )}
          {["diseño", "fábrica", "tienda"].map((s, k) => (
            <T key={s} x={104 + k * 144} y={274} size={18}>
              {s}
            </T>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function RulesScene({ beat }: { beat: number }) {
  const pairs = [
    ["pegar", "atornillar"],
    ["cinco plásticos", "uno solo"],
    ["batería fija", "batería de quitar"],
    ["caja enorme", "caja a medida"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Decisiones que cierran el producto" : "Decisiones que permiten repararlo y reciclarlo"}>
      {() =>
        pairs.map(([a, b], k) => (
          <g key={a}>
            <Caja x={26} y={30 + k * 68} w={176} h={50} text={a} size={20} tone="warn" />
            {beat >= 1 && <path d={`M210,${55 + k * 68} h50 m-10,-7 l10,7 l-10,7`} fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />}
            {beat >= 1 && <Caja x={270} y={30 + k * 68} w={184} h={50} text={b} size={20} tone="ok" />}
          </g>
        ))
      }
    </Lienzo>
  );
}

function MetalScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Energía para obtener un kilo de aluminio" : "Con mitad de aluminio reciclado baja a 89,5"}>
      {() => (
        <>
          <T x={240} y={58} size={20} bold>
            un kilo de aluminio
          </T>
          <Barras x={156} y={88} w={212} max={170} h={30} gap={58} size={19} rows={[["de mineral", 170, "170 MJ", TPAL.warn], ["de chatarra", 9, "9 MJ", TPAL.ok], ...(beat >= 1 ? ([["mitad y mitad", 89.5, "89,5 MJ", TPAL.copperMid]] as const) : [])]} />
        </>
      )}
    </Lienzo>
  );
}

function PackScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { thick, fill, box, checked } = state;
  const r = pack(state);
  const ok = checkPack(state).ok;
  const t = THICK[thick] * 0.8;
  const [w, h] = box ? [210, 122] : [128, 104];
  const x = 128 - w / 2;
  return (
    <Lienzo label={`Caja ${BOXES[box]} con ${THICK[thick]} milímetros de ${FILLS[fill]} entre los platos`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Platos que viajan por correo" />
          <g pointerEvents="none">
            <rect x={x} y={156 - h} width={w} height={h} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2.6} />
            {[0, 1, 2, 3].map((k) => (
              <g key={k}>
                <rect x={74} y={143 - k * 22 - t / 2} width={108} height={t} rx={1} fill={fill ? "#ffffff" : TPAL.woodDark} stroke={fill ? TPAL.steelDark : TPAL.woodStroke} strokeWidth={1} />
                <path d={`M78,${126 - k * 22} h100 q-8,10 -28,10 h-44 q-20,0 -28,-10 Z`} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2} strokeLinejoin="round" />
              </g>
            ))}
            {checked && thick === 0 && <path d="M112,58 l8,8 l-6,6 l9,9 M146,102 l-7,7 l8,5" fill="none" stroke={TPAL.warn} strokeWidth={2.6} />}
          </g>
          <T x={14} y={190} size={14.5} bold anchor="start">
            gramos de CO₂ por plato
          </T>
          <Barras x={74} y={202} w={126} max={400} h={16} gap={24} size={14.5} rows={[["protección", checked ? r.wrap : 0, checked ? n(r.wrap) : "?", TPAL.copperMid], ["roturas", checked ? r.broken : 0, checked ? n(r.broken) : "?", TPAL.warn], ["viaje", checked ? r.trip : 0, checked ? n(r.trip) : "?", TPAL.blueprint], ["total", checked ? r.total : 0, checked ? n(r.total) : "?", r.total <= LIMIT ? TPAL.ok : TPAL.ink]]} />
          <Mandos
            filas={[
              ["Grosor entre platos", "grosor", THICK.map((v) => `${v} mm`), thick, (k) => change({ thick: k })],
              ["Protección", "protección", FILLS, fill, (k) => change({ fill: k })],
              ["Caja", "caja", BOXES, box, (k) => change({ box: k })],
            ]}
            title="Después de 1000 envíos"
            rows={[
              ["160 g por plato o menos", checked ? `${n(r.total)} g` : "sin probar", mark(checked, r.total <= LIMIT)],
              ["platos rotos", checked ? `${n(BROKEN[thick] * 10)}` : "sin probar", mark(checked, thick !== 0)],
            ]}
            badge={checked ? (ok ? "buen embalaje" : "se puede mejorar") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ecodiseño",
    title: "Casi todo se decide al principio",
    say: "Se suele decir que el 80 % del impacto queda decidido en el diseño. Es una cifra orientativa.",
    steps: [
      <p key="a"><strong>Ecodiseñar</strong> es tener en cuenta el impacto desde el primer boceto, cuando aún se puede elegir material, forma y uniones.</p>,
      <p key="b">Con los moldes hechos, cualquier cambio cuesta mucho. Con el producto en la tienda, casi no se puede.</p>,
    ],
    scene: (beat) => <WhenScene beat={beat} />,
  },
  {
    eyebrow: "criterios",
    title: "Pensar en quien lo desmonta",
    say: "Imagina que eres quien repara el aparato dentro de ocho años.",
    doubt: ["¿Qué es el lavado verde?", "Anunciar como ecológico algo sin demostrarlo. Pide siempre el dato: cuánto menos y comparado con qué."],
    steps: [
      <p key="a">Estas decisiones abaratan el montaje, pero convierten el producto en un bloque que nadie puede abrir ni separar.</p>,
      <p key="b">Con pocos cambios se puede reparar por partes y reciclar cada material por su lado.</p>,
    ],
    scene: (beat) => <RulesScene beat={beat} />,
  },
  {
    eyebrow: "material",
    title: "El metal que ya existe",
    say: "Con el acero también se ahorra, aunque no tanto.",
    steps: [
      <div key="a">
        <p>Fundir chatarra de aluminio gasta un 95&nbsp;% menos que sacarlo del mineral.</p>
        <Formula tex={String.raw`1 - \frac{9}{170} \approx 0{,}95`} />
      </div>,
      <div key="b">
        <p>Con una mezcla, se hace la media según la parte de cada uno.</p>
        <Formula tex={String.raw`\frac{170 + 9}{2} = 89{,}5\ \text{MJ}`} />
        <Note tone="purple">Compara siempre el mismo kilo.</Note>
      </div>,
    ],
    scene: (beat) => <MetalScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un embalaje",
  title: "Ni un milímetro de más",
  say: "Un plato roto también tiene impacto: hay que fabricarlo otra vez.",
  pista: "Suma tres cosas: la protección, los platos que se rompen y el viaje. Ninguna puede dispararse.",
  lead: <>Diseña un embalaje que emita 160&nbsp;g de CO₂ por plato o menos, contando los que se rompen.</>,
  hint: "Elige el grosor, el material y la caja. Fabricar un plato emite 1000 g.",
  action: "Enviar los platos",
  scene: (state, change) => <PackScene state={state} change={change} />,
};

export default function L66Ecodiseno() {
  return <Leccion id="tec1b-66" title="Fabricación sostenible y ecodiseño" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { thick: 3, fill: 2, box: 2 })} check={checkPack} hojas={HOJAS} reto={RETO} />;
}
