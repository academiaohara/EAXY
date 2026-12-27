"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Cap, Flecha, Gnd, Led, Res, ohms } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Chip8, Pantalla, wavePath } from "./electronica";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 6. Circuitos integrados: el temporizador 555. */

export const RA = [1000, 10_000, 47_000, 100_000] as const;
export const RB = [10_000, 47_000, 100_000] as const;
/** Condensador, en µF. */
export const CS = [1, 10, 47] as const;
export const FREQ: readonly [number, number] = [1, 2];
export const MAX_DUTY = 0.6;
export type Blink = { ra: number; rb: number; c: number };
export const freqOf = (b: Blink) => 1.44 / ((RA[b.ra] + 2 * RB[b.rb]) * CS[b.c] * 1e-6);
/** Fracción del ciclo con la luz encendida. */
export const dutyOf = (b: Blink) => (RA[b.ra] + RB[b.rb]) / (RA[b.ra] + 2 * RB[b.rb]);
const paced = (b: Blink) => freqOf(b) >= FREQ[0] && freqOf(b) <= FREQ[1];
const saves = (b: Blink) => dutyOf(b) <= MAX_DUTY;

export function checkBlink(b: Blink) {
  const f = freqOf(b);
  if (f > FREQ[1]) return { ok: false, message: `Parpadea ${n(f, 1)} veces por segundo${f > 25 ? " y el ojo la ve siempre encendida" : ""}. Para ir más despacio hacen falta más ohmios o más microfaradios.` };
  if (f < FREQ[0]) return { ok: false, message: `Solo da ${n(f, 2)} destellos por segundo: tarda ${n(1 / f, 1)} s en repetirse. Reduce las resistencias o el condensador.` };
  if (!saves(b)) return { ok: false, message: `El ritmo es bueno, pero la luz pasa encendida el ${n(dutyOf(b) * 100, 0)} % del tiempo y gasta demasiada pila. RA solo interviene en la carga: hazla menor respecto a RB.` };
  return { ok: true, message: `Da ${n(f, 1)} destellos por segundo y está encendida el ${n(dutyOf(b) * 100, 0)} % del tiempo.` };
}

type State = Blink & { checked: boolean };
const INITIAL: State = { ra: 3, rb: 0, c: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ra: index(s.ra, 4, 3), rb: index(s.rb, 3, 0), c: index(s.c, 3, 0), checked: s.checked === true };
};

/** Carga del condensador entre 1/3 y 2/3 de la pila; `u` es el avance del ciclo y `d`, la parte de carga. */
export const capAt = (u: number, d: number) => (u < d ? 1 - (2 / 3) * 0.5 ** (u / d) : (2 / 3) * 0.5 ** ((u - d) / (1 - d)));

function ChipScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un circuito integrado de ocho patillas" : "La muesca señala el lado de la patilla 1"}>
      {() => (
        <>
          <Chip8 x={210} y={160} name="555" k={2.5} />
          {beat >= 1 && (
            <g>
              <Flecha x1={330} y1={40} x2={234} y2={66} color={TPAL.accent} width={2.6} head={7} />
              <T x={338} y={44} size={19} bold anchor="start" color={TPAL.accent}>
                muesca
              </T>
              <Flecha x1={62} y1={64} x2={104} y2={86} color={TPAL.warn} width={2.6} head={7} />
              <T x={56} y={56} size={19} bold color={TPAL.warn}>
                patilla 1
              </T>
              <T x={332} y={98} size={16} bold anchor="start" color={TPAL.blueprint}>
                8; pila +
              </T>
              <T x={86} y={188} size={16} bold anchor="end" color={TPAL.blueprint}>
                3; salida
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MonoScene({ beat }: { beat: number }) {
  const rise = (u: number) => (u < 0.15 ? 0 : u < 0.7 ? 1 - Math.exp((-1.1 * (u - 0.15)) / 0.55) : 0);
  return (
    <Lienzo label={beat === 0 ? "Al pulsar, el condensador se carga hasta dos tercios de la pila" : "La salida está encendida 11 segundos"}>
      {(id) => (
        <>
          <Pantalla id={`${id}-c`} x={110} y={36} w={340} h={104} zero={132}>
            <path d="M110,72 H450" stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 5" />
            <path d={wavePath((u) => rise(u) * 90, 110, 132, 340, 340)} fill="none" stroke={TPAL.blueprint} strokeWidth={3} />
          </Pantalla>
          <T x={102} y={78} size={16} bold anchor="end" color={TPAL.accent}>
            2/3 de pila
          </T>
          <T x={102} y={126} size={16} bold anchor="end" color={TPAL.blueprint}>
            condensador
          </T>
          <Flecha x1={161} y1={18} x2={161} y2={34} color={TPAL.warn} width={2.4} head={6} />
          <T x={172} y={24} size={16} bold anchor="start" color={TPAL.warn}>
            se pulsa
          </T>
          {beat >= 1 && (
            <g>
              <Pantalla id={`${id}-o`} x={110} y={164} w={340} h={70} zero={226}>
                <path d="M110,226 H161 V180 H348 V226 H450" fill="none" stroke={TPAL.ok} strokeWidth={3.2} strokeLinejoin="round" />
              </Pantalla>
              <T x={102} y={206} size={16} bold anchor="end" color={TPAL.ok}>
                luz
              </T>
              <path d="M161,244 v8 H348 v-8" fill="none" stroke={TPAL.ink} strokeWidth={2} />
              <T x={254} y={276} size={19} bold>
                11 s
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function AstableScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const d = 2 / 3;
  const u = (t / 1.8) % 1;
  return (
    <Lienzo label={beat === 0 ? "El condensador se carga y se descarga sin parar" : "La salida se enciende en la carga y se apaga en la descarga"}>
      {(id) => (
        <>
          <Pantalla id={`${id}-c`} x={110} y={40} w={340} h={100} zero={134} cols={6}>
            <path d={wavePath((v) => capAt((v * 3) % 1, d) * 88, 110, 134, 340, 300)} fill="none" stroke={TPAL.blueprint} strokeWidth={3} />
          </Pantalla>
          <T x={102} y={96} size={16} bold anchor="end" color={TPAL.blueprint}>
            condensador
          </T>
          {beat >= 1 && (
            <g>
              <Pantalla id={`${id}-o`} x={110} y={164} w={340} h={64} zero={220} cols={6}>
                <path d={[0, 1, 2].map((k) => `${k ? "L" : "M"}${q(110 + k * 113.33)},220 V178 H${q(110 + (k + d) * 113.33)} V220`).join(" ") + " H450"} fill="none" stroke={TPAL.ok} strokeWidth={3.2} strokeLinejoin="round" />
              </Pantalla>
              <Led x={60} y={196} on={u < d} />
              <path d={`M110,240 v8 H${q(110 + d * 113.33)} v-8`} fill="none" stroke={TPAL.ok} strokeWidth={2} />
              <T x={148} y={270} size={16} bold color={TPAL.ok}>
                RA y RB
              </T>
              <path d={`M${q(114 + d * 113.33)},240 v8 H223 v-8`} fill="none" stroke={TPAL.warn} strokeWidth={2} />
              <T x={206} y={270} size={16} bold color={TPAL.warn}>
                RB
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BlinkScene({ state, onChange }: { state: State; onChange: (b: Blink) => void }) {
  const b: Blink = { ra: state.ra, rb: state.rb, c: state.c };
  const tested = state.checked;
  const res = checkBlink(b);
  const t = useLiveClock(tested, 1);
  const f = freqOf(b);
  const d = dutyOf(b);
  const lit = tested && (f > 12 || (t * f) % 1 < d);
  // En pantalla, 3 s de señal; si va muy rápida se ve como una banda llena.
  const cycles = Math.min(f * 3, 60);
  const wave = Array.from({ length: Math.ceil(cycles) }, (_, k) => `${k ? "L" : "M"}${q(14 + (k / cycles) * 222)},252 V218 H${q(14 + ((k + d) / cycles) * 222)} V252`).join(" ") + " H236";
  return (
    <Lienzo label={`Intermitente con RA de ${ohms(RA[b.ra])}, RB de ${ohms(RB[b.rb])} y condensador de ${CS[b.c]} microfaradios`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Luz trasera de bicicleta" />
          <path d="M58,34 V196 M58,34 H136 V74 M58,82 H108 M58,146 H108 M174,110 H212 V194 M136,146 V176" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <T x={146} y={42} size={13} bold anchor="start" color={TPAL.warn}>
            + 9 V
          </T>
          <Res x={58} y={58} v />
          <Res x={58} y={114} v />
          <T x={46} y={56} size={13} bold anchor="end" color={TPAL.muted}>
            RA
          </T>
          <T x={46} y={112} size={13} bold anchor="end" color={TPAL.muted}>
            RB
          </T>
          <Cap x={58} y={170} polar={b.c > 0} />
          <T x={82} y={184} size={13} bold anchor="start" color={TPAL.blueprint}>
            {`${CS[b.c]} µF`}
          </T>
          <Gnd x={58} y={196} />
          <Chip8 x={140} y={110} name="555" k={0.95} numbers={false} />
          <Gnd x={136} y={176} />
          <Res x={212} y={138} v />
          <Led x={212} y={178} rot={90} on={lit} />
          <Gnd x={212} y={194} />

          <Pantalla id={`${id}-w`} x={14} y={210} w={222} h={48} zero={252} cols={6}>
            {tested && <path d={wave} fill="none" stroke={res.ok ? TPAL.ok : TPAL.warn} strokeWidth={cycles > 20 ? 1.4 : 2.4} strokeLinejoin="round" />}
          </Pantalla>
          <T x={125} y={276} size={12} color={TPAL.muted}>
            3 segundos de luz
          </T>
          {tested && <Badge x={125} y={300} text={res.ok ? "buen intermitente" : f > FREQ[1] ? "demasiado rápida" : f < FREQ[0] ? "demasiado lenta" : "gasta mucha pila"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Resistencia RA" options={RA.map(ohms)} active={b.ra} name="RA" onPick={(ra) => onChange({ ...b, ra })} />
          <Fila y={70} title="Resistencia RB" options={RB.map(ohms)} active={b.rb} name="RB" onPick={(rb) => onChange({ ...b, rb })} />
          <Fila y={120} title="Condensador" options={CS.map((v) => `${v} µF`)} active={b.c} name="condensador" onPick={(c) => onChange({ ...b, c })} />
          <SpecRow x={256} y={184} w={208} label="de 1 a 2 por segundo" value={tested ? n(f, f < 10 ? 2 : 0) : "sin probar"} status={mark(tested, paced(b))} />
          <SpecRow x={256} y={212} w={208} label="encendida ≤ 60 %" value={tested ? `${n(d * 100, 0)} %` : "sin probar"} status={mark(tested, saves(b))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L26Temporizador() {
  const [state, setState] = useNotebookState("tec4-26", INITIAL, validate);
  const result = state.checked ? checkBlink(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un circuito dentro de un chip", beats: 2, tutor: { say: ["Antes de conectar un integrado, busca la muesca y su hoja de características."], doubts: [{ id: "hoja", label: "¿Qué trae la hoja?", message: "Para qué sirve cada patilla, qué tensión admite y cuánta corriente puede dar. La publica el fabricante." }] } },
    { title: "Un solo pulso", beats: 2, tutor: { say: ["Así funciona la luz de una escalera: se pulsa una vez y se apaga sola."] } },
    { title: "Una luz que parpadea", beats: 2, tutor: { say: ["Sin pulsador: cada descarga pone en marcha la carga siguiente."], doubts: [{ id: "mitad", label: "¿Puede estar apagada más tiempo?", message: "Con este montaje, no. La carga atraviesa RA y RB, y la descarga solo RB; por eso siempre pasa encendida más de la mitad." }] } },
    { title: "La luz de una bicicleta", done: result?.ok === true, tutor: { say: ["El condensador cambia el ritmo sin tocar el reparto entre encendida y apagada."], doubts: [{ id: "pista", label: "Dame una pista", message: "Con RA mucho menor que RB, la luz pasa encendida casi la mitad del tiempo. Después ajusta el ritmo con C." }] } },
  ];
  return (
    <Notebook lessonId="tec4-26" title="El temporizador 555" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; circuitos integrados"
              title="Un circuito dentro de un chip"
              beat={beat}
              steps={[
                <p key="a">Un <strong>circuito integrado</strong> reúne muchos componentes en una lámina de silicio. Algunos llevan miles de millones de transistores; el <strong>555</strong>, unas pocas decenas.</p>,
                <div key="b">
                  <p>La <strong>muesca</strong> indica cómo se coloca. A su izquierda está la patilla 1 y las demás se cuentan en sentido antihorario.</p>
                  <Note tone="blue">Si se conecta al revés, el chip puede quemarse.</Note>
                </div>,
              ]}
            >
              <ChipScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; modo monoestable"
              title="Un solo pulso"
              beat={beat}
              steps={[
                <p key="a">El 555 mide el tiempo con un condensador. Al pulsar, se carga a través de una resistencia hasta dos tercios de la pila.</p>,
                <div key="b">
                  <p>Mientras se carga, la salida está encendida. Con 100&nbsp;kΩ y 100&nbsp;µF:</p>
                  <Formula tex={String.raw`t = 1{,}1 \cdot R \cdot C`} />
                  <Formula tex={String.raw`1{,}1 \cdot 100\,000 \cdot 0{,}0001 = 11\ \text{s}`} />
                  <p>Es el modo <strong>monoestable</strong>.</p>
                </div>,
              ]}
            >
              <MonoScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; modo astable"
              title="Una luz que parpadea"
              beat={beat}
              steps={[
                <p key="a">En el modo <strong>astable</strong>, el condensador se carga y se descarga una y otra vez, entre un tercio y dos tercios de la pila.</p>,
                <div key="b">
                  <p>La luz se enciende en la carga, que pasa por R<sub>A</sub> y R<sub>B</sub>, y se apaga en la descarga, que solo pasa por R<sub>B</sub>:</p>
                  <Formula tex={String.raw`f = \dfrac{1{,}44}{(R_A + 2 R_B) \cdot C}`} />
                  <p>Parte del tiempo encendida:</p>
                  <Formula tex={String.raw`\dfrac{R_A + R_B}{R_A + 2 R_B}`} />
                </div>,
              ]}
            >
              <AstableScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un intermitente"
            title="La luz de una bicicleta"
            lead={<>La luz trasera debe dar de 1 a 2 destellos por segundo y estar encendida el 60&nbsp;% del tiempo como máximo, para ahorrar pila.</>}
            hint="Elige las dos resistencias y el condensador, y enciende la luz."
            action="Encender la luz"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BlinkScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
