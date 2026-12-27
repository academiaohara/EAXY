"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { u } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 4. Impresión 3D: caudal, material y orientación. */

export const LAYERS = [0.1, 0.2, 0.3] as const;
export const RATES = [40, 80, 150] as const;
export const FILLS = [20, 50, 100] as const;
export const POSES = ["tumbado", "de pie"] as const;
/** Pieza de 30 cm³ con un 35 % de paredes; línea de 0,4 mm; PLA de 1,24 g/cm³; la boquilla deposita el 60 % del tiempo. */
const VOLUME = 30_000;
const WALLS = 0.35;
const LINE = 0.4;
const DENSITY = 0.00124;
const USEFUL = 0.6;
export const MAX_FLOW = 10;
export const MAX_MIN = 90;
export const SPOOL = 30;
export const LOAD = 300;
export type Print = { layer: number; rate: number; fill: number; pose: number };

const part = (p: Print) => WALLS + ((1 - WALLS) * FILLS[p.fill]) / 100;
export const flowOf = (p: Print) => LINE * LAYERS[p.layer] * RATES[p.rate];
export const minutesOf = (p: Print) => (VOLUME * part(p)) / (flowOf(p) * USEFUL) / 60;
export const gramsOf = (p: Print) => VOLUME * part(p) * DENSITY;
/** Aguante orientativo: 500 N macizo; de pie, las capas se separan con el 40 %. */
export const strengthOf = (p: Print) => 500 * part(p) * (p.pose === 0 ? 1 : 0.4);

export function checkPrint(p: Print) {
  const flow = flowOf(p);
  if (flow > MAX_FLOW + 1e-9) return { ok: false, message: `Pides ${u(flow, "mm³/s", 1)} y la boquilla funde ${MAX_FLOW}. El plástico sale a medias y quedan huecos.` };
  if (gramsOf(p) > SPOOL) return { ok: false, message: `Hacen falta ${u(gramsOf(p), "g", 0)} y en la bobina quedan ${SPOOL}. La impresión se corta antes de acabar.` };
  if (strengthOf(p) < LOAD) return { ok: false, message: p.pose === 1 ? `Se parte con ${u(strengthOf(p), "N", 0)}: el tirón separa las capas. Cambia la posición de la pieza.` : `Se parte con ${u(strengthOf(p), "N", 0)}. Las capas están bien puestas, pero dentro hay poco plástico.` };
  if (minutesOf(p) > MAX_MIN) return { ok: false, message: `Aguanta, pero tarda ${u(minutesOf(p), "min", 0)} y hay ${MAX_MIN}. La boquilla puede dar más caudal.` };
  return { ok: true, message: `El eslabón aguanta ${u(strengthOf(p), "N", 0)}, gasta ${u(gramsOf(p), "g", 0)} y sale en ${u(minutesOf(p), "min", 0)}.` };
}

function FlowScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const x = 130 + ((t * 40) % 200);
  return (
    <Lienzo label={beat === 0 ? "La boquilla deja una línea de 0,4 por 0,2 milímetros" : "Si se pide más caudal del que funde, quedan huecos"}>
      {() => (
        <>
          <path d={`M${q(x - 26)},52 H${q(x + 26)} V92 L${q(x + 9)},120 H${q(x - 9)} L${q(x - 26)},92 Z`} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M80,132 H${q(x)}`} stroke={beat ? TPAL.warn : TPAL.blueprint} strokeWidth={22} strokeDasharray={beat ? "22 9" : undefined} />
          <path d="M60,154 H420" stroke={TPAL.steelStroke} strokeWidth={22} />
          <T x={240} y={204} size={18} bold color={beat ? TPAL.warn : TPAL.blueprint}>
            {beat ? "demasiado deprisa; quedan huecos" : "50 mm cada segundo"}
          </T>
          <rect x={78} y={234} width={32} height={16} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={128} y={248} size={17} anchor="start" color={TPAL.muted}>
            línea de 0,4 mm de ancho y 0,2 de alto
          </T>
        </>
      )}
    </Lienzo>
  );
}

function LayersScene({ beat }: { beat: number }) {
  const cols = [
    { x: 125, stand: true, name: "de pie", sub: "se abre entre capas", c: TPAL.warn },
    { x: 355, stand: false, name: "tumbada", sub: "tira a lo largo", c: TPAL.ok },
  ];
  return (
    <Lienzo label={beat === 0 ? "Impresa de pie, el tirón separa las capas" : "Impresa tumbada, el tirón va a lo largo de las capas"}>
      {() => (
        <>
          {cols.slice(0, beat + 1).map((c) => (
            <g key={c.name}>
              <rect x={c.x - 28} y={78} width={56} height={136} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
              {c.stand
                ? Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${c.x - 28},${92 + k * 13.6} h56`} stroke={k === 4 ? TPAL.warn : TPAL.blueprint} strokeWidth={k === 4 ? 5 : 1.4} />)
                : Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${q(c.x - 28 + (k + 1) * 9.3)},78 v136`} stroke={TPAL.blueprint} strokeWidth={1.4} />)}
              <Flecha x1={c.x} y1={70} x2={c.x} y2={36} color={TPAL.ink} width={3} head={8} />
              <Flecha x1={c.x} y1={222} x2={c.x} y2={252} color={TPAL.ink} width={3} head={8} />
              <T x={c.x} y={280} size={18} bold color={c.c}>
                {c.name}
              </T>
              <T x={c.x} y={304} size={16} color={TPAL.muted}>
                {c.sub}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function FaultScene({ beat }: { beat: number }) {
  const rows = [
    { name: "hilos", fix: "menos temperatura" },
    { name: "esquinas levantadas", fix: "cama caliente y limpia" },
    { name: "huecos", fix: "menos velocidad" },
  ];
  return (
    <Lienzo label={`Fallos de impresión: ${rows.slice(0, beat + 1).map((r) => r.name).join(", ")}`}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => {
            const y = 82 + k * 96;
            return (
              <g key={r.name}>
                <path d={`M40,${y} H190`} stroke={TPAL.steelStroke} strokeWidth={6} />
                {k === 0 && (
                  <g>
                    <rect x={56} y={y - 47} width={30} height={44} fill={TPAL.blueprint} fillOpacity={0.7} />
                    <rect x={144} y={y - 47} width={30} height={44} fill={TPAL.blueprint} fillOpacity={0.7} />
                    <path d={`M86,${y - 42} Q115,${y - 30} 144,${y - 40} M86,${y - 30} Q115,${y - 16} 144,${y - 28} M86,${y - 18} Q115,${y - 6} 144,${y - 16}`} fill="none" stroke={TPAL.warn} strokeWidth={1.8} />
                  </g>
                )}
                {k === 1 && <path d={`M54,${y - 42} Q115,${y - 24} 176,${y - 42} L178,${y - 18} Q115,${y + 7} 52,${y - 18} Z`} fill={TPAL.blueprint} fillOpacity={0.7} stroke={TPAL.warn} strokeWidth={1.8} />}
                {k === 2 && [0, 1, 2, 3].map((r2) => <path key={r2} d={`M56,${y - 9 - r2 * 11} H176`} stroke={TPAL.blueprint} strokeOpacity={0.7} strokeWidth={9} strokeDasharray={r2 % 2 ? "24 8 40 6" : "44 7 18 9"} />)}
                <T x={216} y={y - 28} size={18} bold anchor="start" color={TPAL.warn}>
                  {r.name}
                </T>
                <T x={216} y={y - 4} size={17} anchor="start" color={TPAL.ok}>
                  {r.fix}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function PrintScene({ p, tested, onChange }: { p: Print; tested: boolean; onChange: (p: Print) => void }) {
  const res = checkPrint(p);
  const flow = flowOf(p) <= MAX_FLOW + 1e-9;
  const enough = gramsOf(p) <= SPOOL;
  const strong = strengthOf(p) >= LOAD;
  const flat = p.pose === 0;
  const w = flat ? 150 : 56;
  const h = flat ? 48 : 130;
  const x = 118 - w / 2;
  const y = 214 - h;
  const lines = Math.round(h / (LAYERS[p.layer] * 40));
  const gap = [16, 9, 4][p.fill];
  const broken = tested && flow && enough && !strong;
  return (
    <Lienzo label={`Eslabón ${POSES[p.pose]} con capas de ${n(LAYERS[p.layer])} milímetros y relleno del ${FILLS[p.fill]} por ciento`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Eslabón de un toldo" />
          <path d="M22,218 V44 H214 V218" fill="none" stroke={TPAL.steelDark} strokeWidth={7} />
          <rect x={16} y={214} width={204} height={9} fill={TPAL.steelStroke} />
          <path d="M106,44 H130 V56 L122,66 H114 L106,56 Z" fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={1.6} />
          <rect x={x} y={y} width={w} height={h} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
          {Array.from({ length: Math.max(0, lines - 1) }, (_, k) => (
            <path key={k} d={`M${x},${q(y + ((k + 1) * h) / lines)} h${w}`} stroke={TPAL.blueprint} strokeOpacity={0.45} strokeWidth={1} />
          ))}
          {Array.from({ length: Math.floor((w - 14) / gap) }, (_, k) => (
            <path key={k} d={`M${q(x + 9 + k * gap)},${y + 5} v${h - 10}`} stroke={TPAL.copperMid} strokeOpacity={0.7} strokeWidth={1.4} />
          ))}
          {broken && <path d={flat ? `M118,${y - 5} l-7,16 l13,14 l-12,14 l7,15` : `M${x - 6},${y + 62} l18,-6 l16,9 l18,-8 l18,7`} fill="none" stroke={TPAL.warn} strokeWidth={4.5} strokeLinejoin="round" />}
          <T x={118} y={246} size={13} bold color={TPAL.muted}>
            {flat ? "el tirón va a lo largo de las capas" : "el tirón separa las capas"}
          </T>
          <T x={118} y={265} size={12.5} color={TPAL.muted}>
            {`bobina; quedan ${SPOOL} g`}
          </T>
          {tested && <Badge x={118} y={291} text={res.ok ? "eslabón montado" : !flow ? "salen huecos" : !enough ? "falta plástico" : !strong ? "se parte" : "llega tarde"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Altura de capa; milímetros" options={LAYERS.map((v) => n(v))} active={p.layer} name="capa" onPick={(layer) => onChange({ ...p, layer })} />
          <Fila y={64} title="Velocidad; milímetros por segundo" options={RATES.map(String)} active={p.rate} name="velocidad" onPick={(rate) => onChange({ ...p, rate })} />
          <Fila y={108} title="Relleno" options={FILLS.map((v) => `${v} %`)} active={p.fill} name="relleno" onPick={(fill) => onChange({ ...p, fill })} />
          <Fila y={152} title="Posición al imprimir" options={POSES} active={p.pose} name="posición" onPick={(pose) => onChange({ ...p, pose })} />
          <SpecRow x={256} y={194} w={208} label={`caudal ≤ ${MAX_FLOW} mm³/s`} value={tested ? n(flowOf(p), 1) : "sin probar"} status={mark(tested, flow)} />
          <SpecRow x={256} y={221} w={208} label={`plástico ≤ ${SPOOL} g`} value={tested ? `${n(gramsOf(p), 0)} g` : "sin probar"} status={mark(tested, enough)} />
          <SpecRow x={256} y={248} w={208} label={`aguanta ≥ ${LOAD} N`} value={tested ? `${n(strengthOf(p), 0)} N` : "sin probar"} status={mark(tested, strong)} />
          <SpecRow x={256} y={275} w={208} label={`tiempo ≤ ${MAX_MIN} min`} value={tested ? `${n(minutesOf(p), 0)} min` : "sin probar"} status={mark(tested, minutesOf(p) <= MAX_MIN)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L56Parametros() {
  return (
    <Leccion<Print>
      id="tec4-56"
      title="Ajustar una impresión 3D"
      teoria={[
        {
          eyebrow: "caudal",
          title: "Cuánto plástico sale",
          steps: [
            <div key="a">
              <p>El <strong>caudal</strong> es el plástico que sale cada segundo: ancho de línea, altura de capa y velocidad.</p>
              <Formula tex={String.raw`0{,}4 \cdot 0{,}2 \cdot 50 = 4\ \text{mm}^3/\text{s}`} />
            </div>,
            <p key="b">Cada boquilla tiene un tope. Si se le pide más, el plástico no se funde a tiempo y aparecen <strong>huecos</strong>.</p>,
          ],
          scene: (beat) => <FlowScene beat={beat} />,
          tutor: { say: ["Capa gruesa y mucha velocidad, a la vez, suelen pasar del tope."] },
        },
        {
          eyebrow: "orientación",
          title: "Las capas son el punto débil",
          steps: [
            <p key="a">Las capas se pegan unas a otras, pero esa unión es más débil que el plástico. Si se tira de una pieza impresa de pie, se abre.</p>,
            <p key="b">Tumbada, el tirón va <strong>a lo largo de las capas</strong> y aguanta más con el mismo material.</p>,
          ],
          scene: (beat) => <LayersScene beat={beat} />,
          tutor: { say: ["Antes de colocar la pieza, piensa por dónde van a tirar de ella."] },
        },
        {
          eyebrow: "fallos",
          title: "Leer una pieza mal hecha",
          steps: [
            <p key="a"><strong>Hilos</strong>: el plástico gotea al saltar de un sitio a otro. Se baja la temperatura.</p>,
            <p key="b"><strong>Esquinas levantadas</strong>: el plástico encoge al enfriarse y se despega de la cama.</p>,
            <div key="c">
              <p><strong>Huecos</strong>: sale menos plástico del que hace falta. La boquilla está atascada, fría o va muy deprisa.</p>
              <Note tone="red">La boquilla ronda los 200&nbsp;°C. Espera a que se enfríe.</Note>
            </div>,
          ],
          scene: (beat) => <FaultScene beat={beat} />,
          tutor: { say: ["Cambia un ajuste cada vez. Así sabrás cuál lo ha arreglado."] },
        },
      ]}
      reto={{
        eyebrow: "un repuesto urgente",
        title: "Imprime un eslabón de toldo",
        lead: <>El eslabón debe aguantar un tirón de {LOAD}&nbsp;N y estar listo en {MAX_MIN}&nbsp;minutos. En la bobina quedan {SPOOL}&nbsp;g.</>,
        hint: "Elige los cuatro ajustes. La boquilla funde 10\u00a0mm³ cada segundo como máximo y la línea mide 0,4\u00a0mm de ancho.",
        action: "Imprimir y tirar",
        initial: { layer: 2, rate: 2, fill: 0, pose: 1 },
        read: (s) => ({ layer: index(s.layer, 3, 2), rate: index(s.rate, 3, 2), fill: index(s.fill, 3, 0), pose: index(s.pose, 2, 1) }),
        check: checkPrint,
        scene: (s, tested, onChange) => <PrintScene p={s} tested={tested} onChange={(v) => onChange({ ...s, ...v })} />,
        tutor: { say: ["Calcula el caudal antes de imprimir: ancho por alto por velocidad."], doubts: [{ id: "pista", label: "Dame una pista", message: "Coloca primero la pieza de modo que el tirón no separe las capas. Después busca el relleno que cabe en la bobina." }] },
      }}
    />
  );
}
