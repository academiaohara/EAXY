"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Motor } from "../tec1/circuitos";
import { Badge, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Gnd, Led, Npn, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 4. El transistor como interruptor. */

/** Corriente que pide el motor y la que puede dar la patilla de la placa, en mA. */
export const MOTOR_MA = 200;
export const PIN_MA = 20;
export const PIN_V = 5;
export const VBE = 0.7;
export const TRANSISTORS = [
  { name: "Pequeño", beta: 200, max: 100 },
  { name: "Mediano", beta: 100, max: 800 },
] as const;
export const BASE_R = [100, 470, 1000, 2200, 10000] as const;

export type Driver = { tr: number; rb: number; diode: boolean };

const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
/** Corriente de base, en mA. */
export const baseMa = (d: Driver) => round(((PIN_V - VBE) / BASE_R[d.rb]) * 1000);
/** Corriente de colector: la que permite la base, sin pasar de la que pide el motor. */
export const motorMa = (d: Driver) => Math.min(MOTOR_MA, Math.round(TRANSISTORS[d.tr].beta * ((PIN_V - VBE) / BASE_R[d.rb]) * 1000));
export type DriverOutcome = "patilla" | "quemado" | "flojo" | "pico" | "bien";
export function runDriver(d: Driver): DriverOutcome {
  if (baseMa(d) > PIN_MA) return "patilla";
  if (motorMa(d) > TRANSISTORS[d.tr].max) return "quemado";
  if (motorMa(d) < MOTOR_MA) return "flojo";
  return d.diode ? "bien" : "pico";
}

export function checkDriver(d: Driver) {
  const out = runDriver(d);
  const t = TRANSISTORS[d.tr];
  if (out === "patilla") return { ok: false, message: `La base pide ${n(baseMa(d))} mA y la patilla de la placa solo puede dar ${PIN_MA}. Aumenta la resistencia de base.` };
  if (out === "quemado") return { ok: false, message: `Por el transistor pasan ${motorMa(d)} mA y soporta ${t.max}: se quema. Hace falta uno que aguante más corriente.` };
  if (out === "flojo") return { ok: false, message: `El motor solo recibe ${motorMa(d)} mA de los ${MOTOR_MA} que pide: el transistor no llega a saturar. La base necesita más corriente.` };
  if (out === "pico") return { ok: false, message: "El motor gira, pero al apagarlo su bobina lanza un pico de tensión que estropea el transistor. Falta darle un camino a esa corriente." };
  return { ok: true, message: `Con ${n(baseMa(d))} mA en la base pasan los ${MOTOR_MA} mA del motor, y el diodo absorbe el pico al apagarlo.` };
}

type State = Driver & { checked: boolean };
const INITIAL: State = { tr: 0, rb: 4, diode: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { tr: index(s.tr, 2, 0), rb: index(s.rb, 5, 4), diode: s.diode === true, checked: s.checked === true };
};

function PinsScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 1, 1);
  return (
    <Lienzo label="Símbolo del transistor NPN con su base, su colector y su emisor">
      {() => (
        <>
          <g transform="translate(240 160) scale(2.4) translate(-240 -160)">
            <CurrentFlow points={[[168, 160], [212, 160]]} active={beat >= 1} phase={t} speed={14} width={1.6} />
            <CurrentFlow points={[[250, 104], [250, 132]]} active={beat >= 1} phase={t} width={2.6} />
            <CurrentFlow points={[[250, 188], [250, 216]]} active={beat >= 1} phase={t} width={2.6} />
            <Npn x={240} y={160} on={beat >= 1} />
          </g>
          <T x={92} y={142} size={17} bold color={TPAL.blueprint}>
            base
          </T>
          <T x={284} y={54} size={17} bold anchor="start" color={TPAL.accent}>
            colector
          </T>
          <T x={284} y={282} size={17} bold anchor="start" color={TPAL.ink}>
            emisor
          </T>
          {beat >= 1 && <Badge x={92} y={188} text="1 mA" tone="blue" />}
          {beat >= 1 && <Badge x={376} y={84} text="hasta 100 mA" tone="accent" />}
          {beat >= 2 && <Badge x={394} y={164} text="β = 100" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function SwitchScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat >= 1, 1);
  const half = (cx: number, on: boolean) => (
    <g>
      <CurrentFlow points={[[cx + 10, 40], [cx + 10, 142]]} active={on} phase={t} />
      <CurrentFlow points={[[cx + 10, 198], [cx + 10, 236]]} active={on} phase={t} />
      <CurrentFlow points={[[cx - 78, 170], [cx - 28, 170]]} active={on} phase={t} speed={16} width={1.6} />
      <Motor x={cx + 10} y={86} on={on} angle={t * 6} />
      <Npn x={cx} y={170} on={on} />
      <Gnd x={cx + 10} y={236} />
      <T x={cx - 60} y={156} size={15} bold color={on ? TPAL.ok : TPAL.muted}>
        {on ? "5 V" : "0 V"}
      </T>
    </g>
  );
  return (
    <Lienzo label="Transistor en corte con el motor parado y en saturación con el motor girando">
      {() => (
        <>
          {half(120, false)}
          <Badge x={120} y={284} text="corte; interruptor abierto" tone="warn" />
          {beat >= 1 && (
            <g>
              {half(360, true)}
              <Badge x={360} y={284} text="saturación; cerrado" tone="ok" />
            </g>
          )}
          <line x1={240} x2={240} y1={30} y2={300} stroke={TPAL.panelBorder} strokeWidth={1.4} strokeDasharray="6 5" />
        </>
      )}
    </Lienzo>
  );
}

function BaseScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const ok = beat >= 2;
  return (
    <Lienzo label="Una placa de 5 voltios alimenta la base a través de una resistencia; el colector mueve una lámpara">
      {() => (
        <>
          <CurrentFlow points={[[96, 170], [262, 170]]} active phase={t} speed={16} width={1.8} />
          <CurrentFlow points={[[300, 44], [300, 142]]} active phase={t} />
          <CurrentFlow points={[[300, 198], [300, 246]]} active phase={t} />
          <rect x={20} y={138} width={76} height={64} rx={6} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.5} />
          <T x={58} y={166} size={14} bold color="#ffffff">
            placa
          </T>
          <T x={58} y={186} size={14} bold color="#ffffff">
            5 V
          </T>
          <Res x={176} y={170} label={ok ? "1 kΩ" : "10 kΩ"} size={15} />
          <circle cx={300} cy={88} r={14} fill={ok ? "#fde047" : "#fef9c3"} stroke={TPAL.ink} strokeWidth={1.9} />
          <path d="M290,78 l20,20 M310,78 l-20,20" stroke={TPAL.ink} strokeWidth={1.5} />
          {ok && <circle cx={300} cy={88} r={28} fill="#facc15" fillOpacity={0.25} />}
          <Npn x={290} y={170} on />
          <Gnd x={300} y={246} />
          <Badge x={176} y={210} text={ok ? "base; 4,3 mA" : "base; 0,43 mA"} tone="blue" />
          {beat >= 1 && <Badge x={404} y={88} text={ok ? "pasan los 200 mA" : "43 mA de 200"} tone={ok ? "ok" : "warn"} />}
          <T x={404} y={126} size={13.5} color={TPAL.muted}>
            la lámpara pide 200 mA
          </T>
          {beat >= 1 && <Badge x={240} y={290} text={ok ? "satura; luce del todo" : "no satura; luce muy poco"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

function SpikeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tensión en el transistor al apagar el motor: un pico sin diodo y un corte limpio con él">
      {() => (
        <>
          <line x1={40} x2={300} y1={230} y2={230} stroke={TPAL.ink} strokeWidth={1.6} />
          <line x1={40} x2={40} y1={40} y2={230} stroke={TPAL.ink} strokeWidth={1.6} />
          <T x={40} y={28} size={13.5} bold color={TPAL.muted}>
            tensión
          </T>
          <T x={296} y={250} size={13.5} bold anchor="end" color={TPAL.muted}>
            tiempo
          </T>
          <line x1={140} x2={140} y1={48} y2={230} stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="5 4" />
          <T x={140} y={250} size={13.5} bold>
            se apaga
          </T>
          {beat === 0 && <path d="M40,226 H140 V52 Q148,176 172,190 H290" fill="none" stroke={TPAL.warn} strokeWidth={2.8} strokeLinejoin="round" />}
          {beat >= 1 && <path d="M40,226 H140 V52 Q148,176 172,190 H290" fill="none" stroke={TPAL.warn} strokeWidth={1.6} strokeOpacity={0.3} strokeLinejoin="round" />}
          {beat >= 1 && <path d="M40,226 H140 V184 H160 L172,190 H290" fill="none" stroke={TPAL.ok} strokeWidth={2.8} strokeLinejoin="round" />}
          <Badge x={222} y={84} text={beat >= 1 ? "con diodo, sin pico" : "pico de tensión"} tone={beat >= 1 ? "ok" : "warn"} />
          <path d="M370,60 H430 V180 H370" fill="none" stroke={TPAL.ink} strokeWidth={2} strokeOpacity={beat >= 1 ? 1 : 0.12} />
          <line x1={370} x2={370} y1={36} y2={204} stroke={TPAL.ink} strokeWidth={2.2} />
          <Motor x={370} y={120} />
          <g opacity={beat >= 1 ? 1 : 0.12}>
            <Led x={430} y={120} rot={-90} plain ink={TPAL.ok} />
          </g>
          <T x={370} y={28} size={14} bold color={TPAL.warn}>
            +
          </T>
          <T x={370} y={224} size={13.5} bold color={TPAL.muted}>
            al transistor
          </T>
          {beat >= 1 && <Badge x={240} y={290} text="el cátodo del diodo mira al positivo" tone="blue" />}
        </>
      )}
    </Lienzo>
  );
}

function DriverScene({ state, onChange }: { state: State; onChange: (d: Driver) => void }) {
  const tested = state.checked;
  const out = runDriver(state);
  const running = tested && (out === "bien" || out === "flojo");
  const t = useLiveClock(running, 1);
  const speed = out === "flojo" ? 1.4 : 7;
  const set = (d: Partial<Driver>) => onChange({ tr: state.tr, rb: state.rb, diode: state.diode, ...d });
  const text = { patilla: "la placa se sobrecarga", quemado: "el transistor se quema", flojo: "el motor gira sin fuerza", pico: "falla al apagar", bien: "arranca y se apaga bien" }[out];
  const st = (fails: DriverOutcome[], reached: boolean) => (!tested ? "pending" : fails.includes(out) ? "fail" : reached ? "ok" : "pending");
  return (
    <Lienzo label={`Placa, resistencia de base de ${ohms(BASE_R[state.rb])}, transistor ${TRANSISTORS[state.tr].name.toLowerCase()} y motor, ${state.diode ? "con" : "sin"} diodo`}>
      {() => (
        <>
          <CurrentFlow points={[[158, 34], [158, 152]]} active={running} phase={t} />
          <CurrentFlow points={[[158, 208], [158, 240]]} active={running} phase={t} />
          <CurrentFlow points={[[58, 180], [120, 180]]} active={running} phase={t} speed={14} width={1.8} />
          <rect x={10} y={150} width={48} height={60} rx={5} fill={tested && out === "patilla" ? TPAL.warn : "#0f766e"} stroke={TPAL.ink} strokeWidth={1.4} />
          <T x={34} y={176} size={13} bold color="#ffffff">
            placa
          </T>
          <T x={34} y={194} size={13} bold color="#ffffff">
            {`${PIN_V} V`}
          </T>
          <Res x={90} y={180} label={ohms(BASE_R[state.rb])} size={13.5} />
          <Motor x={158} y={90} on={running} angle={running ? t * speed : 0} />
          <Npn x={148} y={180} on={running} burnt={tested && (out === "quemado" || out === "pico")} />
          <Gnd x={158} y={240} />
          <T x={158} y={26} size={13} bold color={TPAL.warn}>
            + 6 V
          </T>
          {state.diode && <path d="M158,56 H206 V124 H158" fill="none" stroke={TPAL.ink} strokeWidth={2} />}
          {state.diode && <Led x={206} y={90} rot={-90} plain />}
          <Press label={state.diode ? "quitar el diodo del motor" : "poner un diodo en el motor"} pressed={state.diode} onPress={() => set({ diode: !state.diode })}>
            <rect x={184} y={62} width={46} height={56} rx={7} fill={TPAL.accent} fillOpacity={0.001} stroke={TPAL.accent} strokeWidth={1.4} strokeDasharray="4 4" />
            {!state.diode && (
              <T x={207} y={95} size={12.5} bold color={TPAL.accent}>
                diodo
              </T>
            )}
          </Press>
          {tested && <Badge x={118} y={290} text={text} tone={out === "bien" ? "ok" : "warn"} />}

          <Caption x={248} y={22} text="Transistor" />
          {TRANSISTORS.map((x, k) => (
            <TrayCard key={x.name} x={248} y={28 + k * 36} w={216} h={32} title={x.name} sub={`β = ${x.beta}; soporta ${x.max} mA`} swatch={["#cbd5e1", "#475569"][k]} active={state.tr === k} label={`transistor: ${x.name}`} onPress={() => set({ tr: k })} />
          ))}
          <Caption x={248} y={120} text="Resistencia de base" />
          {BASE_R.map((v, k) => (
            <Chip key={v} x={248 + (k % 3) * 73} y={126 + Math.floor(k / 3) * 30} w={69} text={ohms(v)} label={`resistencia de base: ${ohms(v)}`} active={state.rb === k} onPress={() => set({ rb: k })} />
          ))}
          <Caption x={248} y={204} text="Prueba" />
          <SpecRow x={248} y={210} w={216} label={`patilla ≤ ${PIN_MA} mA`} value={tested ? `${n(baseMa(state))} mA` : "sin probar"} status={st(["patilla"], true)} />
          <SpecRow x={248} y={237} w={216} label={`motor; ${MOTOR_MA} mA`} value={tested && out !== "patilla" ? (out === "quemado" ? "quemado" : `${motorMa(state)} mA`) : "sin probar"} status={st(["quemado", "flojo"], out !== "patilla")} />
          <SpecRow x={248} y={264} w={216} label="se apaga sin averías" value={tested && (out === "bien" || out === "pico") ? (state.diode ? "sí" : "no") : "sin probar"} status={st(["pico"], out === "bien")} />
        </>
      )}
    </Lienzo>
  );
}

export default function L23Transistor() {
  const [state, setState] = useNotebookState("tec3-23", INITIAL, validate);
  const result = state.checked ? checkDriver(state) : null;
  const pages: NotebookPage[] = [
    {
      title: "Una corriente que manda en otra",
      beats: 3,
      tutor: { say: ["La base es como el mando de un grifo: con poco esfuerzo controla un caudal grande."], doubts: [{ id: "beta", label: "¿Qué es β?", message: "La ganancia: cuántas veces mayor puede ser la corriente del colector que la de la base." }] },
    },
    { title: "Corte y saturación", beats: 2, tutor: { say: ["Como interruptor solo interesan los dos extremos: nada de corriente o toda la que pide el motor."] } },
    {
      title: "La resistencia de la base",
      beats: 3,
      tutor: { say: ["La base se comporta como un diodo: se queda 0,7 V y necesita una resistencia que la proteja."], doubts: [{ id: "satura", label: "¿Y si sobra corriente de base?", message: "No importa: el colector no da más de lo que pide la lámpara. Conviene que sobre un poco." }] },
    },
    { title: "Un diodo para apagar motores", beats: 2, tutor: { say: ["La bobina del motor se resiste a que su corriente se corte de golpe."] } },
    {
      title: "Mueve un motor desde la placa",
      done: result?.ok === true,
      tutor: { say: ["Comprueba tres cosas: lo que da la patilla, lo que aguanta el transistor y lo que pasa al apagar."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para 200 mA con β = 100, la base necesita más de 2 mA. La patilla no puede dar más de 20." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-23" title="El transistor como interruptor" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; transistor"
              title="Una corriente que manda en otra"
              beat={beat}
              steps={[
                <p key="a">Un <strong>transistor</strong> tiene tres patillas: <strong>base</strong>, <strong>colector</strong> y <strong>emisor</strong>. Este es de tipo NPN.</p>,
                <p key="b">Una corriente pequeña que entra por la base permite que pase otra mucho mayor del colector al emisor.</p>,
                <div key="c">
                  <p>La relación entre las dos es la <strong>ganancia</strong>, β:</p>
                  <Formula tex={String.raw`I_C = \beta \cdot I_B = 100 \cdot 1 = 100\ \text{mA}`} />
                </div>,
              ]}
            >
              <PinsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; interruptor"
              title="Corte y saturación"
              beat={beat}
              steps={[
                <p key="a">Con menos de 0,7 V en la base no pasa corriente. El transistor está en <strong>corte</strong> y el motor, parado.</p>,
                <div key="b">
                  <p>Con corriente suficiente en la base, deja pasar toda la que pide el motor. Está en <strong>saturación</strong>.</p>
                  <Note tone="blue">Una placa programable da muy poca corriente. Con un transistor puede encender motores, relés y lámparas.</Note>
                </div>,
              ]}
            >
              <SwitchScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; cálculo"
              title="La resistencia de la base"
              beat={beat}
              steps={[
                <div key="a">
                  <p>De los 5 V, la unión base-emisor se queda 0,7. El resto cae en la resistencia:</p>
                  <Formula tex={String.raw`I_B = \dfrac{5 - 0{,}7}{10\,000} = 0{,}43\ \text{mA}`} />
                </div>,
                <p key="b">Con β = 100, el colector da como mucho 43 mA. La lámpara pide 200 y apenas luce.</p>,
                <p key="c">Con 1 kΩ, la base recibe 4,3 mA y el colector podría dar 430. Pasan los 200 que pide la lámpara y el transistor <strong>satura</strong>.</p>,
              ]}
            >
              <BaseScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; protección"
              title="Un diodo para apagar motores"
              beat={beat}
              steps={[
                <p key="a">Un motor es una bobina. Si se corta su corriente de golpe, crea un <strong>pico de tensión</strong> que puede destruir el transistor.</p>,
                <p key="b">Un diodo en paralelo da salida a esa corriente. Se coloca al revés de lo habitual para que no conduzca mientras el motor gira.</p>,
              ]}
            >
              <SpikeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="controlar un motor"
            title="Mueve un motor desde la placa"
            lead={<>El motor pide {MOTOR_MA} mA y la patilla de la placa da {PIN_MA} mA como máximo. Debe arrancar con toda su fuerza y apagarse sin averías.</>}
            hint="Elige el transistor y la resistencia de base. Pulsa el hueco junto al motor para poner o quitar el diodo."
            action="Arrancar y parar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DriverScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
