"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Bulb } from "./energia";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 5. Eficiencia y ahorro en el hogar. */

/** Tramos de 2 horas del día y precio del kWh en cada uno. */
export const SLOTS = [
  { name: "0 a 2 h", price: 0.1 },
  { name: "8 a 10 h", price: 0.15 },
  { name: "14 a 16 h", price: 0.15 },
  { name: "20 a 22 h", price: 0.25 },
  { name: "22 a 24 h", price: 0.15 },
] as const;
/** Aparatos que funcionan un tramo cada día. */
export const LOADS = [
  { name: "horno", short: "horno", kw: 2, fill: "#fed7aa", line: TPAL.warn },
  { name: "lavadora", short: "ropa", kw: 1.5, fill: "#bae6fd", line: TPAL.water },
  { name: "lavavajillas", short: "platos", kw: 1.5, fill: TPAL.okSoft, line: TPAL.ok },
  { name: "termo", short: "termo", kw: 1.5, fill: "#e3cdf0", line: TPAL.accent },
] as const;
/** Consumo fijo: nevera, luces y aparatos en espera. */
export const BASE = 0.3;
export const BASE_COST = 35;
/** Potencia contratada (kW) y lo que cuesta al mes. */
export const POWERS = [{ kw: 3.5, cost: 12 }, { kw: 5.5, cost: 19 }] as const;
export const MAX_BILL = 102;
export type Plan = { at: readonly number[]; power: number };
export const peakAt = (p: Plan, slot: number) => BASE + LOADS.reduce((s, l, k) => s + (p.at[k] === slot ? l.kw : 0), 0);
export const bill = (p: Plan) => BASE_COST + POWERS[p.power].cost + LOADS.reduce((s, l, k) => s + l.kw * 2 * SLOTS[p.at[k]].price * 30, 0);

export function checkPlan(p: Plan) {
  const over = SLOTS.findIndex((_, s) => peakAt(p, s) > POWERS[p.power].kw);
  if (over >= 0) return { ok: false, message: `De ${SLOTS[over].name} salta el interruptor: los aparatos piden ${n(peakAt(p, over))} kW y hay ${n(POWERS[p.power].kw)} contratados.` };
  if (p.at[0] !== 2 && p.at[0] !== 3) return { ok: false, message: `El horno funciona de ${SLOTS[p.at[0]].name}, pero a esa hora nadie come ni cena.` };
  if (p.at[1] === 0) return { ok: false, message: "La lavadora centrifuga de madrugada y despierta a los vecinos." };
  const cost = Math.round(bill(p));
  if (cost > MAX_BILL) {
    const top = LOADS.filter((_, k) => p.at[k] === 3).map((l) => l.name);
    return { ok: false, message: `Nada salta, pero la factura llega a ${cost} €. ${top.length ? `Funcionan en la hora más cara: ${top.join(" y ")}.` : p.power === 1 ? "Pagas una potencia que no necesitas." : "Aprovecha mejor la hora barata."}` };
  }
  return { ok: true, message: `La factura baja a ${cost} € al mes usando los mismos aparatos. Solo has cambiado la hora.` };
}

type State = { at: number[]; power: number; checked: boolean };
const INITIAL: State = { at: [3, 3, 3, 4], power: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = Array.isArray(s.at) ? s.at : [];
  return { at: INITIAL.at.map((v, k) => index(a[k], SLOTS.length, v)), power: index(s.power, 2, 0), checked: s.checked === true };
};

function LedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una bombilla incandescente gasta 60 vatios" : "Una bombilla LED da la misma luz con 9 vatios"}>
      {() => (
        <>
          <T x={86} y={42} size={15.5} bold>
            misma luz
          </T>
          <Bulb x={86} y={92} r={24} />
          <T x={86} y={150} size={14.5} color={TPAL.muted}>
            incandescente
          </T>
          <rect x={160} y={74} width={240} height={34} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={436} y={98} size={18} bold color={TPAL.warn}>
            60 W
          </T>
          {beat >= 1 && (
            <g>
              <Bulb x={86} y={208} r={24} />
              <T x={86} y={266} size={14.5} color={TPAL.muted}>
                LED
              </T>
              <rect x={160} y={190} width={36} height={34} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
              <T x={226} y={214} size={18} bold color={TPAL.ok}>
                9 W
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BillScene({ beat }: { beat: number }) {
  const bars = [
    { x: 60, w: 118, h: 60, t: "valle", c: TPAL.ok, soft: TPAL.okSoft, p: "0,10" },
    { x: 182, w: 118, h: 90, t: "llano", c: TPAL.water, soft: TPAL.waterSoft, p: "0,15" },
    { x: 304, w: 118, h: 150, t: "punta", c: TPAL.warn, soft: TPAL.warnSoft, p: "0,25" },
  ];
  return (
    <Lienzo label={beat === 0 ? "La factura suma la potencia contratada y la energía consumida" : "Precio del kWh en horas valle, llano y punta"}>
      {() =>
        beat === 0 ? (
          <>
            <rect x={90} y={76} width={300} height={62} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
            <T x={240} y={102} size={17} bold color={TPAL.accent}>
              potencia contratada
            </T>
            <T x={240} y={124} size={14.5}>
              fija, aunque no gastes nada
            </T>
            <T x={240} y={168} size={24} bold>
              +
            </T>
            <rect x={90} y={186} width={300} height={62} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
            <T x={240} y={212} size={17} bold color={TPAL.blueprint}>
              energía consumida
            </T>
            <T x={240} y={234} size={14.5}>
              los kWh que usas
            </T>
          </>
        ) : (
          <>
            <T x={240} y={48} size={15.5} bold>
              euros por kWh
            </T>
            {bars.map((b) => (
              <g key={b.t}>
                <rect x={b.x} y={240 - b.h} width={b.w} height={b.h} fill={b.soft} stroke={b.c} strokeWidth={2.2} />
                <T x={b.x + b.w / 2} y={228} size={18} bold color={b.c}>
                  {b.p}
                </T>
                <T x={b.x + b.w / 2} y={264} size={16} bold color={b.c}>
                  {b.t}
                </T>
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function OverloadScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Horno: 2 kW, por debajo del límite de 3,5" : "Horno y plancha a la vez: 4 kW, el interruptor salta"}>
      {() => (
        <>
          <path d="M80,256 H400" stroke={TPAL.ink} strokeWidth={2.2} />
          <rect x={170} y={156} width={120} height={100} fill="#fed7aa" stroke={TPAL.warn} strokeWidth={2.2} />
          <T x={230} y={212} size={16.5} bold>
            horno; 2 kW
          </T>
          {beat >= 1 && (
            <g>
              <rect x={170} y={56} width={120} height={100} fill="#fecaca" stroke={TPAL.warn} strokeWidth={2.2} />
              <T x={230} y={122} size={16.5} bold>
                plancha; 2 kW
              </T>
              <Badge x={230} y={288} text="salta el interruptor" tone="warn" />
            </g>
          )}
          <path d="M80,81 H400" stroke={TPAL.accent} strokeWidth={2.8} strokeDasharray="8 5" />
          <T x={350} y={72} size={15} bold color={TPAL.accent}>
            límite; 3,5 kW
          </T>
        </>
      )}
    </Lienzo>
  );
}

const KW = 26;
const FLOOR = 226;

function PlanScene({ state, onChange }: { state: State; onChange: (p: { at: number[]; power: number }) => void }) {
  const tested = state.checked;
  const res = checkPlan(state);
  const limit = POWERS[state.power].kw;
  const over = SLOTS.map((_, s) => peakAt(state, s) > limit);
  const trips = over.some(Boolean);
  const meal = state.at[0] === 2 || state.at[0] === 3;
  const quiet = state.at[1] !== 0;
  const cost = Math.round(bill(state));
  const row = (ok: boolean) => (!tested ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`${LOADS.map((l, k) => `${l.name} de ${SLOTS[state.at[k]].name}`).join(", ")}; ${n(limit)} kW contratados`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Potencia en cada tramo" />
          {SLOTS.map((s, i) => {
            const x = 10 + i * 45;
            const [from, , to] = s.name.split(" ");
            const tone = s.price === 0.1 ? TPAL.ok : s.price === 0.25 ? TPAL.warn : TPAL.water;
            return (
              <g key={s.name} pointerEvents="none">
                <rect x={x} y={34} width={42} height={FLOOR - 34} fill={tested && over[i] ? TPAL.warnSoft : TPAL.panel} />
                <rect x={x} y={q(FLOOR - BASE * KW)} width={42} height={q(BASE * KW)} fill={TPAL.steelMid} />
                <T x={x + 21} y={241} size={12} bold>
                  {`${from}–${to}`}
                </T>
                <T x={x + 21} y={256} size={11.5} bold color={tone}>
                  {`${n(s.price)} €`.replace("0,1 ", "0,10 ")}
                </T>
              </g>
            );
          })}
          {LOADS.map((l, k) => {
            const below = LOADS.slice(0, k).reduce((sum, o, i) => sum + (state.at[i] === state.at[k] ? o.kw : 0), BASE);
            const x = 10 + state.at[k] * 45;
            const y = FLOOR - (below + l.kw) * KW;
            return (
              <Press key={l.name} label={`${l.name}: de ${SLOTS[state.at[k]].name}`} onPress={() => onChange({ at: state.at.map((v, i) => (i === k ? (v + 1) % SLOTS.length : v)), power: state.power })}>
                <rect x={x + 1} y={q(y + 1)} width={40} height={q(l.kw * KW - 2)} rx={3} fill={l.fill} stroke={l.line} strokeWidth={1.8} />
                <T x={x + 21} y={y + (l.kw * KW) / 2 + 4} size={12.5} bold>
                  {l.short}
                </T>
              </Press>
            );
          })}
          <path d={`M8,${q(FLOOR - limit * KW)} H236`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="7 4" pointerEvents="none" />
          <path d={`M8,${FLOOR} H236`} stroke={TPAL.ink} strokeWidth={1.8} pointerEvents="none" />
          <T x={12} y={FLOOR - limit * KW - 5} size={12} bold anchor="start" color={TPAL.accent}>
            {`${n(limit)} kW`}
          </T>
          {tested && <Badge x={122} y={286} text={res.ok ? "factura rebajada" : trips ? "salta el interruptor" : !meal ? "horno a deshora" : !quiet ? "vecinos despiertos" : "factura alta"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={34} text="Potencia contratada" />
          {POWERS.map((p, k) => (
            <Chip key={p.kw} x={256 + k * 105} y={40} w={101} text={`${n(p.kw)} kW; ${p.cost} €`} label={`contratar ${n(p.kw)} kW`} active={state.power === k} onPress={() => onChange({ at: state.at, power: k })} />
          ))}
          <Caption x={256} y={92} text="Bloques" />
          {LOADS.map((l, k) => (
            <g key={l.name} pointerEvents="none">
              <rect x={256 + (k % 2) * 105} y={100 + Math.floor(k / 2) * 20} width={12} height={12} rx={2} fill={l.fill} stroke={l.line} strokeWidth={1.4} />
              <T x={273 + (k % 2) * 105} y={110 + Math.floor(k / 2) * 20} size={12} anchor="start">
                {l.name}
              </T>
            </g>
          ))}
          <T x={256} y={152} size={12} anchor="start" color={TPAL.muted}>
            en gris, la nevera y las luces
          </T>
          <Caption x={256} y={178} text="Prueba de un mes" />
          <SpecRow x={256} y={184} w={208} label="no salta la luz" value={tested ? (trips ? "no" : "sí") : "sin probar"} status={row(!trips)} />
          <SpecRow x={256} y={210} w={208} label="horno para comer o cenar" value={tested ? (meal ? "sí" : "no") : ""} status={row(meal)} />
          <SpecRow x={256} y={236} w={208} label="lavadora sin molestar" value={tested ? (quiet ? "sí" : "no") : ""} status={row(quiet)} />
          <SpecRow x={256} y={262} w={208} label={`factura ≤ ${MAX_BILL} €`} value={tested ? `${cost} €` : "sin probar"} status={row(cost <= MAX_BILL)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L55Hogar() {
  const [state, setState] = useNotebookState("tec3-55", INITIAL, validate);
  const result = state.checked ? checkPlan(state) : null;
  const pages: NotebookPage[] = [
    { title: "La misma luz con menos", beats: 2, tutor: { say: ["Apagar la luz es ahorrar. Cambiar la bombilla es ser más eficiente."], doubts: [{ id: "resto", label: "¿Dónde van los otros 51 W?", message: "Se convierten en calor. Por eso una bombilla incandescente quema al tocarla." }] } },
    { title: "Qué pagas en la factura", beats: 2, tutor: { say: ["Los precios de estas hojas son redondos. En tu factura vienen los reales."], doubts: [{ id: "horas", label: "¿Cuándo es cada una?", message: "En España, de lunes a viernes, la punta va de 10 a 14 y de 18 a 22 h. El valle, de 0 a 8 h y todo el fin de semana." }] } },
    { title: "Cuando salta la luz", beats: 2, tutor: { say: ["No importa cuánto gastas en total, sino cuánto pides a la vez."] } },
    { title: "Reparte los aparatos", done: result?.ok === true, tutor: { say: ["Se puede pagar menos sin dejar de usar nada."], doubts: [{ id: "pista", label: "Dame una pista", message: "Saca el horno de la hora punta y lleva a la madrugada los aparatos que no hagan ruido ni necesiten a nadie despierto." }] } },
  ];
  return (
    <Notebook lessonId="tec3-55" title="Eficiencia y ahorro en casa" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; eficiencia"
              title="La misma luz con menos"
              beat={beat}
              steps={[
                <p key="a">La <strong>eficiencia</strong> consiste en obtener el mismo servicio con menos energía.</p>,
                <div key="b">
                  <p>Con 4&nbsp;horas al día, cambiar una bombilla de 60&nbsp;W por un LED de 9&nbsp;W ahorra al año:</p>
                  <Formula tex={String.raw`\dfrac{(60 - 9) \cdot 4 \cdot 365}{1000} \approx 74{,}5\ \text{kWh}`} />
                </div>,
              ]}
            >
              <LedScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; la factura"
              title="Qué pagas en la factura"
              beat={beat}
              steps={[
                <p key="a">Pagas una parte fija por la <strong>potencia contratada</strong> y otra por la energía que consumes.</p>,
                <p key="b">En muchas tarifas, el kWh cambia de precio según la hora. El más barato es el de madrugada.</p>,
              ]}
            >
              <BillScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia contratada"
              title="Cuando salta la luz"
              beat={beat}
              steps={[
                <p key="a">La potencia contratada es la máxima que puedes usar a la vez. El horno solo no la supera.</p>,
                <div key="b">
                  <p>Las potencias de los aparatos encendidos se suman:</p>
                  <Formula tex={String.raw`2 + 2 = 4\ \text{kW} > 3{,}5\ \text{kW}`} />
                  <Note tone="blue">Contratar más potencia evita el corte, pero se paga todos los meses.</Note>
                </div>,
              ]}
            >
              <OverloadScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="repartir el consumo"
            title="Reparte los aparatos"
            lead={<>Usa los cuatro aparatos cada día y consigue una factura de {MAX_BILL}&nbsp;€ al mes como máximo.</>}
            hint="Pulsa un bloque para llevarlo al tramo siguiente. La línea discontinua es la potencia contratada."
            action="Probar un mes"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PlanScene state={state} onChange={(p) => setState({ ...p, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
