"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Motor } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 05 Control y automatización · 3. Señales y conversión analógica a digital. */

/** El sensor da 10 mV por grado y el invernadero va de 12 a 38 °C. */
export const MV_PER_DEG = 10;
export const PEAK_DEG = 38;
export const NEED_DEG = 0.5;
export const MAX_BITS = 10;
export const BITS = [4, 8, 10, 12] as const;
/** Tensión máxima que admite el conversor, en mV. */
export const REFS = [250, 1000, 5000] as const;

export type Adc = { bits: number; ref: number };

export const stepMv = (a: Adc) => REFS[a.ref] / 2 ** BITS[a.bits];
export const stepDeg = (a: Adc) => stepMv(a) / MV_PER_DEG;
/** Temperatura que muestra el termómetro para una temperatura real. */
export const reading = (a: Adc, deg: number) => {
  const level = Math.min(2 ** BITS[a.bits] - 1, Math.floor((deg * MV_PER_DEG) / stepMv(a)));
  return (level * stepMv(a)) / MV_PER_DEG;
};
export const reaches = (a: Adc) => REFS[a.ref] > PEAK_DEG * MV_PER_DEG;

export function checkAdc(a: Adc) {
  if (!reaches(a)) return { ok: false, message: `El conversor solo mide hasta ${n(REFS[a.ref] / 1000)} V, que son ${REFS[a.ref] / MV_PER_DEG} °C. Por encima, la lectura se queda clavada.` };
  if (stepDeg(a) > NEED_DEG) return { ok: false, message: `Cada escalón son ${n(stepDeg(a))} °C y debe distinguir ${n(NEED_DEG)}. Hacen falta más niveles o un alcance más ajustado.` };
  if (BITS[a.bits] > MAX_BITS) return { ok: false, message: `Mide de sobra, pero cada lectura ocupa ${BITS[a.bits]} bits y caben ${MAX_BITS}. Sobra precisión.` };
  return { ok: true, message: `Escalones de ${n(stepDeg(a))} °C con ${BITS[a.bits]} bits por lectura: el termómetro sigue la temperatura real.` };
}

type State = Adc & { checked: boolean };
const INITIAL: State = { bits: 0, ref: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bits: index(s.bits, 4, 0), ref: index(s.ref, 3, 2), checked: s.checked === true };
};

/** Señal de ejemplo entre 0 y 5 V. */
const wave = (u: number) => 2.5 + 1.7 * Math.sin(u * 5.2 - 0.6) + 0.45 * Math.sin(u * 12);
const gx = (u: number) => 74 + u * 370;
const gy = (v: number) => 260 - v * 42;
const wavePath = Array.from({ length: 121 }, (_, k) => `${k === 0 ? "M" : "L"}${q(gx(k / 120))},${q(gy(wave(k / 120)))}`).join(" ");

function Axes() {
  return (
    <g>
      <path d={`M74,40 V260 H450`} fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
      <T x={66} y={gy(5) + 5} size={13} anchor="end" color={TPAL.muted}>
        5 V
      </T>
      <T x={450} y={280} size={13} anchor="end" color={TPAL.muted}>
        tiempo
      </T>
    </g>
  );
}

function stairs(bits: number, samples: number) {
  const step = 5 / 2 ** bits;
  let d = "";
  for (let k = 0; k < samples; k += 1) {
    const y = q(gy(Math.floor(wave(k / samples) / step) * step));
    d += `${k === 0 ? "M" : "L"}${q(gx(k / samples))},${y} H${q(gx((k + 1) / samples))} `;
  }
  return d;
}

function SampleScene({ beat }: { beat: number }) {
  const S = 10;
  const step = 5 / 4;
  return (
    <Lienzo label="Una señal analógica se mide a intervalos iguales y cada medida se convierte en un código de dos bits">
      {() => (
        <>
          {beat >= 1 &&
            ["00", "01", "10", "11"].map((c, k) => (
              <g key={c}>
                <rect x={74} y={q(gy((k + 1) * step))} width={370} height={q(step * 42)} fill={k % 2 ? TPAL.blueprintSoft : "#ffffff"} />
                <T x={64} y={gy((k + 0.5) * step) + 5} size={15} bold anchor="end" color={TPAL.accent}>
                  {c}
                </T>
              </g>
            ))}
          <path d="M74,40 V260 H450" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          {beat === 0 && (
            <T x={66} y={gy(5) + 5} size={13} anchor="end" color={TPAL.muted}>
              5 V
            </T>
          )}
          <path d={wavePath} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} strokeOpacity={beat >= 1 ? 0.45 : 1} />
          {beat >= 1 && Array.from({ length: S }, (_, k) => <circle key={k} cx={q(gx(k / S))} cy={q(gy(wave(k / S)))} r={4} fill={TPAL.blueprint} />)}
          {beat >= 2 &&
            Array.from({ length: S }, (_, k) => {
              const level = Math.floor(wave(k / S) / step);
              return (
                <T key={k} x={gx((k + 0.5) / S)} y={282} size={14} bold color={TPAL.accent}>
                  {level.toString(2).padStart(2, "0")}
                </T>
              );
            })}
          <Badge x={258} y={306} text={beat === 0 ? "señal del sensor" : beat === 1 ? "cuatro niveles; dos bits" : "lo que recibe la placa"} tone={beat === 0 ? "blue" : "accent"} />
        </>
      )}
    </Lienzo>
  );
}

function BitsScene({ beat }: { beat: number }) {
  const bits = [2, 3, 5][beat] ?? 5;
  return (
    <Lienzo label={`La misma señal convertida con ${bits} bits, en ${2 ** bits} niveles`}>
      {() => (
        <>
          <Axes />
          <path d={wavePath} fill="none" stroke={TPAL.blueprint} strokeWidth={2} strokeOpacity={0.45} />
          <path d={stairs(bits, [14, 26, 60][beat] ?? 60)} fill="none" stroke={TPAL.accent} strokeWidth={2.4} strokeLinejoin="round" />
          <Badge x={258} y={304} text={`${bits} bits; ${2 ** bits} niveles`} tone="accent" />
        </>
      )}
    </Lienzo>
  );
}

function PwmScene({ beat }: { beat: number }) {
  const duty = [0.5, 0.25, 0.75][beat] ?? 0.75;
  const t = useLiveClock(true, 1);
  const P = 72;
  let d = "M60,200";
  for (let k = 0; k < 5; k += 1) {
    const x = 60 + k * P;
    d += ` V70 H${q(x + P * duty)} V200 H${x + P}`;
  }
  const mean = 200 - 130 * duty;
  return (
    <Lienzo label={`Señal PWM encendida el ${duty * 100} por ciento del tiempo; equivale a ${n(5 * duty)} voltios`}>
      {() => (
        <>
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={60 + k * P} y={70} width={q(P * duty)} height={130} fill={TPAL.blueprintSoft} />
          ))}
          <path d={d} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinejoin="round" />
          <line x1={60} x2={420} y1={q(mean)} y2={q(mean)} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="7 5" />
          <T x={428} y={mean + 5} size={14} bold anchor="start" color={TPAL.accent}>
            {`${n(5 * duty)} V`}
          </T>
          <T x={50} y={75} size={13.5} anchor="end" color={TPAL.muted}>
            5 V
          </T>
          <T x={50} y={205} size={13.5} anchor="end" color={TPAL.muted}>
            0 V
          </T>
          <T x={240} y={46} size={15} bold color={TPAL.blueprint}>
            {`encendida el ${duty * 100} % del tiempo`}
          </T>
          <g transform="translate(150 258) scale(1.5) translate(-150 -258)">
            <Motor x={150} y={258} on angle={t * 12 * duty} />
          </g>
          <T x={192} y={264} size={15} bold anchor="start">
            {duty === 0.5 ? "velocidad media" : duty < 0.5 ? "gira despacio" : "gira deprisa"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AdcScene({ state, onChange }: { state: State; onChange: (a: Adc) => void }) {
  const tested = state.checked;
  const real = (u: number) => 25 - 13 * Math.cos(u * 2 * Math.PI);
  const px = (u: number) => 40 + u * 190;
  const py = (deg: number) => 230 - (deg - 5) * 5;
  const N = 96;
  const smooth = Array.from({ length: N + 1 }, (_, k) => `${q(px(k / N))},${q(py(real(k / N)))}`).join(" ");
  const read = Array.from({ length: N }, (_, k) => {
    const y = q(py(Math.max(5, reading(state, real(k / N)))));
    return `${k === 0 ? "M" : "L"}${q(px(k / N))},${y} H${q(px((k + 1) / N))}`;
  }).join(" ");
  const res = checkAdc(state);
  const deg = stepDeg(state);
  return (
    <Lienzo label={`Conversor de ${BITS[state.bits]} bits con alcance de 0 a ${n(REFS[state.ref] / 1000)} V`}>
      {() => (
        <>
          <path d="M40,40 V230 H236" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          {[10, 20, 30, 40].map((v) => (
            <g key={v}>
              <line x1={40} x2={232} y1={q(py(v))} y2={q(py(v))} stroke={TPAL.panelBorder} strokeWidth={0.9} />
              <T x={34} y={py(v) + 4} size={12} anchor="end" color={TPAL.muted}>
                {`${v}°`}
              </T>
            </g>
          ))}
          <polyline points={smooth} fill="none" stroke={TPAL.blueprint} strokeWidth={tested ? 2 : 2.6} strokeOpacity={tested ? 0.5 : 1} />
          {tested && <path d={read} fill="none" stroke={res.ok ? TPAL.ok : TPAL.warn} strokeWidth={2.2} strokeLinejoin="round" />}
          <T x={136} y={250} size={12.5} color={TPAL.muted}>
            {tested ? "azul, real; escalones, lectura" : "temperatura real en un día"}
          </T>
          {tested && <Badge x={136} y={280} text={!reaches(state) ? "lectura clavada" : deg > NEED_DEG ? "escalones demasiado altos" : res.ok ? "sigue la temperatura" : "gasta bits de más"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Bits por lectura" />
          {BITS.map((b, k) => (
            <Chip key={b} x={256 + k * 53} y={32} w={49} text={String(b)} label={`bits: ${b}`} active={state.bits === k} onPress={() => onChange({ bits: k, ref: state.ref })} />
          ))}
          <Caption x={256} y={86} text="Alcance del conversor" />
          {REFS.map((v, k) => (
            <Chip key={v} x={256 + k * 70} y={92} w={66} text={`0 a ${n(v / 1000)} V`} label={`alcance: ${n(v / 1000)} V`} active={state.ref === k} onPress={() => onChange({ bits: state.bits, ref: k })} />
          ))}
          <Caption x={256} y={146} text="El sensor da" />
          <T x={256} y={166} size={14} bold anchor="start">
            10 mV por grado
          </T>
          <Caption x={256} y={200} text="Prueba" />
          <SpecRow x={256} y={206} w={208} label={`llega a ${PEAK_DEG} °C`} value={tested ? (reaches(state) ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : reaches(state) ? "ok" : "fail"} />
          <SpecRow x={256} y={234} w={208} label={`escalón ≤ ${n(NEED_DEG)} °C`} value={tested ? `${n(deg)} °C` : "sin probar"} status={!tested ? "pending" : deg <= NEED_DEG ? "ok" : "fail"} />
          <SpecRow x={256} y={262} w={208} label={`lectura ≤ ${MAX_BITS} bits`} value={tested ? `${BITS[state.bits]} bits` : "sin probar"} status={!tested ? "pending" : BITS[state.bits] <= MAX_BITS ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L31Conversor() {
  const [state, setState] = useNotebookState("tec3-31", INITIAL, validate);
  const result = state.checked ? checkAdc(state) : null;
  const pages: NotebookPage[] = [
    { title: "De la tensión al número", beats: 3, tutor: { say: ["Entre dos medidas, la placa no sabe qué ha ocurrido."], doubts: [{ id: "bit", label: "¿Qué es un bit?", message: "Una cifra que solo vale 0 o 1. Con dos bits se escriben cuatro códigos: 00, 01, 10 y 11." }] } },
    { title: "Más bits, escalones más finos", beats: 3, tutor: { say: ["Cada bit añadido duplica el número de niveles."] } },
    { title: "Encender y apagar muy deprisa", beats: 3, tutor: { say: ["Así regula una placa la velocidad de un motor o el brillo de un LED."], doubts: [{ id: "parpadeo", label: "¿No se nota el parpadeo?", message: "No, porque se repite cientos de veces por segundo. El ojo y el motor solo aprecian el promedio." }] } },
    { title: "Un termómetro que distinga medio grado", done: result?.ok === true, tutor: { say: ["Hay dos formas de afinar: más bits o un alcance más ajustado a la señal."], doubts: [{ id: "pista", label: "Dame una pista", message: "Medio grado son 5 mV. Divide el alcance entre el número de niveles y compara. A 38 °C el sensor da 0,38 V." }] } },
  ];
  return (
    <Notebook lessonId="tec3-31" title="Señales y conversión" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; conversor"
              title="De la tensión al número"
              beat={beat}
              steps={[
                <p key="a">Un sensor da una señal <strong>analógica</strong>, que varía de forma continua. Una placa solo trabaja con ceros y unos.</p>,
                <p key="b">El <strong>conversor analógico-digital</strong>, o ADC, mide la tensión a intervalos iguales y mira en qué nivel cae cada medida.</p>,
                <p key="c">Cada nivel tiene un código. La señal se convierte en una lista de números.</p>,
              ]}
            >
              <SampleScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; resolución"
              title="Más bits, escalones más finos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Con <em>n</em> bits hay 2ⁿ niveles. Con dos bits, la copia es muy basta:</p>
                  <Formula tex={String.raw`2^2 = 4\ \text{niveles}`} />
                </div>,
                <p key="b">Con tres bits hay ocho, y además conviene medir más a menudo.</p>,
                <div key="c">
                  <p>Con cinco bits ya se parece a la original. Una placa habitual usa 10&nbsp;bits de 0 a 5&nbsp;V. Cada escalón vale:</p>
                  <Formula tex={String.raw`\dfrac{5}{2^{10}} = \dfrac{5}{1024} \approx 0{,}0049\ \text{V}`} />
                </div>,
              ]}
            >
              <BitsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; PWM"
              title="Encender y apagar muy deprisa"
              beat={beat}
              steps={[
                <p key="a">Una salida digital solo da 0 o 5&nbsp;V. Si se enciende la mitad del tiempo, muy deprisa, equivale a 2,5&nbsp;V. Esta técnica se llama <strong>PWM</strong>.</p>,
                <p key="b">Encendida el 25&nbsp;% del tiempo, el motor recibe el equivalente a 1,25&nbsp;V y gira despacio.</p>,
                <div key="c">
                  <p>Con el 75&nbsp;% recibe 3,75&nbsp;V y gira deprisa.</p>
                  <Note tone="blue">Un conversor digital-analógico, o DAC, da de verdad tensiones intermedias. Lo usan los altavoces.</Note>
                </div>,
              ]}
            >
              <PwmScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="elegir un conversor"
            title="Un termómetro que distinga medio grado"
            lead={<>El termómetro debe llegar a {PEAK_DEG}&nbsp;°C, distinguir {n(NEED_DEG)}&nbsp;°C y usar {MAX_BITS}&nbsp;bits por lectura como máximo.</>}
            hint="Elige los bits y el alcance del conversor. Al probar verás la lectura sobre la temperatura real."
            action="Medir un día entero"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <AdcScene state={state} onChange={(a) => setState({ ...a, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
