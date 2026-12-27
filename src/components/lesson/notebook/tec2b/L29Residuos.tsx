"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Signo, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Lista, Tabla } from "../tec1b/sostenible";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 6. Residuos y reciclaje. */

export const LAYERS = ["arcilla", "lámina", "grava"] as const;
const [CLAY, SHEET, GRAVEL] = [0, 1, 2];
/** Capas de arriba abajo: recoger, retener, vigilar y frenar. */
const RIGHT = [GRAVEL, SHEET, GRAVEL, CLAY] as const;
export type Pit = { c1: number; c2: number; c3: number; c4: number };
const list = (s: Pit) => [s.c1, s.c2, s.c3, s.c4];
/** Primera capa que falla, o −1 si el depósito está bien. */
export const leak = (s: Pit) => list(s).findIndex((v, k) => v !== RIGHT[k]);

export function checkPit(s: Pit) {
  const k = leak(s);
  const v = list(s)[k];
  if (k === 0) return { ok: false, message: `El líquido que sueltan los residuos se encharca sobre la ${LAYERS[v]}. Falta una capa con tubos que lo recoja.` };
  if (k === 1) return { ok: false, message: v === GRAVEL ? "La segunda capa de grava tampoco retiene nada. Debajo de los tubos hace falta una barrera impermeable." : "La arcilla frena el líquido, pero acaba dejándolo pasar. La primera barrera tiene que ser impermeable." };
  if (k === 2) return { ok: false, message: "Si la lámina se rompe, nadie se entera. Justo debajo hacen falta otros tubos: si llega líquido a ellos, hay una fuga." };
  if (k === 3) return { ok: false, message: v === GRAVEL ? "Lo que escape atraviesa la grava y llega al terreno. Falta una última barrera." : "Otra lámina se puede pinchar igual que la primera. La última barrera debe ser gruesa y no depender de una soldadura." };
  return { ok: true, message: "Los tubos de arriba recogen el líquido y la lámina lo retiene. Los de abajo avisan de una fuga y la arcilla la frena durante años, mientras se repara." };
}

type State = Pit & { checked: boolean };
const INITIAL: State = { c1: 0, c2: 0, c3: 0, c4: 0, checked: false };

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Residuos sólidos urbanos y residuos tóxicos y peligrosos" : "Cuatro tratamientos de los residuos urbanos"}>
      {() =>
        beat === 0 ? (
          (
            [
              ["RSU", "de la ciudad", ["restos de comida", "envases y papel", "muebles viejos", "escombros"], TPAL.blueprint, TPAL.blueprintSoft],
              ["RTP", "de la industria", ["disolventes", "aceites usados", "baños de cromado", "baterías"], TPAL.warn, TPAL.warnSoft],
            ] as const
          ).map(([name, from, items, color, fill], k) => (
            <g key={name}>
              <rect x={16 + k * 232} y={30} width={216} height={246} rx={10} fill={fill} stroke={color} strokeWidth={2} pointerEvents="none" />
              <T x={124 + k * 232} y={66} size={27} bold color={color}>
                {name}
              </T>
              <T x={124 + k * 232} y={94} size={19} color={TPAL.muted}>
                {from}
              </T>
              <Lista x={44 + k * 232} y={136} items={items} size={21} gap={36} />
            </g>
          ))
        ) : (
          <Tabla
            x={14}
            y={34}
            cols={["tratamiento", "a favor", "en contra"]}
            widths={[140, 152, 160]}
            rowH={46}
            size={19}
            rows={[
              ["vertedero", "es barato", "ocupa terreno"],
              ["incinerar", "queda poco volumen", "es caro; gases"],
              ["compost", "da abono", "solo lo orgánico"],
              ["biogás", "da metano", "solo lo orgánico"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function RecycleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Porcentaje de papel, plásticos, vidrio y aluminio en la basura" : "Reciclado de termoplásticos y de termoestables"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={24} y={42} size={20} bold anchor="start">
              parte de la basura urbana; %
            </T>
            <Barras
              x={122}
              y={72}
              w={240}
              max={25}
              h={32}
              gap={56}
              size={21}
              rows={[
                ["papel", 25, "25 %", TPAL.woodDark],
                ["plásticos", 9, "8 a 10 %", TPAL.blueprint],
                ["vidrio", 5, "5 %", TPAL.ok],
                ["aluminio", 0.9, "menos de 1 %", TPAL.steelStroke],
              ]}
            />
          </>
        ) : (
          (
            [
              ["termoplástico", "triturar", "fundir", "otra pieza", TPAL.blueprint],
              ["termoestable", "triturar", "mezclar", "relleno", TPAL.accent],
            ] as const
          ).map(([name, a, b, c, color], k) => (
            <g key={name}>
              <T x={24} y={62 + k * 128} size={22} bold color={color} anchor="start">
                {name}
              </T>
              {[a, b, c].map((s, j) => (
                <g key={s}>
                  <rect x={24 + j * 154} y={78 + k * 128} width={122} height={48} rx={8} fill={j === 2 ? TPAL.okSoft : TPAL.panel} stroke={j === 2 ? TPAL.ok : TPAL.steelDark} strokeWidth={2} pointerEvents="none" />
                  <T x={85 + j * 154} y={109 + k * 128} size={21} bold color={j === 2 ? TPAL.ok : TPAL.ink}>
                    {s}
                  </T>
                  {j < 2 && <ForceArrow x1={149 + j * 154} y1={102 + k * 128} x2={175 + j * 154} y2={102 + k * 128} color={TPAL.steelStroke} width={2.6} />}
                </g>
              ))}
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function HazardScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Toneladas de residuos peligrosos según su tratamiento" : "Una capa de arcilla de 50 cm frena el líquido unos 16 años"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={24} y={42} size={20} bold anchor="start">
              miles de toneladas al año
            </T>
            <Barras
              x={158}
              y={72}
              w={240}
              max={949}
              h={32}
              gap={56}
              size={20}
              rows={[
                ["depósito", 949, "949", TPAL.copperMid],
                ["físico-químico", 544, "544", TPAL.blueprint],
                ["incineración", 245, "245", TPAL.warn],
                ["aceite recuperado", 69, "69", TPAL.ok],
              ]}
            />
          </>
        ) : (
          <>
            <g pointerEvents="none">
              <rect x={130} y={58} width={200} height={34} fill="#d9c7ea" />
              <rect x={130} y={92} width={200} height={130} fill="#d9a877" stroke={TPAL.woodStroke} strokeWidth={2.2} />
              <path d="M130,222 H330 V262 H130 Z" fill={TPAL.stoneMid} />
              <path d="M108,92 V222 M100,92 h16 M100,222 h16" stroke={TPAL.ink} strokeWidth={1.8} />
            </g>
            <ForceArrow x1={230} y1={98} x2={230} y2={216} color={TPAL.accent} width={3.4} />
            <T x={230} y={82} size={19} bold color={TPAL.accent}>
              líquido
            </T>
            <T x={92} y={164} size={21} bold anchor="end">
              50 cm
            </T>
            <T x={246} y={164} size={21} bold anchor="start">
              arcilla
            </T>
            <T x={230} y={249} size={19} bold color={TPAL.stoneStroke}>
              terreno
            </T>
            <T x={398} y={164} size={24} bold color={TPAL.accent}>
              16 años
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const TOP = 92;
const ROW = 42;
/** Capa del depósito dibujada en corte. */
function Capa({ y, kind }: { y: number; kind: number }) {
  return (
    <g pointerEvents="none">
      <rect x={14} y={y} width={246} height={ROW} fill={kind === CLAY ? "#d9a877" : kind === SHEET ? "#ffffff" : TPAL.stoneLight} />
      {kind === SHEET && <rect x={14} y={y + 15} width={246} height={12} fill={TPAL.ink} />}
      {kind === GRAVEL && (
        <>
          {Array.from({ length: 23 }, (_, k) => (
            <circle key={k} cx={q(22 + (k % 12) * 21 + (k > 11 ? 9 : 0))} cy={y + (k > 11 ? 32 : 10)} r={6} fill={TPAL.stoneMid} stroke={TPAL.stoneDark} strokeWidth={1.2} />
          ))}
          <circle cx={137} cy={y + 21} r={12} fill="#ffffff" stroke={TPAL.water} strokeWidth={3.4} />
        </>
      )}
      <path d={`M14,${y} H260`} stroke={TPAL.stoneStroke} strokeWidth={1.2} />
    </g>
  );
}
function PitScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const bad = leak(state);
  const ok = bad < 0;
  const all = list(state);
  return (
    <Lienzo label={`Capas de arriba abajo: ${all.map((v) => LAYERS[v]).join(", ")}`}>
      {() => (
        <>
          <rect x={14} y={28} width={246} height={TOP - 28} fill="#d9c7ea" pointerEvents="none" />
          <T x={137} y={66} size={20} bold color={TPAL.accent}>
            residuos
          </T>
          {all.map((v, k) => (
            <g key={k}>
              <Capa y={TOP + k * ROW} kind={v} />
              <Caption x={276} y={TOP + k * ROW + 5} text={`Capa ${k + 1}`} />
              {LAYERS.map((name, j) => (
                <Chip key={name} x={276 + j * 58} y={TOP + k * ROW + 9} w={55} h={25} text={name} label={`capa ${k + 1}: ${name}`} active={v === j} onPress={() => change({ [`c${k + 1}`]: j } as Partial<State>)} />
              ))}
              {checked && (ok || k <= bad) && <Signo x={463} y={TOP + k * ROW + 21} ok={k !== bad} k={0.9} />}
            </g>
          ))}
          <rect x={14} y={TOP + 4 * ROW} width={246} height={34} fill={TPAL.stoneDark} pointerEvents="none" />
          <T x={137} y={TOP + 4 * ROW + 23} size={18} bold color="#ffffff">
            terreno
          </T>
          <rect x={14} y={28} width={246} height={TOP + 4 * ROW + 6} fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />
          {checked && <Badge x={362} y={282} text={ok ? "depósito seguro" : `falla la capa ${bad + 1}`} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "dos clases de residuos",
    title: "Lo que tira una ciudad",
    say: "Manda el origen, pero también el peligro: una pila doméstica tampoco va a la basura común.",
    doubt: ["¿De dónde sale el metano?", "De la materia orgánica que fermenta sin oxígeno. El gas lleva metano y CO₂ en proporciones parecidas."],
    steps: [
      <p key="a">Los <strong>RSU</strong> son los residuos sólidos urbanos. Los <strong>RTP</strong>, tóxicos y peligrosos, salen sobre todo de la industria y son mucho más difíciles de tratar.</p>,
      <p key="b">Ningún tratamiento de los RSU es perfecto. Un vertedero <strong>controlado</strong> compacta la basura por capas y recoge sus líquidos y sus gases.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "reciclar",
    title: "Separar es lo difícil",
    say: "Separar en casa cuesta mucho menos que hacerlo después en una planta.",
    doubt: ["¿Compensa reciclar tan poco aluminio?", "Sí. Fundirlo de nuevo gasta cerca de un 5 % de la energía que cuesta obtenerlo del mineral."],
    steps: [
      <p key="a">Lo más rentable de reciclar es el <strong>papel</strong>. Con el vidrio y el aluminio se ahorra sobre todo energía.</p>,
      <p key="b">Los plásticos llegan <strong>mezclados</strong>, y ese es el problema. Un termoplástico limpio se vuelve a fundir. Un termoestable solo sirve triturado, como relleno.</p>,
    ],
    scene: (beat) => <RecycleScene beat={beat} />,
  },
  {
    eyebrow: "residuos peligrosos",
    title: "Guardar durante décadas",
    say: "El depósito es el último recurso, para lo que ya no se puede tratar.",
    doubt: ["¿Qué es un lixiviado?", "El líquido que se forma cuando el agua atraviesa los residuos y arrastra sustancias contaminantes."],
    steps: [
      <p key="a">Los RTP se queman a más de 900&nbsp;°C, se neutralizan o van a un <strong>depósito de seguridad</strong>. Más de la mitad acaba en el depósito.</p>,
      <div key="b">
        <p>El depósito combina <strong>arcilla</strong>, una <strong>lámina</strong> de polietileno y <strong>grava</strong> con tubos. Por la arcilla, el líquido avanza a 10⁻⁹&nbsp;m/s.</p>
        <Formula tex="t=\frac{0{,}5}{10^{-9}}=5\cdot10^{8}\text{ s}" />
        <Note tone="purple">Es una estimación: unos 16 años.</Note>
      </div>,
    ],
    scene: (beat) => <HazardScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "depósito de seguridad",
  title: "Que no llegue al terreno",
  say: "Sigue el líquido hacia abajo y pregúntate qué hace en cada capa.",
  pista: "Hay un material que se usa dos veces: una para recoger y otra para avisar.",
  lead: <>Elige las cuatro capas del fondo. Hay que recoger el líquido, retenerlo, notar si la barrera se rompe y frenar lo que escape.</>,
  hint: "La grava lleva tubos que recogen el líquido. La lámina es impermeable, pero se puede pinchar. La arcilla es gruesa y deja pasar muy poco.",
  action: "Llenar el depósito",
  scene: (state, change) => <PitScene state={state} change={change} />,
};

export default function L29Residuos() {
  return <Leccion2 id="tec2b-29" title="Residuos y reciclaje" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { c1: 3, c2: 3, c3: 3, c4: 3 })} check={checkPit} hojas={HOJAS} reto={RETO} />;
}
