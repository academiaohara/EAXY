"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { Cable, Cross, Device, type Kind } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 3. Direcciones IP y router. */

/** Direcciones de la bandeja: [tercer número, último número] de 192.168.x.x. */
export const ADDRESSES = [
  [1, 0],
  [1, 1],
  [1, 25],
  [1, 40],
  [1, 60],
  [1, 120],
  [1, 255],
  [2, 25],
] as const;
export const text = (k: number) => `192.168.${ADDRESSES[k][0]}.${ADDRESSES[k][1]}`;
export const GATEWAYS = ["192.168.1.1", "192.168.1.120", "192.168.2.1"] as const;
export const HOSTS: readonly { name: string; the: string; kind: Kind }[] = [
  { name: "portátil", the: "el portátil", kind: "portatil" },
  { name: "impresora", the: "la impresora", kind: "impresora" },
  { name: "tele", the: "la tele", kind: "tele" },
];
export type Net = { ip: readonly number[]; gate: number };
type Fault = "red" | "difusion" | "router" | "movil" | "otra" | "repetida" | null;

/** Qué le pasa a la dirección del equipo `k`. −1 en `ip` es «sin dirección». */
export function faultOf(net: Net, k: number): Fault {
  const [third, last] = ADDRESSES[net.ip[k]];
  if (third !== 1) return "otra";
  if (last === 0) return "red";
  if (last === 255) return "difusion";
  if (last === 1) return "router";
  if (last === 120) return "movil";
  return net.ip.some((v, i) => i !== k && v === net.ip[k]) ? "repetida" : null;
}

export function checkNet(net: Net) {
  for (let k = 0; k < 3; k += 1) {
    const f = faultOf(net, k);
    const at = `${HOSTS[k].the[0].toUpperCase()}${HOSTS[k].the.slice(1)} no se conecta: `;
    if (f === "red") return { ok: false, message: `${at}el 0 final está reservado para nombrar a la red entera.` };
    if (f === "difusion") return { ok: false, message: `${at}el 255 final está reservado para enviar un mensaje a todos los equipos.` };
    if (f === "router") return { ok: false, message: `${at}tiene la misma dirección que el router.` };
    if (f === "movil") return { ok: false, message: `${at}el móvil ya usa la dirección ${text(net.ip[k])}.` };
    if (f === "otra") return { ok: false, message: `${at}su tercer número es 2, así que está en otra red y no ve a los demás.` };
    if (f === "repetida") {
      const other = net.ip.findIndex((v, i) => i !== k && v === net.ip[k]);
      return { ok: false, message: `Hay un conflicto: ${HOSTS[k].the} y ${HOSTS[other].the} tienen la misma dirección.` };
    }
  }
  if (net.gate === 1) return { ok: false, message: "Los equipos se ven entre sí, pero no salen a Internet: la puerta de enlace apunta al móvil, no al router." };
  if (net.gate === 2) return { ok: false, message: "Los equipos se ven entre sí, pero no salen a Internet: la puerta de enlace está en otra red y no pueden alcanzarla." };
  return { ok: true, message: "Cada equipo tiene una dirección propia de la red 192.168.1 y sale a Internet por el router." };
}

type State = { ip: number[]; gate: number; sel: number; checked: boolean };
const INITIAL: State = { ip: [7, 7, 7], gate: 2, sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.ip) ? s.ip : [];
  return { ip: [0, 1, 2].map((k) => index(p[k], 8, 7)), gate: index(s.gate, 3, 2), sel: index(s.sel, 3, 0), checked: s.checked === true };
};

/** Dirección en cuatro casillas; las `net` primeras, con el color de la red. */
function Octets({ x, y, value, net = 0, note, bad = false }: { x: number; y: number; value: readonly number[]; net?: number; note?: string; bad?: boolean }) {
  return (
    <g pointerEvents="none">
      {value.map((v, k) => {
        const inNet = k < net;
        const color = bad && k === 2 ? TPAL.warn : net === 0 ? TPAL.ink : inNet ? TPAL.blueprint : TPAL.accent;
        return (
          <g key={k}>
            <rect x={x + k * 66} y={y} width={56} height={38} rx={6} fill={net === 0 ? "#ffffff" : inNet ? TPAL.blueprintSoft : TPAL.accentSoft} stroke={color} strokeWidth={2} />
            <T x={x + k * 66 + 28} y={y + 26} size={19} bold color={color}>
              {String(v)}
            </T>
            {k < 3 && <circle cx={x + k * 66 + 61} cy={y + 32} r={2.4} fill={TPAL.ink} />}
          </g>
        );
      })}
      {note && (
        <T x={x + 278} y={y + 25} size={15} bold anchor="start" color={bad ? TPAL.warn : TPAL.muted}>
          {note}
        </T>
      )}
    </g>
  );
}

function FourScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La dirección 192.168.1.25 son cuatro números de 8 bits">
      {() => (
        <>
          <Device x={240} y={70} kind="portatil" k={1.8} />
          <Octets x={113} y={124} value={[192, 168, 1, 25]} />
          {beat >= 1 && (
            <g>
              {["11000000", "10101000", "00000001", "00011001"].map((b, k) => (
                <T key={k} x={141 + k * 66} y={192} size={14} bold color={TPAL.blueprint}>
                  {b}
                </T>
              ))}
              <path d="M113,206 V214 H367 V206" fill="none" stroke={TPAL.muted} strokeWidth={1.8} />
              <T x={240} y={238} size={17} bold color={TPAL.muted}>
                32 bits
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MaskScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con máscara 255.255.255.0, los tres primeros números son la red y el último, el equipo">
      {() => (
        <>
          <Octets x={40} y={58} value={[192, 168, 1, 25]} net={3} note="portátil" />
          <path d="M40,106 V112 H228 V106" fill="none" stroke={TPAL.blueprint} strokeWidth={1.8} />
          <T x={134} y={131} size={15.5} bold color={TPAL.blueprint}>
            red
          </T>
          <T x={266} y={131} size={15.5} bold color={TPAL.accent}>
            equipo
          </T>
          {beat >= 1 && <Octets x={40} y={156} value={[192, 168, 1, 40]} net={3} note="misma red" />}
          {beat >= 2 && <Octets x={40} y={216} value={[192, 168, 2, 10]} net={3} note="otra red" bad />}
        </>
      )}
    </Lienzo>
  );
}

function RangeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="De las 256 direcciones, la 0 es la red, la 255 la difusión y quedan 254 para equipos">
      {() => (
        <>
          <T x={240} y={84} size={17} bold color={TPAL.blueprint}>
            de 192.168.1.0 a 192.168.1.255
          </T>
          <rect x={60} y={118} width={360} height={46} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
          <T x={240} y={147} size={16} bold color={TPAL.ok}>
            del 1 al 254; equipos
          </T>
          {beat >= 1 && (
            <g>
              {[
                [34, "0", "red"],
                [446, "255", "difusión"],
              ].map(([x, a, b]) => (
                <g key={a as string}>
                  <rect x={(x as number) - 20} y={118} width={40} height={46} rx={6} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
                  <T x={x as number} y={147} size={17} bold color={TPAL.warn}>
                    {a as string}
                  </T>
                  <T x={x as number} y={186} size={14.5} bold color={TPAL.warn}>
                    {b as string}
                  </T>
                </g>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DhcpScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El router reparte direcciones y da salida a Internet">
      {() => (
        <>
          <Cable x1={84} y1={150} x2={206} y2={150} off />
          <Device x={62} y={148} kind="movil" k={1.7} />
          <Device x={236} y={146} kind="router" k={1.7} label="192.168.1.1" color={TPAL.ok} size={15} />
          <Flecha x1={196} y1={120} x2={92} y2={120} width={2.4} color={TPAL.accent} />
          <T x={142} y={106} size={15} bold color={TPAL.accent}>
            192.168.1.120
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={280} y1={150} x2={358} y2={150} width={3} color={TPAL.water} head={7} />
              <Device x={416} y={148} kind="nube" k={2.1} label="Internet" color={TPAL.water} size={15} />
              <Badge x={240} y={252} text="puerta de enlace; el router" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function NetScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const res = checkNet(state);
  const set = (d: Partial<State>) => onChange({ ip: state.ip, gate: state.gate, sel: state.sel, ...d });
  const faults = HOSTS.map((_, k) => faultOf(state, k));
  const local = faults.every((f) => f === null);
  return (
    <Lienzo label={`Red con ${HOSTS.map((h, k) => `${h.name} en ${text(state.ip[k])}`).join(", ")} y puerta de enlace ${GATEWAYS[state.gate]}`}>
      {() => (
        <>
          <Cable x1={34} y1={110} x2={210} y2={110} />
          <Device x={96} y={66} kind="router" k={1.05} color={TPAL.ok} />
          <Cable x1={96} y1={80} x2={96} y2={110} />
          <T x={96} y={40} size={12.5} bold color={TPAL.ok}>
            192.168.1.1
          </T>
          <Device x={200} y={66} kind="movil" color={TPAL.muted} />
          <Cable x1={200} y1={80} x2={200} y2={110} />
          <T x={196} y={40} size={12.5} bold color={TPAL.muted}>
            192.168.1.120
          </T>
          {HOSTS.map((h, k) => {
            const x = 44 + k * 78;
            const bad = tested && faults[k] !== null;
            const color = bad ? TPAL.warn : state.sel === k ? TPAL.accent : TPAL.blueprint;
            return (
              <g key={h.name}>
                <Cable x1={x} y1={110} x2={x} y2={148} />
                <Press label={`${h.name}: ${text(state.ip[k])}`} pressed={state.sel === k} onPress={() => set({ sel: k })}>
                  <rect x={x - 37} y={136} width={74} height={82} rx={8} fill={state.sel === k ? TPAL.accentSoft : "#ffffff"} stroke={color} strokeWidth={state.sel === k ? 2 : 1.3} />
                  <Device x={x} y={162} kind={h.kind} label={h.name} color={color} size={12.5} />
                  <T x={x} y={211} size={10.8} bold color={color}>
                    {text(state.ip[k])}
                  </T>
                </Press>
                {bad && <Cross x={x} y={126} r={6} />}
              </g>
            );
          })}
          {tested && <Badge x={122} y={262} text={res.ok ? "todos navegan" : local ? "sin salida a Internet" : "hay equipos sin red"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text={`Dirección; ${HOSTS[state.sel].name}`} />
          {ADDRESSES.map((_, k) => (
            <Chip key={k} x={256 + (k % 2) * 105} y={32 + Math.floor(k / 2) * 28} w={101} text={text(k)} label={`dirección ${text(k)}`} active={state.ip[state.sel] === k} onPress={() => set({ ip: state.ip.map((v, i) => (i === state.sel ? k : v)) })} />
          ))}
          <Caption x={256} y={162} text="Puerta de enlace" />
          {GATEWAYS.map((g, k) => (
            <Chip key={g} x={256 + (k % 2) * 105} y={168 + Math.floor(k / 2) * 28} w={101} text={g} label={`puerta de enlace ${g}`} active={state.gate === k} onPress={() => set({ gate: k })} />
          ))}
          <Caption x={256} y={244} text="Prueba" />
          <SpecRow x={256} y={250} w={208} label="se ven entre sí" value={tested ? (local ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : local ? "ok" : "fail"} />
          <SpecRow x={256} y={277} w={208} label="salen a Internet" value={!tested || !local ? "sin probar" : res.ok ? "sí" : "no"} status={!tested || !local ? "pending" : res.ok ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L46DireccionesIp() {
  const [state, setState] = useNotebookState("tec3-46", INITIAL, validate);
  const result = state.checked ? checkNet(state) : null;
  const pages: NotebookPage[] = [
    { title: "Una dirección por equipo", beats: 2, tutor: { say: ["Sin dirección, un paquete no sabría a qué equipo ir."], doubts: [{ id: "max", label: "¿Por qué hasta 255?", message: "Cada número se guarda en 8 bits. Con 8 bits hay 2⁸ = 256 valores, del 0 al 255." }] } },
    { title: "La red y el equipo", beats: 3, tutor: { say: ["Es como una calle y un número: la primera parte es común y la última distingue a cada uno."], doubts: [{ id: "24", label: "¿Qué significa /24?", message: "Es la misma máscara escrita de otra forma: los 24 primeros bits, es decir, tres números, son de la red." }] } },
    { title: "Dos direcciones reservadas", beats: 2, tutor: { say: ["Ningún equipo puede usar la primera ni la última."] } },
    { title: "El router reparte y da salida", beats: 2, tutor: { say: ["Por eso puedes conectar un móvil sin escribir ninguna dirección."], doubts: [{ id: "publica", label: "¿Es la misma dirección en Internet?", message: "No. Las que empiezan por 192.168 son privadas y se repiten en muchas casas. Hacia fuera, el router usa una dirección pública." }] } },
    { title: "Configura la red de casa", done: result?.ok === true, tutor: { say: ["Prueba y lee qué equipo falla: el aviso dice por qué."], doubts: [{ id: "pista", label: "Dame una pista", message: "Las direcciones válidas empiezan por 192.168.1, no acaban en 0 ni en 255 y no las usa nadie más. La puerta de enlace es la dirección del router." }] } },
  ];
  return (
    <Notebook lessonId="tec3-46" title="Direcciones IP y router" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; dirección IP"
              title="Una dirección por equipo"
              beat={beat}
              steps={[
                <p key="a">Cada equipo de una red tiene una <strong>dirección IP</strong> propia: cuatro números del 0 al 255.</p>,
                <p key="b">El ordenador guarda cada número en 8 bits. En total, la dirección ocupa 32.</p>,
              ]}
            >
              <FourScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; máscara de red"
              title="La red y el equipo"
              beat={beat}
              steps={[
                <p key="a">La <strong>máscara</strong> separa la dirección en dos partes. Con 255.255.255.0, los tres primeros números son la red y el último, el equipo.</p>,
                <p key="b">Dos equipos con la misma parte de red se comunican directamente.</p>,
                <p key="c">Si cambia uno de los tres primeros números, el equipo está en otra red.</p>,
              ]}
            >
              <MaskScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; cuántos caben"
              title="Dos direcciones reservadas"
              beat={beat}
              steps={[
                <p key="a">El último número puede tomar 2⁸ = 256 valores, pero no todos sirven para un equipo.</p>,
                <div key="b">
                  <p>El 0 nombra a la red y el 255 es la <strong>difusión</strong>, que llega a todos. Quedan:</p>
                  <Formula tex={String.raw`2^8 - 2 = 254\ \text{equipos}`} />
                </div>,
              ]}
            >
              <RangeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; DHCP y puerta de enlace"
              title="El router reparte y da salida"
              beat={beat}
              steps={[
                <p key="a">Cuando un equipo se conecta, el router le asigna una dirección libre. Este servicio se llama <strong>DHCP</strong>.</p>,
                <div key="b">
                  <p>El router es también la <strong>puerta de enlace</strong>: por él salen los datos hacia otras redes.</p>
                  <Note tone="blue">A una impresora conviene ponerle una dirección fija, para encontrarla siempre en el mismo sitio.</Note>
                </div>,
              ]}
            >
              <DhcpScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="asignar direcciones"
            title="Configura la red de casa"
            lead={<>Da a cada equipo una dirección fija para que se vean entre sí y salgan a Internet. La máscara es 255.255.255.0.</>}
            hint="Pulsa un equipo y elige su dirección. La puerta de enlace es la misma para los tres."
            action="Probar la conexión"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <NetScene state={state} onChange={(d) => setState((s) => ({ ...d, checked: s.checked && d.ip === s.ip && d.gate === s.gate }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
