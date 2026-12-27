"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { Bulb } from "./energia";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 7. Proyecto de mejora del entorno. */

/** Consumo mensual del instituto en enero, por usos (kWh). */
export const USES = [
  { name: "luces", kwh: 1500, fill: "#fde68a", line: "#b45309" },
  { name: "calefacción", kwh: 2000, fill: "#fecaca", line: TPAL.warn },
  { name: "equipos", kwh: 1500, fill: "#bae6fd", line: TPAL.water },
] as const;
export const TOTAL = 5000;
/** Medidas: uso sobre el que actúan, parte que ahorran y precio. */
export const ACTIONS = [
  { name: "luces LED", use: 0, save: 0.6, cost: 900 },
  { name: "sensores de presencia", use: 0, save: 0.3, cost: 300 },
  { name: "ventanas dobles", use: 1, save: 0.25, cost: 2400 },
  { name: "termostato programado", use: 1, save: 0.15, cost: 300 },
  { name: "regletas con interruptor", use: 2, save: 0.2, cost: 200 },
] as const;
export const COMPARE = ["octubre y enero", "enero y enero"] as const;
export const GOAL = 25;
export const MAX_COST = 1500;
export type Project = { on: readonly boolean[]; compare: number };
/** Consumo de un uso con las medidas puestas: cada una actúa sobre lo que dejan las anteriores. */
export const kwhAfter = (p: Project, use: number) => ACTIONS.reduce((v, a, k) => (a.use === use && p.on[k] ? v * (1 - a.save) : v), USES[use].kwh as number);
export const after = (p: Project) => Math.round(USES.reduce((s, _, k) => s + kwhAfter(p, k), 0));
export const saving = (p: Project) => ((TOTAL - after(p)) / TOTAL) * 100;
export const costOf = (p: Project) => ACTIONS.reduce((s, a, k) => s + (p.on[k] ? a.cost : 0), 0);

export function checkProject(p: Project) {
  const s = saving(p);
  const cost = costOf(p);
  if (cost === 0) return { ok: false, message: "Sin ninguna medida, el consumo sigue en 5000 kWh al mes." };
  if (cost > MAX_COST) return { ok: false, message: `Las medidas cuestan ${n(cost)} € y hay ${n(MAX_COST)}. Compara lo que ahorra cada una con lo que cuesta.` };
  if (s < GOAL) return { ok: false, message: `El ahorro se queda en el ${n(s, 1)} % y el objetivo es el ${GOAL} %. Mira qué bloque sigue siendo grande.` };
  if (p.compare === 0) return { ok: false, message: "La medida no vale: en octubre apenas hay calefacción, así que enero siempre gastará más. No se sabe qué parte se debe al proyecto." };
  return { ok: true, message: `El consumo baja de 5000 a ${after(p)} kWh, un ${n(s, 1)}\u00a0%. Al comparar dos eneros, el dato se puede creer.` };
}

type State = { on: boolean[]; compare: number; checked: boolean };
const INITIAL: State = { on: [false, false, false, false, false], compare: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const o = Array.isArray(s.on) ? s.on : [];
  return { on: ACTIONS.map((_, k) => o[k] === true), compare: index(s.compare, 2, 0), checked: s.checked === true };
};

function MeasureScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El contador marca 5000 kWh al mes" : "Los 5000 kWh se reparten entre luces, calefacción y equipos"}>
      {() => (
        <>
          <rect x={140} y={40} width={200} height={72} rx={10} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <T x={240} y={72} size={22} bold>
            5000 kWh
          </T>
          <T x={240} y={96} size={14.5} color={TPAL.muted}>
            al mes
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={240} y1={120} x2={240} y2={156} width={2.6} />
              {USES.map((u, k) => {
                const x = 50 + [0, 114, 266][k];
                const w = [114, 152, 114][k];
                return (
                  <g key={u.name}>
                    <rect x={x} y={170} width={w} height={60} fill={u.fill} stroke={u.line} strokeWidth={2.2} />
                    <T x={x + w / 2} y={206} size={17} bold color={u.line}>
                      {String(u.kwh)}
                    </T>
                    <T x={x + w / 2} y={254} size={16} bold color={u.line}>
                      {u.name}
                    </T>
                  </g>
                );
              })}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function GoalScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Objetivo: bajar de 5000 a 4250 kWh" : "Una mejora de 900 euros se recupera en 12 meses"}>
      {() => (
        <>
          <path d="M70,250 H300" stroke={TPAL.ink} strokeWidth={2.2} />
          <rect x={90} y={70} width={76} height={180} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
          <rect x={200} y={97} width={76} height={153} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
          <T x={128} y={164} size={18} bold color={TPAL.warn}>
            5000
          </T>
          <T x={238} y={176} size={18} bold color={TPAL.ok}>
            4250
          </T>
          <T x={128} y={274} size={15.5} bold>
            hoy
          </T>
          <T x={238} y={274} size={15.5} bold>
            objetivo
          </T>
          {beat >= 1 && (
            <g>
              <rect x={326} y={118} width={126} height={84} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
              <T x={389} y={150} size={15} bold color={TPAL.accent}>
                se recupera en
              </T>
              <T x={389} y={180} size={20} bold color={TPAL.accent}>
                12 meses
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ChainScene({ beat }: { beat: number }) {
  const bars = [
    { v: 1500, t: "luces", c: TPAL.warn, soft: TPAL.warnSoft },
    { v: 600, t: "con LED", c: TPAL.water, soft: TPAL.waterSoft },
    { v: 420, t: "y sensores", c: TPAL.ok, soft: TPAL.okSoft },
  ];
  return (
    <Lienzo label="Las luces bajan de 1500 a 600 kWh con LED y a 420 con sensores">
      {() => (
        <>
          <path d="M60,248 H420" stroke={TPAL.ink} strokeWidth={2.2} />
          {bars.map((b, k) =>
            beat >= k ? (
              <g key={b.t}>
                <rect x={84 + k * 116} y={248 - b.v * 0.12} width={80} height={b.v * 0.12} fill={b.soft} stroke={b.c} strokeWidth={2.2} />
                <T x={124 + k * 116} y={238 - b.v * 0.12} size={18} bold color={b.c}>
                  {String(b.v)}
                </T>
                <T x={124 + k * 116} y={274} size={16} bold>
                  {b.t}
                </T>
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

function SchoolScene({ state, onChange }: { state: State; onChange: (p: { on: boolean[]; compare: number }) => void }) {
  const tested = state.checked;
  const res = checkProject(state);
  const total = after(state);
  const s = saving(state);
  const cost = costOf(state);
  const toggle = (k: number) => onChange({ on: state.on.map((v, i) => (i === k ? !v : v)), compare: state.compare });
  const spots = [
    { x: 14, y: 62, w: 70, text: "LED" },
    { x: 87, y: 62, w: 70, text: "sensores" },
    { x: 160, y: 62, w: 70, text: "ventanas" },
    { x: 14, y: 132, w: 106, text: "termostato" },
    { x: 124, y: 132, w: 106, text: "regletas" },
  ];
  const bar = (y: number, name: string, values: readonly number[]) => (
    <g pointerEvents="none">
      <T x={12} y={y + 15} size={12.5} bold anchor="start">
        {name}
      </T>
      {USES.map((u, k) => (
        <rect key={u.name} x={q(60 + values.slice(0, k).reduce((a, v) => a + v, 0) * 0.034)} y={y} width={q(values[k] * 0.034)} height={20} fill={u.fill} stroke={u.line} strokeWidth={1.4} />
      ))}
    </g>
  );
  return (
    <Lienzo label={`Medidas elegidas: ${ACTIONS.filter((_, k) => state.on[k]).map((a) => a.name).join(", ") || "ninguna"}`}>
      {() => (
        <>
          <path d="M4,56 L122,22 L240,56 Z" fill="#e7a58c" stroke="#9a4a2c" strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />
          <rect x={8} y={56} width={228} height={148} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} pointerEvents="none" />
          {spots.map((p, k) => {
            const on = state.on[k];
            const c = on ? TPAL.ok : TPAL.steelStroke;
            const cx = p.x + p.w / 2;
            const cy = p.y + 24;
            const line = { fill: "none", stroke: c, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
            return (
              <Press key={p.text} label={`${ACTIONS[k].name}, ${ACTIONS[k].cost} €: ${on ? "puesta" : "sin poner"}`} pressed={on} onPress={() => toggle(k)}>
                <rect x={p.x} y={p.y} width={p.w} height={66} rx={6} fill={on ? TPAL.okSoft : "#ffffff"} stroke={on ? TPAL.ok : TPAL.panelBorder} strokeWidth={on ? 2.2 : 1.4} />
                {k === 0 && <Bulb x={cx} y={cy - 7} r={9.5} on={on} />}
                {k === 1 && <path d={`M${cx - 10},${cy + 10} a10,10 0 0 1 20,0 Z M${cx - 17},${cy - 3} a24,24 0 0 1 34,0 M${cx - 11},${cy - 9} a16,16 0 0 1 22,0`} {...line} />}
                {k === 2 && <path d={`M${cx - 14},${cy - 13} H${cx + 14} V${cy + 11} H${cx - 14} Z M${cx - 9},${cy - 8} H${cx + 9} V${cy + 6} H${cx - 9} Z M${cx},${cy - 13} V${cy + 11}`} {...line} />}
                {k === 3 && <path d={`M${cx - 13},${cy} a13,13 0 1 0 26,0 a13,13 0 1 0 -26,0 M${cx},${cy} V${cy - 8} M${cx},${cy} l6,4`} {...line} />}
                {k === 4 && <path d={`M${cx - 24},${cy - 9} H${cx + 24} V${cy + 9} H${cx - 24} Z M${cx - 14},${cy} h0.1 M${cx - 7},${cy} h0.1 M${cx + 4},${cy} h0.1 M${cx + 11},${cy} h0.1`} {...line} strokeWidth={2.6} />}
                <T x={cx} y={p.y + 49} size={12.5} bold color={on ? TPAL.ok : TPAL.ink}>
                  {p.text}
                </T>
                <T x={cx} y={p.y + 62} size={11.5} color={TPAL.muted}>
                  {`${ACTIONS[k].cost} €`}
                </T>
              </Press>
            );
          })}
          {bar(214, "antes", USES.map((u) => u.kwh))}
          {tested ? (
            bar(240, "ahora", USES.map((_, k) => kwhAfter(state, k)))
          ) : (
            <g pointerEvents="none">
              <T x={12} y={255} size={12.5} bold anchor="start">
                ahora
              </T>
              <rect x={60} y={240} width={170} height={20} fill="none" stroke={TPAL.steelDark} strokeWidth={1.4} strokeDasharray="4 4" />
            </g>
          )}
          {tested && <Badge x={122} y={286} text={res.ok ? "objetivo cumplido" : cost > MAX_COST ? "se pasa del presupuesto" : s < GOAL ? "ahorro insuficiente" : "comparación engañosa"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={36} text="Consumo de un mes" />
          {USES.map((u, k) => (
            <g key={u.name} pointerEvents="none">
              <rect x={256} y={44 + k * 21} width={13} height={13} rx={2} fill={u.fill} stroke={u.line} strokeWidth={1.4} />
              <T x={276} y={55 + k * 21} size={13} anchor="start">
                {u.name}
              </T>
              <T x={464} y={55 + k * 21} size={13} bold anchor="end">
                {tested && Math.round(kwhAfter(state, k)) !== u.kwh ? `de ${u.kwh} a ${Math.round(kwhAfter(state, k))} kWh` : `${u.kwh} kWh`}
              </T>
            </g>
          ))}
          <Caption x={256} y={132} text="Meses que se comparan" />
          {COMPARE.map((c, k) => (
            <Chip key={c} x={256 + k * 105} y={138} w={101} text={c} label={`comparar ${c}`} active={state.compare === k} onPress={() => onChange({ on: state.on, compare: k })} />
          ))}
          <Caption x={256} y={188} text="Evaluación" />
          <SpecRow x={256} y={194} w={208} label={`ahorro ≥ ${GOAL} %`} value={tested ? `${n(s, 1)} %` : "sin probar"} status={!tested ? "pending" : s >= GOAL ? "ok" : "fail"} />
          <SpecRow x={256} y={221} w={208} label={`coste ≤ ${MAX_COST} €`} value={`${cost} €`} status={!tested ? "pending" : cost <= MAX_COST ? "ok" : "fail"} />
          <SpecRow x={256} y={248} w={208} label="meses comparables" value={tested ? (state.compare === 1 ? "sí" : "no") : "sin probar"} status={!tested ? "pending" : state.compare === 1 ? "ok" : "fail"} />
          {tested && (
            <T x={360} y={290} size={13} bold color={TPAL.muted}>
              {`total; de ${TOTAL} a ${total} kWh`}
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

export default function L57Mejora() {
  const [state, setState] = useNotebookState("tec3-57", INITIAL, validate);
  const result = state.checked ? checkProject(state) : null;
  const pages: NotebookPage[] = [
    { title: "Medir antes de proponer", beats: 2, tutor: { say: ["Sirve para cualquier problema: energía, agua, residuos o ruido."], doubts: [{ id: "como", label: "¿Cómo lo mido en casa?", message: "Mira los kWh de la factura o del contador. Un medidor de enchufe te dice cuánto gasta cada aparato." }] } },
    { title: "Un objetivo con número", beats: 2, tutor: { say: ["«Gastar menos» no se puede comprobar. «Bajar un 15 %», sí."] } },
    { title: "Dos mejoras en lo mismo", beats: 3, tutor: { say: ["El sensor ahorra un 30 %, pero de una cantidad que ya es menor."], doubts: [{ id: "suma", label: "¿Por qué no es un 90 %?", message: "Porque los porcentajes no se aplican al mismo valor. El 60 % es de 1500 kWh, y el 30 %, de los 600 que quedan." }] } },
    { title: "Mejora un instituto", done: result?.ok === true, tutor: { say: ["Un proyecto termina al comprobar que ha funcionado y contarlo."], doubts: [{ id: "pista", label: "Dame una pista", message: "Las ventanas dobles se comen el presupuesto. Combina medidas baratas con la que más recorta las luces y compara meses con el mismo frío." }] } },
  ];
  return (
    <Notebook lessonId="tec3-57" title="Proyecto de mejora del entorno" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; detectar"
              title="Medir antes de proponer"
              beat={beat}
              steps={[
                <p key="a">Un proyecto de mejora parte de un problema real y <strong>medido</strong>.</p>,
                <p key="b">Al repartir el consumo por usos se ve dónde conviene actuar.</p>,
              ]}
            >
              <MeasureScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; objetivo"
              title="Un objetivo con número"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El objetivo debe poder comprobarse. Reducir un 15&nbsp;% significa gastar:</p>
                  <Formula tex={String.raw`5000 \cdot 0{,}85 = 4250\ \text{kWh}`} />
                </div>,
                <div key="b">
                  <p>También se calcula cuándo se recupera el dinero. Si cuesta 900&nbsp;€ y ahorra 75&nbsp;€ al mes:</p>
                  <Formula tex={String.raw`\dfrac{900}{75} = 12\ \text{meses}`} />
                </div>,
              ]}
            >
              <GoalScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; combinar medidas"
              title="Dos mejoras en lo mismo"
              beat={beat}
              steps={[
                <p key="a">Las luces del instituto gastan 1500&nbsp;kWh al mes.</p>,
                <div key="b">
                  <p>Con LED se ahorra un 60&nbsp;%:</p>
                  <Formula tex={String.raw`1500 \cdot 0{,}4 = 600\ \text{kWh}`} />
                </div>,
                <div key="c">
                  <p>Unos sensores de presencia ahorran un 30&nbsp;% de lo que queda:</p>
                  <Formula tex={String.raw`600 \cdot 0{,}7 = 420\ \text{kWh}`} />
                  <Note tone="blue">Los porcentajes no se suman.</Note>
                </div>,
              ]}
            >
              <ChainScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un proyecto completo"
            title="Mejora un instituto"
            lead={<>Baja el consumo un {GOAL}&nbsp;% con {MAX_COST}&nbsp;€ como máximo, y demuestra que ha funcionado.</>}
            hint="Pulsa una medida para ponerla o quitarla. Elige también qué meses vas a comparar."
            action="Evaluar el proyecto"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SchoolScene state={state} onChange={(p) => setState({ ...p, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
