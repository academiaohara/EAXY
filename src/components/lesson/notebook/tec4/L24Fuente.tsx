"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Cap, Led } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Coil, Pantalla, wavePath } from "./electronica";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 4. El transformador y la fuente de alimentación. */

export const PRIMARY = 1150;
export const SECONDARY = [30, 45, 60, 120] as const;
/** Condensador de filtro, en µF. */
export const CAPS = [470, 1000, 2200, 4700] as const;
/** Calor que evacúa el regulador con cada disipador, en W. */
export const SINKS = [
  { name: "ninguno", watts: 1 },
  { name: "pequeño", watts: 3 },
  { name: "grande", watts: 6 },
] as const;
export const LOAD = 0.5;
export const OUT = 5;
/** Tensión mínima a la entrada del regulador, en V. */
export const MIN_IN = 7.5;
export type Supply = { sec: number; cap: number; sink: number };
export const secondaryV = (s: Supply) => (230 * SECONDARY[s.sec]) / PRIMARY;
/** Cresta tras el puente: pico menos la caída de dos diodos. */
export const crest = (s: Supply) => secondaryV(s) * Math.SQRT2 - 1.4;
export const ripple = (s: Supply) => LOAD / (100 * CAPS[s.cap] * 1e-6);
export const valley = (s: Supply) => Math.max(0, crest(s) - ripple(s));
export const heatOf = (s: Supply) => Math.max(0, (crest(s) + valley(s)) / 2 - OUT) * LOAD;
const fed = (s: Supply) => valley(s) >= MIN_IN;
const cool = (s: Supply) => heatOf(s) <= SINKS[s.sink].watts;

export function checkSupply(s: Supply) {
  if (crest(s) < MIN_IN) return { ok: false, message: `El transformador da ${n(secondaryV(s), 0)} V eficaces y ni la cresta, de ${n(crest(s), 1)} V, llega a los ${n(MIN_IN)} que pide el regulador. Faltan espiras en el secundario.` };
  if (!fed(s)) return { ok: false, message: `Entre crestas, la tensión baja a ${n(valley(s), 1)} V y el regulador deja de dar 5 V: la radio zumba. El condensador se vacía demasiado.` };
  if (!cool(s)) return { ok: false, message: `La salida es estable, pero el regulador convierte ${n(heatOf(s), 1)} W en calor y solo puede evacuar ${SINKS[s.sink].watts}. Dale menos tensión o un disipador mayor.` };
  return { ok: true, message: `La entrada nunca baja de ${n(valley(s), 1)} V, la salida son 5 V fijos y el regulador evacúa sus ${n(heatOf(s), 1)} W.` };
}

type State = Supply & { checked: boolean };
const INITIAL: State = { sec: 0, cap: 0, sink: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sec: index(s.sec, 4, 0), cap: index(s.cap, 4, 0), sink: index(s.sink, 3, 0), checked: s.checked === true };
};

/** Tensión filtrada: sigue la onda rectificada o baja en línea recta desde la última cresta. `ph` cuenta crestas. */
export const filtered = (ph: number, top: number, drop: number) => {
  const wave = top * Math.abs(Math.sin(Math.PI * ph));
  const since = ph < 0.5 ? null : (ph - 0.5) % 1;
  return since === null ? wave : Math.max(wave, top - drop * since, 0);
};

function CoreScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos bobinas sobre el mismo núcleo de hierro" : "De 230 a 12 voltios: la corriente sube en la misma proporción"}>
      {() => (
        <>
          <path fillRule="evenodd" d="M150,60 H330 V230 H150 Z M190,98 V192 H290 V98 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <Coil x={170} y={145} w={40} h={88} turns={16} />
          <Coil x={310} y={145} w={40} h={36} turns={4} color={TPAL.blueprint} />
          <path d="M147,102 H84 M147,188 H84" stroke={TPAL.copperMid} strokeWidth={2.6} />
          <path d="M333,130 H396 M333,160 H396" stroke={TPAL.blueprint} strokeWidth={2.6} />
          <T x={170} y={256} size={17} bold color={TPAL.copperDark}>
            primario
          </T>
          <T x={170} y={278} size={16} color={TPAL.copperDark}>
            1150 espiras
          </T>
          <T x={310} y={256} size={17} bold color={TPAL.blueprint}>
            secundario
          </T>
          <T x={310} y={278} size={16} color={TPAL.blueprint}>
            60 espiras
          </T>
          <T x={240} y={48} size={17} bold color={TPAL.steelStroke}>
            núcleo de hierro
          </T>
          {beat >= 1 && (
            <g>
              <T x={80} y={140} size={20} bold color={TPAL.copperDark}>
                230 V
              </T>
              <T x={80} y={164} size={16} color={TPAL.copperDark}>
                0,1 A
              </T>
              <T x={428} y={140} size={20} bold color={TPAL.blueprint}>
                12 V
              </T>
              <T x={428} y={164} size={16} color={TPAL.blueprint}>
                1,9 A
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BridgeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Onda alterna de 17 voltios de pico" : "Tras el puente de diodos, todas las crestas son positivas"}>
      {(id) => (
        <>
          <Pantalla id={`${id}-in`} x={20} y={96} w={150} h={120} zero={156} cols={4}>
            <path d={wavePath((u) => 44 * Math.sin(4 * Math.PI * u), 20, 156, 150)} fill="none" stroke={TPAL.warn} strokeWidth={3} />
          </Pantalla>
          <T x={95} y={240} size={16} bold color={TPAL.warn}>
            pico; 17 V
          </T>
          {beat >= 1 && (
            <g>
              <path d="M240,106 L290,156 L240,206 L190,156 Z" fill="none" stroke={TPAL.ink} strokeWidth={2} />
              <Led x={215} y={131} rot={-45} plain />
              <Led x={265} y={131} rot={45} plain />
              <Led x={215} y={181} rot={45} plain />
              <Led x={265} y={181} rot={-45} plain />
              <T x={240} y={240} size={16} bold>
                puente de diodos
              </T>
              <Pantalla id={`${id}-out`} x={310} y={96} w={150} h={120} zero={156} cols={4}>
                <path d={wavePath((u) => 40 * Math.abs(Math.sin(4 * Math.PI * u)), 310, 156, 150)} fill="none" stroke={TPAL.ok} strokeWidth={3} />
              </Pantalla>
              <T x={385} y={240} size={16} bold color={TPAL.ok}>
                cresta; 15,6 V
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function FilterScene({ beat }: { beat: number }) {
  const drop = beat >= 1 ? 22 : 66;
  return (
    <Lienzo label={["Un condensador pequeño deja mucho rizado", "Un condensador mayor alisa la tensión", "El regulador entrega 5 voltios fijos"][Math.min(beat, 2)]}>
      {(id) => (
        <>
          <Pantalla id={`${id}-f`} x={62} y={40} w={300} h={180} zero={200}>
            <path d={wavePath((u) => 130 * Math.abs(Math.sin(4 * Math.PI * u)), 62, 200, 300)} fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="5 5" />
            <path d={wavePath((u) => filtered(u * 4, 130, drop), 62, 200, 300)} fill="none" stroke={TPAL.blueprint} strokeWidth={3.2} />
            {beat >= 2 && <path d="M62,158 H362" stroke={TPAL.ok} strokeWidth={3.4} />}
          </Pantalla>
          <Cap x={420} y={90} polar />
          <path d="M420,40 V80 M420,96 V130" stroke={TPAL.ink} strokeWidth={2} />
          <T x={420} y={154} size={17} bold color={TPAL.blueprint}>
            {beat >= 1 ? "2200 µF" : "700 µF"}
          </T>
          <T x={212} y={248} size={17} bold color={TPAL.blueprint}>
            {beat >= 1 ? "rizado pequeño" : "rizado grande"}
          </T>
          {beat >= 2 && (
            <T x={54} y={164} size={17} bold anchor="end" color={TPAL.ok}>
              5 V
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SupplyScene({ state, onChange }: { state: State; onChange: (s: Supply) => void }) {
  const s: Supply = { sec: state.sec, cap: state.cap, sink: state.sink };
  const tested = state.checked;
  const res = checkSupply(s);
  const px = 96 / Math.max(18, crest(s));
  const out = (ph: number) => Math.min(OUT, Math.max(0, filtered(ph, crest(s), ripple(s)) - 2.5));
  const fins = 2 + s.sink * 2;
  return (
    <Lienzo label={`Secundario de ${SECONDARY[s.sec]} espiras, condensador de ${CAPS[s.cap]} microfaradios y disipador ${SINKS[s.sink].name}`}>
      {(id) => (
        <>
          <Caption x={12} y={20} text="Fuente de 5 V y 0,5 A" />
          <rect x={14} y={48} width={50} height={56} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <rect x={27} y={60} width={24} height={32} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <Coil x={20.5} y={76} w={11} h={30} turns={9} />
          <Coil x={57.5} y={76} w={11} h={8 + s.sec * 6} turns={2 + s.sec} color={TPAL.blueprint} />
          <path d="M68,76 H84 M124,76 H196" stroke={TPAL.ink} strokeWidth={2} />
          <path d="M104,56 L124,76 L104,96 L84,76 Z" fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
          <g transform="translate(104 76) scale(0.7)">
            <Led x={0} y={0} plain />
          </g>
          <rect x={140} y={q(84 - s.cap * 5)} width={18 + s.cap * 2} height={q(20 + s.cap * 5)} rx={3} fill="#1e3a8a" stroke={TPAL.ink} strokeWidth={1.4} />
          <path d={`M${149 + s.cap},76 V${q(84 - s.cap * 5)}`} stroke={TPAL.ink} strokeWidth={2} />
          {s.sink > 0 && Array.from({ length: fins }, (_, k) => <rect key={k} x={q(209 - (fins * 7) / 2 + k * 7)} y={36} width={4} height={26} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={0.8} />)}
          <rect x={194} y={62} width={30} height={28} rx={2} fill={tested && fed(s) && !cool(s) ? "#ea580c" : "#334155"} stroke={TPAL.ink} strokeWidth={1.4} />
          <T x={104} y={118} size={12} bold color={TPAL.muted}>
            puente
          </T>
          <T x={39} y={118} size={12} bold color={TPAL.muted}>
            {`${n(secondaryV(s), 0)} V`}
          </T>
          <T x={209} y={108} size={12} bold color={TPAL.muted}>
            regulador
          </T>

          <Pantalla id={`${id}-s`} x={14} y={134} w={222} h={120} zero={244}>
            <path d={`M14,${q(244 - MIN_IN * px)} H236`} stroke={TPAL.warn} strokeWidth={1.4} strokeDasharray="4 4" />
            {tested && <path d={wavePath((u) => filtered(0.5 + u * 4, crest(s), ripple(s)) * px, 14, 244, 222)} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />}
            {tested && <path d={wavePath((u) => out(0.5 + u * 4) * px, 14, 244, 222)} fill="none" stroke={fed(s) ? TPAL.ok : TPAL.warn} strokeWidth={2.8} />}
          </Pantalla>
          <T x={125} y={272} size={12} color={TPAL.muted}>
            {tested ? "azul: entrada del regulador; la otra: salida" : "a trazos, los 7,5 V del regulador"}
          </T>
          {tested && <Badge x={125} y={298} text={res.ok ? "5 V limpios" : !fed(s) ? "la salida cae" : "el regulador se quema"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Espiras del secundario" options={SECONDARY.map(String)} active={s.sec} name="secundario" onPick={(sec) => onChange({ ...s, sec })} />
          <Fila y={66} title="Condensador de filtro" options={CAPS.map((c) => `${c} µF`)} active={s.cap} name="condensador" onPick={(cap) => onChange({ ...s, cap })} />
          <Fila y={112} title="Disipador del regulador" options={SINKS.map((x) => x.name)} active={s.sink} name="disipador" onPick={(sink) => onChange({ ...s, sink })} />
          <SpecRow x={256} y={170} w={208} label="entrada ≥ 7,5 V" value={tested ? `mín. ${n(valley(s), 1)} V` : "sin probar"} status={mark(tested, fed(s))} />
          <SpecRow x={256} y={198} w={208} label={`calor ≤ ${SINKS[s.sink].watts} W`} value={tested ? `${n(heatOf(s), 1)} W` : "sin probar"} status={mark(tested, cool(s))} />
          <SpecRow x={256} y={226} w={208} label="salida de 5 V" value={!tested ? "sin probar" : fed(s) ? "estable" : "con caídas"} status={mark(tested, fed(s))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L24Fuente() {
  const [state, setState] = useNotebookState("tec4-24", INITIAL, validate);
  const result = state.checked ? checkSupply(state) : null;
  const pages: NotebookPage[] = [
    { title: "El transformador", beats: 2, tutor: { say: ["Las dos bobinas no se tocan: la energía pasa por el campo magnético del núcleo."], doubts: [{ id: "continua", label: "¿Funciona con continua?", message: "No. Hace falta un campo magnético que cambie, y el de una corriente continua es constante." }] } },
    { title: "Un puente de cuatro diodos", beats: 2, tutor: { say: ["En cada semiciclo conducen dos diodos, siempre en el mismo sentido de salida."], doubts: [{ id: "caida", label: "¿Por qué se pierden 1,4 V?", message: "Cada diodo se queda con unos 0,7 V y la corriente atraviesa dos." }] } },
    { title: "Alisar y fijar la tensión", beats: 3, tutor: { say: ["El condensador se llena en las crestas y alimenta el circuito entre una y otra."] } },
    { title: "Monta la fuente de una radio", done: result?.ok === true, tutor: { say: ["El regulador necesita margen, pero todo lo que sobra se convierte en calor."], doubts: [{ id: "pista", label: "Dame una pista", message: "Con 45 espiras salen 9 V eficaces y unos 11,3 V de cresta. El rizado no puede pasar de 3,8 V." }] } },
  ];
  return (
    <Notebook lessonId="tec4-24" title="El transformador y la fuente de alimentación" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; bajar la tensión"
              title="El transformador"
              beat={beat}
              steps={[
                <p key="a">Un <strong>transformador</strong> tiene dos bobinas en un mismo núcleo de hierro. La alterna del primario crea otra en el secundario.</p>,
                <div key="b">
                  <p>Las tensiones son proporcionales a las espiras:</p>
                  <Formula tex={String.raw`V_2 = 230 \cdot \dfrac{60}{1150} = 12\ \text{V}`} />
                  <p>La potencia casi no cambia. Si baja la tensión, sube la corriente.</p>
                </div>,
              ]}
            >
              <CoreScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; rectificar"
              title="Un puente de cuatro diodos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Los 12&nbsp;V del secundario son eficaces. Su pico es mayor:</p>
                  <Formula tex={String.raw`12 \cdot 1{,}41 \approx 17\ \text{V}`} />
                </div>,
                <div key="b">
                  <p>El <strong>puente de diodos</strong> da la vuelta a los semiciclos negativos. Como la corriente atraviesa dos diodos, se pierden 1,4&nbsp;V:</p>
                  <Formula tex={String.raw`17 - 1{,}4 \approx 15{,}6\ \text{V}`} />
                </div>,
              ]}
            >
              <BridgeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; filtro y regulador"
              title="Alisar y fijar la tensión"
              beat={beat}
              steps={[
                <p key="a">Un <strong>condensador</strong> rellena los huecos entre crestas. La ondulación que queda se llama <strong>rizado</strong>.</p>,
                <div key="b">
                  <p>Con más capacidad, menos rizado. Para 0,5&nbsp;A y 2200&nbsp;µF:</p>
                  <Formula tex={String.raw`\Delta V = \dfrac{I}{2 \cdot f \cdot C} = \dfrac{0{,}5}{100 \cdot 0{,}0022} \approx 2{,}3\ \text{V}`} />
                </div>,
                <div key="c">
                  <p>El <strong>regulador</strong> entrega 5&nbsp;V fijos si le llegan al menos 7,5.</p>
                  <Note tone="purple">La tensión que sobra se convierte en calor.</Note>
                </div>,
              ]}
            >
              <FilterScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una fuente de 5 V"
            title="Monta la fuente de una radio"
            lead={<>La radio pide 5&nbsp;V y 0,5&nbsp;A. A la entrada del regulador debe haber siempre 7,5&nbsp;V o más, y el regulador no puede quemarse.</>}
            hint="Elige las piezas y enciende. El primario tiene 1150 espiras y está conectado a 230 V."
            action="Encender la fuente"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SupplyScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
