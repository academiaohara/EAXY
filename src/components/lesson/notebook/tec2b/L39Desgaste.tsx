"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 8. Oxidación, degradación y desgaste. */

/** Volumen del óxido entre volumen del metal que lo forma. */
export const ratio = (o: { ox: number; dMet: number; n: number; met: number; dOx: number }) => (o.ox * o.dMet) / (o.n * o.met * o.dOx);
export const OXIDES = [
  { sym: "Mg", ox: 40.3, dMet: 1.74, n: 1, met: 24.305, dOx: 3.58 },
  { sym: "Al", ox: 101.96, dMet: 2.7, n: 2, met: 26.98, dOx: 4 },
  { sym: "Fe", ox: 159.69, dMet: 7.87, n: 2, met: 55.85, dOx: 5.3 },
] as const;

/** Bomba: caudal, en m³/h, y presión que se pierde en el rodete, en metros de agua. Valores orientativos. */
export const SPEED = [
  { rpm: 1000, flow: 20, drop: 1 },
  { rpm: 1500, flow: 30, drop: 2 },
  { rpm: 3000, flow: 60, drop: 7 },
] as const;
export const HEIGHT = [8, 6, 4, 1] as const;
const NEED = 30;
const FLOOD = 2;
const SAFE = 3;
export type Pump = { speed: number; height: number };
/** Presión que queda en el rodete, en metros de agua: la atmósfera empuja como 10 m. */
export const left = (s: Pump) => 10 - HEIGHT[s.height] - SPEED[s.speed].drop;

export function checkPump(s: Pump) {
  const p = left(s);
  const v = SPEED[s.speed];
  if (HEIGHT[s.height] < FLOOD) return { ok: false, message: "A 1 m del agua, la primera crecida cubre el motor. El río puede subir 2 m." };
  if (p < SAFE) return { ok: false, message: `En el rodete ${p > 0 ? `solo quedan ${p} m de presión` : "ya no queda presión"}. El agua forma burbujas que, al estallar, arrancan metal. ${v.drop > 5 ? "A tanta velocidad se pierde demasiada presión." : "La bomba está demasiado alta."}` };
  if (v.flow < NEED) return { ok: false, message: `No hay cavitación, pero a ${v.rpm} rpm solo salen ${v.flow} m³/h. Hacen falta ${NEED}.` };
  return { ok: true, message: "A 4 m de altura y 1500 rpm quedan 4 m de presión: el agua no llega a hervir en el rodete. La bomba da el caudal y se libra de la crecida." };
}

type State = Pump & { checked: boolean };
const INITIAL: State = { speed: 2, height: 1, checked: false };

const RUST = "#b4531a";
function OxideScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Capa de óxido porosa, protectora y agrietada" : "Relación de volúmenes del magnesio, el aluminio y el hierro"}>
      {() =>
        beat === 0 ? (
          OXIDES.map((o, k) => {
            const x = 82 + k * 158;
            const names = ["porosa", "cubre bien", "se agrieta"];
            return (
              <g key={o.sym}>
                <g strokeLinejoin="round" pointerEvents="none">
                  <rect x={x - 60} y={138} width={120} height={82} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                  {k === 0 && [-60, -28, 4, 36].map((d) => <rect key={d} x={x + d} y={120} width={24} height={18} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />)}
                  {k === 1 && <rect x={x - 60} y={118} width={120} height={20} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />}
                  {k === 2 && <path d={`M${x - 60},138 V108 H${x - 22} L${x - 28},138 Z M${x - 14},138 L${x - 8},104 H${x + 22} L${x + 18},138 Z M${x + 28},130 L${x + 34},96 L${x + 66},104 L${x + 60},134 Z`} fill="#e3a27b" stroke={RUST} strokeWidth={2} />}
                </g>
                <T x={x} y={188} size={24} bold>
                  {o.sym}
                </T>
                <T x={x} y={74} size={21} bold color={k === 1 ? TPAL.ok : TPAL.warn}>
                  {names[k]}
                </T>
                <T x={x} y={254} size={19} color={TPAL.muted}>
                  {k === 1 ? "se detiene" : "sigue oxidándose"}
                </T>
              </g>
            );
          })
        ) : (
          <>
            <Barras x={86} y={70} w={300} max={2.2} h={36} gap={68} size={23} rows={OXIDES.map((o, k) => [o.sym, ratio(o), "", k === 1 ? TPAL.ok : TPAL.warn] as const)} />
            <path d={`M${q(86 + 300 / 2.2)},58 V256`} stroke={TPAL.ink} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
            {OXIDES.map((o, k) => (
              <T key={o.sym} x={398} y={96 + k * 68} size={23} bold color={k === 1 ? TPAL.ok : TPAL.warn} anchor="start">
                {n(ratio(o))}
              </T>
            ))}
            <T x={86 + 300 / 2.2} y={280} size={20} bold>
              1: mismo volumen
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function PolymerScene({ beat }: { beat: number }) {
  const row = (y: number, cut: boolean) =>
    Array.from({ length: 12 }, (_, k) => {
      const x = 74 + k * 30 + (cut ? (k > 7 ? 16 : k > 3 ? 0 : -16) : 0);
      const link = k < 11 && !(cut && (k === 3 || k === 7));
      return (
        <g key={k}>
          {link && <path d={`M${x + 10},${y} h12`} stroke={TPAL.steelStroke} strokeWidth={3} />}
          <circle cx={x} cy={y} r={10} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
        </g>
      );
    });
  return (
    <Lienzo label={beat === 0 ? "La radiación ultravioleta rompe la cadena de un polímero" : "Un líquido parecido separa las cadenas e hincha el polímero"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">{row(94, false)}</g>
            <ForceArrow x1={170} y1={136} x2={176} y2={196} color={TPAL.accent} width={4} />
            <ForceArrow x1={290} y1={136} x2={296} y2={196} color={TPAL.accent} width={4} />
            <T x={233} y={174} size={21} bold color={TPAL.accent}>
              luz UV
            </T>
            <g pointerEvents="none">{row(218, true)}</g>
            <T x={240} y={62} size={21} bold>
              cadena larga: resistente
            </T>
            <T x={240} y={270} size={21} bold color={TPAL.warn}>
              trozos cortos: quebradizo
            </T>
          </>
        ) : (
          [0, 1].map((k) => {
            const x = 122 + k * 236;
            const w = k ? 86 : 62;
            return (
              <g key={k}>
                <g pointerEvents="none">
                  <rect x={x - w} y={150 - w} width={2 * w} height={2 * w} rx={12} fill={TPAL.steelStroke} fillOpacity={0.16} stroke={TPAL.steelStroke} strokeWidth={2.4} />
                  {[-1, 0, 1].map((r) => (
                    <path key={r} d={`M${x - w + 14},${150 + r * w * 0.62} q${w * 0.43 - 7},-18 ${w * 0.86 - 14},0 t${w * 0.86 - 14},0`} fill="none" stroke={TPAL.steelStroke} strokeWidth={4} strokeLinecap="round" />
                  ))}
                  {k > 0 && [-54, -18, 18, 54].flatMap((dx) => [-27, 27].map((dy) => <circle key={`${dx},${dy}`} cx={x + dx} cy={150 + dy} r={6} fill={TPAL.copperMid} />))}
                </g>
                <T x={x} y={44} size={21} bold color={k ? TPAL.copperDark : TPAL.ink}>
                  {k ? "con gasolina" : "caucho"}
                </T>
                <T x={x} y={272} size={20} color={TPAL.muted}>
                  {k ? "hinchado y blando" : "cadenas juntas"}
                </T>
              </g>
            );
          })
        )
      }
    </Lienzo>
  );
}

function WearScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos superficies en seco se tocan por las puntas; con aceite, no" : "Una burbuja crece y estalla junto a la pared"}>
      {() =>
        beat === 0
          ? [0, 1].map((k) => {
              const x = 14 + k * 236;
              const gap = k ? 20 : 0;
              return (
                <g key={k}>
                  <g strokeLinejoin="round" pointerEvents="none">
                    {k > 0 && <rect x={x} y={118} width={216} height={64} fill={TPAL.copperLight} />}
                    <path d={`M${x},${74 - gap / 2} H${x + 216} V${126 - gap / 2} l-18,14 l-18,-14 l-18,18 l-18,-18 l-18,12 l-18,-12 l-18,20 l-18,-20 l-18,14 l-18,-14 l-18,16 l-18,-16 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                    <path d={`M${x},${226 + gap / 2} H${x + 216} V${166 + gap / 2} l-18,-16 l-18,16 l-18,-20 l-18,20 l-18,-14 l-18,14 l-18,-19 l-18,19 l-18,-14 l-18,14 l-18,-18 l-18,18 Z`} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                  </g>
                  <T x={x + 108} y={46} size={22} bold color={k ? TPAL.ok : TPAL.warn}>
                    {k ? "con aceite" : "en seco"}
                  </T>
                  <T x={x + 108} y={266} size={20} color={TPAL.muted}>
                    {k ? "no se tocan" : "se arrancan puntas"}
                  </T>
                </g>
              );
            })
          : (
              [
                ["poca presión", 9],
                ["crece", 24],
                ["estalla", 0],
              ] as const
            ).map(([name, r], k) => {
              const x = 84 + k * 156;
              return (
                <g key={name}>
                  <g strokeLinejoin="round" pointerEvents="none">
                    <rect x={x - 66} y={74} width={132} height={104} fill={TPAL.waterSoft} />
                    <path d={k === 2 ? `M${x - 66},178 H${x - 18} L${x - 8},196 L${x + 4},190 L${x + 16},178 H${x + 66} V222 H${x - 66} Z` : `M${x - 66},178 H${x + 66} V222 H${x - 66} Z`} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.2} />
                    {r > 0 && <circle cx={x} cy={146} r={r} fill="#ffffff" stroke={TPAL.water} strokeWidth={2.6} />}
                    {k === 2 && <path d={`M${x},150 V186 M${x - 24},132 L${x - 10},146 M${x + 24},132 L${x + 10},146 M${x},118 V136`} stroke={TPAL.warn} strokeWidth={3.6} strokeLinecap="round" />}
                  </g>
                  <T x={x} y={256} size={21} bold color={k === 2 ? TPAL.warn : TPAL.ink}>
                    {name}
                  </T>
                </g>
              );
            })
      }
    </Lienzo>
  );
}

function PumpScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { speed, height, checked } = state;
  const ok = checkPump(state).ok;
  const p = left(state);
  const v = SPEED[speed];
  const h = HEIGHT[height];
  const WATER = 240;
  const k = 21;
  const y = WATER - h * k;
  const boils = checked && p < SAFE;
  return (
    <Lienzo label={`Bomba a ${h} m sobre el río y ${v.rpm} rpm`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Bomba junto al río" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d="M14,34 H118 V292 H14 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
            <rect x={119} y={WATER} width={115} height={52} fill={TPAL.water} fillOpacity={0.35} />
            <path d={`M119,${WATER} H234`} stroke={TPAL.water} strokeWidth={3} />
            <path d={`M119,${WATER - FLOOD * k} H234`} stroke={TPAL.water} strokeWidth={2.4} strokeDasharray="7 5" />
            <path d={`M164,${y} V${WATER + 34}`} stroke={TPAL.steelStroke} strokeWidth={14} />
            <path d={`M164,${y} V${WATER + 33}`} stroke={TPAL.waterSoft} strokeWidth={9} />
            <path d={`M118,${y + 24} H146 V${y + 14} H118 Z`} fill={TPAL.stoneDark} stroke={TPAL.stoneStroke} strokeWidth={1.8} />
            <circle cx={164} cy={y} r={22} fill={boils ? TPAL.warnSoft : TPAL.steelLight} stroke={boils ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.6} />
            {[0, 60, 120].map((a) => (
              <path key={a} d={`M${q(164 - 14 * Math.cos((a * Math.PI) / 180))},${q(y - 14 * Math.sin((a * Math.PI) / 180))} L${q(164 + 14 * Math.cos((a * Math.PI) / 180))},${q(y + 14 * Math.sin((a * Math.PI) / 180))}`} stroke={TPAL.steelStroke} strokeWidth={3.4} strokeLinecap="round" />
            ))}
            {boils && [[-9, 6], [8, 9], [-3, -11], [12, -5], [-14, -5]].map(([a, b]) => <circle key={a} cx={164 + a} cy={y + b} r={4} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.8} />)}
            <path d={`M224,${WATER} V${y} M218,${y} h12 M218,${WATER} h12`} stroke={TPAL.ink} strokeWidth={1.8} />
          </g>
          <T x={216} y={h > 2 ? (y + WATER) / 2 - 14 : y + 14} size={17} bold anchor="end">
            {`${h} m`}
          </T>
          <T x={66} y={WATER - FLOOD * k + 5} size={16} bold color={TPAL.water}>
            crecida
          </T>
          <T x={66} y={WATER + 5} size={16} bold color={TPAL.water}>
            río
          </T>
          <Mandos
            filas={[
              ["Altura sobre el río; m", "altura", HEIGHT.map(String), height, (i) => change({ height: i })],
              ["Velocidad; rpm", "velocidad", SPEED.map((s) => String(s.rpm)), speed, (i) => change({ speed: i })],
            ]}
            title="Bomba"
            rows={[
              ["Caudal: 30 m³/h o más", checked ? String(v.flow) : "sin probar", mark(checked, v.flow >= NEED)],
              ["En el rodete: 3 m o más", checked ? `${p} m`.replace("-", "−") : "sin probar", mark(checked, p >= SAFE)],
              ["Por encima de la crecida", checked ? (h >= FLOOD ? "sí" : "no") : "sin probar", mark(checked, h >= FLOOD)],
            ]}
            badge={checked ? (ok ? "bomba en marcha" : "bomba averiada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "oxidación seca",
    title: "Un óxido que protege",
    say: "El aluminio se oxida enseguida, y precisamente por eso dura tanto.",
    doubt: ["¿De dónde salen las letras?", "M es la masa molar, d la densidad y n los átomos de metal que hay en cada fórmula del óxido. En la alúmina son dos."],
    steps: [
      <p key="a">Un metal también se oxida al aire, sin agua. Que la <strong>capa de óxido</strong> proteja depende del volumen que ocupa.</p>,
      <div key="b">
        <p>Se compara el volumen del óxido con el del <strong>metal</strong> que lo forma. Si es algo mayor que 1, lo cubre sin romperse.</p>
        <Formula tex="R=\frac{M_{\text{óx}}\;d_{\text{met}}}{n\,M_{\text{met}}\;d_{\text{óx}}}" />
      </div>,
    ],
    scene: (beat) => <OxideScene beat={beat} />,
  },
  {
    eyebrow: "degradación de polímeros",
    title: "Los plásticos envejecen",
    say: "No es corrosión: no hay ánodo ni cátodo. Se rompen o se separan las cadenas.",
    doubt: ["¿Cuáles aguantan mejor?", "Los fluorocarbonos, como el teflón. Sus enlaces entre carbono y flúor resisten bien el calor y la intemperie."],
    steps: [
      <p key="a">La luz <strong>ultravioleta</strong>, el calor y el ozono rompen las cadenas. El plástico pierde resistencia y se vuelve quebradizo.</p>,
      <p key="b">En el <strong>hinchamiento</strong>, un líquido parecido al polímero se mete entre las cadenas y las separa, como la gasolina en el caucho.</p>,
    ],
    scene: (beat) => <PolymerScene beat={beat} />,
  },
  {
    eyebrow: "desgaste y cavitación",
    title: "Perder material sin oxidarse",
    say: "Un líquido también puede arrancar metal, si forma burbujas.",
    steps: [
      <p key="a">El <strong>desgaste</strong> arranca material al rozar. Se reduce con menos carga, superficies lisas, durezas parecidas y lubricante.</p>,
      <div key="b">
        <p>En la <strong>cavitación</strong>, el agua forma burbujas donde hay poca presión. Cuando la presión sube, estallan y golpean la pared.</p>
        <Note tone="purple">Ocurre en hélices, turbinas y bombas.</Note>
      </div>,
    ],
    scene: (beat) => <WearScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "colocar una bomba",
  title: "Una bomba sin burbujas",
  say: "Subir el agua gasta presión. Hacer girar deprisa el rodete, también.",
  pista: "Resta a 10 la altura y lo que se pierde en el rodete. Tienen que quedar 3 m o más.",
  lead: <>Coloca la bomba para sacar 30&nbsp;m³/h del río sin que haya cavitación. Una crecida puede subir el agua 2&nbsp;m.</>,
  hint: "La atmósfera empuja como 10 m de agua. En el rodete se pierden 1 m a 1000 rpm, 2 m a 1500 rpm y 7 m a 3000 rpm.",
  action: "Arrancar la bomba",
  scene: (state, change) => <PumpScene state={state} change={change} />,
};

export default function L39Desgaste() {
  return <Leccion2 id="tec2b-39" title="Oxidación, degradación y desgaste" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { speed: 3, height: 4 })} check={checkPump} hojas={HOJAS} reto={RETO} />;
}
