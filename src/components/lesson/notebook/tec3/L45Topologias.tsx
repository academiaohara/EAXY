"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { Cable, Cross, Device } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 2. Redes locales y topologías. */

/** Nodos: router, dos switches y cuatro ordenadores. Solo los tres primeros reparten la red. */
export const NODES = [
  { name: "router", x: 122, y: 56 },
  { name: "switch A", x: 62, y: 142 },
  { name: "switch B", x: 182, y: 142 },
  { name: "PC 1", x: 28, y: 238 },
  { name: "PC 2", x: 92, y: 238 },
  { name: "PC 3", x: 152, y: 238 },
  { name: "PC 4", x: 216, y: 238 },
] as const;
/** Tramos posibles: nodos, metros y punto del rótulo (fracción del tramo). */
export const EDGES = [
  { a: 0, b: 1, m: 10, at: 0.5 },
  { a: 0, b: 2, m: 10, at: 0.5 },
  { a: 1, b: 2, m: 12, at: 0.5 },
  { a: 1, b: 3, m: 6, at: 0.5 },
  { a: 1, b: 4, m: 6, at: 0.62 },
  { a: 2, b: 5, m: 6, at: 0.62 },
  { a: 2, b: 6, m: 6, at: 0.5 },
  { a: 1, b: 5, m: 12, at: 0.25 },
  { a: 2, b: 4, m: 12, at: 0.25 },
  { a: 3, b: 4, m: 4, at: 0.5 },
  { a: 5, b: 6, m: 4, at: 0.5 },
] as const;
export const MAX_METRES = 65;
export type Wiring = readonly boolean[];
export const metres = (w: Wiring) => EDGES.reduce((s, e, k) => s + (w[k] ? e.m : 0), 0);

/** Ordenadores sin conexión con el router. `cut` es el tramo que se corta. */
export function offline(w: Wiring, cut = -1): number[] {
  const seen = new Set([0]);
  const queue = [0];
  while (queue.length) {
    const at = queue.shift() as number;
    if (at > 2) continue;
    EDGES.forEach((e, k) => {
      if (!w[k] || k === cut) return;
      const next = e.a === at ? e.b : e.b === at ? e.a : -1;
      if (next >= 0 && !seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    });
  }
  return [3, 4, 5, 6].filter((p) => !seen.has(p));
}

/** Tramo cuyo corte deja a más ordenadores sin red. */
export function worstCut(w: Wiring) {
  let worst = { edge: -1, down: 0 };
  EDGES.forEach((_, k) => {
    if (!w[k]) return;
    const down = offline(w, k).length;
    if (down > worst.down) worst = { edge: k, down };
  });
  return worst;
}

export function checkWiring(w: Wiring) {
  const off = offline(w);
  if (off.length === 4) return { ok: false, message: "Ningún ordenador llega al router. Hace falta un camino de cables desde cada uno." };
  if (off.length) {
    const p = off[0];
    const viaPc = EDGES.some((e, k) => w[k] && e.a > 2 && (e.a === p || e.b === p));
    return { ok: false, message: viaPc ? `El ${NODES[p].name} no tiene red: está unido a otro ordenador, y un ordenador no la reparte. Eso lo hace el switch.` : `El ${NODES[p].name} no tiene red. Ningún cable lo une a un switch conectado al router.` };
  }
  const worst = worstCut(w);
  if (worst.down > 1) {
    const e = EDGES[worst.edge];
    return { ok: false, message: `Todos tienen red, pero si se corta el cable entre ${NODES[e.a].name} y ${NODES[e.b].name}, ${worst.down} ordenadores se quedan sin ella. Falta un camino alternativo.` };
  }
  const m = metres(w);
  if (m > MAX_METRES) return { ok: false, message: `La red aguanta cualquier corte, pero usa ${m} m de cable y solo hay ${MAX_METRES}. Sobra algún tramo.` };
  return { ok: true, message: `Con ${m} m de cable, todos tienen red. Si se corta un tramo entre los aparatos centrales, los datos van por el otro lado.` };
}

type State = { wires: boolean[]; checked: boolean };
const INITIAL: State = { wires: EDGES.map(() => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const w = Array.isArray(s.wires) ? s.wires : [];
  return { wires: EDGES.map((_, k) => w[k] === true), checked: s.checked === true };
};

function LanScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Ordenadores unidos a un switch, este al router y el router a Internet">
      {() => (
        <>
          <Cable x1={58} y1={80} x2={160} y2={150} />
          <Cable x1={58} y1={150} x2={160} y2={150} />
          <Cable x1={58} y1={222} x2={160} y2={150} />
          <Device x={50} y={80} kind="portatil" k={1.2} />
          <Device x={50} y={150} kind="portatil" k={1.2} />
          <Device x={50} y={224} kind="impresora" k={1.2} />
          <Device x={172} y={150} kind="switch" k={1.3} label="switch" color={TPAL.accent} size={15} />
          {beat >= 1 && (
            <g>
              <Cable x1={202} y1={150} x2={270} y2={150} />
              <Device x={296} y={146} kind="router" k={1.3} label="router" color={TPAL.ok} size={15} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Cable x1={324} y1={150} x2={384} y2={150} />
              <Device x={420} y={148} kind="nube" k={2} label="Internet" color={TPAL.water} size={15} />
            </g>
          )}
          <path d={`M22,272 H${beat >= 1 ? 326 : 206}`} stroke={TPAL.muted} strokeWidth={1.8} />
          <T x={beat >= 1 ? 174 : 114} y={292} size={15} bold color={TPAL.muted}>
            red local; LAN
          </T>
        </>
      )}
    </Lienzo>
  );
}

const ring = (cx: number, cy: number, r: number, k: number, total: number) => [cx + r * Math.sin((2 * Math.PI * k) / total), cy - r * Math.cos((2 * Math.PI * k) / total)] as const;

function Topology({ kind, cx, cy, broken = false }: { kind: 0 | 1 | 2; cx: number; cy: number; broken?: boolean }) {
  const pts = Array.from({ length: 6 }, (_, k) => (kind === 1 ? ([cx - 50 + (k % 3) * 50, cy + (k < 3 ? -34 : 34)] as const) : ring(cx, cy, 54, k, 6)));
  const down = (k: number) => broken && (kind === 1 || (kind === 0 && k === 1));
  return (
    <g pointerEvents="none">
      {kind === 1 && <Cable x1={cx - 64} y1={cy} x2={cx + 64} y2={cy} width={3.4} />}
      {pts.map(([x, y], k) => (kind === 0 ? <Cable key={k} x1={cx} y1={cy} x2={x} y2={y} /> : kind === 1 ? <Cable key={k} x1={x} y1={cy} x2={x} y2={y} /> : pts.slice(k + 1).map(([x2, y2], j) => <Cable key={`${k}${j}`} x1={x} y1={y} x2={x2} y2={y2} width={1.5} />)))}
      {kind === 0 && <rect x={q(cx - 13)} y={q(cy - 9)} width={26} height={18} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />}
      {pts.map(([x, y], k) => (
        <circle key={k} cx={q(x)} cy={q(y)} r={10} fill={down(k) ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={down(k) ? TPAL.warn : TPAL.blueprint} strokeWidth={2.2} />
      ))}
      {broken && (kind === 0 ? <Cross x={(cx + pts[1][0]) / 2} y={(cy + pts[1][1]) / 2} /> : kind === 1 ? <Cross x={cx - 25} y={cy} /> : <Cross x={(pts[1][0] + pts[2][0]) / 2} y={(pts[1][1] + pts[2][1]) / 2} />)}
    </g>
  );
}

function ShapesScene({ beat, broken = false }: { beat: number; broken?: boolean }) {
  const names = ["estrella", "bus", "malla"];
  const notes = broken ? ["cae 1 equipo", "caen todos", "no cae ninguno"] : ["6 cables", "1 cable troncal", "15 enlaces"];
  const tones = [TPAL.muted, broken ? TPAL.warn : TPAL.muted, broken ? TPAL.ok : TPAL.muted];
  return (
    <Lienzo label={broken ? "Qué pasa al cortar un cable en estrella, en bus y en malla" : "Seis equipos en estrella, en bus y en malla"}>
      {() =>
        names.map((name, k) =>
          beat >= k ? (
            <g key={name}>
              <T x={82 + k * 158} y={64} size={17} bold color={TPAL.accent}>
                {name}
              </T>
              <Topology kind={k as 0 | 1 | 2} cx={82 + k * 158} cy={156} broken={broken} />
              <T x={82 + k * 158} y={254} size={15.5} bold color={tones[k]}>
                {notes[k]}
              </T>
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

function WiringScene({ state, onChange }: { state: State; onChange: (wires: boolean[]) => void }) {
  const tested = state.checked;
  const w = state.wires;
  const off = offline(w);
  const worst = worstCut(w);
  const res = checkWiring(w);
  const m = metres(w);
  const showCut = tested && !off.length && worst.down > 1;
  const dark = !tested ? [] : showCut ? offline(w, worst.edge) : off;
  return (
    <Lienzo label={`Red de una oficina con ${m} metros de cable`}>
      {() => (
        <>
          {EDGES.map((e, k) => {
            const a = NODES[e.a];
            const b = NODES[e.b];
            // El cable empieza y acaba en el borde del aparato.
            const t = 1 / Math.hypot((b.x - a.x) / 25, (b.y - a.y) / 17);
            const ux = (b.x - a.x) * t;
            const uy = (b.y - a.y) * t;
            const px = a.x + (b.x - a.x) * e.at;
            const py = a.y + (b.y - a.y) * e.at;
            return (
              <Press key={k} label={`cable ${a.name} a ${b.name}, ${e.m} m: ${w[k] ? "puesto" : "sin poner"}`} pressed={w[k]} onPress={() => onChange(w.map((v, i) => (i === k ? !v : v)))}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={12} />
                <Cable x1={a.x + ux} y1={a.y + uy} x2={b.x - ux} y2={b.y - uy} off={!w[k]} color={TPAL.accent} width={3} />
                <rect x={q(px - 12)} y={q(py - 9)} width={24} height={18} rx={5} fill={w[k] ? TPAL.accentSoft : "#ffffff"} stroke={w[k] ? TPAL.accent : TPAL.steelDark} strokeWidth={1.2} />
                <T x={px} y={py + 4.5} size={12} bold color={w[k] ? TPAL.accent : TPAL.muted}>
                  {String(e.m)}
                </T>
              </Press>
            );
          })}
          {NODES.map((p, k) => {
            const color = dark.includes(k) ? TPAL.warn : k === 0 ? TPAL.ok : k < 3 ? TPAL.accent : TPAL.blueprint;
            return (
              <g key={p.name} pointerEvents="none">
                <Device x={p.x} y={p.y} kind={k === 0 ? "router" : k < 3 ? "switch" : "portatil"} color={color} />
                <T x={k === 1 ? p.x - 26 : k === 2 ? p.x + 26 : p.x} y={k === 0 ? p.y - 22 : k < 3 ? p.y - 14 : p.y + 26} size={12.5} bold color={color}>
                  {p.name}
                </T>
              </g>
            );
          })}
          {showCut && <Cross x={NODES[EDGES[worst.edge].a].x + (NODES[EDGES[worst.edge].b].x - NODES[EDGES[worst.edge].a].x) * 0.5} y={NODES[EDGES[worst.edge].a].y + (NODES[EDGES[worst.edge].b].y - NODES[EDGES[worst.edge].a].y) * 0.5} r={11} />}
          {tested && <Badge x={122} y={294} text={res.ok ? "red preparada" : off.length ? "hay equipos sin red" : showCut ? `con un corte caen ${worst.down}` : "demasiado cable"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={262} y={64} text="Cable usado" />
          <T x={262} y={96} size={24} bold anchor="start" color={m > MAX_METRES ? TPAL.warn : TPAL.accent}>
            {`${m} m`}
          </T>
          <T x={262} y={116} size={13} anchor="start" color={TPAL.muted}>
            {`de ${MAX_METRES} m disponibles`}
          </T>
          <Caption x={262} y={158} text="Prueba" />
          <SpecRow x={262} y={164} w={202} label="todos tienen red" value={tested ? `${4 - off.length} de 4` : "sin probar"} status={!tested ? "pending" : off.length ? "fail" : "ok"} />
          <SpecRow x={262} y={192} w={202} label="con un corte cae ≤ 1" value={!tested || off.length ? "sin probar" : `caen ${worst.down}`} status={!tested || off.length ? "pending" : worst.down > 1 ? "fail" : "ok"} />
          <SpecRow x={262} y={220} w={202} label={`cable ≤ ${MAX_METRES} m`} value={`${m} m`} status={!tested ? "pending" : m > MAX_METRES ? "fail" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L45Topologias() {
  const [state, setState] = useNotebookState("tec3-45", INITIAL, validate);
  const result = state.checked ? checkWiring(state.wires) : null;
  const pages: NotebookPage[] = [
    { title: "Equipos que comparten", beats: 3, tutor: { say: ["En casa, el router suele llevar dentro el switch y el punto de acceso Wi-Fi."], doubts: [{ id: "wan", label: "¿Qué es una WAN?", message: "Una red de área extensa, que une redes de ciudades o países distintos. Internet es la mayor de todas." }] } },
    { title: "Estrella, bus y malla", beats: 3, tutor: { say: ["La topología es la forma en que se unen los equipos."] } },
    { title: "Cuando se corta un cable", beats: 3, tutor: { say: ["La malla es la más resistente y también la más cara."], doubts: [{ id: "switch", label: "¿Y si se estropea el switch?", message: "En una estrella se quedan sin red todos los equipos unidos a él. Es su punto débil." }] } },
    { title: "Cablea una oficina", done: result?.ok === true, tutor: { say: ["Primero consigue que todos tengan red. Después busca el cable más delicado."], doubts: [{ id: "pista", label: "Dame una pista", message: "Los aparatos que reparten la red son tres. Si están unidos en triángulo, siempre queda un camino libre." }] } },
  ];
  return (
    <Notebook lessonId="tec3-45" title="Redes locales y topologías" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; red local"
              title="Equipos que comparten"
              beat={beat}
              steps={[
                <p key="a">Una <strong>red</strong> une equipos para compartir archivos, impresoras o la conexión. El <strong>switch</strong> comunica los de una misma red.</p>,
                <p key="b">El <strong>router</strong> comunica unas redes con otras.</p>,
                <p key="c">Gracias a él, la red local sale a Internet.</p>,
              ]}
            >
              <LanScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; topologías"
              title="Estrella, bus y malla"
              beat={beat}
              steps={[
                <p key="a">En <strong>estrella</strong>, cada equipo tiene su cable hasta el switch central.</p>,
                <p key="b">En <strong>bus</strong>, todos comparten un único cable troncal.</p>,
                <div key="c">
                  <p>En <strong>malla</strong> completa, cada equipo se une a todos los demás. Con 6 equipos:</p>
                  <Formula tex={String.raw`\dfrac{6\cdot 5}{2} = 15\ \text{enlaces}`} />
                </div>,
              ]}
            >
              <ShapesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; averías"
              title="Cuando se corta un cable"
              beat={beat}
              steps={[
                <p key="a">En la estrella, un cable cortado solo deja fuera a su equipo.</p>,
                <p key="b">En el bus, un corte del troncal deja sin red a todos.</p>,
                <div key="c">
                  <p>En la malla, los datos toman otro camino.</p>
                  <Note tone="blue">Muchas redes combinan las dos ideas: estrella para los equipos y varios caminos entre los aparatos centrales.</Note>
                </div>,
              ]}
            >
              <ShapesScene beat={beat} broken />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseñar una red"
            title="Cablea una oficina"
            lead={<>Da red a los cuatro ordenadores. Si se corta un cable cualquiera, solo puede quedarse sin red uno.</>}
            hint="Pulsa un tramo para poner o quitar el cable. El número son los metros que gasta."
            action="Probar la red"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <WiringScene state={state} onChange={(wires) => setState({ wires, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
