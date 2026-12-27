"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";
import { Device, duration } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 1. Componentes y periféricos. */

export const DEVICES = ["pantalla", "unidad de copia", "teclado", "ratón"] as const;
/** Conexiones del portátil; `rate` en MB/s para datos. */
export const PORTS = [
  { name: "sin conectar", rate: 0 },
  { name: "HDMI", rate: 0 },
  { name: "USB 2.0", rate: 60 },
  { name: "USB 3.0", rate: 625 },
  { name: "Bluetooth", rate: 0.25 },
] as const;
export const UNITS = [
  { name: "pendrive", rate: 30 },
  { name: "disco", rate: 120 },
  { name: "SSD", rate: 500 },
] as const;
export const SIZE = 30000;
export const LIMIT = 300;
export type Desk = { conn: readonly number[]; unit: number };

/** Velocidad real de la copia: manda el más lento de los dos, la conexión o la unidad. */
export const copyRate = (d: Desk) => Math.min(PORTS[d.conn[1]].rate, UNITS[d.unit].rate);
export const copyTime = (d: Desk) => (copyRate(d) > 0 ? SIZE / copyRate(d) : Infinity);
/** Los dos primeros aparatos que comparten un puerto de cable, o null. */
export function clash(d: Desk): [number, number] | null {
  for (let a = 0; a < 4; a += 1) for (let b = a + 1; b < 4; b += 1) if (d.conn[a] === d.conn[b] && d.conn[a] > 0 && d.conn[a] < 4) return [a, b];
  return null;
}
export const deskTests = (d: Desk) => {
  const free = clash(d) === null;
  return [free && d.conn[0] === 1, free && copyTime(d) <= LIMIT, free && d.conn[2] >= 2 && d.conn[3] >= 2];
};

export function checkDesk(d: Desk) {
  const off = d.conn.indexOf(0);
  if (off >= 0) return { ok: false, message: `Falta por conectar: ${DEVICES[off]}.` };
  const c = clash(d);
  if (c) return { ok: false, message: `En el puerto ${PORTS[d.conn[c[0]]].name} solo cabe un aparato, y has puesto dos: ${DEVICES[c[0]]} y ${DEVICES[c[1]]}.` };
  if (d.conn[0] !== 1) return { ok: false, message: `La pantalla se queda en negro: el ${PORTS[d.conn[0]].name} de este portátil no lleva vídeo.` };
  const time = copyTime(d);
  if (time > LIMIT) {
    const port = PORTS[d.conn[1]].rate <= UNITS[d.unit].rate;
    return { ok: false, message: `La copia tarda ${duration(time)}. ${port ? `El freno es la conexión: ${PORTS[d.conn[1]].name} pasa ${n(PORTS[d.conn[1]].rate)} MB/s como máximo.` : `El freno es la unidad, que escribe a ${UNITS[d.unit].rate} MB/s.`}` };
  }
  return { ok: true, message: `Todo funciona y la copia tarda ${duration(time)}, a ${copyRate(d)} MB/s. El teclado y el ratón envían tan pocos datos que les basta una conexión lenta.` };
}

type State = { conn: number[]; unit: number; sel: number; checked: boolean };
const INITIAL: State = { conn: [0, 0, 0, 0], unit: 0, sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = Array.isArray(s.conn) ? s.conn : [];
  return { conn: [0, 1, 2, 3].map((k) => index(c[k], 5, 0)), unit: index(s.unit, 3, 0), sel: index(s.sel, 4, 0), checked: s.checked === true };
};

function InsideScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Procesador, memoria RAM y almacenamiento unidos por la placa base">
      {() => (
        <>
          <rect x={24} y={54} width={432} height={190} rx={12} fill="none" stroke={TPAL.steelDark} strokeWidth={1.8} strokeDasharray="7 6" />
          <T x={240} y={234} size={15} color={TPAL.muted}>
            placa base
          </T>
          <Block x={240} y={142} w={116} h={62} title="procesador" sub="calcula" color={TPAL.accent} />
          {beat >= 1 && (
            <g>
              <Block x={92} y={142} w={104} h={62} title="memoria RAM" sub="datos en uso" />
              <Flecha x1={148} y1={134} x2={178} y2={134} width={2.2} />
              <Flecha x1={178} y1={152} x2={148} y2={152} width={2.2} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Block x={390} y={142} w={108} h={62} title="SSD o disco" sub="guarda archivos" color={TPAL.ok} />
              <Flecha x1={302} y1={134} x2={332} y2={134} width={2.2} />
              <Flecha x1={332} y1={152} x2={302} y2={152} width={2.2} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PeripheralScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Periféricos de entrada, de salida y de almacenamiento alrededor del ordenador">
      {() => (
        <>
          <Device x={240} y={134} kind="portatil" k={2.2} />
          <Block x={74} y={134} w={110} h={58} title="entrada" sub="teclado, cámara" />
          <Flecha x1={132} y1={134} x2={190} y2={134} width={2.8} color={TPAL.blueprint} />
          {beat >= 1 && (
            <g>
              <Block x={406} y={134} w={114} h={58} title="salida" sub="pantalla, altavoz" color={TPAL.ok} />
              <Flecha x1={290} y1={134} x2={344} y2={134} width={2.8} color={TPAL.ok} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Block x={240} y={258} w={140} h={54} title="almacenamiento" sub="pendrive, disco" color={TPAL.accent} />
              <Flecha x1={230} y1={166} x2={230} y2={226} width={2.6} color={TPAL.accent} />
              <Flecha x1={250} y1={226} x2={250} y2={166} width={2.6} color={TPAL.accent} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BottleneckScene({ beat }: { beat: number }) {
  const slow = beat >= 1;
  return (
    <Lienzo label={slow ? "El cable admite 625 megabytes por segundo, pero el disco solo escribe 100" : "Un USB 3.0 deja pasar 625 megabytes por segundo"}>
      {() => (
        <>
          <Device x={62} y={140} kind="portatil" k={1.7} />
          <path d={slow ? "M112,96 H270 L300,128 H372 V152 H300 L270,184 H112 Z" : "M112,96 H372 V184 H112 Z"} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.2} strokeLinejoin="round" />
          <Flecha x1={126} y1={140} x2={250} y2={140} width={4} color={TPAL.water} head={9} />
          <T x={190} y={84} size={16} bold color={TPAL.water}>
            USB 3.0; 625 MB/s
          </T>
          <Block x={418} y={140} w={76} h={56} title="disco" color={slow ? TPAL.warn : TPAL.steelStroke} />
          {slow && (
            <T x={372} y={218} size={16} bold color={TPAL.warn}>
              escribe a 100 MB/s
            </T>
          )}
          {slow && <Badge x={240} y={272} text="manda el más lento; 100 MB/s" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

const PORT_Y = [0, 76, 116, 156, 196];

function DeskScene({ state, onChange }: { state: State; onChange: (d: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const pass = deskTests(state);
  const res = checkDesk(state);
  const set = (d: Partial<State>) => onChange({ conn: state.conn, unit: state.unit, sel: state.sel, ...d });
  const works = (k: number) => (k === 0 ? pass[0] : k === 1 ? pass[1] : pass[2]);
  const time = copyTime(state);
  return (
    <Lienzo label={`Portátil con ${DEVICES.map((d, k) => `${d}: ${PORTS[state.conn[k]].name}`).join("; ")}`}>
      {() => (
        <>
          <rect x={158} y={32} width={80} height={192} rx={10} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={198} y={51} size={13} color={TPAL.blueprint}>
            portátil
          </T>
          {PORTS.map((p, k) =>
            k === 0 ? null : (
              <g key={p.name}>
                <rect x={152} y={PORT_Y[k] - 7} width={12} height={14} rx={2} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.4} />
                <T x={170} y={PORT_Y[k] + 4} size={12.5} bold anchor="start">
                  {p.name}
                </T>
              </g>
            ),
          )}
          {DEVICES.map((d, k) => {
            const y = 66 + k * 48;
            const c = state.conn[k];
            const color = !tested ? TPAL.ink : works(k) ? TPAL.ok : TPAL.warn;
            return (
              <g key={d}>
                {c > 0 && <path d={`M106,${y} C130,${y} 128,${PORT_Y[c]} 152,${PORT_Y[c]}`} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={c === 4 ? "3 5" : undefined} strokeLinecap="round" pointerEvents="none" />}
                <Press label={`${d}: ${PORTS[c].name}`} pressed={state.sel === k} onPress={() => set({ sel: k })}>
                  <rect x={8} y={y - 18} width={98} height={36} rx={7} fill={state.sel === k ? TPAL.accentSoft : "#ffffff"} stroke={state.sel === k ? TPAL.accent : TPAL.steelDark} strokeWidth={state.sel === k ? 2 : 1.3} />
                  <T x={57} y={y + 5} size={13} bold color={state.sel === k ? TPAL.accent : TPAL.ink}>
                    {k === 1 ? UNITS[state.unit].name : d}
                  </T>
                </Press>
              </g>
            );
          })}
          {tested && <Badge x={122} y={262} text={res.ok ? "puesto preparado" : `funcionan ${pass.filter(Boolean).length} de 3 cosas`} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text={`Conexión; ${state.sel === 1 ? UNITS[state.unit].name : DEVICES[state.sel]}`} />
          {PORTS.map((p, k) => (
            <Chip key={p.name} x={256 + (k % 2) * 105} y={32 + Math.floor(k / 2) * 28} w={101} text={p.name} label={`conectar por ${p.name}`} active={state.conn[state.sel] === k} onPress={() => set({ conn: state.conn.map((v, i) => (i === state.sel ? k : v)) })} />
          ))}
          <Caption x={256} y={134} text="Unidad de copia" />
          {UNITS.map((u, k) => (
            <Chip key={u.name} x={256 + k * 70} y={140} w={66} text={u.name} label={`unidad: ${u.name}, ${u.rate} MB/s`} active={state.unit === k} onPress={() => set({ unit: k })} />
          ))}
          <T x={256} y={180} size={12.5} anchor="start" color={TPAL.muted}>
            {`escribe a ${UNITS[state.unit].rate} MB/s`}
          </T>
          <Caption x={256} y={208} text="Prueba" />
          <SpecRow x={256} y={214} w={208} label="se ve la pantalla" value={tested ? (pass[0] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : pass[0] ? "ok" : "fail"} />
          <SpecRow x={256} y={241} w={208} label="copia en ≤ 5 min" value={tested ? (time === Infinity || clash(state) ? "no copia" : duration(time)) : "sin probar"} status={!tested ? "pending" : pass[1] ? "ok" : "fail"} />
          <SpecRow x={256} y={268} w={208} label="teclado y ratón" value={tested ? (pass[2] ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : pass[2] ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L44Componentes() {
  const [state, setState] = useNotebookState("tec3-44", INITIAL, validate);
  const result = state.checked ? checkDesk(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un ordenador por dentro", beats: 3, tutor: { say: ["Un móvil, una consola y un portátil llevan lo mismo por dentro, con otro tamaño."], doubts: [{ id: "ram", label: "¿Por qué no basta con el disco?", message: "Porque es mucho más lento. La RAM tiene a mano lo que estás usando, pero se borra al apagar." }] } },
    { title: "Entrar, salir y guardar", beats: 3, tutor: { say: ["Fíjate en hacia dónde van los datos: eso decide el tipo."], doubts: [{ id: "tactil", label: "¿Y una pantalla táctil?", message: "Es de entrada y de salida: muestra la imagen y también envía dónde has tocado." }, { id: "driver", label: "¿Qué es un controlador?", message: "Un programa que traduce las órdenes del sistema operativo para un aparato concreto. Si falta, el ordenador no reconoce el periférico." }] } },
    { title: "Manda el más lento", beats: 2, tutor: { say: ["Las conexiones se anuncian en gigabits y los archivos se miden en megabytes. Un byte son 8 bits."] } },
    { title: "Prepara un puesto de vídeo", done: result?.ok === true, tutor: { say: ["Hay más de una forma de repartir las conexiones."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para copiar 30 GB en 5 minutos hacen falta 100 MB/s. Tienen que llegar a esa cifra la unidad y también su conexión." }] } },
  ];
  return (
    <Notebook lessonId="tec3-44" title="Componentes y periféricos" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; componentes"
              title="Un ordenador por dentro"
              beat={beat}
              steps={[
                <p key="a">El <strong>procesador</strong> ejecuta las instrucciones. Va montado en la placa base, que une todos los componentes.</p>,
                <p key="b">La <strong>memoria RAM</strong> guarda lo que se está usando en cada momento.</p>,
                <p key="c">El <strong>almacenamiento</strong>, un SSD o un disco, conserva los archivos al apagar.</p>,
              ]}
            >
              <InsideScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; periféricos"
              title="Entrar, salir y guardar"
              beat={beat}
              steps={[
                <p key="a">Un <strong>periférico</strong> es un aparato que se conecta al ordenador. Los de entrada le envían datos.</p>,
                <p key="b">Los de salida los reciben y los muestran.</p>,
                <p key="c">Los de almacenamiento hacen las dos cosas: escriben archivos y los leen.</p>,
              ]}
            >
              <PeripheralScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; velocidad de copia"
              title="Manda el más lento"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Un puerto USB 3.0 transmite 5000 megabits por segundo. En megabytes:</p>
                  <Formula tex={String.raw`\dfrac{5000}{8} = 625\ \text{MB/s}`} />
                </div>,
                <div key="b">
                  <p>Si el disco escribe a 100&nbsp;MB/s, la copia va a esa velocidad. Con 2000&nbsp;MB:</p>
                  <Formula tex={String.raw`\dfrac{2000}{100} = 20\ \text{s}`} />
                  <Note tone="blue">Cambiar el cable por otro más rápido no serviría de nada.</Note>
                </div>,
              ]}
            >
              <BottleneckScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="conectar periféricos"
            title="Prepara un puesto de vídeo"
            lead={<>Conecta los cuatro aparatos. La copia de 30&nbsp;GB de vídeo debe tardar 5&nbsp;minutos como máximo.</>}
            hint="Pulsa un aparato y elige su conexión. En cada puerto cabe un aparato; por Bluetooth se pueden unir varios."
            action="Encender el puesto"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DeskScene state={state} onChange={(d) => setState((s) => ({ ...d, checked: s.checked && d.conn === s.conn && d.unit === s.unit }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
