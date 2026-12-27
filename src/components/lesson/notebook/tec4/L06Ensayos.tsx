"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 6. Ensayos, evaluación, documentación y mejora iterativa. */

/** Ensayo de un gancho impreso: posición al imprimir, grosor, relleno y repeticiones. */
export type Trial = { lay: number; thick: number; fill: number; reps: number };
export const LAYS = ["de pie", "tumbado"] as const;
export const THICK = [4, 6] as const;
export const FILL = [20, 60] as const;
export const REPS = [1, 3, 5] as const;
export const LOAD = 40;
export const MAX_MASS = 22;
export const KEEP = 4;
/** Reparto de los resultados alrededor de la media: ninguna pieza sale idéntica a otra. */
const SPREAD = [1.06, 0.94, 1, 1.03, 0.97] as const;
export const strength = (t: Trial) => 22 * (t.lay ? 1.75 : 1) * (t.thick ? 1.25 : 1) * (t.fill ? 1.15 : 1);
export const massOf = (t: Trial) => 14 + (t.thick ? 6 : 0) + (t.fill ? 5 : 0);
export const results = (t: Trial) => SPREAD.slice(0, REPS[t.reps]).map((k) => Math.round(strength(t) * k * 10) / 10);
export const passes = (t: Trial) => Math.min(...results(t)) >= LOAD;
export const changes = (a: Trial, b: Trial) => [a.lay !== b.lay, a.thick !== b.thick, a.fill !== b.fill].filter(Boolean).length;
const sameTrial = (a: Trial, b: Trial) => changes(a, b) === 0 && a.reps === b.reps;
/** Ensayo anterior que falló y que solo se diferencia del último en una cosa. */
export const proof = (log: readonly Trial[]) => {
  const last = log[log.length - 1];
  return log.slice(0, -1).find((t) => changes(t, last) === 1 && t.reps > 0 && !passes(t)) ?? null;
};
/** Anota un ensayo al final del registro, sin repetir el último. */
export const addTrial = (log: readonly Trial[], t: Trial) => (log.length && sameTrial(log[log.length - 1], t) ? [...log] : [...log, t].slice(-KEEP));

export function checkLog(log: readonly Trial[]) {
  const t = log[log.length - 1];
  if (!t) return { ok: false, message: "Todavía no hay ningún ensayo." };
  const r = results(t);
  const min = Math.min(...r);
  if (t.reps === 0) return { ok: false, message: min >= LOAD ? `Aguanta ${n(min, 1)} N, pero solo has probado un gancho. Puede ser suerte: repite el ensayo.` : `Rompe a ${n(min, 1)} N. Con un solo gancho no sabes si es lo normal: repite el ensayo.` };
  if (min < LOAD) return { ok: false, message: `El gancho más débil rompe a ${n(min, 1)} N y hacen falta ${LOAD}. Cambia una cosa y vuelve a ensayar.` };
  if (massOf(t) > MAX_MASS) return { ok: false, message: `Aguanta, pero pesa ${massOf(t)} g y el límite es ${MAX_MASS}. Alguno de los cambios sobra.` };
  const p = proof(log);
  if (!p) return { ok: false, message: "Aguanta, pero has cambiado varias cosas desde el último fallo y no sabes cuál lo arregló. Ensaya también con un solo cambio de diferencia." };
  const what = p.lay !== t.lay ? "la posición al imprimir" : p.thick !== t.thick ? "el grosor" : "el relleno";
  return { ok: true, message: `Todos aguantan ${LOAD} N y pesan ${massOf(t)} g. Los dos ensayos solo se diferencian en ${what}, así que la mejora se debe a ese cambio.` };
}

type State = Trial & { log: Trial[]; checked: boolean };
const INITIAL: State = { lay: 0, thick: 0, fill: 0, reps: 0, log: [], checked: false };
const trial = (raw: unknown): Trial => {
  const s = (raw ?? {}) as Partial<Trial>;
  return { lay: index(s.lay, 2, 0), thick: index(s.thick, 2, 0), fill: index(s.fill, 2, 0), reps: index(s.reps, 3, 0) };
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const log = Array.isArray(s.log) ? s.log.slice(-KEEP).map(trial) : [];
  return { ...trial(raw), log, checked: s.checked === true && log.length > 0 };
};

/** Gancho impreso con sus capas; (x, y) es el centro del agujero superior. */
function Hook({ x, y, lay, thick, fill, broken = false }: { x: number; y: number; lay: number; thick: number; fill: number; broken?: boolean }) {
  const w = thick ? 17 : 12;
  const body = "M0,0 V40 A20,20 0 0 0 40,40";
  const layers = lay ? [-1, 1].map((k) => <path key={k} d={body} transform={`translate(${k * w * 0.18} ${k * w * 0.1})`} fill="none" stroke={TPAL.blueprint} strokeWidth={1.1} strokeOpacity={0.6} />) : Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${-w / 2 + 1},${k * 6 - 2} H${w / 2 - 1}`} stroke={TPAL.blueprint} strokeWidth={1.1} strokeOpacity={0.6} />);
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      {broken ? (
        <>
          <path d="M0,0 V18" stroke={TPAL.warn} strokeWidth={w + 3} />
          <path d="M0,0 V18" stroke={TPAL.warnSoft} strokeWidth={w - 1} />
          <g transform="translate(4 14) rotate(9)">
            <path d="M0,20 V40 A20,20 0 0 0 40,40" fill="none" stroke={TPAL.warn} strokeWidth={w + 3} />
            <path d="M0,21.5 V40 A20,20 0 0 0 40,40" fill="none" stroke={TPAL.warnSoft} strokeWidth={w - 1} />
          </g>
        </>
      ) : (
        <>
          <path d={body} fill="none" stroke={TPAL.blueprint} strokeWidth={w + 3} strokeLinecap="round" />
          <path d={body} fill="none" stroke={fill ? "#93c5fd" : "#dbeafe"} strokeWidth={w - 1} strokeLinecap="round" />
          {layers}
        </>
      )}
      <circle r={3.4} fill="#ffffff" stroke={broken ? TPAL.warn : TPAL.blueprint} strokeWidth={1.6} />
    </g>
  );
}

function PlanScene({ beat }: { beat: number }) {
  const rows = [
    ["qué se mide", "fuerza de rotura"],
    ["con qué", "dinamómetro"],
    ["se acepta si", "aguanta ≥ 40 N"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Un gancho del que tira una fuerza" : "Plan de ensayo: qué se mide, con qué y qué se acepta"}>
      {() => (
        <>
          <path d="M44,58 H148" stroke={TPAL.stoneStroke} strokeWidth={8} strokeLinecap="round" />
          <Hook x={80} y={76} lay={1} thick={1} fill={0} />
          <Flecha x1={100} y1={156} x2={100} y2={218} color={TPAL.warn} width={4} />
          <T x={100} y={242} size={18} bold color={TPAL.warn}>
            F
          </T>
          {beat >= 1 &&
            rows.map(([a, b], k) => (
              <g key={a}>
                <rect x={204} y={46 + k * 72} width={236} height={58} rx={8} fill={k === 2 ? TPAL.okSoft : "#ffffff"} stroke={k === 2 ? TPAL.ok : TPAL.steelStroke} strokeWidth={2} />
                <T x={322} y={68 + k * 72} size={14} color={TPAL.muted}>
                  {a}
                </T>
                <T x={322} y={91 + k * 72} size={17} bold color={k === 2 ? TPAL.ok : TPAL.ink}>
                  {b}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

function RepeatScene({ beat }: { beat: number }) {
  const values = [38, 42, 41, 39, 40];
  const X = (v: number) => 60 + (v - 36) * 45;
  return (
    <Lienzo label={beat === 0 ? "Un solo ensayo da 42 newtons" : "Cinco ensayos entre 38 y 42 newtons, con media de 40"}>
      {() => (
        <>
          <path d="M50,190 H430" stroke={TPAL.ink} strokeWidth={2.2} />
          {[36, 38, 40, 42, 44].map((v) => (
            <g key={v}>
              <path d={`M${X(v)},184 v12`} stroke={TPAL.ink} strokeWidth={2} />
              <T x={X(v)} y={218} size={15.5}>
                {`${v} N`}
              </T>
            </g>
          ))}
          {(beat === 0 ? [42] : values).map((v) => (
            <circle key={v} cx={X(v)} cy={164} r={10} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          ))}
          {beat >= 1 && (
            <g>
              <Flecha x1={X(40)} y1={92} x2={X(40)} y2={146} color={TPAL.accent} width={2.6} />
              <T x={X(40)} y={80} size={17} bold color={TPAL.accent}>
                media; 40 N
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function OneChangeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos cambios a la vez: no se sabe cuál mejora" : "Un solo cambio: la mejora se debe a él"}>
      {() => (
        <>
          <Hook x={86} y={82} lay={0} thick={0} fill={0} />
          <T x={100} y={186} size={17} bold color={TPAL.warn}>
            22 N
          </T>
          <Flecha x1={170} y1={112} x2={308} y2={112} width={2.8} />
          <T x={238} y={74} size={15.5} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "más grueso y tumbado" : "solo tumbado"}
          </T>
          <Hook x={356} y={82} lay={1} thick={beat === 0 ? 1 : 0} fill={0} />
          <T x={372} y={186} size={17} bold color={beat === 0 ? TPAL.ok : TPAL.ink}>
            {beat === 0 ? "48 N" : "38,5 N"}
          </T>
          <T x={238} y={240} size={17} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "¿cuál de los dos ha sido?" : "ha sido la posición al imprimir"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function BenchScene({ state, onChange }: { state: State; onChange: (t: Trial) => void }) {
  const tested = state.checked;
  const res = checkLog(state.log);
  const now: Trial = { lay: state.lay, thick: state.thick, fill: state.fill, reps: state.reps };
  const last = state.log[state.log.length - 1];
  const fine = tested && !!last && passes(last);
  const X = (v: number) => q(136 + v * 1.55);
  const status = (good: boolean) => (!tested ? "pending" : good ? "ok" : "fail") as "pending" | "ok" | "fail";
  const two = (y: number, title: string, options: readonly string[], key: "lay" | "thick" | "fill", name: string) => (
    <g>
      <Caption x={256} y={y} text={title} />
      {options.map((o, k) => (
        <Chip key={o} x={256 + k * 105} y={y + 6} w={101} text={o} label={`${name}: ${o}`} active={state[key] === k} onPress={() => onChange({ ...now, [key]: k })} />
      ))}
    </g>
  );
  return (
    <Lienzo label={`Gancho impreso ${LAYS[state.lay]}, ${THICK[state.thick]} mm, relleno ${FILL[state.fill]} %, ${REPS[state.reps]} ${state.reps === 0 ? "ensayo" : "ensayos"}`}>
      {() => (
        <>
          <path d="M50,30 H178" stroke={TPAL.stoneStroke} strokeWidth={7} strokeLinecap="round" pointerEvents="none" />
          <Hook x={104} y={46} lay={state.lay} thick={state.thick} fill={state.fill} broken={tested && !fine} />
          {(!tested || fine) && (
            <g pointerEvents="none">
              <path d="M124,106 V118" stroke={TPAL.ink} strokeWidth={2} />
              <path d="M108,118 H140 L146,146 H102 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
              <T x={124} y={137} size={12.5} bold>
                40 N
              </T>
            </g>
          )}
          <Caption x={12} y={172} text="Registro de ensayos; newtons" />
          <g pointerEvents="none">
            <rect x={X(LOAD)} y={180} width={q(X(64) - X(LOAD))} height={92} fill={TPAL.okSoft} />
            <path d={`M${X(LOAD)},180 V272`} stroke={TPAL.ok} strokeWidth={1.8} strokeDasharray="4 3" />
            <T x={X(LOAD)} y={284} size={11} bold color={TPAL.ok}>
              40
            </T>
            <T x={X(0)} y={284} size={11} color={TPAL.muted}>
              0
            </T>
            {Array.from({ length: KEEP }, (_, k) => {
              const t = state.log[k];
              const y = 192 + k * 23;
              return (
                <g key={k}>
                  <path d={`M${X(0)},${y} H${X(64)}`} stroke={TPAL.panelBorder} strokeWidth={1.2} />
                  <T x={12} y={y + 4} size={11.5} bold={!!t} anchor="start" color={t ? TPAL.ink : TPAL.steelDark}>
                    {t ? `${LAYS[t.lay]}; ${THICK[t.thick]} mm; ${FILL[t.fill]} %` : "sin ensayo"}
                  </T>
                  {t && results(t).map((v, i) => <circle key={i} cx={X(v)} cy={y} r={3.6} fill={v >= LOAD ? TPAL.ok : TPAL.warn} fillOpacity={0.8} />)}
                </g>
              );
            })}
          </g>
          {tested && last && <Badge x={122} y={305} text={res.ok ? "mejora demostrada" : last.reps === 0 ? "falta repetir" : !passes(last) ? "se rompe" : massOf(last) > MAX_MASS ? "pesa demasiado" : "causa sin demostrar"} tone={res.ok ? "ok" : "warn"} />}

          {two(26, "Posición al imprimir", LAYS, "lay", "imprimir")}
          {two(72, "Grosor", THICK.map((v) => `${v} mm`), "thick", "grosor")}
          {two(118, "Relleno", FILL.map((v) => `${v} %`), "fill", "relleno")}
          <Caption x={256} y={164} text="Ganchos que se ensayan" />
          {REPS.map((v, k) => (
            <Chip key={v} x={256 + k * 70} y={170} w={66} text={String(v)} label={`ensayar ${v} ${v === 1 ? "gancho" : "ganchos"}`} active={state.reps === k} onPress={() => onChange({ ...now, reps: k })} />
          ))}
          <SpecRow x={256} y={206} w={208} label="3 ganchos o más" value={tested && last ? String(REPS[last.reps]) : "sin probar"} status={status(!!last && last.reps > 0)} />
          <SpecRow x={256} y={231} w={208} label={`todos ≥ ${LOAD} N`} value={tested && last ? `desde ${n(Math.min(...results(last)), 1)} N` : "sin probar"} status={status(fine)} />
          <SpecRow x={256} y={256} w={208} label={`masa ≤ ${MAX_MASS} g`} value={`${massOf(now)} g`} status={status(massOf(now) <= MAX_MASS)} />
          <SpecRow x={256} y={281} w={208} label="un solo cambio" value={tested ? (fine && proof(state.log) ? "demostrado" : "no") : "sin probar"} status={status(fine && !!proof(state.log))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L06Ensayos() {
  const [state, setState] = useNotebookState("tec4-06", INITIAL, validate);
  const result = state.checked ? checkLog(state.log) : null;
  const pages: NotebookPage[] = [
    { title: "El plan de ensayo", beats: 2, tutor: { say: ["El criterio se decide antes de medir. Si se elige después, es fácil hacerse trampas."] } },
    { title: "Repetir el ensayo", beats: 2, tutor: { say: ["Anota también los resultados malos. Son los que más enseñan."], doubts: [{ id: "minimo", label: "¿Basta con que cumpla la media?", message: "Depende de lo que ensayes. Si alguien va a colgar algo de cada gancho, tienen que aguantar todos, también el más débil." }] } },
    { title: "Un cambio cada vez", beats: 2, tutor: { say: ["Las capas de una pieza impresa se separan con más facilidad que se rompen."], doubts: [{ id: "memoria", label: "¿Dónde se anota todo esto?", message: "En la memoria técnica: el problema, las decisiones, los planos, los costes, los ensayos y las conclusiones. Así otra persona puede repetirlo." }] } },
    { title: "Arregla el gancho", done: result?.ok === true, tutor: { say: ["El registro guarda tus cuatro últimos ensayos."], doubts: [{ id: "pista", label: "Dame una pista", message: "Ensaya siempre con 3 ganchos o más. Busca primero el cambio que más mejora y, si no basta, añade otro y compara los dos ensayos." }] } },
  ];
  return (
    <Notebook lessonId="tec4-06" title="Ensayos y mejora" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; probar con método"
              title="El plan de ensayo"
              beat={beat}
              steps={[
                <p key="a">Un ensayo comprueba si el prototipo cumple una especificación. Aquí, si un gancho aguanta 40&nbsp;N.</p>,
                <p key="b">El <strong>plan de ensayo</strong> dice qué se mide, con qué instrumento y qué resultado se acepta.</p>,
              ]}
            >
              <PlanScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; repetir"
              title="Repetir el ensayo"
              beat={beat}
              steps={[
                <p key="a">Un solo resultado puede ser casualidad, porque no hay dos piezas idénticas.</p>,
                <div key="b">
                  <p>Al repetir se ve cuánto varían y se calcula la <strong>media</strong>:</p>
                  <Formula tex={String.raw`\dfrac{38 + 42 + 41 + 39 + 40}{5} = 40\ \text{N}`} />
                </div>,
              ]}
            >
              <RepeatScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; mejorar"
              title="Un cambio cada vez"
              beat={beat}
              steps={[
                <p key="a">Si se cambian dos cosas a la vez, no se sabe a cuál se debe la mejora.</p>,
                <div key="b">
                  <p>Con <strong>un solo cambio</strong>, la diferencia entre los dos ensayos se debe a él.</p>
                  <Note tone="blue">Ensayar, buscar la causa, cambiar una cosa y volver a ensayar.</Note>
                </div>,
              ]}
            >
              <OneChangeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="ensayar y mejorar"
            title="Arregla el gancho"
            lead={<>Consigue que todos los ganchos aguanten {LOAD}&nbsp;N con {MAX_MASS}&nbsp;g como máximo, y demuestra qué cambio lo ha logrado.</>}
            hint="Elige cómo imprimirlo y cuántos ensayas. Cada prueba queda anotada en el registro."
            action="Ensayar"
            onCheck={() => setState((s) => ({ ...s, log: addTrial(s.log, { lay: s.lay, thick: s.thick, fill: s.fill, reps: s.reps }), checked: true }))}
            result={result}
          >
            <BenchScene state={state} onChange={(t) => setState((s) => ({ ...s, ...t, checked: false }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
