"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Switch, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Display, LED_BLUE, LED_RED, Led, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 3. El diodo y el LED. */

export const CELLS = [4.5, 9] as const;
/** Tensión que se queda cada LED al conducir. */
export const RED_V = 2;
export const BLUE_V = 3;
/** 0 es un cable en lugar de la resistencia. */
export const RESISTORS = [0, 100, 220, 330, 470, 1000] as const;
export const MIN_MA = 8;
export const MAX_MA = 20;

/** `red` y `blue` valen true si el LED está en directa. */
export type Chain = { cell: number; res: number; red: boolean; blue: boolean };

/** Corriente en mA; infinita si nada la limita. */
export function chainCurrent(c: Chain) {
  const left = CELLS[c.cell] - RED_V - BLUE_V;
  if (!c.red || !c.blue || left <= 0) return 0;
  const r = RESISTORS[c.res];
  return r === 0 ? Infinity : Math.round((left / r) * 1e4) / 10;
}
export type ChainOutcome = "invertido" | "poca-tension" | "fundido" | "tenue" | "bien";
export function runLeds(c: Chain): ChainOutcome {
  if (!c.red || !c.blue) return "invertido";
  const i = chainCurrent(c);
  if (i === 0) return "poca-tension";
  if (i > MAX_MA) return "fundido";
  return i < MIN_MA ? "tenue" : "bien";
}

export function checkLeds(c: Chain) {
  const out = runLeds(c);
  const i = chainCurrent(c);
  if (out === "invertido") return { ok: false, message: `El LED ${!c.red ? "rojo" : "azul"} está al revés y no deja pasar la corriente. Como van en serie, se apagan los dos.` };
  if (out === "poca-tension") return { ok: false, message: `Los dos LED necesitan ${RED_V} + ${BLUE_V} = ${RED_V + BLUE_V} V y la pila solo da ${n(CELLS[c.cell])} V: no llegan a conducir.` };
  if (out === "fundido") return { ok: false, message: i === Infinity ? "Sin resistencia nada limita la corriente y los LED se funden." : `Pasan ${n(i, 1)} mA y los LED soportan ${MAX_MA}: se funden. Hace falta más resistencia.` };
  if (out === "tenue") return { ok: false, message: `Solo pasan ${n(i, 1)} mA y apenas lucen. Hace falta menos resistencia.` };
  return { ok: true, message: `Los dos LED lucen con ${n(i, 1)} mA. La resistencia se queda los ${n(CELLS[c.cell] - RED_V - BLUE_V)} V que sobran.` };
}

type State = Chain & { checked: boolean };
const INITIAL: State = { cell: 0, res: 1, red: true, blue: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cell: index(s.cell, 2, 0), res: index(s.res, 6, 1), red: s.red !== false, blue: s.blue === true, checked: s.checked === true };
};

function ValveScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const loop = (y: number, on: boolean, rot: number) => (
    <g>
      <CurrentFlow points={[[70, y + 12], [70, y - 40], [390, y - 40], [390, y + 50], [70, y + 50], [70, y + 24]]} active={on} phase={t} />
      <TechBattery x={70} y={y + 14} />
      <Led x={230} y={y - 40} rot={rot} plain on={on} ink={on ? TPAL.ok : TPAL.warn} />
      <circle cx={390} cy={y + 4} r={13} fill={on ? "#fef08a" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.9} />
      <path d={`M381,${y - 5} l18,18 M399,${y - 5} l-18,18`} stroke={TPAL.ink} strokeWidth={1.5} />
    </g>
  );
  return (
    <Lienzo label="El diodo en directa deja pasar la corriente; en inversa la corta">
      {() => (
        <>
          {loop(76, true, 0)}
          <T x={196} y={24} size={14} bold color={TPAL.warn}>
            ánodo
          </T>
          <T x={268} y={24} size={14} bold color={TPAL.blueprint}>
            cátodo
          </T>
          <Badge x={230} y={84} text="directa; conduce" tone="ok" />
          {beat >= 1 && (
            <g>
              {loop(236, false, 180)}
              <T x={196} y={184} size={14} bold color={TPAL.blueprint}>
                cátodo
              </T>
              <T x={268} y={184} size={14} bold color={TPAL.warn}>
                ánodo
              </T>
              <Badge x={230} y={244} text="inversa; no pasa nada" tone="warn" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ThresholdScene({ beat }: { beat: number }) {
  const items = [
    { name: "diodo de silicio", v: 0.7, c: "#94a3b8", at: 0 },
    { name: "LED rojo", v: 2, c: LED_RED, at: 1 },
    { name: "LED azul", v: 3, c: LED_BLUE, at: 1 },
  ];
  return (
    <Lienzo label="Tensión de cada diodo al conducir: 0,7 voltios el de silicio, 2 el LED rojo y 3 el azul">
      {() => (
        <>
          <line x1={50} x2={440} y1={240} y2={240} stroke={TPAL.ink} strokeWidth={1.5} />
          {[1, 2, 3].map((v) => (
            <g key={v}>
              <line x1={50} x2={440} y1={240 - v * 58} y2={240 - v * 58} stroke={TPAL.panelBorder} strokeWidth={1} />
              <T x={40} y={245 - v * 58} size={13} anchor="end" color={TPAL.muted}>
                {`${v} V`}
              </T>
            </g>
          ))}
          {items.map((it, k) =>
            beat >= it.at ? (
              <g key={it.name}>
                <rect x={84 + k * 120} y={q(240 - it.v * 58)} width={76} height={q(it.v * 58)} fill={it.c} fillOpacity={0.55} stroke={TPAL.ink} strokeWidth={1.2} />
                <T x={122 + k * 120} y={q(266 - it.v * 58)} size={16} bold>
                  {`${n(it.v)} V`}
                </T>
                <T x={122 + k * 120} y={262} size={13.5} bold>
                  {it.name}
                </T>
              </g>
            ) : null,
          )}
          {beat >= 2 && <Badge x={240} y={296} text="por debajo de su tensión no conduce" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function LimitScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 1, 1);
  return (
    <Lienzo label="Una pila de 9 voltios reparte 2 en el LED y 7 en la resistencia">
      {() => (
        <>
          <CurrentFlow points={[[70, 134], [70, 70], [350, 70], [350, 220], [70, 220], [70, 158]]} active={beat >= 1} phase={t} />
          <TechBattery x={70} y={146} />
          <T x={100} y={172} size={14} bold anchor="start">
            9 V
          </T>
          <Led x={350} y={145} rot={90} on={beat >= 1} burnt={false} />
          <T x={318} y={150} size={14} bold anchor="end" color={LED_RED}>
            2 V
          </T>
          {beat >= 1 && <Res x={210} y={70} label={beat >= 2 ? "820 Ω" : "R"} size={15} />}
          {beat >= 1 && (
            <T x={210} y={102} size={14} bold color={TPAL.accent}>
              7 V
            </T>
          )}
          <Badge x={210} y={264} text={beat === 0 ? "directo a la pila, se funde" : beat === 1 ? "la resistencia se queda 7 V" : "pasan unos 8,5 mA"} tone={beat === 0 ? "warn" : beat === 1 ? "accent" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function RectifyScene({ beat }: { beat: number }) {
  const wave = (y: number, cut: boolean) =>
    Array.from({ length: 121 }, (_, k) => {
      const s = Math.sin((k / 120) * 6 * Math.PI);
      return `${k === 0 ? "M" : "L"}${q(170 + k * 2.3)},${q(y - (cut ? Math.max(0, s) : s) * 32)}`;
    }).join(" ");
  return (
    <Lienzo label="Piloto con LED y corriente alterna antes y después de pasar por un diodo">
      {() => (
        <>
          <g>
            <rect x={16} y={16} width={448} height={82} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            {[LED_RED, "#facc15", "#22c55e"].map((c, k) => (
              <g key={c}>
                <circle cx={54 + k * 42} cy={56} r={18} fill={c} fillOpacity={0.22} />
                <circle cx={54 + k * 42} cy={56} r={10} fill={c} stroke={TPAL.ink} strokeWidth={1.3} />
              </g>
            ))}
            <T x={190} y={52} size={16} bold anchor="start">
              Avisar e iluminar
            </T>
            <T x={190} y={76} size={13} anchor="start" color={TPAL.muted}>
              pilotos, semáforos, pantallas, bombillas
            </T>
          </g>
          {beat >= 1 && (
            <g>
              <T x={84} y={148} size={14} bold color={TPAL.blueprint}>
                del enchufe
              </T>
              <line x1={166} x2={450} y1={150} y2={150} stroke={TPAL.muted} strokeWidth={1} />
              <path d={wave(150, false)} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />
            </g>
          )}
          {beat >= 2 && (
            <g>
              <line x1={30} x2={138} y1={222} y2={222} stroke={TPAL.ink} strokeWidth={2} />
              <Led x={84} y={222} plain />
              <T x={84} y={262} size={14} bold color={TPAL.ok}>
                tras el diodo
              </T>
              <line x1={166} x2={450} y1={256} y2={256} stroke={TPAL.muted} strokeWidth={1} />
              <path d={wave(256, true)} fill="none" stroke={TPAL.ok} strokeWidth={2.6} />
              <Badge x={310} y={292} text="solo pasa en un sentido" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LedsScene({ state, onChange }: { state: State; onChange: (c: Chain) => void }) {
  const tested = state.checked;
  const out = runLeds(state);
  const i = chainCurrent(state);
  const lit = tested && (out === "bien" || out === "tenue");
  const burnt = tested && out === "fundido";
  const glow = out === "tenue" ? 0.2 : 1;
  const t = useLiveClock(lit, 1);
  const r = RESISTORS[state.res];
  const set = (d: Partial<Chain>) => onChange({ cell: state.cell, res: state.res, red: state.red, blue: state.blue, ...d });
  const text = { invertido: "un LED corta el paso", "poca-tension": "falta tensión", fundido: "los LED se funden", tenue: "apenas lucen", bien: "lucen los dos" }[out];
  const leds = [
    { key: "red" as const, y: 104, name: "rojo", ok: state.red, c: LED_RED },
    { key: "blue" as const, y: 176, name: "azul", ok: state.blue, c: LED_BLUE },
  ];
  return (
    <Lienzo label={`Pila de ${n(CELLS[state.cell])} V, ${r === 0 ? "sin resistencia" : `resistencia de ${ohms(r)}`} y dos LED en serie`}>
      {() => (
        <>
          <CurrentFlow points={[[44, 124], [44, 56], [186, 56], [186, 230], [44, 230], [44, 148]]} active={lit} phase={t} />
          <TechBattery x={44} y={136} />
          <T x={76} y={162} size={13.5} bold anchor="start">
            {`${n(CELLS[state.cell])} V`}
          </T>
          {r > 0 && <Res x={114} y={56} label={ohms(r)} size={14} />}
          {leds.map((l) => (
            <g key={l.key}>
              <Led x={186} y={l.y} rot={l.ok ? 90 : -90} color={l.c} on={lit} glow={glow} burnt={burnt} />
              <Press label={`girar LED ${l.name}: ${l.ok ? "directa" : "inversa"}`} pressed={l.ok} onPress={() => set({ [l.key]: !l.ok })}>
                <rect x={142} y={l.y - 30} width={88} height={60} rx={8} fill={l.c} fillOpacity={0.001} stroke={l.c} strokeOpacity={0.55} strokeWidth={1.3} strokeDasharray="4 4" />
                <T x={148} y={l.y + 23} size={13} bold anchor="start" color={l.c}>
                  {l.name}
                </T>
              </Press>
            </g>
          ))}
          <Switch x={114} y={230} closed={tested} />
          <Display x={114} y={264} w={96} text={!tested ? "0 mA" : i === Infinity ? "se sale" : `${n(i, 1)} mA`} tone={!tested ? "neutral" : out === "bien" ? "ok" : "warn"} />
          {tested && <Badge x={114} y={302} text={text} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Pila" />
          {CELLS.map((v, k) => (
            <Chip key={v} x={256 + k * 105} y={32} w={100} text={`${n(v)} V`} label={`pila: ${n(v)} V`} active={state.cell === k} onPress={() => set({ cell: k })} />
          ))}
          <Caption x={256} y={84} text="Resistencia" />
          {RESISTORS.map((v, k) => (
            <Chip key={v} x={256 + (k % 3) * 70} y={90 + Math.floor(k / 3) * 30} w={65} text={v === 0 ? "ninguna" : ohms(v)} label={`resistencia: ${v === 0 ? "ninguna" : ohms(v)}`} active={state.res === k} onPress={() => set({ res: k })} />
          ))}
          <Caption x={256} y={176} text="Tensión al conducir" />
          <T x={256} y={196} size={13.5} bold anchor="start">
            {`rojo; ${RED_V} V`}
          </T>
          <T x={340} y={196} size={13.5} bold anchor="start">
            {`azul; ${BLUE_V} V`}
          </T>
          <SpecRow x={256} y={216} w={208} label="los dos en directa" value={tested ? (state.red && state.blue ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : state.red && state.blue ? "ok" : "fail"} />
          <SpecRow x={256} y={244} w={208} label={`luce; ≥ ${MIN_MA} mA`} value={tested ? (i === Infinity ? "sin límite" : `${n(i, 1)} mA`) : "sin probar"} status={!tested ? "pending" : i >= MIN_MA ? "ok" : "fail"} />
          <SpecRow x={256} y={272} w={208} label={`no se funde; ≤ ${MAX_MA} mA`} value={tested ? (burnt ? "fundido" : "bien") : "sin probar"} status={!tested ? "pending" : burnt ? "fail" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L22DiodoLed() {
  const [state, setState] = useNotebookState("tec3-22", INITIAL, validate);
  const result = state.checked ? checkLeds(state) : null;
  const pages: NotebookPage[] = [
    { title: "Una válvula para la corriente", beats: 2, tutor: { say: ["El triángulo del símbolo apunta hacia donde puede ir la corriente."], doubts: [{ id: "patas", label: "¿Cómo lo reconozco en un LED?", message: "La patilla larga es el ánodo, que va hacia el positivo. La corta es el cátodo." }] } },
    { title: "Cada diodo pide su tensión", beats: 3, tutor: { say: ["Al conducir, un diodo se queda siempre más o menos la misma tensión, pase mucha o poca corriente."] } },
    {
      title: "La resistencia protege al LED",
      beats: 3,
      tutor: { say: ["Lo que no se queda el LED tiene que quedárselo la resistencia."], doubts: [{ id: "ma", label: "¿Por qué 0,010?", message: "Son 10 mA pasados a amperios. En la ley de Ohm la corriente va en amperios." }] },
    },
    { title: "Avisar, iluminar y rectificar", beats: 3, tutor: { say: ["Rectificar es dejar pasar la corriente alterna en un solo sentido."] } },
    {
      title: "Enciende dos LED en serie",
      done: result?.ok === true,
      tutor: { say: ["En serie, la misma corriente pasa por los dos LED y sus tensiones se suman."], doubts: [{ id: "pista", label: "Dame una pista", message: "Resta 5 V a la pila. Con lo que sobra, calcula qué resistencia deja pasar entre 8 y 20 mA." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-22" title="El diodo y el LED" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; polaridad"
              title="Una válvula para la corriente"
              beat={beat}
              steps={[
                <p key="a">Un <strong>diodo</strong> deja pasar la corriente del <strong>ánodo</strong> al <strong>cátodo</strong>. Así colocado está en <strong>directa</strong> y la bombilla luce.</p>,
                <div key="b">
                  <p>Si se gira, queda en <strong>inversa</strong>: corta el circuito como un interruptor abierto.</p>
                  <Note tone="blue">Al contrario que una resistencia, un diodo tiene polaridad.</Note>
                </div>,
              ]}
            >
              <ValveScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; tensión umbral"
              title="Cada diodo pide su tensión"
              beat={beat}
              steps={[
                <p key="a">Estar en directa no basta. Un diodo de silicio empieza a conducir cuando recibe unos <strong>0,7 V</strong>.</p>,
                <p key="b">Un <strong>LED</strong> es un diodo que emite luz. Pide más tensión, según su color: unos 2 V el rojo y unos 3 V el azul.</p>,
                <p key="c">Con una pila de 1,5 V no luce ninguno de los dos LED.</p>,
              ]}
            >
              <ThresholdScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; resistencia limitadora"
              title="La resistencia protege al LED"
              beat={beat}
              steps={[
                <p key="a">Un LED corriente soporta unos 20 mA. Conectado directamente a 9 V, la corriente se dispara y se funde.</p>,
                <div key="b">
                  <p>En serie se pone una resistencia que se quede los 7 V que sobran. Para 10 mA:</p>
                  <Formula tex={String.raw`R = \dfrac{V - V_{LED}}{I} = \dfrac{9 - 2}{0{,}010} = 700\ \Omega`} />
                </div>,
                <p key="c">Como no se fabrica de 700 Ω, se pone la siguiente, de 820 Ω. El LED recibe un poco menos de corriente y queda protegido.</p>,
              ]}
            >
              <LimitScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; aplicaciones"
              title="Avisar, iluminar y rectificar"
              beat={beat}
              steps={[
                <p key="a">Los LED gastan poco y duran mucho. Están en pilotos, semáforos, pantallas y bombillas.</p>,
                <p key="b">La corriente del enchufe es <strong>alterna</strong>: cambia de sentido 100 veces por segundo.</p>,
                <p key="c">Un diodo elimina la mitad que va al revés. Es el primer paso para obtener <strong>corriente continua</strong> en un cargador.</p>,
              ]}
            >
              <RectifyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="proteger un LED"
            title="Enciende dos LED en serie"
            lead={<>Consigue que luzcan a la vez el rojo y el azul, con {MIN_MA} mA como mínimo y {MAX_MA} mA como máximo.</>}
            hint="Pulsa un LED para girarlo. Elige la pila y la resistencia en la bandeja."
            action="Cerrar el interruptor"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LedsScene state={state} onChange={(c) => setState({ ...c, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
