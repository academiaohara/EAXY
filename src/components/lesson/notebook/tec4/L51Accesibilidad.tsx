"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { Persona } from "./sostenible";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 6. Accesibilidad y diseño universal. */

export const FLIGHTS = [1, 2] as const;
/** Largo de cada tramo y del rellano, en metros. */
export const LENGTHS = [2, 2.5, 3] as const;
export const LANDINGS = [0.8, 1.2, 1.5] as const;
export const INKS = [
  { name: "amarillo", hex: "#facc15" },
  { name: "gris claro", hex: "#9ca3af" },
  { name: "azul oscuro", hex: "#1e3a8a" },
] as const;
export const RISE = 0.36;
export const YARD = 4;
export const MAX_SLOPE = 8;
export const MIN_LANDING = 1.2;
export const MIN_CONTRAST = 4.5;
export type Entry = { flights: number; length: number; landing: number; ink: number };

/** Luminancia relativa de un color sRGB, según WCAG. */
export const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Contraste entre dos colores: de 1 a 21. */
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
export const slopeOf = (s: Entry) => (RISE / (FLIGHTS[s.flights] * LENGTHS[s.length])) * 100;
export const spaceOf = (s: Entry) => LENGTHS[s.length] + LANDINGS[s.landing];
export const signOf = (s: Entry) => contrast(INKS[s.ink].hex, "#ffffff");

export function checkEntry(s: Entry) {
  const slope = slopeOf(s);
  if (slope > MAX_SLOPE) return { ok: false, message: `La rampa sube un ${n(slope, 1)}\u00a0% y el máximo es el ${MAX_SLOPE}. ${s.flights === 0 ? "En el patio no cabe una rampa recta más larga, pero puede dar la vuelta." : "Alarga los tramos."}` };
  if (LANDINGS[s.landing] < MIN_LANDING) return { ok: false, message: `Una silla de ruedas no puede girar en un rellano de ${n(LANDINGS[s.landing])}\u00a0m. Necesita ${n(MIN_LANDING)}.` };
  if (spaceOf(s) > YARD) return { ok: false, message: `La rampa ocupa ${n(spaceOf(s))}\u00a0m y el patio mide ${YARD}. Acorta los tramos sin pasarte de pendiente.` };
  if (signOf(s) < MIN_CONTRAST) return { ok: false, message: `La rampa está bien, pero el cartel tiene un contraste de ${n(signOf(s), 1)}. Con poca luz o con baja visión no se lee.` };
  return { ok: true, message: `Sube un ${n(slope, 1)}\u00a0%, ocupa ${n(spaceOf(s))}\u00a0m y el cartel se lee con un contraste de ${n(signOf(s), 1)}. Se entra por la misma puerta que todos.` };
}

const INITIAL: Entry = { flights: 0, length: 0, landing: 0, ink: 0 };
const read = (s: Partial<Entry>): Entry => ({ flights: index(s.flights, 2, 0), length: index(s.length, 3, 0), landing: index(s.landing, 3, 0), ink: index(s.ink, 3, 0) });

/** Silla de ruedas de perfil; (x, y) es el punto de apoyo de la rueda grande. */
function Silla({ x, y, color = TPAL.blueprint }: { x: number; y: number; color?: string }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={0} cy={-12} r={11} strokeWidth={2.6} />
      <circle cx={20} cy={-4} r={3.5} strokeWidth={2.2} />
      <path d="M-5,-38 V-20 H14 L20,-8" strokeWidth={3.4} />
      <circle cx={-1} cy={-48} r={6.5} fill={color} stroke="none" />
    </g>
  );
}

function UsersScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un escalón deja fuera a quien va en silla" : "Una rampa sirve a una silla, un carrito y una maleta"}>
      {() => (
        <>
          <path d={beat === 0 ? "M20,230 H270 V176 H460" : "M20,230 H60 L330,176 H460"} fill="none" stroke={TPAL.stoneStroke} strokeWidth={4} strokeLinejoin="round" />
          <rect x={390} y={78} width={52} height={96} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.4} />
          <circle cx={432} cy={130} r={3.5} fill={TPAL.ink} />
          {beat === 0 ? (
            <g>
              <Silla x={214} y={228} />
              <Persona x={340} y={174} k={1.2} color={TPAL.steelDark} />
              <T x={214} y={154} size={18} bold color={TPAL.warn}>
                no puede entrar
              </T>
            </g>
          ) : (
            <g>
              <Silla x={120} y={216} />
              <Persona x={218} y={197} k={1.1} color={TPAL.accent} />
              <path d="M234,196 v-22 h16 v18 M238,174 l-6,-16" fill="none" stroke={TPAL.accent} strokeWidth={3} strokeLinejoin="round" />
              <Persona x={330} y={175} k={1.1} color={TPAL.ok} />
              <T x={240} y={272} size={18} bold color={TPAL.ok}>
                la misma entrada para todos
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SlopeScene({ beat }: { beat: number }) {
  const long = beat >= 1;
  const [len, w, rise] = long ? ["7,5 m", 345, "45 cm"] : ["4 m", 184, "30 cm"];
  const h = long ? 68 : 45;
  return (
    <Lienzo label={long ? "45 centímetros de altura al 6 por ciento piden 7,5 metros" : "30 centímetros en 4 metros son un 7,5 por ciento"}>
      {() => (
        <>
          <path d={`M30,200 H${30 + w} V${200 - h} Z`} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2.4} strokeLinejoin="round" />
          <path d={`M30,222 H${30 + w} M30,216 v12 M${30 + w},216 v12`} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={30 + w / 2} y={246} size={19} bold color={TPAL.blueprint}>
            {len}
          </T>
          <T x={42 + w} y={206 - h / 2} size={18} bold anchor="start" color={TPAL.accent}>
            {rise}
          </T>
          <T x={30 + w / 2 - 20} y={182 - h / 2 - 12} size={21} bold color={TPAL.warn}>
            {long ? "6 %" : "7,5 %"}
          </T>
          <T x={240} y={290} size={15} color={TPAL.muted}>
            alturas ampliadas
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ContrastScene({ beat }: { beat: number }) {
  const cards = [
    { ink: "#9ca3af", name: "gris claro" },
    { ink: "#1e3a8a", name: "azul oscuro" },
  ].slice(0, beat + 1);
  return (
    <Lienzo label={beat === 0 ? "Texto gris claro sobre blanco, difícil de leer" : "Texto azul oscuro sobre blanco, fácil de leer"}>
      {() => (
        <>
          {cards.map((c, k) => {
            const v = contrast(c.ink, "#ffffff");
            return (
              <g key={c.ink}>
                <rect x={60} y={34 + k * 124} width={220} height={84} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} />
                <T x={170} y={87 + k * 124} size={32} bold color={c.ink}>
                  Biblioteca
                </T>
                <T x={370} y={70 + k * 124} size={17} color={TPAL.muted}>
                  {c.name}
                </T>
                <T x={370} y={98 + k * 124} size={22} bold color={v < MIN_CONTRAST ? TPAL.warn : TPAL.ok}>
                  {n(v, 1)}
                </T>
              </g>
            );
          })}
          <T x={240} y={292} size={16} color={TPAL.muted}>
            contraste con el fondo blanco
          </T>
        </>
      )}
    </Lienzo>
  );
}

function EntryScene({ state: s, tested, onChange }: { state: Entry; tested: boolean; onChange: (s: Entry) => void }) {
  const res = checkEntry(s);
  const m = 40;
  const L = LENGTHS[s.length] * m;
  const D = LANDINGS[s.landing] * m;
  const x0 = 54;
  const base = 206;
  const up = 40;
  const two = s.flights === 1;
  const end = x0 + L + D;
  const yard = x0 + YARD * m;
  const color = !tested ? TPAL.stoneStroke : res.ok ? TPAL.ok : TPAL.warn;
  return (
    <Lienzo label={`Rampa de ${FLIGHTS[s.flights]} tramos de ${n(LENGTHS[s.length])} metros, rellano de ${n(LANDINGS[s.landing])} y cartel ${INKS[s.ink].name}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Entrada de una biblioteca" />
          <rect x={26} y={32} width={128} height={38} rx={5} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={90} y={59} size={22} bold color={INKS[s.ink].hex}>
            Biblioteca
          </T>
          <rect x={14} y={base - up} width={40} height={up} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
          <rect x={16} y={base - up - 74} width={34} height={74} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
          <circle cx={44} cy={base - up - 34} r={2.4} fill={TPAL.ink} />
          {two ? (
            <g>
              <path d={`M${x0},${base - up} L${q(x0 + L)},${base - up / 2} H${q(end)} V${base} H${x0} Z`} fill={TPAL.stoneMid} stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
              <path d={`M${x0},${base} L${q(x0 + L)},${base - up / 2} H${q(end)} V${base} Z`} fill={TPAL.stoneLight} stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
            </g>
          ) : (
            <path d={`M${x0},${base} V${base - up} H${q(x0 + D)} L${q(end)},${base} Z`} fill={TPAL.stoneLight} stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
          )}
          <path d={`M8,${base} H244`} stroke={TPAL.stoneStroke} strokeWidth={3} />
          <path d={`M${yard},${base - 84} V${base + 6}`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="5 4" />
          <T x={yard} y={base - 92} size={12.5} bold color={TPAL.accent}>
            fin del patio
          </T>
          <path d={`M${x0},${base + 14} H${q(end)} M${x0},${base + 9} v10 M${q(end)},${base + 9} v10`} stroke={TPAL.blueprint} strokeWidth={1.8} />
          <T x={(x0 + end) / 2} y={base + 32} size={13.5} bold color={TPAL.blueprint}>
            {`${n(spaceOf(s))} m`}
          </T>
          <T x={125} y={262} size={12.5} color={TPAL.muted}>
            sube 36 cm; altura ampliada
          </T>
          {tested && <Badge x={125} y={290} text={res.ok ? "entrada accesible" : slopeOf(s) > MAX_SLOPE ? "demasiada pendiente" : LANDINGS[s.landing] < MIN_LANDING ? "la silla no gira" : spaceOf(s) > YARD ? "no cabe" : "el cartel no se lee"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Rampa" options={["un tramo", "ida y vuelta"]} active={s.flights} name="rampa" onPick={(flights) => onChange({ ...s, flights })} />
          <Fila y={68} title="Largo de cada tramo" options={LENGTHS.map((v) => `${n(v)} m`)} active={s.length} name="tramo" onPick={(length) => onChange({ ...s, length })} />
          <Fila y={116} title="Rellano" options={LANDINGS.map((v) => `${n(v)} m`)} active={s.landing} name="rellano" onPick={(landing) => onChange({ ...s, landing })} />
          <Fila y={164} title="Letras del cartel" options={INKS.map((v) => v.name)} active={s.ink} name="letras" onPick={(ink) => onChange({ ...s, ink })} />
          <SpecRow x={256} y={204} w={208} label="pendiente ≤ 8 %" value={tested ? `${n(slopeOf(s), 1)} %` : "sin probar"} status={mark(tested, slopeOf(s) <= MAX_SLOPE)} />
          <SpecRow x={256} y={230} w={208} label="rellano ≥ 1,2 m" value={`${n(LANDINGS[s.landing])} m`} status={mark(tested, LANDINGS[s.landing] >= MIN_LANDING)} />
          <SpecRow x={256} y={256} w={208} label="cabe en 4 m" value={`${n(spaceOf(s))} m`} status={mark(tested, spaceOf(s) <= YARD)} />
          <SpecRow x={256} y={282} w={208} label="contraste ≥ 4,5" value={tested ? n(signOf(s), 1) : "sin probar"} status={mark(tested, signOf(s) >= MIN_CONTRAST)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L51Accesibilidad() {
  return (
    <Leccion
      id="tec4-51"
      title="Accesibilidad y diseño universal"
      teoria={[
        {
          eyebrow: "diseño universal",
          title: "Una entrada para todos",
          tutor: { say: ["Si hace falta una puerta aparte, el diseño no es universal."], doubts: [{ id: "temporal", label: "¿A quién ayuda?", message: "A quien tiene una discapacidad y también a quien lleva muletas unas semanas, un carrito o las manos ocupadas." }] },
          scene: (beat) => <UsersScene beat={beat} />,
          steps: [
            <p key="a">Un lugar es <strong>accesible</strong> si cualquier persona puede usarlo. Aquí el problema no es la silla, es el escalón.</p>,
            <p key="b">El <strong>diseño universal</strong> lo tiene en cuenta desde el principio. Una rampa sirve a quien va en silla, con un carrito o con una maleta.</p>,
          ],
        },
        {
          eyebrow: "rampas",
          title: "La pendiente se calcula",
          tutor: { say: ["Pon las dos medidas en la misma unidad antes de dividir."] },
          scene: (beat) => <SlopeScene beat={beat} />,
          steps: [
            <div key="a">
              <p>La <strong>pendiente</strong> es la altura entre la longitud horizontal. Esta rampa sube 30&nbsp;cm en 4&nbsp;m:</p>
              <Formula tex={String.raw`\frac{0{,}3}{4} = 7{,}5\ \%`} />
            </div>,
            <div key="b">
              <p>Si se conoce la pendiente, se busca la longitud. Para subir 45&nbsp;cm al 6&nbsp;%:</p>
              <Formula tex={String.raw`\frac{0{,}45}{0{,}06} = 7{,}5\ \text{m}`} />
            </div>,
          ],
        },
        {
          eyebrow: "accesibilidad digital",
          title: "Que se pueda leer",
          tutor: { say: ["Prueba a mirar la pantalla a pleno sol: el contraste se nota enseguida."], doubts: [{ id: "mas", label: "¿Qué más necesita una web?", message: "Textos que describan las imágenes, subtítulos en los vídeos y poder usarla solo con el teclado." }] },
          scene: (beat) => <ContrastScene beat={beat} />,
          steps: [
            <p key="a">El <strong>contraste</strong> compara la luz de la letra con la del fondo. Va de 1, cuando son iguales, a 21, negro sobre blanco. Este gris se queda en 2,5.</p>,
            <div key="b">
              <p>Las pautas de accesibilidad web, las <strong>WCAG</strong>, piden 4,5 o más en un texto normal.</p>
              <Note tone="blue">El color solo no basta: un aviso rojo necesita también un símbolo o una palabra.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una biblioteca",
        title: "Abre la biblioteca a todos",
        lead: <>La puerta está a 36&nbsp;cm del suelo y el patio mide 4&nbsp;m. Diseña una rampa del 8&nbsp;% como máximo y un cartel que se lea.</>,
        hint: "Elige la forma y las medidas de la rampa y el color de las letras. La silla necesita 1,2 m de rellano; el de la puerta ya está hecho.",
        action: "Probar la entrada",
        initial: INITIAL,
        read,
        check: checkEntry,
        scene: (s, tested, onChange) => <EntryScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Calcula primero cuántos metros de rampa hacen falta en total."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para subir 0,36 m al 8 % hacen falta 4,5 m de rampa. No caben en línea recta, pero sí en dos tramos." }] },
      }}
    />
  );
}
