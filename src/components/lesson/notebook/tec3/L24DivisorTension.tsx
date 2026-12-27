"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Display, Flecha, Gnd, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 5. Sensores y divisor de tensión. */

export const VCC = 5;
/** Resistencia de la NTC en frío (0 °C) y en caliente (50 °C), en ohmios. */
export const NTC = { cold: 32000, hot: 3600 } as const;
export const FIXED = [1000, 4700, 10000, 22000, 100000] as const;
/** Cambio mínimo de tensión entre 0 y 50 °C para que la placa lo aprecie bien. */
export const MIN_SWING = 2;

/** `top` indica si la NTC va arriba, junto al positivo. */
export type Divider = { top: boolean; fixed: number };

/** Tensión en la resistencia de abajo. */
export const divide = (vin: number, up: number, down: number) => Math.round(((vin * down) / (up + down)) * 100) / 100;
export const output = (d: Divider, ntc: number) => (d.top ? divide(VCC, ntc, FIXED[d.fixed]) : divide(VCC, FIXED[d.fixed], ntc));
export const swing = (d: Divider) => Math.round((output(d, NTC.hot) - output(d, NTC.cold)) * 100) / 100;

export function checkDivider(d: Divider) {
  const s = swing(d);
  if (s < 0) return { ok: false, message: `Al calentar, la salida baja de ${n(output(d, NTC.cold))} a ${n(output(d, NTC.hot))} V. La NTC pierde resistencia con el calor y se queda menos tensión: cámbiala de sitio.` };
  if (s < MIN_SWING) return { ok: false, message: `La salida sube, pero solo ${n(s)} V entre frío y calor. La resistencia fija es demasiado ${FIXED[d.fixed] < NTC.hot ? "pequeña" : "grande"} comparada con la NTC.` };
  return { ok: true, message: `La salida sube de ${n(output(d, NTC.cold))} V en frío a ${n(output(d, NTC.hot))} V en caliente: ${n(s)} V de diferencia.` };
}

type State = Divider & { checked: boolean };
const INITIAL: State = { top: false, fixed: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { top: s.top === true, fixed: index(s.fixed, 5, 0), checked: s.checked === true };
};

function SensorsScene({ beat }: { beat: number }) {
  const row = (y: number, title: string, from: string, to: string, items: string[], c: string, at: number) =>
    beat >= at ? (
      <g>
        <rect x={16} y={y} width={448} height={118} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <T x={76} y={y + 48} size={15} bold color={TPAL.muted}>
          {from}
        </T>
        <Flecha x1={126} y1={y + 43} x2={164} y2={y + 43} color={c} width={2.4} />
        <rect x={172} y={y + 20} width={136} height={46} rx={8} fill="#ffffff" stroke={c} strokeWidth={2} />
        <T x={240} y={y + 49} size={18} bold color={c}>
          {title}
        </T>
        <Flecha x1={316} y1={y + 43} x2={354} y2={y + 43} color={c} width={2.4} />
        <T x={406} y={y + 48} size={15} bold color={TPAL.muted}>
          {to}
        </T>
        <T x={240} y={y + 96} size={14.5} bold>
          {items.join("; ")}
        </T>
      </g>
    ) : null;
  return (
    <Lienzo label="Un sensor convierte luz o calor en señal eléctrica; un actuador convierte la señal en acción">
      {() => (
        <>
          {row(24, "sensor", "luz, calor", "tensión", ["LDR", "NTC", "micrófono", "potenciómetro"], TPAL.blueprint, 0)}
          {row(172, "actuador", "tensión", "luz, giro", ["LED", "motor", "zumbador", "relé"], TPAL.ok, 1)}
        </>
      )}
    </Lienzo>
  );
}

function DividerScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const down = beat >= 2 ? 30 : 10;
  const v = divide(5, 10, down);
  const h = (down / (10 + down)) * 180;
  return (
    <Lienzo label={`Divisor con 10 kΩ arriba y ${down} kΩ abajo; la salida es de ${n(v)} voltios`}>
      {() => (
        <>
          <CurrentFlow points={[[120, 44], [120, 256]]} active phase={t} />
          <line x1={120} x2={196} y1={150} y2={150} stroke={TPAL.ink} strokeWidth={2} />
          <Dot x={120} y={150} />
          <Res x={120} y={96} v label="" />
          <Res x={120} y={204} v label="" />
          <T x={100} y={101} size={15} bold anchor="end">
            10 kΩ
          </T>
          <T x={100} y={209} size={15} bold anchor="end" color={beat >= 2 ? TPAL.accent : TPAL.ink}>
            {`${down} kΩ`}
          </T>
          <T x={120} y={34} size={14} bold color={TPAL.warn}>
            5 V
          </T>
          <Gnd x={120} y={256} />
          <T x={234} y={130} size={13.5} bold color={TPAL.muted}>
            salida
          </T>
          <Display x={238} y={150} text={beat >= 1 ? `${n(v)} V` : "?"} tone={beat >= 1 ? "ok" : "neutral"} />
          <rect x={352} y={60} width={56} height={180} fill="#fee2e2" stroke={TPAL.ink} strokeWidth={1.4} />
          {beat >= 1 && <rect x={352} y={q(240 - h)} width={56} height={q(h)} fill="#86efac" stroke={TPAL.ink} strokeWidth={1.4} />}
          <T x={420} y={66} size={13.5} anchor="start" color={TPAL.muted}>
            5 V
          </T>
          <T x={420} y={244} size={13.5} anchor="start" color={TPAL.muted}>
            0 V
          </T>
          {beat >= 1 && (
            <T x={380} y={245 - h / 2} size={15} bold>
              {n(v)}
            </T>
          )}
          {beat >= 1 && <Badge x={240} y={296} text={beat >= 2 ? "la mayor se queda más tensión" : "iguales; la mitad para cada una"} tone={beat >= 2 ? "accent" : "blue"} />}
        </>
      )}
    </Lienzo>
  );
}

function LdrScene({ beat }: { beat: number }) {
  const night = beat >= 1;
  const v = night ? divide(5, 10, 90) : divide(5, 10, 1);
  return (
    <Lienzo label={night ? "De noche la LDR vale 90 kΩ y la salida es de 4,5 voltios" : "De día la LDR vale 1 kΩ y la salida es de 0,45 voltios"}>
      {() => (
        <>
          <rect x={12} y={12} width={456} height={296} rx={10} fill={night ? "#1e293b" : "#e0f2fe"} fillOpacity={night ? 0.14 : 0.7} />
          {night ? (
            <path d="M82,52 A28,28 0 1 0 104,96 A24,24 0 0 1 82,52 Z" fill="#fde68a" stroke={TPAL.copperDark} strokeWidth={1.6} />
          ) : (
            <g>
              <circle cx={80} cy={76} r={24} fill="#facc15" stroke={TPAL.copperMid} strokeWidth={1.8} />
              {Array.from({ length: 8 }, (_, k) => {
                const a = (k * Math.PI) / 4;
                return <line key={k} x1={q(80 + 31 * Math.cos(a))} y1={q(76 + 31 * Math.sin(a))} x2={q(80 + 41 * Math.cos(a))} y2={q(76 + 41 * Math.sin(a))} stroke={TPAL.copperMid} strokeWidth={2.6} strokeLinecap="round" />;
              })}
            </g>
          )}
          <path d="M210,44 V256 M210,150 H300" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <Dot x={210} y={150} />
          <Res x={210} y={96} v label="10 kΩ; fija" size={14.5} />
          <Res x={210} y={204} v kind="ldr" label={night ? "LDR; 90 kΩ" : "LDR; 1 kΩ"} color={TPAL.ink} size={14.5} />
          <T x={210} y={34} size={14} bold color={TPAL.warn}>
            5 V
          </T>
          <Gnd x={210} y={256} />
          <Display x={344} y={150} w={92} text={`${n(v)} V`} tone={night ? "ok" : "neutral"} />
          <Badge x={376} y={56} text={night ? "de noche, salida alta" : "de día, salida baja"} tone={night ? "accent" : "blue"} />
        </>
      )}
    </Lienzo>
  );
}

function SignalsScene({ beat }: { beat: number }) {
  const wave = (k: number) => 80 - 30 * Math.sin(k / 9) - 12 * Math.sin(k / 3.7);
  const path = Array.from({ length: 101 }, (_, k) => `${k === 0 ? "M" : "L"}${q(60 + k * 3.8)},${q(wave(k))}`).join(" ");
  return (
    <Lienzo label="Señal analógica que varía de forma continua y señal digital con solo dos niveles">
      {() => (
        <>
          <path d="M60,22 V136 H446" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          <path d={path} fill="none" stroke={TPAL.blueprint} strokeWidth={2.8} />
          <T x={52} y={34} size={13} anchor="end" color={TPAL.muted}>
            5 V
          </T>
          <T x={52} y={138} size={13} anchor="end" color={TPAL.muted}>
            0 V
          </T>
          <Badge x={376} y={24} text="analógica" tone="blue" />
          {beat >= 1 && (
            <g>
              <path d="M60,176 V286 H446" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
              <path d="M60,282 H130 V206 H214 V282 H286 V206 H396 V282 H440" fill="none" stroke={TPAL.accent} strokeWidth={2.8} strokeLinejoin="round" />
              <T x={50} y={212} size={15} bold anchor="end" color={TPAL.accent}>
                1
              </T>
              <T x={50} y={288} size={15} bold anchor="end" color={TPAL.accent}>
                0
              </T>
              <Badge x={376} y={176} text="digital" tone="accent" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ThermoScene({ state, onChange }: { state: State; onChange: (d: Divider) => void }) {
  const tested = state.checked;
  const s = swing(state);
  const cold = output(state, NTC.cold);
  const hot = output(state, NTC.hot);
  const ok = s >= MIN_SWING;
  const set = (d: Partial<Divider>) => onChange({ top: state.top, fixed: state.fixed, ...d });
  const fixed = ohms(FIXED[state.fixed]);
  const row = (y: number, name: string, v: number, c: string) => (
    <g>
      <rect x={136} y={y} width={94} height={62} rx={7} fill="#ffffff" stroke={c} strokeWidth={1.6} />
      <T x={183} y={y + 20} size={14} bold color={c}>
        {name}
      </T>
      <Display x={183} y={y + 42} w={76} text={tested ? `${n(v)} V` : "–"} />
    </g>
  );
  return (
    <Lienzo label={`Divisor con la NTC ${state.top ? "arriba" : "abajo"} y una resistencia fija de ${fixed}`}>
      {() => (
        <>
          <path d="M66,44 V250 M66,147 H112" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <path d="M136,85 H112 V209 H136" fill="none" stroke={TPAL.ink} strokeWidth={1.6} strokeDasharray="4 4" />
          <Dot x={66} y={147} />
          <T x={66} y={34} size={13.5} bold color={TPAL.warn}>
            {`${VCC} V`}
          </T>
          <Gnd x={66} y={250} />
          {[true, false].map((up) => {
            const ntc = up === state.top;
            const y = up ? 95 : 199;
            return (
              <Press key={String(up)} label={`${up ? "arriba" : "abajo"}: ${ntc ? "NTC" : `resistencia de ${fixed}`}; intercambiar`} onPress={() => set({ top: !state.top })}>
                <rect x={8} y={y - 36} width={92} height={72} rx={8} fill={TPAL.accent} fillOpacity={0.001} stroke={TPAL.accent} strokeWidth={1.3} strokeDasharray="4 4" />
                <Res x={66} y={y} v kind={ntc ? "ntc" : "fija"} />
                <T x={14} y={y - 20} size={13} bold anchor="start" color={ntc ? TPAL.warn : TPAL.ink}>
                  {ntc ? "NTC" : fixed}
                </T>
              </Press>
            );
          })}
          {row(54, "0 °C", cold, TPAL.blueprint)}
          {row(178, "50 °C", hot, TPAL.warn)}
          {tested && <Badge x={118} y={294} text={s < 0 ? "baja al calentar" : ok ? "sube y se nota bien" : "sube, pero casi no se nota"} tone={ok ? "ok" : "warn"} />}

          <Caption x={248} y={26} text="Resistencia fija" />
          {FIXED.map((v, k) => (
            <Chip key={v} x={248 + (k % 3) * 73} y={32 + Math.floor(k / 3) * 30} w={69} text={ohms(v)} label={`resistencia fija: ${ohms(v)}`} active={state.fixed === k} onPress={() => set({ fixed: k })} />
          ))}
          <Caption x={248} y={122} text="La NTC según la temperatura" />
          <T x={248} y={146} size={14} bold anchor="start" color={TPAL.blueprint}>
            {`0 °C; ${ohms(NTC.cold)}`}
          </T>
          <T x={248} y={168} size={14} bold anchor="start" color={TPAL.warn}>
            {`50 °C; ${ohms(NTC.hot)}`}
          </T>
          <Caption x={248} y={204} text="Prueba" />
          <SpecRow x={248} y={210} w={216} label="sube con el calor" value={tested ? (s > 0 ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : s > 0 ? "ok" : "fail"} />
          <SpecRow x={248} y={238} w={216} label={`cambia ≥ ${n(MIN_SWING)} V`} value={tested ? `${n(Math.abs(s))} V` : "sin probar"} status={!tested ? "pending" : Math.abs(s) >= MIN_SWING ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L24DivisorTension() {
  const [state, setState] = useNotebookState("tec3-24", INITIAL, validate);
  const result = state.checked ? checkDivider(state) : null;
  const pages: NotebookPage[] = [
    { title: "Sentir y actuar", beats: 2, tutor: { say: ["Un sensor es la entrada de un sistema y un actuador, su salida."] } },
    {
      title: "Dos resistencias se reparten la tensión",
      beats: 3,
      tutor: { say: ["Por las dos pasa la misma corriente. La que tiene más ohmios se queda más voltios."], doubts: [{ id: "salida", label: "¿Dónde se mide la salida?", message: "Entre el punto que une las dos resistencias y el negativo, es decir, en la de abajo." }] },
    },
    { title: "La luz cambia la tensión", beats: 2, tutor: { say: ["La placa no puede leer ohmios, pero sí voltios. El divisor hace la traducción."] } },
    { title: "Señal analógica y señal digital", beats: 2, tutor: { say: ["La temperatura o la luz cambian poco a poco. Un pulsador solo está pulsado o suelto."] } },
    {
      title: "Construye un termómetro eléctrico",
      done: result?.ok === true,
      tutor: { say: ["Importan dos cosas: en qué lado va el sensor y qué resistencia lo acompaña."], doubts: [{ id: "pista", label: "Dame una pista", message: "Al calentarse, la NTC se queda menos tensión y la otra se queda más. Mide en la otra y elige un valor intermedio entre los dos extremos de la NTC." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-24" title="Sensores analógicos y divisor de tensión" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; entradas y salidas"
              title="Sentir y actuar"
              beat={beat}
              steps={[
                <p key="a">Un <strong>sensor</strong> convierte una magnitud física, como la luz o la temperatura, en una señal eléctrica.</p>,
                <p key="b">Un <strong>actuador</strong> hace lo contrario: recibe una señal eléctrica y produce luz, sonido o movimiento.</p>,
              ]}
            >
              <SensorsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; divisor de tensión"
              title="Dos resistencias se reparten la tensión"
              beat={beat}
              steps={[
                <p key="a">Dos resistencias en serie forman un <strong>divisor de tensión</strong>. La salida se toma en el punto que las une.</p>,
                <div key="b">
                  <p>La de abajo se queda una parte de los 5 V:</p>
                  <Formula tex={String.raw`V_s = V \cdot \dfrac{R_2}{R_1 + R_2} = 5 \cdot \dfrac{10}{20} = 2{,}5\ \text{V}`} />
                </div>,
                <div key="c">
                  <p>Si la de abajo sube a 30 kΩ, se queda más:</p>
                  <Formula tex={String.raw`V_s = 5 \cdot \dfrac{30}{40} = 3{,}75\ \text{V}`} />
                </div>,
              ]}
            >
              <DividerScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; sensor de luz"
              title="La luz cambia la tensión"
              beat={beat}
              steps={[
                <p key="a">Se cambia la resistencia de abajo por una <strong>LDR</strong>. Con mucha luz vale poco y se queda muy poca tensión.</p>,
                <div key="b">
                  <p>Al anochecer su resistencia crece y la salida sube.</p>
                  <Note tone="blue">Si la LDR se coloca arriba, ocurre justo lo contrario.</Note>
                </div>,
              ]}
            >
              <LdrScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; señales"
              title="Señal analógica y señal digital"
              beat={beat}
              steps={[
                <p key="a">La salida del divisor puede tomar cualquier valor entre 0 y 5 V. Es una señal <strong>analógica</strong>.</p>,
                <p key="b">Un pulsador solo da dos valores, alto o bajo: 1 o 0. Es una señal <strong>digital</strong>, la que entienden los circuitos lógicos.</p>,
              ]}
            >
              <SignalsScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="sensor de temperatura"
            title="Construye un termómetro eléctrico"
            lead={<>La salida debe subir al calentar el sensor y cambiar {n(MIN_SWING)} V como mínimo entre 0 y 50 °C.</>}
            hint="Pulsa cualquiera de las dos resistencias para intercambiarlas. Elige el valor de la fija."
            action="Enfriar y calentar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ThermoScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
