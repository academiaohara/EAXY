"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { Caja } from "./control";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 5. Impacto social y ambiental de la tecnología. */

export const COLS = 8;
export const ROWS = 6;
/** Lado de una casilla, en metros. */
export const CELL = 200;
export const HOUSES: readonly (readonly [number, number])[] = [[1, 4], [2, 5], [7, 5]];
export const NEST = [5, 0] as const;
/** Punto donde se conecta a la red, junto al pueblo. */
export const PLUG = [1, 4] as const;
/** Potencia sonora (dB) y energía anual en MWh por cada (m/s)³ de viento. */
export const MODELS = [
  { name: "pequeño", sound: 99, k: 3 },
  { name: "grande", sound: 105, k: 11 },
] as const;
export const NEED = 4000;
export const MAX_DB = 40;
export const MIN_NEST = 500;
export const MAX_LINE = 700;
export type Site = { cell: number; model: number };
const at = (cell: number): [number, number] => [cell % COLS, Math.floor(cell / COLS)];
const far = (a: readonly [number, number], b: readonly [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]) * CELL;
/** Viento medio en m/s: máximo en la loma y menor al alejarse. */
export const windAt = (cell: number) => {
  const [c, r] = at(cell);
  return 5 + 3.5 * Math.exp(-((c - 4) ** 2 + (r - 2) ** 2) / 5);
};
/** Nivel sonoro al aire libre: Lw − 11 − 20 · log d. */
export const noiseAt = (sound: number, d: number) => sound - 11 - 20 * Math.log10(Math.max(d, 20));
export function measure(s: Site) {
  const p = at(s.cell);
  const m = MODELS[s.model];
  return { energy: m.k * windAt(s.cell) ** 3, noise: noiseAt(m.sound, Math.min(...HOUSES.map((h) => far(p, h)))), nest: far(p, NEST), line: far(p, PLUG) };
}
export const nameOf = (cell: number) => `${"ABCDEFGH"[cell % COLS]}${Math.floor(cell / COLS) + 1}`;
export const taken = (cell: number) => [...HOUSES, NEST].some(([c, r]) => c === cell % COLS && r === Math.floor(cell / COLS));

export function checkSite(s: Site) {
  const m = measure(s);
  if (m.energy < NEED) return { ok: false, message: s.model === 0 && MODELS[1].k * windAt(s.cell) ** 3 >= NEED ? `Hay buen viento, pero este modelo da ${n(m.energy, 0)}\u00a0MWh al año. El pueblo gasta ${NEED}.` : `Aquí el viento medio es de ${n(windAt(s.cell), 1)}\u00a0m/s y salen ${n(m.energy, 0)}\u00a0MWh al año. El pueblo gasta ${NEED}: busca la loma.` };
  if (m.noise > MAX_DB) return { ok: false, message: `En la casa más cercana se oirían ${n(m.noise, 1)}\u00a0dB y el límite es ${MAX_DB}. Sus vecinos cargarían con la molestia.` };
  if (m.nest < MIN_NEST) return { ok: false, message: `El nido de águilas queda a ${n(m.nest, 0)}\u00a0m y necesita ${MIN_NEST}. Las aspas serían un peligro.` };
  if (m.line > MAX_LINE) return { ok: false, message: `Hacen falta ${n(m.line, 0)}\u00a0m de línea eléctrica y solo hay permiso y dinero para ${MAX_LINE}.` };
  return { ok: true, message: `Da ${n(m.energy, 0)}\u00a0MWh al año, se oyen ${n(m.noise, 1)}\u00a0dB en la casa más cercana y el nido queda a ${n(m.nest, 0)}\u00a0m.` };
}

const START = 9;
const INITIAL: Site = { cell: START, model: 0 };
const read = (s: Partial<Site>): Site => {
  const cell = index(s.cell, COLS * ROWS, START);
  return { cell: taken(cell) ? START : cell, model: index(s.model, 2, 0) };
};

function EffectsScene({ beat }: { beat: number }) {
  const cols = [
    { t: "ambiental", good: "menos papel", bad: "minas y residuos", x: 84 },
    { t: "social", good: "llamar lejos", bad: "brecha digital", x: 240 },
    { t: "económico", good: "nuevos oficios", bad: "otros se pierden", x: 396 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Efectos positivos del móvil: ambiental, social y económico" : "Cada efecto positivo tiene otro negativo"}>
      {() => (
        <>
          <rect x={222} y={16} width={36} height={62} rx={6} fill={TPAL.ink} />
          <rect x={226} y={23} width={28} height={44} rx={2} fill="#93c5fd" />
          <path d="M84,112 V96 H396 V112 M240,80 V112" fill="none" stroke={TPAL.steelStroke} strokeWidth={2.2} />
          {cols.map((c) => (
            <g key={c.t}>
              <Caja x={c.x} y={134} w={126} h={40} size={17} text={c.t} />
              <T x={c.x} y={194} size={16} bold color={TPAL.ok}>
                {c.good}
              </T>
              {beat >= 1 && (
                <T x={c.x} y={234} size={16} bold color={TPAL.warn}>
                  {c.bad}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function PhoneScene({ beat }: { beat: number }) {
  const rows = [
    { t: "2 años", kg: 35, c: TPAL.warn },
    { t: "5 años", kg: 14, c: TPAL.ok },
  ].slice(0, beat + 1);
  return (
    <Lienzo label={beat === 0 ? "Un móvil que dura 2 años: 35 kilos al año" : "Si dura 5 años: 14 kilos al año"}>
      {() => (
        <>
          <Caja x={240} y={50} w={220} h={46} size={18} text="fabricarlo; 70 kg CO₂" color={TPAL.steelStroke} fill={TPAL.steelLight} />
          {rows.map((r, k) => (
            <g key={r.t}>
              <T x={110} y={140 + k * 74} size={19} bold anchor="end" color={r.c}>
                {r.t}
              </T>
              <rect x={124} y={114 + k * 74} width={r.kg * 6} height={40} rx={4} fill={r.c} fillOpacity={0.75} />
              <T x={136 + r.kg * 6} y={141 + k * 74} size={18} bold anchor="start" color={r.c}>
                {`${r.kg} kg al año`}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function WasteScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De cada 10 aparatos tirados se recogen 4" : "De los recogidos se recuperan oro, cobre, cobalto y litio"}>
      {() => (
        <>
          {Array.from({ length: 10 }, (_, k) => (
            <g key={k}>
              <rect x={40 + (k % 5) * 82} y={44 + Math.floor(k / 5) * 74} width={36} height={56} rx={5} fill={k < 4 ? TPAL.ok : TPAL.steelMid} stroke={k < 4 ? TPAL.ok : TPAL.steelDark} strokeWidth={2} />
              <rect x={45 + (k % 5) * 82} y={51 + Math.floor(k / 5) * 74} width={26} height={38} rx={2} fill="#ffffff" />
            </g>
          ))}
          <T x={150} y={210} size={18} bold color={TPAL.ok}>
            4 recogidos
          </T>
          <T x={330} y={210} size={18} bold color={TPAL.muted}>
            6 perdidos
          </T>
          {beat >= 1 &&
            ["oro", "cobre", "cobalto", "litio"].map((t, k) => <Caja key={t} x={78 + k * 108} y={260} w={90} h={36} size={16} text={t} color={TPAL.copperDark} fill={TPAL.copperLight} />)}
        </>
      )}
    </Lienzo>
  );
}

const SIDE = 28;
const X0 = 12;
const Y0 = 42;

function MapScene({ state: s, tested, onChange }: { state: Site; tested: boolean; onChange: (s: Site) => void }) {
  const m = measure(s);
  const res = checkSite(s);
  const [c, r] = at(s.cell);
  const mid = (cc: number, rr: number): [number, number] => [X0 + (cc + 0.5) * SIDE, Y0 + (rr + 0.5) * SIDE];
  const [tx, ty] = mid(c, r);
  const [px, py] = mid(PLUG[0], PLUG[1]);
  const [nx, ny] = mid(NEST[0], NEST[1]);
  return (
    <Lienzo label={`Aerogenerador ${MODELS[s.model].name} en la casilla ${nameOf(s.cell)}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Pulsa una casilla del mapa" />
          {Array.from({ length: COLS }, (_, k) => (
            <T key={k} x={mid(k, 0)[0]} y={37} size={11.5} bold color={TPAL.muted}>
              {"ABCDEFGH"[k]}
            </T>
          ))}
          {Array.from({ length: COLS * ROWS }, (_, k) => {
            const [cc, rr] = at(k);
            const shape = <rect x={X0 + cc * SIDE} y={Y0 + rr * SIDE} width={SIDE} height={SIDE} fill="#65a30d" fillOpacity={q(0.08 + ((windAt(k) - 5) / 3.5) * 0.6)} stroke="#ffffff" strokeWidth={1.2} />;
            return taken(k) ? (
              <g key={k}>{shape}</g>
            ) : (
              <Press key={k} label={`casilla ${nameOf(k)}`} pressed={k === s.cell} onPress={() => onChange({ ...s, cell: k })}>
                {shape}
              </Press>
            );
          })}
          <rect x={X0} y={Y0} width={COLS * SIDE} height={ROWS * SIDE} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} pointerEvents="none" />
          {Array.from({ length: ROWS }, (_, k) => (
            <T key={k} x={244} y={mid(0, k)[1] + 4} size={11.5} bold color={TPAL.muted}>
              {String(k + 1)}
            </T>
          ))}
          <path d={`M${px},${py} L${tx},${ty}`} stroke={TPAL.blueprint} strokeWidth={2} strokeDasharray="5 4" pointerEvents="none" />
          {HOUSES.map(([a, b]) => {
            const [x, y] = mid(a, b);
            return <path key={`${a}-${b}`} d={`M${x - 8},${y + 9} V${y - 1} L${x},${y - 9} L${x + 8},${y - 1} V${y + 9} Z`} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none" />;
          })}
          <g pointerEvents="none">
            <path d={`M${nx - 9},${ny + 2} q9,10 18,0`} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
            <ellipse cx={nx} cy={ny - 1} rx={4} ry={5} fill="#ffffff" stroke={TPAL.woodStroke} strokeWidth={1.4} />
          </g>
          <g pointerEvents="none">
            <circle cx={tx} cy={ty} r={12} fill="#ffffff" stroke={tested ? (res.ok ? TPAL.ok : TPAL.warn) : TPAL.accent} strokeWidth={2.4} />
            {[0, 120, 240].map((a) => (
              <path key={a} d={`M${tx},${ty} l0,${s.model ? -10 : -7}`} stroke={TPAL.ink} strokeWidth={2.4} strokeLinecap="round" transform={`rotate(${a} ${tx} ${ty})`} />
            ))}
          </g>
          <T x={124} y={228} size={12.5} color={TPAL.muted}>
            más verde, más viento
          </T>
          <T x={124} y={245} size={12.5} color={TPAL.muted}>
            una casilla mide 200 m
          </T>
          <T x={124} y={262} size={12.5} color={TPAL.muted}>
            a trazos, la línea eléctrica
          </T>
          <g pointerEvents="none">
            <T x={nx + 14} y={ny + 5} size={11.5} bold anchor="start" color={TPAL.copperDark}>
              nido
            </T>
          </g>
          {tested && <Badge x={124} y={290} text={res.ok ? "buen sitio" : m.energy < NEED ? "falta energía" : m.noise > MAX_DB ? "demasiado ruido" : m.nest < MIN_NEST ? "peligro en el nido" : "línea muy larga"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Aerogenerador" options={MODELS.map((v) => v.name)} active={s.model} name="modelo" onPick={(model) => onChange({ ...s, model })} />
          <Caption x={256} y={78} text={`Casilla ${nameOf(s.cell)}`} />
          <SpecRow x={256} y={88} w={208} label="≥ 4000 MWh al año" value={tested ? n(m.energy, 0) : "sin probar"} status={mark(tested, m.energy >= NEED)} />
          <SpecRow x={256} y={116} w={208} label="ruido en casas ≤ 40 dB" value={tested ? `${n(m.noise, 1)} dB` : "sin probar"} status={mark(tested, m.noise <= MAX_DB)} />
          <SpecRow x={256} y={144} w={208} label="nido a ≥ 500 m" value={tested ? `${n(m.nest, 0)} m` : "sin probar"} status={mark(tested, m.nest >= MIN_NEST)} />
          <SpecRow x={256} y={172} w={208} label="línea ≤ 700 m" value={tested ? `${n(m.line, 0)} m` : "sin probar"} status={mark(tested, m.line <= MAX_LINE)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L50Impacto() {
  return (
    <Leccion
      id="tec4-50"
      title="Impacto de la tecnología"
      teoria={[
        {
          eyebrow: "análisis de impacto",
          title: "Quién gana y quién pierde",
          tutor: { say: ["Pregunta por cada efecto: quién lo nota y si tiene vuelta atrás."], doubts: [{ id: "brecha", label: "¿Qué es la brecha digital?", message: "La diferencia entre quienes tienen aparatos, conexión y formación y quienes no. Crece cuando un trámite solo se puede hacer por internet." }] },
          scene: (beat) => <EffectsScene beat={beat} />,
          steps: [
            <p key="a">Una tecnología tiene efectos <strong>ambientales</strong>, <strong>sociales</strong> y <strong>económicos</strong>. El móvil ha traído ventajas en los tres.</p>,
            <p key="b">También ha traído problemas, y no siempre los sufre quien disfruta de las ventajas. Un <strong>análisis de impacto</strong> los busca antes de decidir.</p>,
          ],
        },
        {
          eyebrow: "impacto ambiental",
          title: "Lo que pesa un móvil",
          tutor: { say: ["En un móvil, casi todo el impacto llega antes de estrenarlo."], doubts: [{ id: "nube", label: "¿Y usar internet?", message: "También gasta: los centros de datos, las redes y la pantalla consumen electricidad en cada vídeo." }] },
          scene: (beat) => <PhoneScene beat={beat} />,
          steps: [
            <div key="a">
              <p>Fabricar este móvil emite 70&nbsp;kg de CO₂. Si se cambia a los 2&nbsp;años:</p>
              <Formula tex={String.raw`\frac{70}{2} = 35\ \text{kg al año}`} />
            </div>,
            <div key="b">
              <p>Si se usa 5:</p>
              <Formula tex={String.raw`\frac{70}{5} = 14\ \text{kg al año}`} />
            </div>,
          ],
        },
        {
          eyebrow: "residuos electrónicos",
          title: "Una mina en el cajón",
          tutor: { say: ["Un aparato guardado en un cajón tampoco se recicla."] },
          scene: (beat) => <WasteScene beat={beat} />,
          steps: [
            <div key="a">
              <p>En este país se tiran 800&nbsp;000&nbsp;t de aparatos al año y se recogen 320&nbsp;000:</p>
              <Formula tex={String.raw`\frac{320\,000}{800\,000} = 40\ \%`} />
            </div>,
            <div key="b">
              <p>Los <strong>residuos electrónicos</strong> llevan metales valiosos y también sustancias tóxicas.</p>
              <Note tone="red">Se llevan a un punto limpio o a la tienda, nunca al contenedor.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "un aerogenerador",
        title: "Coloca un aerogenerador",
        lead: <>Debe dar luz al pueblo sin molestar a las casas ni al nido de águilas. Busca un sitio que cumpla las cuatro condiciones.</>,
        hint: "Pulsa una casilla, elige el modelo y mide. El ruido baja con la distancia y la energía depende mucho del viento.",
        action: "Medir el impacto",
        initial: INITIAL,
        read,
        check: checkSite,
        scene: (s, tested, onChange) => <MapScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["El mejor viento no siempre está en el mejor sitio."], doubts: [{ id: "pista", label: "Dame una pista", message: "El nido necesita al menos 500 m, dos casillas y media. Busca en la loma, por el lado contrario al nido." }] },
      }}
    />
  );
}
