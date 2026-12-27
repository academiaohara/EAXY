"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { mark } from "./fila";
import { Cells, Leccion, type CellTone } from "./programacion";

/** Tecnología 4.º ESO · 05 Pensamiento computacional · 6. Búsqueda, ordenación y eficiencia. */

/** Primer minuto sin bicicleta en cada grabación de 32 minutos. */
export const TAPES = [21, 11, 27] as const;
export const LENGTH = 32;
export const MAX_VIEWS = 5;
export type Search = { tape: number; views: number[] };

/** Último minuto visto con la bicicleta y primero sin ella. El 0 y el 32 se conocen de partida. */
export function bounds({ tape, views }: Search) {
  const gone = TAPES[tape];
  return { low: Math.max(0, ...views.filter((m) => m < gone)), high: Math.min(LENGTH, ...views.filter((m) => m >= gone)) };
}

export function checkSearch(s: Search) {
  const { low, high } = bounds(s);
  const used = s.views.length;
  if (high - low > 1) {
    if (used >= MAX_VIEWS) return { ok: false, message: `Has gastado las ${MAX_VIEWS} consultas y quedan ${high - low} minutos posibles. Cambia de grabación y elige siempre el minuto que parte el tramo por la mitad.` };
    if (used === 0) return { ok: false, message: "Todavía no has mirado ningún minuto. La bicicleta desapareció en alguno de los 32." };
    return { ok: false, message: `La bicicleta está en el minuto ${low} y falta en el ${high}. Todavía quedan ${high - low} minutos posibles.` };
  }
  return { ok: true, message: `La bicicleta desaparece entre el minuto ${low} y el ${high}. Lo has encontrado con ${used} consultas en una grabación de ${LENGTH} minutos.` };
}

const INITIAL: Search = { tape: 0, views: [] };
const read = (s: Partial<Search>): Search => {
  const views = Array.isArray(s.views) ? s.views.filter((m, k, all) => Number.isInteger(m) && m > 0 && m < LENGTH && all.indexOf(m) === k).slice(0, MAX_VIEWS) : [];
  return { tape: index(s.tape, TAPES.length, 0), views };
};

const BOOKS = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 48, 52, 57, 63, 70];
function HalveScene({ beat }: { beat: number }) {
  const goal = 9;
  const [lo, hi, mid] = [
    [0, 14, -1],
    [8, 14, 7],
    [8, 10, 11],
    [9, 9, 9],
  ][beat];
  const tone = (k: number): CellTone => (beat === 0 ? (k < goal ? "off" : k === goal ? "ok" : "plain") : beat === 3 && k === goal ? "ok" : k === mid ? "on" : k >= lo && k <= hi ? "plain" : "off");
  return (
    <Lienzo label={["Buscar el 45 de uno en uno necesita diez comparaciones", "El 34 del centro es menor que 45; se descarta la mitad izquierda", "El 52 es mayor que 45; quedan tres números", "En la tercera comparación se encuentra el 45"][beat]}>
      {() => (
        <>
          <T x={240} y={70} size={21} bold color={TPAL.accent}>
            buscar el 45
          </T>
          <Cells x={8} y={112} w={31} h={44} values={BOOKS} size={16} indexes={false} tones={tone} />
          {beat > 0 && (
            <path d={`M${8 + mid * 31 + 14},188 v-20 m-6,7 l6,-8 l6,8`} fill="none" stroke={beat === 3 ? TPAL.ok : TPAL.accent} strokeWidth={2.6} strokeLinecap="round" />
          )}
          <T x={240} y={226} size={20} bold color={beat === 0 ? TPAL.warn : beat === 3 ? TPAL.ok : TPAL.blueprint}>
            {["uno a uno; 10 comparaciones", "34 es menor; está a la derecha", "52 es mayor; está a la izquierda", "encontrado; 3 comparaciones"][beat]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

/** Una pasada de la burbuja: devuelve la lista tras `k` comparaciones. */
export function bubble(list: readonly number[], k: number) {
  const a = [...list];
  for (let i = 0; i < k; i += 1) if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]];
  return a;
}
const BARS = [5, 2, 6, 3, 1];
function SortScene({ beat }: { beat: number }) {
  const list = beat === 0 ? BARS : beat === 1 ? bubble(BARS, 1) : bubble(BARS, 4);
  const hot = beat === 0 ? [0, 1] : beat === 1 ? [0, 1] : [];
  return (
    <Lienzo label={["Se comparan 5 y 2, que están al revés", "El 5 y el 2 se intercambian", "Tras una pasada, el 6 llega al final"][beat]}>
      {() => (
        <>
          {list.map((v, k) => (
            <g key={v}>
              <rect x={86 + k * 64} y={220 - v * 26} width={48} height={v * 26} rx={4} fill={hot.includes(k) ? TPAL.accentSoft : beat === 2 && k === 4 ? TPAL.okSoft : TPAL.blueprintSoft} stroke={hot.includes(k) ? TPAL.accent : beat === 2 && k === 4 ? TPAL.ok : TPAL.blueprint} strokeWidth={2.2} />
              <T x={110 + k * 64} y={212} size={18} bold>
                {String(v)}
              </T>
            </g>
          ))}
          <path d="M76,220 H400" stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <T x={240} y={262} size={19} bold color={beat === 2 ? TPAL.ok : TPAL.accent}>
            {["5 es mayor que 2", "se intercambian", "el mayor ya está en su sitio"][beat]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function GrowScene({ beat }: { beat: number }) {
  const rows = [
    ["16", "16", "5"],
    ["1000", "1000", "10"],
    ["1 000 000", "1 000 000", "20"],
  ];
  return (
    <Lienzo label="Comparaciones máximas de la búsqueda lineal y de la binaria según el número de datos">
      {() => (
        <>
          <rect x={36} y={48} width={408} height={200} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d="M36,92 H444 M172,48 V248 M308,48 V248" stroke={TPAL.steelMid} strokeWidth={1.6} />
          {["datos", "lineal", "binaria"].map((h, k) => (
            <T key={h} x={104 + k * 136} y={77} size={18} bold color={[TPAL.muted, TPAL.warn, TPAL.ok][k]}>
              {h}
            </T>
          ))}
          {rows.slice(0, beat === 0 ? 1 : 3).map((r, i) =>
            r.map((v, k) => (
              <T key={`${i}-${k}`} x={104 + k * 136} y={128 + i * 48} size={20} bold color={[TPAL.ink, TPAL.warn, TPAL.ok][k]}>
                {v}
              </T>
            )),
          )}
          <T x={240} y={282} size={17} color={TPAL.muted}>
            comparaciones en el peor caso
          </T>
        </>
      )}
    </Lienzo>
  );
}

const SCREEN = { x: 12, y: 28, w: 226, h: 134 };
function Camera({ minute, there }: { minute: number; there: boolean }) {
  return (
    <g pointerEvents="none">
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={8} fill="#e2e8f0" stroke={TPAL.steelStroke} strokeWidth={3} />
      <path d="M14,128 H236 V160 H14 Z" fill="#cbd5e1" />
      <path d="M186,146 V92 a10,10 0 0 1 20,0 V146" fill="none" stroke={TPAL.steelStroke} strokeWidth={5} />
      {there && (
        <g fill="none" stroke={TPAL.blueprintDark} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={82} cy={126} r={21} />
          <circle cx={156} cy={126} r={21} />
          <path d="M82,126 L104,92 H142 L114,126 Z M104,92 L114,126 M156,126 L138,80 H150 M98,84 H112 M104,92 L102,84" stroke={TPAL.warn} />
        </g>
      )}
      <T x={24} y={48} size={14} bold anchor="start">
        {`minuto ${minute}`}
      </T>
    </g>
  );
}

function SearchScene({ state, tested, onChange }: { state: Search; tested: boolean; onChange: (s: Search) => void }) {
  const { tape, views } = state;
  const gone = TAPES[tape];
  const { low, high } = bounds(state);
  const seen = views.length ? views[views.length - 1] : 0;
  const full = views.length >= MAX_VIEWS;
  const x = (m: number) => 10 + m * 14.2;
  return (
    <Lienzo label={`Grabación ${tape + 1}: la bicicleta está en el minuto ${low} y falta en el ${high}`}>
      {() => (
        <>
          <Caption x={12} y={18} text={`Cámara; grabación ${tape + 1}`} />
          <Camera minute={seen} there={seen < gone} />
          <SpecRow x={256} y={28} w={212} label="último minuto con ella" value={String(low)} status={high - low === 1 ? "ok" : "pending"} />
          <SpecRow x={256} y={56} w={212} label="primer minuto sin ella" value={String(high)} status={high - low === 1 ? "ok" : "pending"} />
          <SpecRow x={256} y={84} w={212} label="minutos posibles; 1" value={String(high - low)} status={mark(tested, high - low === 1)} />
          <SpecRow x={256} y={112} w={212} label={`consultas; ${MAX_VIEWS} como máximo`} value={String(views.length)} status={mark(tested, high - low === 1)} />
          <Press label="cambiar de grabación" onPress={() => onChange({ tape: (tape + 1) % TAPES.length, views: [] })}>
            <rect x={256} y={142} width={212} height={26} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
            <T x={362} y={160} size={13} bold color={TPAL.accent}>
              empezar con otra grabación
            </T>
          </Press>
          <Caption x={12} y={196} text="Pulsa un minuto para verlo" />
          {Array.from({ length: LENGTH + 1 }, (_, m) => {
            const known = m <= low ? "there" : m >= high ? "gone" : null;
            const looked = views.includes(m) || m === 0 || m === LENGTH;
            return (
              <Press key={m} label={`ver el minuto ${m}`} disabled={looked || full} pressed={looked} onPress={() => onChange({ tape, views: [...views, m] })}>
                <rect x={q(x(m) - 1)} y={206} width={12} height={44} rx={3} fill={known === "there" ? "#86efac" : known === "gone" ? "#fdba74" : "#ffffff"} stroke={looked ? TPAL.ink : TPAL.steelDark} strokeWidth={looked ? 2.2 : 1.1} />
              </Press>
            );
          })}
          {[0, 8, 16, 24, 32].map((m) => (
            <T key={m} x={x(m) + 5} y={268} size={13} bold color={TPAL.muted}>
              {String(m)}
            </T>
          ))}
          <Badge x={240} y={296} w={250} text={high - low === 1 ? `desaparece en el minuto ${high}` : full ? "sin consultas; prueba otra grabación" : "verde, con ella; naranja, sin ella"} tone={high - low === 1 ? "ok" : full ? "warn" : "neutral"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L35Busqueda() {
  return (
    <Leccion
      id="tec4-35"
      title="Búsqueda, ordenación y eficiencia"
      teoria={[
        {
          eyebrow: "búsqueda",
          title: "Descartar la mitad",
          tutor: { say: ["La búsqueda binaria solo funciona si los datos están ordenados."] },
          scene: (beat) => <HalveScene beat={beat} />,
          steps: [
            <p key="a">La <strong>búsqueda lineal</strong> mira los datos de uno en uno. Para llegar al 45 hace 10 comparaciones.</p>,
            <p key="b">Si la lista está ordenada, la <strong>búsqueda binaria</strong> mira el centro. El 34 es menor que 45, así que la mitad izquierda sobra.</p>,
            <p key="c">Se repite con lo que queda. El 52 es mayor: sobra su derecha.</p>,
            <p key="d">El centro de los tres que quedan es el 45. Han bastado 3 comparaciones.</p>,
          ],
        },
        {
          eyebrow: "ordenación",
          title: "Ordenar comparando vecinos",
          tutor: { say: ["Después de cada pasada queda un elemento menos por colocar."], doubts: [{ id: "python", label: "¿Hay que programarlo siempre?", message: "No. Python ordena con sorted(lista), que usa un método mucho más rápido. La burbuja sirve para entender cómo se puede hacer." }] },
          scene: (beat) => <SortScene beat={beat} />,
          steps: [
            <p key="a">El <strong>método de la burbuja</strong> ordena una lista comparando cada elemento con el siguiente.</p>,
            <p key="b">Si están al revés, los intercambia. Luego pasa a la pareja siguiente.</p>,
            <p key="c">Al terminar la pasada, el mayor ha llegado al final. Se repite con los demás hasta que no haya cambios.</p>,
          ],
        },
        {
          eyebrow: "eficiencia",
          title: "Lo que cuesta crecer",
          tutor: { say: ["Con pocos datos casi todo va rápido. La diferencia aparece al crecer."] },
          scene: (beat) => <GrowScene beat={beat} />,
          steps: [
            <p key="a">Un algoritmo es más <strong>eficiente</strong> si resuelve lo mismo con menos operaciones. Con 16 datos, la búsqueda binaria hace 5 comparaciones como máximo.</p>,
            <div key="b">
              <p>Con un millón de datos bastan 20, porque:</p>
              <Formula tex={String.raw`2^{20} = 1\,048\,576`} />
              <Note tone="blue">Ordenar también cuesta. Compensa cuando se va a buscar muchas veces.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "una cámara de vigilancia",
        title: "Encuentra el minuto del robo",
        lead: <>Al empezar la grabación la bicicleta está y en el minuto 32 ya no. Averigua en qué minuto desaparece con {MAX_VIEWS} consultas como máximo.</>,
        hint: "Pulsa un minuto de la barra para ver la imagen. Si te quedas sin consultas, empieza con otra grabación.",
        action: "Dar el minuto",
        initial: INITIAL,
        read,
        check: checkSearch,
        scene: (s, tested, onChange) => <SearchScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["La grabación está ordenada: primero con bicicleta y después sin ella."], doubts: [{ id: "pista", label: "Dame una pista", message: "Mira el minuto 16. Según lo que veas, sobra la mitad de la grabación. Después, el centro de la mitad que queda." }] },
      }}
    />
  );
}
