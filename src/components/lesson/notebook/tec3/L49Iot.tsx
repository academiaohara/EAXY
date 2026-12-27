"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Block } from "./control";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow } from "./piezas";
import { Device, duration } from "./redes";

/** Tecnología 3.º ESO · 07 Redes y dispositivos digitales · 6. Internet de las cosas. */

/** Alcance (m) y carga que gasta cada envío (mA·s). */
export const RADIOS = [
  { name: "Bluetooth", range: 10, cost: 20 },
  { name: "Wi-Fi", range: 50, cost: 400 },
  { name: "LoRa", range: 5000, cost: 120 },
] as const;
/** Minutos entre dos envíos. */
export const EVERY = [
  { name: "1 min", min: 1 },
  { name: "10 min", min: 10 },
  { name: "1 h", min: 60 },
  { name: "1 día", min: 1440 },
] as const;
export const BATTERIES = [500, 2000] as const;
export const LOST = ["cerrar la válvula", "dejarla como esté"] as const;
export const DISTANCE = 800;
/** Consumo dormido, en mA. */
export const SLEEP = 0.02;
export type Node = { radio: number; every: number; battery: number; lost: number };
export const meanCurrent = (d: Node) => SLEEP + RADIOS[d.radio].cost / (EVERY[d.every].min * 60);
export const lifeDays = (d: Node) => BATTERIES[d.battery] / meanCurrent(d) / 24;

export function checkNode(d: Node) {
  const r = RADIOS[d.radio];
  if (r.range < DISTANCE) return { ok: false, message: `Los datos no llegan a casa: ${r.name} alcanza unos ${r.range} m y el huerto está a ${DISTANCE}.` };
  if (EVERY[d.every].min > 60) return { ok: false, message: "Con un solo dato al día, la tierra puede pasar horas seca o encharcada antes de que el sistema se entere." };
  const life = lifeDays(d);
  if (life < 365) return { ok: false, message: `La batería dura ${duration(life * 86400)}. Cada envío gasta mucho: puedes enviar menos veces o poner una batería mayor.` };
  if (d.lost === 1) return { ok: false, message: "Se corta la conexión mientras riega, nadie ordena parar y el huerto se inunda. Al perder la conexión, el sistema debe quedar en un estado seguro." };
  return { ok: true, message: `Los datos llegan, la batería dura ${duration(life * 86400)} y, si falla la conexión, la válvula se cierra sola.` };
}

type State = Node & { checked: boolean };
const INITIAL: State = { radio: 1, every: 0, battery: 0, lost: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { radio: index(s.radio, 3, 1), every: index(s.every, 4, 0), battery: index(s.battery, 2, 0), lost: index(s.lost, 2, 1), checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un sensor envía datos a la nube, el móvil los muestra y la orden vuelve a un actuador">
      {() => (
        <>
          <Block x={82} y={96} w={116} h={56} title="sensor" sub="mide la humedad" />
          {beat >= 1 && (
            <g>
              <Flecha x1={144} y1={96} x2={196} y2={96} width={2.6} color={TPAL.blueprint} />
              <Device x={240} y={96} kind="nube" k={2.2} label="nube" color={TPAL.water} size={15.5} />
              <Flecha x1={284} y1={96} x2={352} y2={96} width={2.6} color={TPAL.blueprint} />
              <Device x={394} y={94} kind="movil" k={2.1} label="aplicación" size={15.5} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M394,160 V230 H156" fill="none" stroke={TPAL.accent} strokeWidth={2.6} strokeLinejoin="round" />
              <Flecha x1={170} y1={230} x2={144} y2={230} width={2.6} color={TPAL.accent} />
              <T x={280} y={220} size={15} bold color={TPAL.accent}>
                orden
              </T>
              <Block x={82} y={230} w={116} h={56} title="actuador" sub="abre el riego" color={TPAL.accent} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RadiosScene({ beat }: { beat: number }) {
  const rows = [
    { name: "Bluetooth", w: 26, note: "unos 10 m; gasta poco", c: TPAL.blueprint },
    { name: "Wi-Fi", w: 74, note: "unos 50 m; gasta mucho", c: TPAL.warn },
    { name: "LoRa", w: 330, note: "varios kilómetros; pocos datos", c: TPAL.ok },
  ];
  return (
    <Lienzo label="Alcance de Bluetooth, Wi-Fi y LoRa, sin escala">
      {() => (
        <>
          {rows.map((r, k) =>
            beat >= k ? (
              <g key={r.name}>
                <T x={24} y={66 + k * 80} size={16} bold anchor="start" color={r.c}>
                  {r.name}
                </T>
                <rect x={110} y={50 + k * 80} width={r.w} height={22} rx={4} fill={r.c} fillOpacity={0.25} stroke={r.c} strokeWidth={2} />
                <T x={110} y={92 + k * 80} size={14.5} anchor="start">
                  {r.note}
                </T>
              </g>
            ) : null,
          )}
          <T x={240} y={296} size={13} color={TPAL.muted}>
            barras sin escala
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SleepScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="El sensor duerme casi siempre y solo despierta un instante para enviar">
      {() => (
        <>
          <path d="M50,60 V210 H440" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <T x={52} y={48} size={14.5} color={TPAL.muted}>
            consumo
          </T>
          <T x={414} y={232} size={14.5} color={TPAL.muted}>
            tiempo
          </T>
          <path d="M50,204 H100 V84 H110 V204 H210 V84 H220 V204 H320 V84 H330 V204 H430" fill="none" stroke={TPAL.accent} strokeWidth={2.8} strokeLinejoin="round" />
          <T x={150} y={80} size={15} bold color={TPAL.accent}>
            envía
          </T>
          <T x={265} y={194} size={15} bold color={TPAL.muted}>
            duerme
          </T>
          {beat >= 1 && (
            <g>
              <line x1={50} x2={430} y1={180} y2={180} stroke={TPAL.ok} strokeWidth={2.4} strokeDasharray="7 5" />
              <T x={390} y={170} size={15} bold color={TPAL.ok}>
                media; 0,1 mA
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function OrchardScene({ state, onChange }: { state: State; onChange: (d: Node) => void }) {
  const tested = state.checked;
  const res = checkNode(state);
  const r = RADIOS[state.radio];
  const reaches = r.range >= DISTANCE;
  const life = lifeDays(state);
  const flood = tested && !res.ok && reaches && state.every < 3 && life >= 365;
  const set = (d: Partial<Node>) => onChange({ radio: state.radio, every: state.every, battery: state.battery, lost: state.lost, ...d });
  const reach = reaches ? 134 : 14 + r.range * 0.5;
  const row = (ok: boolean) => (!tested ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Sensor de riego por ${r.name}, un dato cada ${EVERY[state.every].name} y batería de ${BATTERIES[state.battery]} miliamperios hora`}>
      {() => (
        <>
          <path d="M8,206 H236" stroke={TPAL.woodStroke} strokeWidth={3} strokeLinecap="round" />
          <path d="M182,206 V172 L206,152 L230,172 V206 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} strokeLinejoin="round" />
          <T x={206} y={222} size={13} bold color={TPAL.blueprint}>
            casa
          </T>
          <rect x={26} y={146} width={30} height={34} rx={4} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.2} />
          <path d="M34,180 V216 M48,180 V216" stroke={TPAL.accent} strokeWidth={2.6} strokeLinecap="round" />
          <T x={46} y={136} size={13} bold color={TPAL.accent}>
            sensor
          </T>
          {[84, 112, 140].map((x) => (
            <path key={x} d={`M${x},206 V184 M${x},194 q-12,-2 -13,-13 q12,1 13,13 M${x},190 q11,-2 12,-12 q-11,1 -12,12`} fill="none" stroke={TPAL.ok} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {flood && <path d="M66,206 q10,-9 20,0 t20,0 t20,0 t20,0 t20,0 V212 H66 Z" fill={TPAL.water} fillOpacity={0.55} stroke={TPAL.water} strokeWidth={1.6} />}
          {tested && (
            <g pointerEvents="none">
              <path d={`M60,152 Q${q(60 + reach / 2)},${reaches ? 84 : 140} ${q(60 + reach)},${reaches ? 156 : 150}`} fill="none" stroke={reaches ? TPAL.ok : TPAL.warn} strokeWidth={2.6} strokeDasharray="6 5" strokeLinecap="round" />
            </g>
          )}
          <path d="M42,240 V250 M206,240 V250 M42,245 H206" stroke={TPAL.muted} strokeWidth={1.6} />
          <T x={124} y={262} size={13.5} bold color={TPAL.muted}>
            {`${DISTANCE} m`}
          </T>
          {tested && <Badge x={122} y={288} text={res.ok ? "riego bajo control" : !reaches ? "la señal no llega" : state.every === 3 ? "datos demasiado viejos" : flood ? "huerto inundado" : "batería agotada"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Conexión" />
          {RADIOS.map((x, k) => (
            <Chip key={x.name} x={256 + k * 70} y={32} w={66} text={x.name} label={`conexión ${x.name}`} active={state.radio === k} onPress={() => set({ radio: k })} />
          ))}
          <Caption x={256} y={76} text="Un dato cada" />
          {EVERY.map((x, k) => (
            <Chip key={x.name} x={256 + k * 53} y={82} w={49} text={x.name} label={`un dato cada ${x.name}`} active={state.every === k} onPress={() => set({ every: k })} />
          ))}
          <Caption x={256} y={126} text="Batería" />
          {BATTERIES.map((x, k) => (
            <Chip key={x} x={256 + k * 105} y={132} w={101} text={`${x} mAh`} label={`batería de ${x} mAh`} active={state.battery === k} onPress={() => set({ battery: k })} />
          ))}
          <Caption x={256} y={176} text="Si pierde la conexión" />
          {LOST.map((x, k) => (
            <Chip key={x} x={256 + k * 105} y={182} w={101} text={x} label={x} active={state.lost === k} onPress={() => set({ lost: k })} />
          ))}
          <SpecRow x={256} y={216} w={208} label="llega a casa" value={tested ? (reaches ? "sí" : "no") : "sin probar"} status={row(reaches)} />
          <SpecRow x={256} y={241} w={208} label="dato cada hora o menos" value={tested ? (state.every < 3 ? "sí" : "no") : ""} status={row(state.every < 3)} />
          <SpecRow x={256} y={266} w={208} label="batería ≥ 1 año" value={tested ? duration(life * 86400) : "sin probar"} status={row(life >= 365)} />
          <SpecRow x={256} y={291} w={208} label="segura sin conexión" value={tested ? (state.lost === 0 ? "sí" : "no") : "sin probar"} status={row(state.lost === 0)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L49Iot() {
  const [state, setState] = useNotebookState("tec3-49", INITIAL, validate);
  const result = state.checked ? checkNode(state) : null;
  const pages: NotebookPage[] = [
    { title: "Objetos que se conectan", beats: 3, tutor: { say: ["Un termostato, una pulsera o una farola pueden formar parte del Internet de las cosas."], doubts: [{ id: "riesgo", label: "¿Tienen algún riesgo?", message: "Sí. Muchos salen de fábrica con una contraseña conocida. Hay que cambiarla y mantener el aparato actualizado." }] } },
    { title: "Elegir la conexión", beats: 3, tutor: { say: ["No hay una conexión mejor que todas: se elige según la distancia y el consumo."], doubts: [{ id: "lora", label: "¿Por qué no usar siempre LoRa?", message: "Porque transmite muy pocos datos. Le basta para una temperatura, pero no para una foto." }] } },
    { title: "Dormir para durar", beats: 2, tutor: { say: ["Un buen sensor pasa dormido casi todo el tiempo."] } },
    { title: "Riega un huerto a distancia", done: result?.ok === true, tutor: { say: ["Piensa también en qué pasa cuando algo falla."], doubts: [{ id: "pista", label: "Dame una pista", message: "El huerto está a 800 m, y eso descarta dos conexiones. Después, separa los envíos hasta que la batería aguante un año." }] } },
  ];
  return (
    <Notebook lessonId="tec3-49" title="Internet de las cosas" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; IoT"
              title="Objetos que se conectan"
              beat={beat}
              steps={[
                <p key="a">El <strong>Internet de las cosas</strong> conecta objetos a la red. Todo empieza en un sensor, que mide.</p>,
                <p key="b">Los datos se guardan en la nube y se consultan desde una aplicación.</p>,
                <p key="c">La orden puede volver al objeto, donde un <strong>actuador</strong> la cumple.</p>,
              ]}
            >
              <ChainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; conexiones"
              title="Elegir la conexión"
              beat={beat}
              steps={[
                <p key="a"><strong>Bluetooth</strong> gasta poco y sirve para aparatos muy próximos, como una pulsera y un móvil.</p>,
                <p key="b">El Wi-Fi transmite muchos datos dentro de casa, con más consumo.</p>,
                <p key="c"><strong>LoRa</strong> llega a varios kilómetros enviando muy pocos datos.</p>,
              ]}
            >
              <RadiosScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; batería"
              title="Dormir para durar"
              beat={beat}
              steps={[
                <p key="a">El sensor despierta, envía el dato y vuelve a dormirse. Cuantos menos envíos, menos gasta.</p>,
                <div key="b">
                  <p>Con un consumo medio de 0,1&nbsp;mA, una batería de 2000&nbsp;mAh dura:</p>
                  <Formula tex={String.raw`\dfrac{2000}{0{,}1} = 20\,000\ \text{h}`} />
                  <Formula tex={String.raw`\dfrac{20\,000}{24} \approx 833\ \text{días}`} />
                  <Note tone="blue">Son más de dos años sin cambiarla.</Note>
                </div>,
              ]}
            >
              <SleepScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseñar un objeto conectado"
            title="Riega un huerto a distancia"
            lead={<>El sensor debe enviar un dato cada hora, como mínimo, y funcionar un año sin cambiar la batería.</>}
            hint="Elige la conexión, cada cuánto envía, la batería y qué hace la válvula del riego si se pierde la conexión."
            action="Poner en marcha"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <OrchardScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
