"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Dot } from "../tec1/circuitos";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha, Gnd, Led, Res } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { CodeLine, ControlBoard } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 2. Entradas digitales y pulsadores. */

export const PARTS = ["vacío", "cable", "10 kΩ", "pulsador"] as const;
/** Pieza entre 5 V y el pin, pieza entre el pin y 0 V, y lectura que enciende el LED. */
export type Button = { up: number; down: number; when: number };
export type Reading = 0 | 1 | "flota" | "corto" | "medio";

const ohm = (part: number, pressed: boolean) => (part === 1 || (part === 3 && pressed) ? 0 : part === 2 ? 10000 : Infinity);

/** Lo que lee el pin con el pulsador suelto o pulsado. */
export function readPin(b: Pick<Button, "up" | "down">, pressed: boolean): Reading {
  const up = ohm(b.up, pressed);
  const down = ohm(b.down, pressed);
  if (up === 0 && down === 0) return "corto";
  if (up === Infinity && down === Infinity) return "flota";
  if (up === down) return "medio";
  return up < down ? 1 : 0;
}

export function checkButton(b: Button) {
  const idle = readPin(b, false);
  const push = readPin(b, true);
  if (idle === "corto" || push === "corto") return { ok: false, message: `${idle === "corto" ? "Los" : "Al pulsar, los"} 5 V quedan unidos a 0 V sin nada en medio. Es un cortocircuito: hace falta una resistencia.` };
  if (b.up !== 3 && b.down !== 3) return { ok: false, message: "No hay ningún pulsador en el circuito: el pin no puede enterarse de nada." };
  if (idle === "flota" || push === "flota") return { ok: false, message: `Con el botón ${idle === "flota" ? "suelto" : "pulsado"}, el pin queda al aire y lee 0 o 1 al azar. El LED parpadea solo.` };
  if (idle === push) return { ok: false, message: "El pin lee lo mismo con el botón suelto y pulsado." };
  if (push !== b.when) return { ok: false, message: `El circuito está bien, pero al pulsar lee ${push} y el programa enciende con ${b.when}: el LED luce al revés.` };
  return { ok: true, message: `Suelto lee ${idle} y pulsado lee ${push}. La resistencia mantiene el reposo y el programa enciende en el momento justo.` };
}

type State = Button & { sel: number; checked: boolean };
const INITIAL: State = { up: 0, down: 0, when: 1, sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { up: index(s.up, 4, 0), down: index(s.down, 4, 0), when: index(s.when, 2, 1), sel: index(s.sel, 2, 0), checked: s.checked === true };
};

/** Pulsador vertical centrado en (x, y), de 44 de alto. */
function VButton({ x, y, pressed }: { x: number; y: number; pressed: boolean }) {
  const dx = pressed ? 0 : -9;
  const c = pressed ? TPAL.ok : TPAL.ink;
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - 22} V${y - 13} M${x},${y + 13} V${y + 22}`} stroke={TPAL.ink} strokeWidth={2} />
      <path d={`M${x + dx},${y - 13} V${y + 13} M${x + dx},${y} H${x + dx - 11} M${x + dx - 11},${y - 6} V${y + 6}`} stroke={c} strokeWidth={2.4} strokeLinecap="round" />
      {[-13, 13].map((dy) => (
        <circle key={dy} cx={x} cy={y + dy} r={3} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />
      ))}
    </g>
  );
}

function PinScene({ beat }: { beat: number }) {
  const cases = [
    { v: "5 V", r: "1", c: TPAL.ok, y: 80 },
    { v: "0 V", r: "0", c: TPAL.blueprint, y: 160 },
    { v: "al aire", r: "¿?", c: TPAL.warn, y: 240 },
  ];
  return (
    <Lienzo label="Un pin digital lee 1 con 5 voltios, 0 con 0 voltios y un valor al azar si está al aire">
      {() => (
        <>
          <ControlBoard x={250} y={160} w={110} h={230} title="pin 2" />
          {cases.map((k, i) =>
            beat >= i ? (
              <g key={k.v}>
                <T x={62} y={k.y + 5} size={17} bold color={k.c}>
                  {k.v}
                </T>
                {i < 2 ? <Flecha x1={106} y1={k.y} x2={193} y2={k.y} width={2.6} color={k.c} /> : <path d={`M106,${k.y} q8,-14 16,0 t16,0 t16,0 t16,0`} fill="none" stroke={k.c} strokeWidth={2.2} strokeDasharray="5 4" />}
                <Flecha x1={307} y1={k.y} x2={352} y2={k.y} width={2.2} color={k.c} />
                <T x={396} y={k.y + 6} size={19} bold color={k.c}>
                  {`lee ${k.r}`}
                </T>
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Montaje completo con su botón suelto y pulsado. */
function Divider({ x, up, pressed }: { x: number; up: boolean; pressed: boolean }) {
  const v = up ? !pressed : pressed;
  return (
    <g>
      <path d={`M${x},42 V74 M${x},118 V196 M${x},240 V262 M${x},157 H${x + 52}`} stroke={TPAL.ink} strokeWidth={2} />
      <T x={x} y={34} size={14} bold color={TPAL.warn}>
        5 V
      </T>
      <Gnd x={x} y={262} />
      {up ? <Res x={x} y={96} v /> : <VButton x={x} y={96} pressed={pressed} />}
      {up ? <VButton x={x} y={218} pressed={pressed} /> : <Res x={x} y={218} v />}
      <Dot x={x} y={157} />
      <rect x={x + 52} y={142} width={34} height={30} rx={5} fill={v ? TPAL.okSoft : "#ffffff"} stroke={v ? TPAL.ok : TPAL.blueprint} strokeWidth={2} />
      <T x={x + 69} y={163} size={17} bold color={v ? TPAL.ok : TPAL.blueprint}>
        {v ? "1" : "0"}
      </T>
      <T x={x + 14} y={300} size={14} bold color={pressed ? TPAL.ok : TPAL.muted}>
        {pressed ? "pulsado" : "suelto"}
      </T>
    </g>
  );
}

function PullScene({ beat, up }: { beat: number; up: boolean }) {
  return (
    <Lienzo label={up ? "Resistencia a 5 voltios: suelto lee 1 y pulsado lee 0" : "Resistencia a 0 voltios: suelto lee 0 y pulsado lee 1"}>
      {() => (
        <>
          <Divider x={110} up={up} pressed={false} />
          {beat >= 1 && <Divider x={320} up={up} pressed />}
        </>
      )}
    </Lienzo>
  );
}

function ButtonScene({ state, onChange }: { state: State; onChange: (b: Button, sel: number) => void }) {
  const tested = state.checked;
  const res = checkButton(state);
  const b: Button = { up: state.up, down: state.down, when: state.when };
  const reads = [readPin(state, false), readPin(state, true)];
  const lit = reads.map((r) => r === state.when);
  const text = (r: Reading) => (typeof r === "number" ? `lee ${r}` : r === "medio" ? "indefinido" : r);
  const short = tested && reads.includes("corto");
  const X = 74;
  const part = (p: number, y: number) =>
    p === 1 ? <path d={`M${X},${y - 22} V${y + 22}`} stroke={TPAL.ink} strokeWidth={2} /> : p === 2 ? <Res x={X} y={y} v /> : p === 3 ? <VButton x={X} y={y} pressed={false} /> : null;
  return (
    <Lienzo label={`Entre 5 V y el pin, ${PARTS[state.up]}; entre el pin y 0 V, ${PARTS[state.down]}; el LED se enciende si lee ${state.when}`}>
      {() => (
        <>
          <path d={`M${X},30 V48 M${X},92 V150 M${X},194 V212 M${X},121 H134`} stroke={short ? TPAL.warn : TPAL.ink} strokeWidth={short ? 3 : 2} />
          <T x={X} y={22} size={13.5} bold color={TPAL.warn}>
            5 V
          </T>
          <Gnd x={X} y={212} />
          <T x={X + 26} y={222} size={13.5} bold color={TPAL.blueprint}>
            0 V
          </T>
          <Dot x={X} y={121} />
          <ControlBoard x={168} y={121} w={68} h={90} title="pin 2" />
          <path d="M202,121 H224" stroke={TPAL.ink} strokeWidth={2} />
          <circle cx={230} cy={121} r={8} fill={tested && res.ok ? "#ef4444" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.8} />
          <T x={226} y={148} size={12.5} bold>
            LED
          </T>
          {[
            { p: state.up, y: 70 },
            { p: state.down, y: 172 },
          ].map((s, k) => (
            <Press key={k} label={`hueco ${k === 0 ? "de arriba" : "de abajo"}: ${PARTS[s.p]}`} pressed={state.sel === k} onPress={() => onChange(b, k)}>
              <rect x={X - 26} y={s.y - 25} width={52} height={50} rx={6} fill={state.sel === k ? TPAL.accentSoft : "#ffffff"} stroke={state.sel === k ? TPAL.accent : TPAL.steelDark} strokeWidth={state.sel === k ? 2 : 1.3} strokeDasharray={s.p === 0 ? "4 4" : undefined} />
              {part(s.p, s.y)}
            </Press>
          ))}
          {tested && <Badge x={122} y={270} text={res.ok ? "luce solo al pulsar" : short ? "cortocircuito" : reads.includes("flota") ? "el pin está al aire" : "el LED no obedece"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text={`Pieza para el hueco ${state.sel === 0 ? "de arriba" : "de abajo"}`} />
          {PARTS.map((name, k) => (
            <Chip key={name} x={256 + (k % 2) * 105} y={32 + Math.floor(k / 2) * 29} w={101} text={name} label={`poner ${name}`} active={(state.sel === 0 ? state.up : state.down) === k} onPress={() => onChange({ ...b, [state.sel === 0 ? "up" : "down"]: k }, state.sel)} />
          ))}
          <Caption x={256} y={114} text="Programa; enciende el LED si" />
          {[0, 1].map((v) => (
            <Chip key={v} x={256 + v * 105} y={120} w={101} text={`lee ${v}`} label={`encender si lee ${v}`} active={state.when === v} onPress={() => onChange({ ...b, when: v }, state.sel)} />
          ))}
          <Caption x={256} y={172} text="Prueba" />
          {["suelto; apagado", "pulsado; encendido"].map((t, k) => (
            <SpecRow key={t} x={256} y={178 + k * 28} w={208} label={t} value={tested ? text(reads[k]) : "sin probar"} status={!tested ? "pending" : typeof reads[k] === "number" && lit[k] === (k === 1) ? "ok" : "fail"} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

function ProgramScene({ beat }: { beat: number }) {
  const pressed = beat >= 1;
  return (
    <Lienzo label={`Con la resistencia a 5 voltios, el programa enciende el LED cuando lee 0; el botón está ${pressed ? "pulsado" : "suelto"}`}>
      {() => (
        <>
          <Divider x={70} up pressed={pressed} />
          <CodeLine x={220} y={62} w={220} h={32} text="si el pin 2 lee 0" on={pressed} color={TPAL.accent} />
          <CodeLine x={246} y={102} w={194} h={32} text="encender el LED" on={pressed} />
          <CodeLine x={220} y={142} w={220} h={32} text="si no" on={!pressed} color={TPAL.accent} />
          <CodeLine x={246} y={182} w={194} h={32} text="apagar el LED" on={!pressed} />
          <g transform={`translate(330 264) scale(1.3)`}>
            <Led x={0} y={0} on={pressed} />
          </g>
        </>
      )}
    </Lienzo>
  );
}

export default function L37Pulsadores() {
  const [state, setState] = useNotebookState("tec3-37", INITIAL, validate);
  const result = state.checked ? checkButton(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un pin que lee 0 o 1", beats: 3, tutor: { say: ["Un pin sin conectar no lee 0: lee cualquier cosa."], doubts: [{ id: "aire", label: "¿Por qué lee al azar?", message: "El pin es muy sensible. Sin conexión, basta acercar la mano o un cable para cambiar lo que lee." }] } },
    { title: "Una resistencia a 0 V", beats: 2, tutor: { say: ["Este montaje se llama pull-down: la resistencia tira del pin hacia abajo."] } },
    { title: "Una resistencia a 5 V", beats: 2, tutor: { say: ["Aquí todo va al revés: pulsar da 0."], doubts: [{ id: "interna", label: "¿Hay que ponerla siempre?", message: "Muchas placas llevan una resistencia pull-up dentro. Se activa desde el programa, con INPUT_PULLUP en Arduino." }] } },
    { title: "El programa pregunta", beats: 2, tutor: { say: ["El programa debe preguntar por el valor que da ese montaje al pulsar."] } },
    { title: "Conecta un pulsador", done: result?.ok === true, tutor: { say: ["Imagina el pin con el botón suelto y después con el botón pulsado."], doubts: [{ id: "pista", label: "Dame una pista", message: "Uno de los huecos lleva el pulsador y el otro, la resistencia. El orden decide si el programa debe buscar un 0 o un 1." }] } },
  ];
  return (
    <Notebook lessonId="tec3-37" title="Entradas digitales" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; lectura digital"
              title="Un pin que lee 0 o 1"
              beat={beat}
              steps={[
                <p key="a">Un pin de <strong>entrada digital</strong> solo distingue dos niveles. Si recibe 5&nbsp;V, lee 1.</p>,
                <p key="b">Si recibe 0&nbsp;V, lee 0.</p>,
                <p key="c">Si no está conectado a nada, queda <strong>al aire</strong> y su lectura cambia al azar.</p>,
              ]}
            >
              <PinScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; pull-down"
              title="Una resistencia a 0 V"
              beat={beat}
              steps={[
                <p key="a">Un pulsador suelto dejaría el pin al aire. Una <strong>resistencia pull-down</strong> lo une a 0&nbsp;V y, en reposo, lee 0.</p>,
                <p key="b">Al pulsar, el pin recibe los 5&nbsp;V directamente y lee 1. La resistencia evita el cortocircuito.</p>,
              ]}
            >
              <PullScene beat={beat} up={false} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; pull-up"
              title="Una resistencia a 5 V"
              beat={beat}
              steps={[
                <p key="a">También se puede intercambiar el montaje. La <strong>resistencia pull-up</strong> une el pin a 5&nbsp;V y, en reposo, lee 1.</p>,
                <p key="b">Al pulsar, el pin queda unido a 0&nbsp;V y lee 0.</p>,
              ]}
            >
              <PullScene beat={beat} up />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; condición"
              title="El programa pregunta"
              beat={beat}
              steps={[
                <p key="a">El programa lee el pin en cada vuelta y decide con un <strong>si… si no</strong>. Suelto lee 1, y el LED sigue apagado.</p>,
                <div key="b">
                  <p>Al pulsar lee 0 y se cumple la condición.</p>
                  <Note tone="blue">Una pulsación dura unas décimas de segundo. Como el bucle se repite miles de veces, la placa no se la pierde.</Note>
                </div>,
              ]}
            >
              <ProgramScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="montar una entrada"
            title="Conecta un pulsador"
            lead={<>El LED debe lucir solo mientras se pulsa el botón. El pin nunca puede quedar al aire ni haber un cortocircuito.</>}
            hint="Pulsa un hueco del circuito y elige la pieza. Después elige qué lectura enciende el LED."
            action="Probar el botón"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ButtonScene state={state} onChange={(b, sel) => setState((s) => ({ ...b, sel, checked: s.checked && b.up === s.up && b.down === s.down && b.when === s.when }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
