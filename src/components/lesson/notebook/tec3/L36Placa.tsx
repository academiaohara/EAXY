"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha, Led } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";
import { CodeLine, CodeSlot, ControlBoard } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 1. Programar una placa: setup y loop. */

export const BLOCKS = [
  { name: "vacío", ms: 0 },
  { name: "pin 13; salida", ms: 0 },
  { name: "encender", ms: 0 },
  { name: "apagar", ms: 0 },
  { name: "esperar 0,5 s", ms: 500 },
  { name: "esperar 1 s", ms: 1000 },
  { name: "esperar 2 s", ms: 2000 },
] as const;

/** `prog[0]` va en setup; las otras cuatro casillas, en loop. */
export type Blink = readonly number[];
export type Segment = { lit: boolean; ms: number };

/** Ejecuta setup una vez y loop tres. Devuelve los tramos de luz y lo que dura el ciclo ya estable. */
export function runBlink(prog: Blink) {
  let output = false;
  let level = false;
  const all: Segment[] = [];
  let last: Segment[] = [];
  const exec = (b: number, out: Segment[]) => {
    if (b === 1) output = true;
    if (b === 2) level = true;
    if (b === 3) level = false;
    if (BLOCKS[b].ms > 0) out.push({ lit: output && level, ms: BLOCKS[b].ms });
  };
  exec(prog[0], all);
  for (let k = 0; k < 3; k += 1) {
    last = [];
    prog.slice(1).forEach((b) => exec(b, last));
    all.push(...last);
  }
  const sum = (lit: boolean) => last.filter((s) => s.lit === lit).reduce((a, s) => a + s.ms, 0);
  return { output, segments: all, on: sum(true), off: sum(false) };
}

export function checkBlink(prog: Blink) {
  const r = runBlink(prog);
  if (!r.output) return { ok: false, message: "El LED no luce: nadie ha dicho a la placa que el pin 13 es una salida. Eso se prepara una vez, al principio." };
  if (r.on + r.off === 0) return { ok: false, message: "Sin esperas, la placa repite el bucle miles de veces por segundo y no se distingue ningún destello." };
  if (r.on === 0) return { ok: false, message: "El LED no llega a verse encendido. Después de encender hace falta una espera." };
  if (r.off === 0) return { ok: false, message: "El LED se queda siempre encendido. Hay que apagarlo y esperar antes de repetir." };
  if (r.on > 1000) return { ok: false, message: `Luce ${n(r.on / 1000)} s seguidos y el destello debe durar 1 s como máximo.` };
  if (r.off < 2 * r.on) return { ok: false, message: `Luce ${n(r.on / 1000)} s y descansa ${n(r.off / 1000)} s. El descanso debe durar al menos el doble.` };
  return { ok: true, message: `Destello de ${n(r.on / 1000)} s y descanso de ${n(r.off / 1000)} s, repetidos sin parar. El faro funciona solo.` };
}

type State = { prog: number[]; sel: number; checked: boolean };
const INITIAL: State = { prog: [0, 0, 0, 0, 0], sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.prog) ? s.prog : [];
  return { prog: [0, 1, 2, 3, 4].map((k) => index(p[k], BLOCKS.length, 0)), sel: index(s.sel, 5, 0), checked: s.checked === true };
};

function BoardScene({ beat }: { beat: number }) {
  const col = (x: number, items: string[], c: string) =>
    items.map((t, k) => (
      <g key={t}>
        <rect x={x} y={82 + k * 56} width={108} height={36} rx={7} fill="#ffffff" stroke={c} strokeWidth={2} />
        <T x={x + 54} y={105 + k * 56} size={14.5} bold color={c}>
          {t}
        </T>
      </g>
    ));
  return (
    <Lienzo label="Placa de control con entradas a la izquierda y salidas a la derecha">
      {() => (
        <>
          <ControlBoard x={240} y={156} w={116} h={176} title="placa" sub={beat >= 2 ? "programa" : undefined} />
          {beat >= 0 && (
            <g>
              <T x={70} y={62} size={15} bold color={TPAL.blueprint}>
                entradas
              </T>
              {col(16, ["pulsador", "sensor de luz", "distancia"], TPAL.blueprint)}
              {[100, 156, 212].map((y) => (
                <Flecha key={y} x1={126} y1={y} x2={178} y2={y} width={2.2} color={TPAL.blueprint} />
              ))}
            </g>
          )}
          {beat >= 1 && (
            <g>
              <T x={410} y={62} size={15} bold color={TPAL.ok}>
                salidas
              </T>
              {col(356, ["LED", "zumbador", "motor"], TPAL.ok)}
              {[100, 156, 212].map((y) => (
                <Flecha key={y} x1={302} y1={y} x2={354} y2={y} width={2.2} color={TPAL.ok} />
              ))}
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={284} text="el programa decide qué sale" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function SetupLoopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un programa tiene una parte setup, que se ejecuta una vez, y una parte loop, que se repite">
      {() => (
        <>
          <rect x={70} y={30} width={250} height={76} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={beat === 0 ? 2.4 : 1.4} />
          <T x={84} y={52} size={15} bold anchor="start" color={TPAL.blueprint}>
            setup
          </T>
          <CodeLine x={84} y={64} w={222} text="el pin 13 es una salida" on={beat === 0} />
          <T x={336} y={73} size={15} bold anchor="start" color={TPAL.blueprint}>
            una vez
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={195} y1={108} x2={195} y2={130} width={2.4} />
              <rect x={70} y={132} width={250} height={136} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={beat >= 1 ? 2.4 : 1.4} />
              <T x={84} y={154} size={15} bold anchor="start" color={TPAL.accent}>
                loop
              </T>
              {["leer el pulsador", "decidir", "encender o apagar"].map((t, k) => (
                <CodeLine key={t} x={84} y={164 + k * 32} w={222} text={t} color={TPAL.accent} />
              ))}
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M320,248 H352 V148 H328" fill="none" stroke={TPAL.accent} strokeWidth={2.4} />
              <Flecha x1={340} y1={148} x2={322} y2={148} width={2.4} color={TPAL.accent} />
              <T x={362} y={203} size={15} bold anchor="start" color={TPAL.accent}>
                sin parar
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TimelineScene({ beat }: { beat: number }) {
  const px = (ms: number) => 40 + ms * 0.13;
  return (
    <Lienzo label="Un LED encendido 300 milisegundos y apagado 700 milisegundos en cada vuelta del bucle">
      {() => (
        <>
          {["encender", "esperar 300 ms", "apagar", "esperar 700 ms"].map((t, k) => (
            <CodeLine key={t} x={40} y={24 + k * 31} w={150} text={t} on={beat === 0 ? k < 2 : beat === 1 ? k >= 2 : false} />
          ))}
          <g transform="translate(330 82) scale(1.5) translate(-330 -82)">
            <Led x={330} y={82} on={beat === 0} />
          </g>
          <line x1={40} x2={440} y1={240} y2={240} stroke={TPAL.ink} strokeWidth={1.5} />
          {[0, 1, 2].map((k) =>
            beat >= 2 || k === 0 ? (
              <g key={k}>
                <rect x={px(k * 1000)} y={200} width={39} height={40} fill="#fca5a5" stroke={TPAL.warn} strokeWidth={1.4} />
              </g>
            ) : null,
          )}
          <T x={px(150)} y={192} size={13.5} bold color={TPAL.warn}>
            300
          </T>
          {beat >= 1 && (
            <T x={px(650)} y={226} size={13.5} bold color={TPAL.muted}>
              700
            </T>
          )}
          {beat >= 2 && (
            <g>
              <path d={`M${px(0)},250 V264 M${px(1000)},250 V264 M${px(0)},257 H${px(1000)}`} stroke={TPAL.accent} strokeWidth={1.8} />
              <T x={px(500)} y={280} size={14.5} bold color={TPAL.accent}>
                un ciclo; 1000 ms
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LighthouseScene({ state, onChange }: { state: State; onChange: (prog: number[], sel: number) => void }) {
  const tested = state.checked;
  const run = runBlink(state.prog);
  const res = checkBlink(state.prog);
  const total = run.segments.reduce((a, s) => a + s.ms, 0);
  const clock = useLiveClock(tested && total > 0, 1);
  const at = total > 0 ? (clock * 1000) % total : 0;
  const starts = run.segments.map((_, k) => run.segments.slice(0, k).reduce((a, s) => a + s.ms, 0));
  const now = run.segments.findIndex((s, k) => at < starts[k] + s.ms);
  const lit = tested && (clock === 0 ? run.on > 0 : run.segments[now]?.lit === true);
  const scale = 172 / Math.max(total, 1);
  const slot = (k: number, y: number) => (
    <CodeSlot
      key={k}
      x={58}
      y={y}
      w={134}
      text={BLOCKS[state.prog[k]].name}
      empty={state.prog[k] === 0}
      active={state.sel === k}
      label={`casilla ${k + 1}, ${k === 0 ? "setup" : "loop"}: ${BLOCKS[state.prog[k]].name}`}
      onPress={() => onChange(state.prog, k)}
    />
  );
  return (
    <Lienzo label={`Programa del faro: setup, ${BLOCKS[state.prog[0]].name}; loop, ${state.prog.slice(1).map((b) => BLOCKS[b].name).join(", ")}`}>
      {() => (
        <>
          <rect x={8} y={12} width={192} height={40} rx={7} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.4} />
          <T x={16} y={37} size={13.5} bold anchor="start" color={TPAL.blueprint}>
            setup
          </T>
          {slot(0, 19)}
          <rect x={8} y={60} width={192} height={132} rx={7} fill={TPAL.accentSoft} fillOpacity={0.6} stroke={TPAL.accent} strokeWidth={1.4} />
          <T x={16} y={86} size={13.5} bold anchor="start" color={TPAL.accent}>
            loop
          </T>
          {[1, 2, 3, 4].map((k) => slot(k, 68 + (k - 1) * 30))}
          <path d="M200,180 H214 V74 H206" fill="none" stroke={TPAL.accent} strokeWidth={2} />
          <Flecha x1={212} y1={74} x2={202} y2={74} width={2} color={TPAL.accent} />

          <path d="M14,282 L20,222 H40 L46,282 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={1.6} />
          {lit && <circle cx={30} cy={213} r={17} fill="#fde047" fillOpacity={0.55} />}
          <rect x={22} y={205} width={16} height={17} rx={3} fill={lit ? "#facc15" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.6} />
          <line x1={60} x2={234} y1={252} y2={252} stroke={TPAL.ink} strokeWidth={1.4} />
          {tested && run.segments.map((s, k) => (s.lit ? <rect key={k} x={q(61 + starts[k] * scale)} y={226} width={q(s.ms * scale)} height={26} fill="#facc15" stroke={TPAL.ink} strokeWidth={1} /> : null))}
          <T x={147} y={268} size={12.5} color={TPAL.muted}>
            {tested ? "tres vueltas del bucle" : "tiempo encendido"}
          </T>
          {tested && <Badge x={147} y={294} text={res.ok ? "el faro destella" : !run.output ? "el pin no está listo" : "no cumple el ritmo"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={20} text={`Bloque para la casilla ${state.sel + 1}`} />
          {BLOCKS.map((b, k) => (
            <Chip key={b.name} x={256 + (k % 2) * 105} y={26 + Math.floor(k / 2) * 29} w={101} text={b.name} label={`poner ${b.name}`} active={state.prog[state.sel] === k} onPress={() => onChange(state.prog.map((v, i) => (i === state.sel ? k : v)), state.sel)} />
          ))}
          <Caption x={256} y={168} text="Prueba" />
          <SpecRow x={256} y={174} w={208} label="destello de 0,5 a 1 s" value={tested ? `${n(run.on / 1000)} s` : "sin probar"} status={!tested ? "pending" : run.on >= 500 && run.on <= 1000 ? "ok" : "fail"} />
          <SpecRow x={256} y={202} w={208} label="descanso ≥ el doble" value={tested ? `${n(run.off / 1000)} s` : "sin probar"} status={!tested ? "pending" : run.on > 0 && run.off >= 2 * run.on ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L36Placa() {
  const [state, setState] = useNotebookState("tec3-36", INITIAL, validate);
  const result = state.checked ? checkBlink(state.prog) : null;
  const pages: NotebookPage[] = [
    { title: "Un ordenador con pines", beats: 3, tutor: { say: ["Una vez cargado el programa, la placa ya no necesita el ordenador."], doubts: [{ id: "cual", label: "¿Qué placas hay?", message: "Arduino, micro:bit y ESP32 son las más usadas en clase y en casa. Se programan con bloques o con texto." }] } },
    { title: "Una vez y sin parar", beats: 3, tutor: { say: ["Pregúntate siempre: ¿esto hay que hacerlo una vez o continuamente?"] } },
    { title: "El LED que parpadea", beats: 3, tutor: { say: ["La placa mide el tiempo en milisegundos: 1000 ms son 1 s."], doubts: [{ id: "delay", label: "¿Cómo se escribe en Arduino?", message: "Con digitalWrite(13, HIGH) para encender, digitalWrite(13, LOW) para apagar y delay(300) para esperar 300 ms." }] } },
    { title: "Programa un faro", done: result?.ok === true, tutor: { say: ["Rellena las casillas y lee el programa de arriba abajo, como lo haría la placa."], doubts: [{ id: "pista", label: "Dame una pista", message: "En loop hacen falta dos órdenes y dos esperas, alternadas. La espera que sigue a «apagar» es la larga." }] } },
  ];
  return (
    <Notebook lessonId="tec3-36" title="Programar una placa" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; placa de control"
              title="Un ordenador con pines"
              beat={beat}
              steps={[
                <p key="a">Una <strong>placa de control</strong> es un pequeño ordenador con <strong>pines</strong>. Por los de entrada recibe datos.</p>,
                <p key="b">Por los de salida maneja luces, sonidos y motores.</p>,
                <p key="c">El programa se escribe en el ordenador y se <strong>carga</strong> en la placa, que desde entonces lo ejecuta sola.</p>,
              ]}
            >
              <BoardScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; setup y loop"
              title="Una vez y sin parar"
              beat={beat}
              steps={[
                <p key="a">El programa tiene dos partes. <strong>setup</strong> se ejecuta una vez, al encender la placa, y prepara los pines.</p>,
                <p key="b">Después empieza <strong>loop</strong>, con lo que la placa debe hacer en todo momento.</p>,
                <p key="c">Al terminar la última instrucción vuelve a la primera, miles de veces por segundo.</p>,
              ]}
            >
              <SetupLoopScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; tiempo"
              title="El LED que parpadea"
              beat={beat}
              steps={[
                <p key="a">Se enciende el LED y se espera. Durante la <strong>espera</strong>, la salida se queda como estaba.</p>,
                <p key="b">Después se apaga y se vuelve a esperar.</p>,
                <div key="c">
                  <p>La suma de las esperas es lo que dura el ciclo:</p>
                  <Formula tex={String.raw`300 + 700 = 1000\ \text{ms}`} />
                  <Note tone="blue">El LED luce 300 de cada 1000 ms: el 30 % del tiempo.</Note>
                </div>,
              ]}
            >
              <TimelineScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="escribir un programa"
            title="Programa un faro"
            lead={<>El faro debe dar destellos de 0,5 a 1&nbsp;s y descansar, como mínimo, el doble de tiempo.</>}
            hint="Pulsa una casilla del programa y elige su bloque. El LED está en el pin 13."
            action="Cargar el programa"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LighthouseScene state={state} onChange={(prog, sel) => setState((s) => ({ prog, sel, checked: s.checked && prog === s.prog }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
