"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { Cable, Device, type Kind } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 4. Wi-Fi y conexión a Internet. */

/** Escala del plano: 18 unidades por metro. */
const PX = 18;
type P = readonly [number, number];
export const SPOTS: readonly P[] = [
  [36, 196],
  [36, 112],
  [98, 116],
  [142, 116],
  [128, 164],
  [212, 116],
];
export const WALLS: readonly (readonly [P, P])[] = [
  [[120, 40], [120, 140]],
  [[10, 140], [232, 140]],
  [[160, 140], [160, 220]],
];
export const CLIENTS: readonly { name: string; kind: Kind; at: P; need: number }[] = [
  { name: "tele", kind: "tele", at: [44, 66], need: 200 },
  { name: "portátil", kind: "portatil", at: [204, 66], need: 30 },
  { name: "cámara", kind: "camara", at: [204, 190], need: 20 },
];
/** Velocidad junto al router, metros que la reducen a la mitad y pérdida de cada pared (en mitades). */
export const BANDS = [
  { name: "2,4 GHz", top: 100, half: 8, wall: 0.4 },
  { name: "5 GHz", top: 600, half: 4, wall: 1.8 },
] as const;
export type Home = { spot: number; band: readonly number[] };

const side = (a: P, b: P, c: P) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
export const wallsBetween = (a: P, b: P) => WALLS.filter(([c, d]) => side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b)).length;
/** Velocidad que recibe el aparato `k`, en Mbps. */
export function speedAt(h: Home, k: number) {
  const from = SPOTS[h.spot];
  const to = CLIENTS[k].at;
  const b = BANDS[h.band[k]];
  const d = Math.hypot(to[0] - from[0], to[1] - from[1]) / PX;
  return b.top * 2 ** -(d / b.half + b.wall * wallsBetween(from, to));
}

export function checkHome(h: Home) {
  const k = CLIENTS.findIndex((c, i) => speedAt(h, i) < c.need);
  if (k < 0) return { ok: true, message: "Los tres aparatos reciben lo que necesitan. La tele va por 5 GHz, sin paredes en medio, y la cámara, que está lejos, por 2,4 GHz." };
  const c = CLIENTS[k];
  const w = wallsBetween(SPOTS[h.spot], c.at);
  const v = `${Math.round(speedAt(h, k))} Mbps`;
  const who = `${k === 1 ? "Al" : "A la"} ${c.name} le llegan ${v} y necesita ${c.need}. `;
  if (h.band[k] === 0) return { ok: false, message: c.need > BANDS[0].top ? `${who}La banda de 2,4 GHz no pasa de ${BANDS[0].top} Mbps ni al lado del router.` : `${who}La distancia y las paredes frenan la señal: el router está demasiado lejos.` };
  return { ok: false, message: w ? `${who}La banda de 5 GHz pierde mucho en cada pared, y hay ${w === 1 ? "una" : w} en medio.` : `${who}La banda de 5 GHz pierde fuerza enseguida con la distancia.` };
}

type State = { spot: number; band: number[]; checked: boolean };
const INITIAL: State = { spot: 0, band: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.band) ? s.band : [];
  return { spot: index(s.spot, SPOTS.length, 0), band: [0, 1, 2].map((k) => index(b[k], 2, 0)), checked: s.checked === true };
};

/** Arcos de señal hacia arriba, centrados en (x, y). */
function Signal({ x, y, color = TPAL.accent, k = 1 }: { x: number; y: number; color?: string; k?: number }) {
  return (
    <g pointerEvents="none">
      {[10, 18, 26].map((r) => (
        <path key={r} d={`M${q(x - r * k * 0.7)},${q(y - r * k * 0.7)} A${r * k},${r * k} 0 0 1 ${q(x + r * k * 0.7)},${q(y - r * k * 0.7)}`} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      ))}
    </g>
  );
}

function FibreScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La fibra llega del operador a la ONT, y el router reparte la señal">
      {() => (
        <>
          <Device x={56} y={150} kind="servidor" k={1.8} label="operador" size={15} />
          <Cable x1={86} y1={150} x2={164} y2={150} color="#d97706" width={3.4} />
          <T x={126} y={136} size={15} bold color={TPAL.copperDark}>
            fibra
          </T>
          {beat >= 1 && <Block x={202} y={150} w={72} h={48} title="ONT" color={TPAL.accent} />}
          {beat >= 2 && (
            <g>
              <Cable x1={240} y1={150} x2={284} y2={150} />
              <Device x={318} y={148} kind="router" k={1.6} label="router" color={TPAL.ok} size={15} />
              <Signal x={318} y={132} color={TPAL.ok} />
              <Device x={430} y={92} kind="movil" k={1.4} />
              <Device x={426} y={212} kind="portatil" k={1.4} />
              <Cable x1={352} y1={158} x2={402} y2={204} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BandsScene({ beat }: { beat: number }) {
  const row = (y: number, name: string, color: string, len: number, after: number, note: string) => (
    <g>
      <T x={62} y={y - 34} size={16} bold color={color}>
        {name}
      </T>
      <Device x={62} y={y} kind="router" k={1.2} color={color} />
      <path d={`M100,${y - 20} L250,${y - 20 * len} V${y + 20 * len} L100,${y + 20} Z`} fill={color} fillOpacity={0.3} />
      <path d={`M262,${y - 20 * after} L400,${y - 12 * after} V${y + 12 * after} L262,${y + 20 * after} Z`} fill={color} fillOpacity={0.3} />
      <T x={176} y={y + 42} size={14.5} color={color}>
        {note}
      </T>
    </g>
  );
  return (
    <Lienzo label="La banda de 5 gigahercios es rápida, pero una pared la frena mucho más que a la de 2,4">
      {() => (
        <>
          {row(104, "5 GHz", TPAL.accent, 0.9, 0.18, "muy rápida")}
          {beat >= 1 && row(220, "2,4 GHz", TPAL.water, 0.5, 0.42, "más lenta")}
          <rect x={250} y={56} width={12} height={beat >= 1 ? 210 : 96} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={1.8} />
          <T x={256} y={beat >= 1 ? 290 : 176} size={14.5} color={TPAL.muted}>
            pared
          </T>
          <T x={438} y={109} size={15} bold color={TPAL.warn}>
            poca
          </T>
          {beat >= 1 && (
            <T x={438} y={225} size={15} bold color={TPAL.ok}>
              llega
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ShareScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat >= 1 ? "Con 600 megabits por segundo, cuatro aparatos reciben 150 cada uno" : "100 megabits por segundo son 12,5 megabytes por segundo"}>
      {() =>
        beat === 0 ? (
          <>
            <T x={240} y={86} size={18} bold color={TPAL.blueprint}>
              8 bits
            </T>
            {Array.from({ length: 8 }, (_, k) => (
              <rect key={k} x={130 + k * 28} y={102} width={24} height={30} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
            ))}
            <path d="M240,146 V170 M233,162 L240,172 L247,162" fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={130} y={184} width={220} height={38} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
            <T x={240} y={209} size={18} bold color={TPAL.accent}>
              1 byte
            </T>
          </>
        ) : (
          <>
            <Device x={240} y={84} kind="router" k={1.7} color={TPAL.ok} />
            <T x={336} y={92} size={17} bold color={TPAL.ok}>
              600 Mbps
            </T>
            {(["tele", "portatil", "movil", "portatil"] as const).map((kind, k) => (
              <g key={k}>
                <Cable x1={240} y1={108} x2={66 + k * 116} y2={172} off />
                <Device x={66 + k * 116} y={200} kind={kind} k={1.35} label="150 Mbps" size={14.5} />
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function HomeScene({ state, onChange }: { state: State; onChange: (h: Home) => void }) {
  const tested = state.checked;
  const res = checkHome(state);
  const [rx, ry] = SPOTS[state.spot];
  return (
    <Lienzo label={`Plano de la casa con el router en el punto ${state.spot + 1}; ${CLIENTS.map((c, k) => `${c.name} en ${BANDS[state.band[k]].name}`).join(", ")}`}>
      {() => (
        <>
          <rect x={10} y={40} width={222} height={180} fill="#ffffff" stroke={TPAL.stoneStroke} strokeWidth={5} />
          {WALLS.map(([a, b], k) => (
            <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TPAL.stoneStroke} strokeWidth={4} />
          ))}
          {tested &&
            CLIENTS.map((c, k) => {
              const ok = speedAt(state, k) >= c.need;
              return <line key={c.name} x1={rx} y1={ry} x2={c.at[0]} y2={c.at[1]} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={2.2} strokeDasharray={ok ? undefined : "4 5"} pointerEvents="none" />;
            })}
          {CLIENTS.map((c, k) => (
            <Device key={c.name} x={c.at[0]} y={c.at[1]} kind={c.kind} color={!tested ? TPAL.blueprint : speedAt(state, k) >= c.need ? TPAL.ok : TPAL.warn} />
          ))}
          {SPOTS.map(([x, y], k) => {
            const on = state.spot === k;
            return (
              <Press key={k} label={`router en el punto ${k + 1}`} pressed={on} onPress={() => onChange({ spot: k, band: state.band })}>
                <circle cx={x} cy={y} r={14} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.steelDark} strokeWidth={on ? 2.2 : 1.4} strokeDasharray={on ? undefined : "3 3"} />
                {on ? (
                  <Device x={x} y={y + 1} kind="router" k={0.5} color={TPAL.accent} />
                ) : (
                  <T x={x} y={y + 4.5} size={13} bold color={TPAL.muted}>
                    {String(k + 1)}
                  </T>
                )}
              </Press>
            );
          })}
          {tested && <Badge x={122} y={254} text={res.ok ? "buena señal en toda la casa" : "a alguien no le llega bastante"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={30} text="Banda de cada aparato" />
          {CLIENTS.map((c, k) => (
            <g key={c.name}>
              <T x={256} y={52 + k * 32} size={13.5} bold anchor="start">
                {c.name}
              </T>
              {BANDS.map((b, j) => (
                <Chip key={b.name} x={322 + j * 72} y={36 + k * 32} w={68} text={b.name} label={`${c.name} en ${b.name}`} active={state.band[k] === j} onPress={() => onChange({ spot: state.spot, band: state.band.map((v, i) => (i === k ? j : v)) })} />
              ))}
            </g>
          ))}
          <Caption x={256} y={156} text="Velocidad que recibe" />
          {CLIENTS.map((c, k) => {
            const v = speedAt(state, k);
            return <SpecRow key={c.name} x={256} y={162 + k * 28} w={208} label={`${c.name} ≥ ${c.need} Mbps`} value={tested ? `${Math.round(v)}` : "sin probar"} status={!tested ? "pending" : v >= c.need ? "ok" : "fail"} />;
          })}
        </>
      )}
    </Lienzo>
  );
}

export default function L47Wifi() {
  const [state, setState] = useNotebookState("tec3-47", INITIAL, validate);
  const result = state.checked ? checkHome(state) : null;
  const pages: NotebookPage[] = [
    { title: "De la calle a tu pantalla", beats: 3, tutor: { say: ["Muchos operadores juntan la ONT y el router en una sola caja."], doubts: [{ id: "cable", label: "¿Cable o Wi-Fi?", message: "El cable Ethernet es más estable y responde antes, porque no sufre interferencias. El Wi-Fi permite moverse." }] } },
    { title: "Dos bandas de Wi-Fi", beats: 2, tutor: { say: ["Ninguna es mejor en todo. Depende de dónde estés."] } },
    { title: "Megabits y megabytes", beats: 2, tutor: { say: ["Si contratas 100 Mbps, no descargas 100 megabytes cada segundo."] } },
    { title: "Coloca el router", done: result?.ok === true, tutor: { say: ["Cuenta las paredes que hay entre el router y cada aparato."], doubts: [{ id: "pista", label: "Dame una pista", message: "La tele pide 200 Mbps, y eso solo lo da la banda de 5 GHz sin paredes en medio. Empieza por ella." }] } },
  ];
  return (
    <Notebook lessonId="tec3-47" title="Wi-Fi y conexión a Internet" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; conexión"
              title="De la calle a tu pantalla"
              beat={beat}
              steps={[
                <p key="a">Un <strong>operador</strong> lleva Internet hasta casa, casi siempre por fibra óptica.</p>,
                <p key="b">La <strong>ONT</strong> convierte la luz de la fibra en señal eléctrica.</p>,
                <p key="c">El router la reparte por cable o por Wi-Fi.</p>,
              ]}
            >
              <FibreScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; cobertura"
              title="Dos bandas de Wi-Fi"
              beat={beat}
              steps={[
                <p key="a">La banda de <strong>5&nbsp;GHz</strong> es muy rápida, pero pierde mucha fuerza al atravesar una pared.</p>,
                <div key="b">
                  <p>La de <strong>2,4&nbsp;GHz</strong> es más lenta y llega más lejos.</p>
                  <Note tone="blue">El router funciona mejor en un sitio central, alto y lejos de objetos metálicos.</Note>
                </div>,
              ]}
            >
              <BandsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; velocidad"
              title="Megabits y megabytes"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La velocidad se contrata en <strong>megabits</strong> por segundo. Con 100&nbsp;Mbps se descargan:</p>
                  <Formula tex={String.raw`\dfrac{100}{8} = 12{,}5\ \text{MB/s}`} />
                </div>,
                <div key="b">
                  <p>Además, se reparte entre los aparatos que descargan a la vez:</p>
                  <Formula tex={String.raw`\dfrac{600}{4} = 150\ \text{Mbps}`} />
                </div>,
              ]}
            >
              <ShareScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="planificar la cobertura"
            title="Coloca el router"
            lead={<>La tele, el portátil y la cámara deben recibir la velocidad que necesitan.</>}
            hint="Pulsa un punto del plano para llevar allí el router y elige la banda de cada aparato."
            action="Medir la señal"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <HomeScene state={state} onChange={(h) => setState({ spot: h.spot, band: [...h.band], checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
