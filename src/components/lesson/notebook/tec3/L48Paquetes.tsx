"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { Cable, Cross, Device } from "./redes";
import { useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 5. Paquetes y protocolos. */

/** Nodos de la red: la casa, cinco routers y el servidor. */
export const NODES = [
  { name: "casa", x: 28, y: 138 },
  { name: "A", x: 76, y: 68 },
  { name: "B", x: 76, y: 208 },
  { name: "C", x: 124, y: 138 },
  { name: "D", x: 172, y: 68 },
  { name: "E", x: 172, y: 208 },
  { name: "servidor", x: 220, y: 138 },
] as const;
export const SERVER = 6;
/** Enlaces: extremos, milisegundos y si está averiado. */
export const LINKS = [
  { a: 0, b: 1, ms: 10 },
  { a: 0, b: 2, ms: 10 },
  { a: 1, b: 3, ms: 10 },
  { a: 1, b: 4, ms: 30 },
  { a: 2, b: 3, ms: 15 },
  { a: 2, b: 5, ms: 20 },
  { a: 3, b: 4, ms: 10 },
  { a: 3, b: 5, ms: 10, broken: true },
  { a: 4, b: 6, ms: 15 },
  { a: 5, b: 6, ms: 10 },
] as const satisfies readonly { a: number; b: number; ms: number; broken?: boolean }[];
export const MAX_MS = 50;
const linkOf = (a: number, b: number) => LINKS.find((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a));
/** Vecinos de cada nodo, en el orden en que se recorren al pulsarlo. */
export const EXITS = NODES.map((_, k) => LINKS.flatMap((l) => (l.a === k ? [l.b] : l.b === k ? [l.a] : [])));
export type Routing = { exits: readonly number[]; tcp: boolean };
export type Trip = { path: number[]; ms: number; outcome: "llega" | "cortado" | "bucle" };

/** Sigue las tablas de salida desde la casa. */
export function runTrip(r: Routing): Trip {
  const path = [0];
  let ms = 0;
  for (;;) {
    const at = path[path.length - 1];
    if (at === SERVER) return { path, ms, outcome: "llega" };
    const next = EXITS[at][r.exits[at]];
    const link = linkOf(at, next) as (typeof LINKS)[number];
    if ("broken" in link && link.broken) return { path: [...path, next], ms, outcome: "cortado" };
    ms += link.ms;
    if (path.includes(next)) return { path: [...path, next], ms, outcome: "bucle" };
    path.push(next);
  }
}

export function checkRouting(r: Routing) {
  const t = runTrip(r);
  const end = t.path[t.path.length - 1];
  if (t.outcome === "bucle") return { ok: false, message: `Los paquetes vuelven a ${end === 0 ? "la casa" : `${NODES[end].name}`} y dan vueltas sin llegar nunca. Algún router los manda hacia atrás.` };
  if (t.outcome === "cortado") return { ok: false, message: `Los paquetes se pierden entre ${NODES[t.path[t.path.length - 2]].name} y ${NODES[end].name}: ese enlace está averiado. Hay que rodearlo.` };
  if (t.ms > MAX_MS) return { ok: false, message: `Llegan, pero tardan ${t.ms} ms y el máximo son ${MAX_MS}. Menos saltos no siempre es más rápido: mira los milisegundos de cada enlace.` };
  if (!r.tcp) return { ok: false, message: "Un paquete se ha perdido por el camino y nadie lo ha vuelto a enviar: a la foto le falta un trozo." };
  return { ok: true, message: `Los paquetes llegan en ${t.ms} ms. TCP nota que falta uno, lo pide de nuevo y la foto queda completa.` };
}

type State = { exits: number[]; tcp: boolean; checked: boolean };
const INITIAL: State = { exits: [0, 0, 0, 0, 0, 0], tcp: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = Array.isArray(s.exits) ? s.exits : [];
  return { exits: [0, 1, 2, 3, 4, 5].map((k) => index(e[k], EXITS[k].length, 0)), tcp: s.tcp === true, checked: s.checked === true };
};

/** Paquete numerado. */
function Packet({ x, y, label, color = TPAL.accent, r = 15 }: { x: number; y: number; label: string; color?: string; r?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x - r)} y={q(y - r * 0.8)} width={r * 2} height={r * 1.6} rx={3} fill="#ffffff" stroke={color} strokeWidth={2} />
      <T x={x} y={y + r * 0.36} size={r} bold color={color}>
        {label}
      </T>
    </g>
  );
}

function SplitScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un archivo de 14 600 bytes" : "El archivo se divide en 10 paquetes numerados"}>
      {() => (
        <>
          <rect x={60} y={70} width={360} height={48} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
          <T x={240} y={100} size={18} bold color={TPAL.blueprint}>
            foto; 14 600 bytes
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={240} y1={128} x2={240} y2={162} width={2.6} />
              {Array.from({ length: 10 }, (_, k) => (
                <Packet key={k} x={62 + k * 39.5} y={192} label={String(k + 1)} />
              ))}
              <T x={240} y={238} size={16} bold color={TPAL.accent}>
                1460 bytes cada uno
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RoutesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={["Los paquetes viajan por caminos distintos", "Llegan desordenados y falta el 3", "TCP pide otra vez el 3 y ordena los paquetes"][beat] ?? ""}>
      {() => (
        <>
          <Cable x1={64} y1={130} x2={170} y2={74} />
          <Cable x1={170} y1={74} x2={306} y2={74} />
          <Cable x1={306} y1={74} x2={414} y2={130} />
          <Cable x1={64} y1={130} x2={240} y2={184} />
          <Cable x1={240} y1={184} x2={414} y2={130} />
          <Device x={46} y={130} kind="portatil" k={1.4} />
          <Device x={170} y={74} kind="router" color={TPAL.ok} />
          <Device x={306} y={74} kind="router" color={TPAL.ok} />
          <Device x={240} y={184} kind="router" color={TPAL.ok} />
          <Device x={434} y={130} kind="servidor" k={1.4} />
          {beat === 0 && (
            <g>
              <Packet x={118} y={100} label="1" />
              <Packet x={238} y={74} label="2" />
              <Packet x={146} y={155} label="3" />
              <Packet x={330} y={156} label="4" />
            </g>
          )}
          {beat >= 1 && (
            <g>
              {(beat === 1 ? ["2", "1", "4"] : ["1", "2", "3", "4"]).map((p, k) => (
                <Packet key={p} x={296 + k * 42} y={250} label={p} color={beat === 2 ? TPAL.ok : TPAL.accent} />
              ))}
              <T x={214} y={256} size={15.5} bold color={beat === 2 ? TPAL.ok : TPAL.warn}>
                {beat === 2 ? "completo" : "falta el 3"}
              </T>
            </g>
          )}
          {beat === 2 && (
            <T x={240} y={292} size={14.5} color={TPAL.muted}>
              el paquete 3 se envió dos veces
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DnsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El navegador pregunta la dirección a un servidor DNS y después pide la página al servidor web">
      {() => (
        <>
          <Device x={70} y={160} kind="portatil" k={1.9} />
          <Device x={392} y={74} kind="servidor" k={1.5} color={TPAL.accent} />
          <T x={446} y={80} size={16} bold color={TPAL.accent}>
            DNS
          </T>
          <Flecha x1={114} y1={130} x2={356} y2={62} width={2.4} color={TPAL.accent} />
          <T x={212} y={74} size={15} bold color={TPAL.accent}>
            ¿www.ejemplo.es?
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={356} y1={88} x2={118} y2={152} width={2.4} color={TPAL.accent} />
              <T x={290} y={132} size={15} bold color={TPAL.accent}>
                203.0.113.8
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Device x={392} y={226} kind="servidor" k={1.5} color={TPAL.ok} />
              <T x={446} y={232} size={16} bold color={TPAL.ok}>
                web
              </T>
              <Flecha x1={118} y1={176} x2={356} y2={220} width={2.8} color={TPAL.ok} />
              <Flecha x1={356} y1={240} x2={114} y2={196} width={2.8} color={TPAL.ok} />
              <T x={226} y={252} size={15} bold color={TPAL.ok}>
                HTTPS; cifrado
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function NetworkScene({ state, onChange }: { state: State; onChange: (r: { exits: number[]; tcp: boolean }) => void }) {
  const tested = state.checked;
  const trip = runTrip(state);
  const res = checkRouting(state);
  const time = useTrialTime(tested);
  const legs = trip.path.length - 1;
  const s = Math.min(legs, time / 0.7);
  const leg = Math.min(legs - 1, Math.floor(s));
  // En el enlace averiado o al cerrar un bucle, el paquete se queda a medio camino.
  const stop = trip.outcome === "llega" ? 1 : trip.outcome === "cortado" ? 0.35 : 0.5;
  const f = Math.min(s - leg, leg === legs - 1 ? stop : 1);
  const from = NODES[trip.path[leg]];
  const to = NODES[trip.path[leg + 1]];
  const arrives = trip.outcome === "llega";
  return (
    <Lienzo label={`Red de routers; ${NODES.slice(0, 6).map((p, k) => `${p.name} envía a ${NODES[EXITS[k][state.exits[k]]].name}`).join(", ")}`}>
      {() => (
        <>
          {LINKS.map((l) => {
            const a = NODES[l.a];
            const b = NODES[l.b];
            const broken = "broken" in l && l.broken;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const flat = a.y === b.y;
            const down = (b.y - a.y) * (b.x - a.x) > 0;
            return (
              <g key={`${l.a}${l.b}`} pointerEvents="none">
                <Cable x1={a.x} y1={a.y} x2={b.x} y2={b.y} off={broken} color={TPAL.steelDark} />
                {broken ? (
                  <Cross x={mx} y={my} r={7} />
                ) : (
                  <T x={flat ? mx : mx + (down ? 13 : -13)} y={flat ? my - 8 : my - 1} size={12.5} bold color={TPAL.muted}>
                    {String(l.ms)}
                  </T>
                )}
              </g>
            );
          })}
          {NODES.slice(0, 6).map((p, k) => {
            const to = NODES[EXITS[k][state.exits[k]]];
            const d = Math.hypot(to.x - p.x, to.y - p.y);
            const ux = (to.x - p.x) / d;
            const uy = (to.y - p.y) / d;
            return (
              <Press key={p.name} label={`${p.name} envía a ${to.name}`} onPress={() => onChange({ exits: state.exits.map((v, i) => (i === k ? (v + 1) % EXITS[k].length : v)), tcp: state.tcp })}>
                <circle cx={p.x} cy={p.y} r={16} fill={k === 0 ? TPAL.blueprintSoft : TPAL.okSoft} stroke={k === 0 ? TPAL.blueprint : TPAL.ok} strokeWidth={2} />
                <T x={p.x} y={p.y + 5} size={k === 0 ? 13 : 15} bold color={k === 0 ? TPAL.blueprint : TPAL.ok}>
                  {p.name}
                </T>
                <Flecha x1={p.x + ux * 18} y1={p.y + uy * 18} x2={p.x + ux * 38} y2={p.y + uy * 38} width={3} color={TPAL.accent} head={7} />
              </Press>
            );
          })}
          <Device x={NODES[6].x} y={NODES[6].y} kind="servidor" color={TPAL.accent} />
          <T x={234} y={172} size={12.5} bold color={TPAL.accent}>
            servidor
          </T>
          {tested && <Packet x={from.x + (to.x - from.x) * f} y={from.y + (to.y - from.y) * f} label="" r={8} color={res.ok ? TPAL.ok : TPAL.warn} />}
          {tested && <Badge x={122} y={268} text={res.ok ? "foto completa" : trip.outcome === "bucle" ? "dan vueltas" : trip.outcome === "cortado" ? "enlace averiado" : trip.ms > MAX_MS ? "llega tarde" : "falta un trozo"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={262} y={40} text="Envío" />
          <Chip x={262} y={46} w={202} text="enviar y no comprobar" label="enviar y no comprobar" active={!state.tcp} onPress={() => onChange({ exits: state.exits, tcp: false })} />
          <Chip x={262} y={74} w={202} text="TCP; reenviar lo que falte" label="TCP; reenviar lo que falte" active={state.tcp} onPress={() => onChange({ exits: state.exits, tcp: true })} />
          <Caption x={262} y={128} text="En el dibujo" />
          <T x={262} y={147} size={13} anchor="start">
            cada número son milisegundos
          </T>
          <T x={262} y={165} size={13} anchor="start">
            el enlace con aspa no funciona
          </T>
          <Caption x={262} y={198} text="Prueba" />
          <SpecRow x={262} y={204} w={202} label="llega al servidor" value={tested ? (arrives ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : arrives ? "ok" : "fail"} />
          <SpecRow x={262} y={232} w={202} label={`tarda ≤ ${MAX_MS} ms`} value={tested && arrives ? `${trip.ms} ms` : "sin probar"} status={!tested || !arrives ? "pending" : trip.ms <= MAX_MS ? "ok" : "fail"} />
          <SpecRow x={262} y={260} w={202} label="foto completa" value={tested && arrives ? (state.tcp ? "sí" : "no") : "sin probar"} status={!tested || !arrives ? "pending" : state.tcp ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L48Paquetes() {
  const [state, setState] = useNotebookState("tec3-48", INITIAL, validate);
  const result = state.checked ? checkRouting(state) : null;
  const pages: NotebookPage[] = [
    { title: "Trocear para enviar", beats: 2, tutor: { say: ["Si se pierde un trozo, basta con repetir ese y no el archivo entero."] } },
    { title: "Cada uno por su camino", beats: 3, tutor: { say: ["Un protocolo es un conjunto de reglas para que dos equipos se entiendan."], doubts: [{ id: "video", label: "¿Siempre se reenvía lo perdido?", message: "No. En una videollamada se prefiere perder un instante de imagen antes que esperar, así que se usan protocolos que no reenvían." }] } },
    { title: "Del nombre a la dirección", beats: 3, tutor: { say: ["Esto ocurre en unas centésimas de segundo cada vez que abres una web."], doubts: [{ id: "candado", label: "¿El candado garantiza que es de fiar?", message: "No. Indica que nadie puede leer los datos por el camino. Una página falsa también puede usar HTTPS." }] } },
    { title: "Guía los paquetes", done: result?.ok === true, tutor: { say: ["Cada router solo decide el siguiente salto. El camino sale de sumar todas esas decisiones."], doubts: [{ id: "pista", label: "Dame una pista", message: "Suma los milisegundos de cada ruta posible. Hay varias de 50 ms o menos, y la foto necesita que se repita lo que se pierda." }] } },
  ];
  return (
    <Notebook lessonId="tec3-48" title="Paquetes y protocolos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; paquetes"
              title="Trocear para enviar"
              beat={beat}
              steps={[
                <p key="a">En Internet, un archivo no viaja entero.</p>,
                <div key="b">
                  <p>Se divide en <strong>paquetes</strong> numerados, que llevan la dirección de origen y la de destino:</p>
                  <Formula tex={String.raw`\dfrac{14\,600}{1460} = 10\ \text{paquetes}`} />
                </div>,
              ]}
            >
              <SplitScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; IP y TCP"
              title="Cada uno por su camino"
              beat={beat}
              steps={[
                <p key="a">El protocolo <strong>IP</strong> lleva cada paquete de router en router hasta su dirección. No todos van por el mismo camino.</p>,
                <p key="b">Por eso pueden llegar desordenados, y alguno se pierde.</p>,
                <p key="c">El protocolo <strong>TCP</strong> los ordena y pide de nuevo los que faltan.</p>,
              ]}
            >
              <RoutesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; DNS y HTTPS"
              title="Del nombre a la dirección"
              beat={beat}
              steps={[
                <p key="a">Al escribir el nombre de una web, el navegador pregunta su dirección a un servidor <strong>DNS</strong>.</p>,
                <p key="b">El DNS responde con la dirección IP.</p>,
                <div key="c">
                  <p>Con ella, el navegador pide la página al servidor web por <strong>HTTPS</strong>, que cifra los datos.</p>
                  <Note tone="blue">Cifrar es transformar un mensaje para que solo lo entienda quien tiene la clave.</Note>
                </div>,
              ]}
            >
              <DnsScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="encaminar paquetes"
            title="Guía los paquetes"
            lead={<>Envía una foto desde casa hasta el servidor. Debe llegar completa y en {MAX_MS}&nbsp;ms como máximo.</>}
            hint="Pulsa la casa o un router para cambiar hacia dónde envía. Elige también cómo se hace el envío."
            action="Enviar la foto"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <NetworkScene state={state} onChange={(r) => setState({ ...r, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
