"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Display, Flecha, Led, Res } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 9. Simulación, montaje y comprobación. */

/** Bloques de la baliza, en el orden de la señal, con su lectura en la simulación y su reparación. */
export const BLOCKS = [
  { name: "pila", sim: "9 V", fix: "pila nueva" },
  { name: "sensor de luz", sim: "6 V", fix: "otra LDR" },
  { name: "comparador", sim: "8 V", fix: "soldar su cable" },
  { name: "555", sim: "0 y 8 V", fix: "otro condensador" },
  { name: "transistor", sim: "0 y 9 V", fix: "otro transistor" },
  { name: "LED", sim: "destella", fix: "girar el LED" },
] as const;
const BROKEN_WIRE = 2;
const REVERSED_LED = 5;
export const MAX_FIX = 2;
export type Bench = { probed: boolean[]; fixed: boolean[] };

/** Lo que marca el polímetro tras cada bloque (de noche), según lo reparado. */
export function readingAt(k: number, fixed: readonly boolean[]) {
  if (k < BROKEN_WIRE) return BLOCKS[k].sim;
  if (!fixed[BROKEN_WIRE]) return k === 4 ? "9 V fijos" : k === 5 ? "apagado" : "0 V";
  if (k === REVERSED_LED && !fixed[REVERSED_LED]) return "apagado";
  return BLOCKS[k].sim;
}
export const works = (b: Bench) => BLOCKS.every((_, k) => readingAt(k, b.fixed) === BLOCKS[k].sim);
export const repairs = (b: Bench) => b.fixed.filter(Boolean).length;

export function checkBench(b: Bench) {
  const n = repairs(b);
  if (!works(b)) {
    if (n === 0) return { ok: false, message: "La baliza sigue apagada. Mide la salida de los bloques y compárala con la simulación antes de cambiar nada." };
    if (b.fixed[BROKEN_WIRE]) return { ok: false, message: "La señal ya llega al final, pero la baliza no luce. Puede haber más de una avería: vuelve a medir desde el bloque reparado." };
    return { ok: false, message: "La baliza sigue apagada. Busca el primer bloque cuya salida no coincide con la simulación: los siguientes fallan por su culpa." };
  }
  if (n > MAX_FIX) return { ok: false, message: `Luce, pero has cambiado ${n} cosas y solo había ${MAX_FIX} averías. Deshaz las reparaciones de los bloques que medían bien.` };
  return { ok: true, message: "La baliza destella de noche. Había dos averías: el cable suelto del comparador y el LED montado al revés." };
}

type State = Bench & { checked: boolean };
const NONE = () => BLOCKS.map(() => false);
const INITIAL: State = { probed: NONE(), fixed: NONE(), checked: false };
const flags = (v: unknown) => (Array.isArray(v) && v.length === BLOCKS.length ? v.map((x) => x === true) : NONE());
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { probed: flags(s.probed), fixed: flags(s.fixed), checked: s.checked === true };
};

function PathScene({ beat }: { beat: number }) {
  const steps = ["pliego", "esquema", "simulación", "montaje", "pruebas"];
  return (
    <Lienzo label={beat === 0 ? "Del pliego a las pruebas en cinco pasos" : "Si la simulación o las pruebas fallan, se vuelve al esquema"}>
      {() => (
        <>
          {steps.map((s, k) => (
            <g key={s}>
              <rect x={12 + k * 93} y={128} width={84} height={52} rx={8} fill={k === 2 ? TPAL.accentSoft : k === 4 ? TPAL.okSoft : TPAL.blueprintSoft} stroke={k === 2 ? TPAL.accent : k === 4 ? TPAL.ok : TPAL.blueprint} strokeWidth={2.2} />
              <T x={54 + k * 93} y={160} size={16.5} bold color={k === 2 ? TPAL.accent : k === 4 ? TPAL.ok : TPAL.blueprint}>
                {s}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d="M426,184 V228 H147 V190" fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />
              <Flecha x1={147} y1={206} x2={147} y2={184} color={TPAL.warn} width={2.6} head={7} />
              <T x={286} y={252} size={18} bold color={TPAL.warn}>
                corregir y repetir
              </T>
              <path d="M240,124 V90 H147 V104" fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />
              <Flecha x1={147} y1={102} x2={147} y2={124} color={TPAL.warn} width={2.6} head={7} />
              <T x={194} y={76} size={18} bold color={TPAL.warn}>
                corregir sin gastar piezas
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MeterScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat < 2, 1);
  const names = ["voltímetro", "amperímetro", "óhmetro"];
  const b = Math.min(beat, 2);
  return (
    <Lienzo label={["El voltímetro se conecta en paralelo", "El amperímetro se intercala en serie", "La resistencia se mide con el componente suelto"][b]}>
      {() => (
        <>
          {b < 2 ? (
            <g>
              <CurrentFlow points={[[80, 160], [80, 70], [330, 70], [330, 250], [80, 250], [80, 160]]} active phase={t} />
              <TechBattery x={80} y={160} />
              <Res x={330} y={160} v label="150 Ω" size={16} />
              <Led x={200} y={250} rot={180} on />
              <T x={56} y={166} size={18} bold anchor="end" color={TPAL.blueprint}>
                5 V
              </T>
              {b === 0 && (
                <g>
                  <path d="M330,112 H250 V144 M330,208 H250 V176" fill="none" stroke={TPAL.accent} strokeWidth={2.2} />
                  <circle cx={250} cy={160} r={17} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.4} />
                  <T x={250} y={167} size={19} bold color={TPAL.accent}>
                    V
                  </T>
                  <Display x={174} y={160} w={78} text="3 V" />
                </g>
              )}
              {b === 1 && (
                <g>
                  <circle cx={200} cy={70} r={17} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.4} />
                  <T x={200} y={77} size={19} bold color={TPAL.accent}>
                    A
                  </T>
                  <Display x={200} y={114} w={84} text="20 mA" />
                </g>
              )}
            </g>
          ) : (
            <g>
              <path d="M130,130 H350 M130,130 V214 H214 M350,130 V214 H246" fill="none" stroke={TPAL.accent} strokeWidth={2.2} />
              <Res x={240} y={130} label="150 Ω" size={17} />
              <circle cx={230} cy={214} r={19} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.4} />
              <T x={230} y={221} size={20} bold color={TPAL.accent}>
                Ω
              </T>
            </g>
          )}
          <T x={240} y={296} size={19} bold color={TPAL.accent}>
            {names[b]}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function HalfScene({ beat }: { beat: number }) {
  const good = [true, true, true, true, false, false, false, false];
  const shown = beat === 0 ? [] : beat === 1 ? [3] : [3, 5, 4];
  return (
    <Lienzo label={["Ocho bloques seguidos y la salida no funciona", "A mitad de camino, la señal está bien", "Tres medidas localizan el bloque averiado"][Math.min(beat, 2)]}>
      {() => (
        <>
          {good.map((_, k) => {
            const x = 20 + k * 56;
            const out = beat >= 1 && k <= 3;
            const guilty = beat >= 2 && k === 4;
            return (
              <g key={k} opacity={out ? 0.35 : 1}>
                <rect x={x} y={130} width={42} height={42} rx={6} fill={guilty ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={guilty ? TPAL.warn : TPAL.blueprint} strokeWidth={guilty ? 3.4 : 2} />
                <T x={x + 21} y={158} size={18} bold color={guilty ? TPAL.warn : TPAL.blueprint}>
                  {String(k + 1)}
                </T>
                {k < 7 && <path d={`M${x + 42},151 h14`} stroke={TPAL.ink} strokeWidth={2.2} />}
              </g>
            );
          })}
          {shown.map((k, i) => {
            const x = 20 + k * 56 + 49;
            return (
              <g key={k}>
                <Flecha x1={x} y1={206} x2={x} y2={160} color={good[k] ? TPAL.ok : TPAL.warn} width={2.6} head={7} />
                <T x={x} y={226} size={16} bold color={good[k] ? TPAL.ok : TPAL.warn}>
                  {`${i + 1}.ª`}
                </T>
                <T x={x} y={246} size={16} bold color={good[k] ? TPAL.ok : TPAL.warn}>
                  {good[k] ? "bien" : "mal"}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function BenchScene({ state, onChange }: { state: State; onChange: (b: Bench) => void }) {
  const { probed, fixed, checked } = state;
  const res = checkBench(state);
  const lit = checked && works(state);
  const t = useLiveClock(lit, 1);
  const flip = (list: boolean[], k: number) => list.map((v, i) => (i === k ? !v : v));
  // Una reparación cambia el circuito: las lecturas anteriores dejan de valer.
  const repair = (k: number) => onChange({ probed: NONE(), fixed: flip(fixed, k) });
  const probe = (k: number) => onChange({ fixed, probed: probed.map((v, i) => v || i === k) });
  return (
    <Lienzo label="Banco de reparación de una baliza nocturna con seis bloques">
      {() => (
        <>
          <Caption x={14} y={18} text="Baliza; de noche" />
          <Caption x={128} y={18} text="Simulación" />
          <Caption x={212} y={18} text="Polímetro" />
          <Caption x={326} y={18} text="Reparar" />
          {BLOCKS.map((b, k) => {
            const y = 26 + k * 37;
            const read = readingAt(k, fixed);
            const good = read === b.sim;
            return (
              <g key={b.name}>
                {k < 5 && <path d={`M62,${y + 28} v9`} stroke={TPAL.ink} strokeWidth={2.2} />}
                <rect x={12} y={y} width={100} height={28} rx={6} fill={fixed[k] ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={fixed[k] ? TPAL.accent : TPAL.blueprint} strokeWidth={1.8} />
                <T x={62} y={y + 19} size={13.5} bold color={fixed[k] ? TPAL.accent : TPAL.blueprintDark}>
                  {b.name}
                </T>
                <T x={156} y={y + 19} size={13} bold color={TPAL.muted}>
                  {b.sim}
                </T>
                <Press label={`medir: ${b.name}`} onPress={() => probe(k)} pressed={probed[k]}>
                  <rect x={204} y={y + 1} width={104} height={26} rx={6} fill="#1e293b" stroke={TPAL.steelStroke} strokeWidth={1.4} />
                  <T x={256} y={y + 19} size={13} bold color={!probed[k] ? "#94a3b8" : good ? "#86efac" : "#fca5a5"}>
                    {probed[k] ? read : k === 5 ? "mirar" : "medir"}
                  </T>
                </Press>
                <Chip x={324} y={y + 2} w={140} text={fixed[k] ? `${b.fix}; hecho` : b.fix} label={`reparar: ${b.fix}`} active={fixed[k]} onPress={() => repair(k)} />
              </g>
            );
          })}
          <circle cx={62} cy={282} r={15} fill={lit && (t * 1.2) % 1 < 0.55 ? "#ef4444" : "#fee2e2"} stroke={TPAL.ink} strokeWidth={1.8} />
          {lit && (t * 1.2) % 1 < 0.55 && <circle cx={62} cy={282} r={q(26)} fill="#ef4444" fillOpacity={0.2} />}
          <path d="M48,300 H76" stroke={TPAL.ink} strokeWidth={4} strokeLinecap="round" />
          {checked && <Badge x={156} y={283} text={res.ok ? "baliza reparada" : lit ? "sobran cambios" : "sigue apagada"} tone={res.ok ? "ok" : "warn"} />}
          <SpecRow x={256} y={256} w={208} label="destella de noche" value={!checked ? "sin probar" : lit ? "sí" : "no"} status={mark(checked, lit)} />
          <SpecRow x={256} y={284} w={208} label="cambios; 2 como máximo" value={String(repairs(state))} status={mark(checked, repairs(state) <= MAX_FIX)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L29Proyecto() {
  const [state, setState] = useNotebookState("tec4-29", INITIAL, validate);
  const result = state.checked ? checkBench(state) : null;
  const pages: NotebookPage[] = [
    { title: "Del esquema al circuito", beats: 2, tutor: { say: ["Un error en la simulación se arregla con un clic; en la placa, con el soldador."], doubts: [{ id: "programas", label: "¿Con qué se simula?", message: "Hay programas gratuitos, como Tinkercad Circuits o el simulador de Falstad, que funcionan en el navegador." }] } },
    { title: "Medir con el polímetro", beats: 3, tutor: { say: ["Antes de tocar el circuito, elige la magnitud y conecta bien las puntas."], doubts: [{ id: "corto", label: "¿Y si pongo el amperímetro en paralelo?", message: "Provoca un cortocircuito, porque casi no tiene resistencia. Se funde el fusible del polímetro." }] } },
    { title: "Buscar una avería", beats: 3, tutor: { say: ["Cada medida en el centro descarta la mitad de los bloques."] } },
    { title: "Repara una baliza", done: result?.ok === true, tutor: { say: ["Un bloque es culpable si le llega bien la señal y la entrega mal."], doubts: [{ id: "pista", label: "Dame una pista", message: "Mide el comparador. Después de reparar, repite las medidas: puede quedar otra avería más adelante." }] } },
  ];
  return (
    <Notebook lessonId="tec4-29" title="Simulación, montaje y comprobación" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; proyecto"
              title="Del esquema al circuito"
              beat={beat}
              steps={[
                <p key="a">El <strong>pliego</strong> dice qué debe hacer el circuito. Después se dibuja el esquema, se calcula, se <strong>simula</strong>, se monta y se prueba.</p>,
                <div key="b">
                  <p>Si algo falla, se vuelve al esquema. En la simulación, corregir no cuesta nada.</p>
                  <Note tone="blue">La simulación también dice qué tensión debe haber en cada punto. Esas lecturas sirven para comprobar el montaje.</Note>
                </div>,
              ]}
            >
              <PathScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; medidas"
              title="Medir con el polímetro"
              beat={beat}
              steps={[
                <p key="a">La <strong>tensión</strong> se mide en paralelo, con una punta a cada lado del componente.</p>,
                <div key="b">
                  <p>La <strong>corriente</strong> se mide en serie: se abre el circuito y pasa por el polímetro. Aquí:</p>
                  <Formula tex={String.raw`I = \dfrac{5 - 2}{150} = 0{,}02\ \text{A} = 20\ \text{mA}`} />
                </div>,
                <div key="c">
                  <p>La <strong>resistencia</strong> se mide sin alimentación y con el componente suelto.</p>
                  <Note tone="red">Trabaja siempre con pilas o fuentes de baja tensión, nunca con los 230&nbsp;V de la red.</Note>
                </div>,
              ]}
            >
              <MeterScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; diagnóstico"
              title="Buscar una avería"
              beat={beat}
              steps={[
                <p key="a">La señal atraviesa ocho bloques y al final no sale nada. Cambiar piezas al azar es lento y caro.</p>,
                <p key="b">Se mide <strong>a mitad de camino</strong>. Si la señal es buena, los cuatro primeros bloques quedan descartados.</p>,
                <p key="c">Se repite con la mitad que queda. Tras la tercera medida, el culpable es el bloque 5: le llega bien la señal y la entrega mal.</p>,
              ]}
            >
              <HalfScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una baliza averiada"
            title="Repara una baliza"
            lead={<>La baliza debería destellar de noche y está apagada. Repárala con {MAX_FIX} cambios como máximo.</>}
            hint="Mide la salida de cada bloque y compárala con la simulación. Pulsa una reparación para hacerla o deshacerla; las medidas anteriores se borran."
            action="Encender la baliza"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BenchScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
