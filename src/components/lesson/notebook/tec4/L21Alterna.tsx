"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Pantalla, Rotor, wavePath } from "./electronica";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 1. Corriente continua y corriente alterna. */

export const RPMS = [1000, 1500, 3000, 3600] as const;
export const PAIRS = [1, 2, 3] as const;
export const TURNS = [100, 150, 200, 300] as const;
/** Tensión que aguanta el aislante de los cables, en V. */
export const INSULATION = [250, 300, 400] as const;
/** Voltios de pico por espira y por hercio de este alternador. */
export const K = 0.0325;
export const RMS: readonly [number, number] = [220, 240];
export type Genset = { rpm: number; pairs: number; turns: number; ins: number };
export const freqOf = (g: Genset) => (PAIRS[g.pairs] * RPMS[g.rpm]) / 60;
export const peakOf = (g: Genset) => K * TURNS[g.turns] * freqOf(g);
export const rmsOf = (g: Genset) => peakOf(g) / Math.SQRT2;
const inTune = (g: Genset) => Math.abs(freqOf(g) - 50) < 0.5;
const inRange = (g: Genset) => rmsOf(g) >= RMS[0] && rmsOf(g) <= RMS[1];
const holds = (g: Genset) => INSULATION[g.ins] >= peakOf(g);

export function checkGenset(g: Genset) {
  const f = freqOf(g);
  const v = rmsOf(g);
  if (!inTune(g)) return { ok: false, message: `La tensión da ${n(f, 0)} ciclos por segundo y la nevera necesita 50. Cambia la velocidad o los pares de polos.` };
  if (!inRange(g)) return { ok: false, message: `La frecuencia es buena, pero la tensión eficaz es de ${n(v, 0)} V. ${v < RMS[0] ? "Faltan" : "Sobran"} espiras en la bobina.` };
  if (!holds(g)) return { ok: false, message: `El aislante aguanta ${INSULATION[g.ins]} V y la tensión llega a ${n(peakOf(g), 0)} V en cada cresta: salta una chispa. El aislante debe resistir el pico.` };
  return { ok: true, message: `Salen ${n(f, 0)} Hz y ${n(v, 0)} V eficaces, y el aislante resiste el pico de ${n(peakOf(g), 0)} V.` };
}

type State = Genset & { checked: boolean };
const INITIAL: State = { rpm: 0, pairs: 0, turns: 0, ins: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { rpm: index(s.rpm, 4, 0), pairs: index(s.pairs, 3, 0), turns: index(s.turns, 4, 0), ins: index(s.ins, 3, 0), checked: s.checked === true };
};

function TwoScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La tensión de una pila es una línea horizontal" : "La tensión del enchufe es una onda que cambia de signo"}>
      {(id) => (
        <>
          <TechBattery x={68} y={84} />
          <T x={68} y={136} size={17} bold color={TPAL.blueprint}>
            pila
          </T>
          <Pantalla id={`${id}-a`} x={150} y={36} w={300} h={100} zero={116}>
            <path d="M150,66 H450" stroke={TPAL.blueprint} strokeWidth={3.4} />
          </Pantalla>
          {beat >= 1 && (
            <g>
              <rect x={40} y={200} width={56} height={56} rx={9} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
              <circle cx={68} cy={228} r={19} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.8} />
              <circle cx={60} cy={228} r={3.4} fill={TPAL.ink} />
              <circle cx={76} cy={228} r={3.4} fill={TPAL.ink} />
              <T x={68} y={280} size={17} bold color={TPAL.warn}>
                enchufe
              </T>
              <Pantalla id={`${id}-b`} x={150} y={176} w={300} h={110} zero={231}>
                <path d={wavePath((u) => 42 * Math.sin(6 * Math.PI * u), 150, 231, 300)} fill="none" stroke={TPAL.warn} strokeWidth={3.4} />
              </Pantalla>
              <T x={140} y={204} size={18} bold color={TPAL.warn}>
                +
              </T>
              <T x={140} y={270} size={18} bold color={TPAL.warn}>
                −
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RotorScene({ beat }: { beat: number }) {
  const pairs = beat >= 2 ? 2 : 1;
  const t = useLiveClock(true, 1);
  const turn = (t * 0.25) % 1;
  return (
    <Lienzo label={`Un imán con ${pairs === 1 ? "un par" : "dos pares"} de polos gira junto a una bobina y crea ${pairs === 1 ? "un ciclo" : "dos ciclos"} por vuelta`}>
      {(id) => (
        <>
          <Rotor x={100} y={140} r={50} pairs={pairs} angle={turn * 2 * Math.PI} />
          <Turn cx={100} cy={140} r={64} from={-150} to={-60} width={2.6} />
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M166,${128 + k * 16} h22`} stroke={TPAL.copperMid} strokeWidth={7} strokeLinecap="round" transform={`translate(0 12)`} />
          ))}
          <T x={178} y={196} size={16} bold color={TPAL.copperDark}>
            bobina
          </T>
          <Pantalla id={`${id}-r`} x={222} y={80} w={234} h={120} zero={140} cols={4}>
            <path d={wavePath((u) => 44 * Math.sin(2 * Math.PI * pairs * u), 222, 140, 234)} fill="none" stroke={TPAL.warn} strokeWidth={3.2} />
            <line x1={q(222 + 234 * turn)} x2={q(222 + 234 * turn)} y1={80} y2={200} stroke={TPAL.accent} strokeWidth={2} />
          </Pantalla>
          <T x={339} y={66} size={17} bold color={TPAL.accent}>
            una vuelta del imán
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M222,216 v10 h${234 / pairs} v-10`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} />
              <T x={222 + 117 / pairs} y={248} size={18} bold color={TPAL.blueprint}>
                {pairs === 1 ? "T = 20 ms" : "T = 10 ms"}
              </T>
            </g>
          )}
          <T x={100} y={244} size={17} bold>
            3000 rpm
          </T>
          <T x={100} y={268} size={16} color={TPAL.muted}>
            {pairs === 1 ? "1 par de polos" : "2 pares de polos"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function RmsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La onda llega a 325 voltios de pico" : "Una alterna de 325 voltios de pico enciende la lámpara igual que una continua de 230"}>
      {(id) => (
        <>
          <Pantalla id={`${id}-e`} x={86} y={34} w={300} h={150} zero={109}>
            <path d={wavePath((u) => 60 * Math.sin(4 * Math.PI * u), 86, 109, 300)} fill="none" stroke={TPAL.warn} strokeWidth={3.2} />
            {beat >= 1 && <path d={`M86,${q(109 - 42.4)} H386`} stroke={TPAL.blueprint} strokeWidth={2.8} strokeDasharray="9 6" />}
          </Pantalla>
          <T x={76} y={48} size={16} bold anchor="end" color={TPAL.warn}>
            325 V
          </T>
          <T x={76} y={114} size={16} bold anchor="end" color={TPAL.muted}>
            0
          </T>
          {beat >= 1 && (
            <g>
              <T x={396} y={73} size={16} bold anchor="start" color={TPAL.blueprint}>
                230 V
              </T>
              <TechLamp x={150} y={236} glow={0.9} />
              <TechLamp x={330} y={236} glow={0.9} />
              <T x={240} y={243} size={26} bold color={TPAL.ok}>
                =
              </T>
              <T x={150} y={288} size={16} bold color={TPAL.warn}>
                alterna; pico 325 V
              </T>
              <T x={330} y={288} size={16} bold color={TPAL.blueprint}>
                continua; 230 V
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function GensetScene({ state, onChange }: { state: State; onChange: (g: Genset) => void }) {
  const g: Genset = { rpm: state.rpm, pairs: state.pairs, turns: state.turns, ins: state.ins };
  const tested = state.checked;
  const res = checkGenset(g);
  const clock = useLiveClock(tested, 1);
  const f = freqOf(g);
  const scale = 52 / 400;
  return (
    <Lienzo label={`Alternador a ${RPMS[g.rpm]} revoluciones por minuto con ${PAIRS[g.pairs]} pares de polos y ${TURNS[g.turns]} espiras`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Grupo electrógeno" />
          <Rotor x={66} y={80} r={36} pairs={PAIRS[g.pairs]} angle={clock * (RPMS[g.rpm] / 1000) * 1.6} />
          {Array.from({ length: TURNS[g.turns] / 50 }, (_, k) => (
            <path key={k} d={`M114,${q(80 + (k - (TURNS[g.turns] / 50 - 1) / 2) * 9)} h20`} stroke={TPAL.copperMid} strokeWidth={5.4} strokeLinecap="round" />
          ))}
          <path d="M136,80 H176" stroke={tested && !holds(g) ? TPAL.warn : TPAL.ink} strokeWidth={2} />
          <path d="M136,80 H176" stroke={TPAL.copperLight} strokeOpacity={0.7} strokeWidth={4 + g.ins * 3} />
          <path d="M136,80 H176" stroke={TPAL.copperDark} strokeWidth={2} />
          <rect x={176} y={42} width={46} height={76} rx={4} fill={tested && res.ok ? TPAL.okSoft : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={2} />
          <path d="M176,66 H222 M183,52 v8 M183,74 v14" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinecap="round" />
          <T x={199} y={134} size={13} bold>
            nevera
          </T>
          {tested && !holds(g) && inRange(g) && inTune(g) && <path d="M152,62 l8,12 h-8 l8,16" fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />}

          <Pantalla id={`${id}-g`} x={14} y={148} w={222} h={116} zero={206}>
            <path d={wavePath((u) => 325 * scale * Math.sin(4 * Math.PI * u), 14, 206, 222)} fill="none" stroke={TPAL.ok} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="5 5" />
            {tested && <path d={wavePath((u) => peakOf(g) * scale * Math.sin(2 * Math.PI * f * 0.04 * u), 14, 206, 222, 260)} fill="none" stroke={res.ok ? TPAL.ok : TPAL.warn} strokeWidth={2.6} />}
          </Pantalla>
          <T x={125} y={280} size={12} color={TPAL.muted}>
            40 ms; a trazos, la onda que se busca
          </T>
          {tested && <Badge x={125} y={302} text={res.ok ? "la nevera arranca" : !inTune(g) ? "mala frecuencia" : !inRange(g) ? "mala tensión" : "falla el aislante"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Velocidad en rpm" options={RPMS.map(String)} active={g.rpm} name="velocidad" onPick={(rpm) => onChange({ ...g, rpm })} />
          <Fila y={62} title="Pares de polos" options={PAIRS.map(String)} active={g.pairs} name="pares de polos" onPick={(pairs) => onChange({ ...g, pairs })} />
          <Fila y={104} title="Espiras de la bobina" options={TURNS.map(String)} active={g.turns} name="espiras" onPick={(turns) => onChange({ ...g, turns })} />
          <Fila y={146} title="El aislante aguanta" options={INSULATION.map((v) => `${v} V`)} active={g.ins} name="aislante" onPick={(ins) => onChange({ ...g, ins })} />
          <SpecRow x={256} y={196} w={208} label="50 Hz" value={tested ? `${n(f, 0)} Hz` : "sin probar"} status={mark(tested, inTune(g))} />
          <SpecRow x={256} y={224} w={208} label="de 220 a 240 V eficaces" value={tested ? `${n(rmsOf(g), 0)} V` : "sin probar"} status={mark(tested, inRange(g))} />
          <SpecRow x={256} y={252} w={208} label="aguanta el pico" value={tested ? `${n(peakOf(g), 0)} V` : "sin probar"} status={mark(tested, holds(g))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L21Alterna() {
  const [state, setState] = useNotebookState("tec4-21", INITIAL, validate);
  const result = state.checked ? checkGenset(state) : null;
  const pages: NotebookPage[] = [
    { title: "Dos formas de corriente", beats: 2, tutor: { say: ["Fíjate en la línea del cero: la alterna pasa al otro lado; la continua, no."], doubts: [{ id: "porque", label: "¿Por qué la red usa alterna?", message: "Porque un transformador puede subir y bajar su tensión. Así se transporta con poca corriente y se pierde menos en los cables." }] } },
    { title: "La frecuencia sale del giro", beats: 3, tutor: { say: ["Cada par de polos que pasa ante la bobina dibuja un ciclo completo."] } },
    { title: "El valor eficaz", beats: 2, tutor: { say: ["Los aparatos se rotulan con el valor eficaz; el aislante se elige con el de pico."], doubts: [{ id: "raiz", label: "¿Siempre se divide entre 1,41?", message: "Solo si la onda es senoidal, como la de la red. En una onda cuadrada, por ejemplo, el eficaz y el pico son iguales." }] } },
    { title: "Alimenta una nevera", done: result?.ok === true, tutor: { say: ["Primero ajusta la frecuencia: las espiras cambian la tensión, no los hercios."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para 50 Hz, los pares de polos por las rpm tienen que dar 3000." }] } },
  ];
  return (
    <Notebook lessonId="tec4-21" title="Corriente continua y corriente alterna" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tipos de corriente"
              title="Dos formas de corriente"
              beat={beat}
              steps={[
                <p key="a">En la <strong>corriente continua</strong>, la tensión mantiene el mismo sentido. La dan las pilas, las baterías y los paneles solares.</p>,
                <div key="b">
                  <p>En la <strong>corriente alterna</strong>, la tensión cambia de sentido una y otra vez. La produce un alternador y llega a los enchufes.</p>
                  <Note tone="blue">Los circuitos electrónicos funcionan con continua. Por eso el móvil necesita un cargador.</Note>
                </div>,
              ]}
            >
              <TwoScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; alternador"
              title="La frecuencia sale del giro"
              beat={beat}
              steps={[
                <p key="a">En un <strong>alternador</strong>, un imán gira junto a una bobina. Cada vez que pasan un polo norte y uno sur, la tensión completa un <strong>ciclo</strong>.</p>,
                <div key="b">
                  <p>A 3000&nbsp;rpm da 50 vueltas por segundo. Cada ciclo dura 20&nbsp;ms, el <strong>periodo</strong>:</p>
                  <Formula tex={String.raw`f = \dfrac{1}{T} = \dfrac{1}{0{,}02} = 50\ \text{Hz}`} />
                </div>,
                <div key="c">
                  <p>Con dos pares de polos hay dos ciclos por vuelta. Con <em>p</em> pares y <em>n</em> rpm:</p>
                  <Formula tex={String.raw`f = \dfrac{p \cdot n}{60} = \dfrac{2 \cdot 3000}{60} = 100\ \text{Hz}`} />
                </div>,
              ]}
            >
              <RotorScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; tensión"
              title="El valor eficaz"
              beat={beat}
              steps={[
                <p key="a">La tensión de un enchufe sube hasta 325&nbsp;V y baja hasta −325&nbsp;V. Es su <strong>valor de pico</strong>.</p>,
                <div key="b">
                  <p>El <strong>valor eficaz</strong> es la tensión continua que daría la misma potencia:</p>
                  <Formula tex={String.raw`V_{ef} = \dfrac{V_{pico}}{\sqrt{2}} = \dfrac{325}{1{,}41} \approx 230\ \text{V}`} />
                  <p>Es lo que marca el polímetro.</p>
                </div>,
              ]}
            >
              <RmsScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un grupo electrógeno"
            title="Alimenta una nevera"
            lead={<>Una casa de campo sin red necesita 50&nbsp;Hz y entre 220 y 240&nbsp;V eficaces. Los cables tienen que resistir la tensión de pico.</>}
            hint="Ajusta el alternador y arráncalo. A igual velocidad y polos, el doble de espiras da el doble de tensión."
            action="Arrancar el grupo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <GensetScene state={state} onChange={(g) => setState({ ...g, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
