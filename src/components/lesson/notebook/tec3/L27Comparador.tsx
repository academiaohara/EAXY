"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Dot, Motor } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Comparator, Display, Gnd, LED_RED, Led, Res, ohms } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 04 Electricidad y electrónica · 8. El comparador. */

export const VCC = 5;
/** El módulo sensor da 0,1 V por cada grado. */
export const VOLTS_PER_DEGREE = 0.1;
/** Temperaturas entre las que debe arrancar el ventilador, en °C. */
export const START = [28, 32] as const;
/** Temperaturas extremas del día de prueba. */
export const DAY = [20, 38] as const;
export const STOCK = [1000, 1500, 2200, 3300, 4700] as const;

/** `sensorPlus` indica si el sensor entra por +. */
export type Fan = { r1: number; r2: number; sensorPlus: boolean };

export const reference = (f: Fan) => Math.round(((VCC * STOCK[f.r2]) / (STOCK[f.r1] + STOCK[f.r2])) * 100) / 100;
export const startTemp = (f: Fan) => Math.round((reference(f) / VOLTS_PER_DEGREE) * 10) / 10;
export const temperature = (hour: number) => (DAY[0] + DAY[1]) / 2 - ((DAY[1] - DAY[0]) / 2) * Math.cos((hour * Math.PI) / 12);
export const fanOn = (f: Fan, temp: number) => (f.sensorPlus ? temp > startTemp(f) : temp < startTemp(f));

export function checkFan(f: Fan) {
  const t = startTemp(f);
  if (!f.sensorPlus) return { ok: false, message: `El ventilador funciona con frío y se para al pasar de ${n(t)} °C. La salida es alta cuando gana la entrada +: cambia las entradas.` };
  if (t < DAY[0]) return { ok: false, message: `La referencia es de ${n(reference(f))} V, que equivale a ${n(t)} °C. El ventilador no se para en todo el día.` };
  if (t > DAY[1]) return { ok: false, message: `La referencia es de ${n(reference(f))} V, que equivale a ${n(t)} °C. No se llega a esa temperatura y el ventilador no arranca nunca.` };
  if (t < START[0]) return { ok: false, message: `Arranca a ${n(t)} °C, demasiado pronto. Sube la tensión de referencia.` };
  if (t > START[1]) return { ok: false, message: `Arranca a ${n(t)} °C, demasiado tarde. Baja la tensión de referencia.` };
  return { ok: true, message: `Con ${n(reference(f))} V de referencia, el ventilador arranca a ${n(t)} °C y se para al refrescar.` };
}

type State = Fan & { checked: boolean };
const INITIAL: State = { r1: 4, r2: 0, sensorPlus: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r1: index(s.r1, 5, 4), r2: index(s.r2, 5, 0), sensorPlus: s.sensorPlus === true, checked: s.checked === true };
};

/** Comparador grande con dos tensiones a la entrada y un LED a la salida. */
function BigComparator({ plus, minus, plusName, minusName }: { plus: number; minus: number; plusName: string; minusName: string }) {
  const on = plus > minus;
  return (
    <g>
      <path d="M150,96 H204 M150,176 H204 M322,136 H384 V184" fill="none" stroke={TPAL.ink} strokeWidth={2} />
      <g transform="translate(253 136) scale(1.9)">
        <Comparator x={0} y={0} on={on} />
      </g>
      <Display x={106} y={96} w={88} text={`${n(plus)} V`} tone={on ? "ok" : "neutral"} />
      <Display x={106} y={176} w={88} text={`${n(minus)} V`} tone={on ? "neutral" : "ok"} />
      <T x={106} y={72} size={15} bold color={TPAL.warn}>
        {plusName}
      </T>
      <T x={106} y={212} size={15} bold color={TPAL.blueprint}>
        {minusName}
      </T>
      <path d="M384,184 V232" stroke={TPAL.ink} strokeWidth={2} />
      <Led x={384} y={196} rot={90} on={on} color={LED_RED} />
      <Gnd x={384} y={232} />
      <T x={384} y={122} size={15} bold color={on ? TPAL.ok : TPAL.muted}>
        {on ? "salida; 5 V" : "salida; 0 V"}
      </T>
    </g>
  );
}

function CompareScene({ beat }: { beat: number }) {
  const v = [3, 2, 2.6][beat] ?? 2.6;
  return (
    <Lienzo label={`Comparador con ${n(v)} voltios en la entrada + y 2,5 en la entrada −`}>
      {() => (
        <>
          <BigComparator plus={v} minus={2.5} plusName="sensor" minusName="referencia" />
          <Badge x={240} y={286} text={["3 es mayor que 2,5; salida alta", "2 es menor que 2,5; salida baja", "basta una décima para cambiar"][beat] ?? ""} tone={beat === 1 ? "warn" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function RefScene({ beat }: { beat: number }) {
  const down = beat >= 1 ? 3 : 1;
  const v = Math.round(((5 * down) / (1 + down)) * 100) / 100;
  const py = (volts: number) => 250 - volts * 40;
  const wave = (k: number) => 2.6 + 1.7 * Math.sin(k / 11 - 1.2);
  const pts = Array.from({ length: 81 }, (_, k) => ({ x: 236 + k * 2.7, v: wave(k) }));
  const path = pts.map((p, k) => `${k === 0 ? "M" : "L"}${q(p.x)},${q(py(p.v))}`).join(" ");
  const on = pts.filter((p) => p.v > v);
  return (
    <Lienzo label={`Divisor que fija una referencia de ${n(v)} voltios y señal del sensor que la supera un rato`}>
      {() => (
        <>
          <path d="M90,50 V244 M90,147 H150" fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <T x={90} y={40} size={14} bold color={TPAL.warn}>
            5 V
          </T>
          <Res x={90} y={98} v />
          <Res x={90} y={196} v kind="pot" />
          <T x={70} y={103} size={14.5} bold anchor="end">
            1 kΩ
          </T>
          <T x={62} y={194} size={14.5} bold anchor="end" color={TPAL.accent}>
            {`${down} kΩ`}
          </T>
          <Dot x={90} y={147} />
          <Gnd x={90} y={244} />
          <Display x={168} y={147} w={74} text={`${n(v)} V`} tone="ok" />
          <path d="M236,40 V250 H456" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          <line x1={236} x2={452} y1={q(py(v))} y2={q(py(v))} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 5" />
          <path d={path} fill="none" stroke={TPAL.blueprint} strokeWidth={2.8} />
          {on.length > 0 && <rect x={q(on[0].x)} y={258} width={q(on[on.length - 1].x - on[0].x)} height={14} rx={3} fill={TPAL.ok} />}
          <T x={452} y={py(v) - 7} size={13} bold anchor="end" color={TPAL.accent}>
            referencia
          </T>
          <T x={250} y={36} size={13} bold anchor="start" color={TPAL.blueprint}>
            sensor
          </T>
          <T x={344} y={294} size={14} bold color={TPAL.ok}>
            salida alta
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SwapScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Sensor en la entrada +: se activa con calor" : "Sensor en la entrada −: se activa con frío"}>
      {() => (
        <>
          <Badge x={240} y={32} text="15 °C en la habitación" tone="blue" />
          {beat === 0 ? <BigComparator plus={1.5} minus={2} plusName="sensor" minusName="referencia" /> : <BigComparator plus={2} minus={1.5} plusName="referencia" minusName="sensor" />}
          <Badge x={240} y={286} text={beat === 0 ? "avisa del calor; ahora, apagado" : "avisa del frío; ahora, encendido"} tone={beat === 0 ? "accent" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function FanScene({ state, onChange }: { state: State; onChange: (f: Fan) => void }) {
  const tested = state.checked;
  const start = startTemp(state);
  const good = checkFan(state).ok;
  const hours = Array.from({ length: 97 }, (_, k) => k / 4);
  const anyOn = hours.some((h) => fanOn(state, temperature(h)));
  const running = tested && state.sensorPlus && anyOn;
  const t = useLiveClock(running, 1);
  const set = (d: Partial<Fan>) => onChange({ r1: state.r1, r2: state.r2, sensorPlus: state.sensorPlus, ...d });
  const [ys, yr] = state.sensorPlus ? [81, 115] : [115, 81];
  const px = (h: number) => 34 + h * 8.1;
  const py = (temp: number) => 266 - (temp - 18) * 3.7;
  const path = hours.map((h, k) => `${k === 0 ? "M" : "L"}${q(px(h))},${q(py(temperature(h)))}`).join(" ");
  const text = !state.sensorPlus ? "refresca cuando hace frío" : start < DAY[0] ? "no se para nunca" : start > DAY[1] ? "no arranca nunca" : good ? "arranca a tiempo" : start < START[0] ? "arranca pronto" : "arranca tarde";
  return (
    <Lienzo label={`Comparador con el sensor en la entrada ${state.sensorPlus ? "+" : "−"} y una referencia de ${ohms(STOCK[state.r1])} y ${ohms(STOCK[state.r2])}`}>
      {() => (
        <>
          <path d={`M58,24 V160 M58,92 H84 V${yr} H122 M112,42 V${ys} H122 M186,98 H206`} fill="none" stroke={TPAL.ink} strokeWidth={2} />
          <T x={58} y={18} size={12.5} bold color={TPAL.warn}>
            {`${VCC} V`}
          </T>
          <Res x={58} y={56} v />
          <Res x={58} y={128} v />
          <T x={46} y={60} size={12.5} bold anchor="end">
            {ohms(STOCK[state.r1])}
          </T>
          <T x={46} y={132} size={12.5} bold anchor="end">
            {ohms(STOCK[state.r2])}
          </T>
          <Dot x={58} y={92} />
          <Gnd x={58} y={160} />
          <rect x={84} y={16} width={56} height={26} rx={5} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
          <T x={112} y={34} size={13} bold color={TPAL.warn}>
            sensor
          </T>
          <Comparator x={152} y={98} on={running} />
          <Motor x={218} y={98} on={running} angle={running ? t * 7 : 0} />
          <T x={197} y={132} size={12.5} bold anchor="start" color={TPAL.muted}>
            ventilador
          </T>
          <Press label={`entradas: sensor en ${state.sensorPlus ? "más" : "menos"}; intercambiar`} pressed={state.sensorPlus} onPress={() => set({ sensorPlus: !state.sensorPlus })}>
            <rect x={94} y={54} width={98} height={88} rx={8} fill={TPAL.accent} fillOpacity={0.001} stroke={TPAL.accent} strokeWidth={1.3} strokeDasharray="4 4" />
          </Press>

          <rect x={34} y={q(py(START[1]))} width={194} height={q(py(START[0]) - py(START[1]))} fill={TPAL.okSoft} />
          <path d="M34,184 V266 H230" fill="none" stroke={TPAL.ink} strokeWidth={1.5} />
          {[20, 30, 38].map((v) => (
            <T key={v} x={28} y={py(v) + 4} size={11.5} anchor="end" color={TPAL.muted}>
              {`${v}°`}
            </T>
          ))}
          <path d={path} fill="none" stroke={TPAL.warn} strokeWidth={2.4} />
          {tested && start >= 18 && start <= 39 && <line x1={34} x2={228} y1={q(py(start))} y2={q(py(start))} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 5" />}
          {tested && hours.slice(0, -1).map((h) => (fanOn(state, temperature(h + 0.125)) ? <rect key={h} x={q(px(h))} y={270} width={2.3} height={7} fill={good ? TPAL.ok : TPAL.blueprint} /> : null))}
          <T x={131} y={291} size={11.5} color={TPAL.muted}>
            {tested ? "barra; ventilador en marcha" : "temperatura durante un día"}
          </T>
          {tested && <Badge x={131} y={307} text={text} tone={good ? "ok" : "warn"} />}

          <Caption x={256} y={26} text="Resistencia de arriba" />
          {STOCK.map((v, k) => (
            <Chip key={v} x={256 + (k % 3) * 70} y={32 + Math.floor(k / 3) * 29} w={66} text={ohms(v)} label={`resistencia de arriba: ${ohms(v)}`} active={state.r1 === k} onPress={() => set({ r1: k })} />
          ))}
          <Caption x={256} y={108} text="Resistencia de abajo" />
          {STOCK.map((v, k) => (
            <Chip key={v} x={256 + (k % 3) * 70} y={114 + Math.floor(k / 3) * 29} w={66} text={ohms(v)} label={`resistencia de abajo: ${ohms(v)}`} active={state.r2 === k} onPress={() => set({ r2: k })} />
          ))}
          <Caption x={256} y={196} text="Prueba" />
          <SpecRow x={256} y={202} w={208} label="referencia" value={tested ? `${n(reference(state))} V` : "sin medir"} status={!tested ? "pending" : start >= START[0] && start <= START[1] ? "ok" : "fail"} />
          <SpecRow x={256} y={230} w={208} label="se activa con calor" value={tested ? (state.sensorPlus ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : state.sensorPlus ? "ok" : "fail"} />
          <SpecRow x={256} y={258} w={208} label={`de ${START[0]} a ${START[1]} °C`} value={tested ? `${n(start)} °C` : "sin probar"} status={!tested ? "pending" : start >= START[0] && start <= START[1] ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L27Comparador() {
  const [state, setState] = useNotebookState("tec3-27", INITIAL, validate);
  const result = state.checked ? checkFan(state) : null;
  const pages: NotebookPage[] = [
    { title: "Comparar para decidir", beats: 3, tutor: { say: ["Es como preguntar «¿has llegado a la marca?». Solo hay dos respuestas: sí o no."], doubts: [{ id: "chip", label: "¿Cómo es por fuera?", message: "Un chip pequeño con patillas. El LM393 lleva dos comparadores dentro." }] } },
    { title: "La referencia fija el umbral", beats: 2, tutor: { say: ["Al mover el potenciómetro sube o baja la línea de referencia, y con ella el momento del cambio."] } },
    { title: "Cambiar las entradas invierte la decisión", beats: 2, tutor: { say: ["La regla no cambia: la salida es alta cuando gana la entrada +."] } },
    {
      title: "Un ventilador que decide solo",
      done: result?.ok === true,
      tutor: { say: ["Traduce primero los grados a voltios. Después busca dos resistencias que den esa tensión."], doubts: [{ id: "pista", label: "Dame una pista", message: "30 °C son 3 V, tres quintas partes de 5 V. La resistencia de abajo debe ser una vez y media la de arriba, más o menos." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-27" title="Electrónica analógica: el comparador" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; comparador"
              title="Comparar para decidir"
              beat={beat}
              steps={[
                <p key="a">Un <strong>comparador</strong> recibe dos tensiones. Si la de la entrada + es mayor que la de la entrada −, su salida es alta.</p>,
                <p key="b">Si es menor, la salida es baja y el LED se apaga.</p>,
                <p key="c">No hay término medio. Convierte una señal <strong>analógica</strong> en una decisión <strong>digital</strong>: sí o no.</p>,
              ]}
            >
              <CompareScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; umbral"
              title="La referencia fija el umbral"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La tensión de <strong>referencia</strong> marca el punto de cambio. Se obtiene con un divisor:</p>
                  <Formula tex={String.raw`V_{ref} = 5 \cdot \dfrac{1}{1 + 1} = 2{,}5\ \text{V}`} />
                </div>,
                <div key="b">
                  <p>Si la de abajo es un potenciómetro, el umbral se ajusta con la mano. Con 3 kΩ:</p>
                  <Formula tex={String.raw`V_{ref} = 5 \cdot \dfrac{3}{1 + 3} = 3{,}75\ \text{V}`} />
                  <p>El sensor tarda más en superarla y la salida está alta menos tiempo.</p>
                </div>,
              ]}
            >
              <RefScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; entradas"
              title="Cambiar las entradas invierte la decisión"
              beat={beat}
              steps={[
                <p key="a">Con el sensor en la entrada +, la salida se activa cuando la temperatura <strong>supera</strong> la referencia. Sirve para un ventilador.</p>,
                <div key="b">
                  <p>Con el sensor en la entrada −, se activa cuando la temperatura <strong>baja</strong> de la referencia. Sirve para una calefacción.</p>
                  <Note tone="blue">La salida da poca corriente. Para mover un motor hace falta además un transistor.</Note>
                </div>,
              ]}
            >
              <SwapScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="fijar un umbral"
            title="Un ventilador que decide solo"
            lead={<>El ventilador debe arrancar entre {START[0]} y {START[1]} °C y pararse al refrescar. El sensor da {n(VOLTS_PER_DEGREE)} V por grado.</>}
            hint="Pulsa el comparador para intercambiar sus entradas. Elige las dos resistencias de la referencia."
            action="Probar un día entero"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <FanScene state={state} onChange={(f) => setState({ ...f, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
