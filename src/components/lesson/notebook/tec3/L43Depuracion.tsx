"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { RobotTop } from "./robotica";

/** Tecnología 3.º ESO · 06 Programación y robótica · 8. Pruebas y depuración del robot. */

export const REPAIRS = ["sensor izquierdo", "sensor derecho", "motor izquierdo", "motor derecho", "pilas"] as const;
const FIX_TEXT = ["sensor izq. nuevo", "sensor dcho. nuevo", "invertir motor izq.", "invertir motor dcho.", "pilas nuevas"] as const;
export const LIMITS = [10, 20, 30, 100] as const;
export const MAX_REPAIRS = 2;
export type Repair = { fixes: readonly boolean[]; limit: number };

/** Averías reales: el sensor izquierdo está roto y el motor derecho, conectado al revés. */
export const works = (r: Repair) => ({ left: r.fixes[0], right: true, motorL: !r.fixes[2], motorR: r.fixes[3] });

/** Lo que escribe la consola al probar una pieza por separado. */
export function probe(r: Repair, part: number) {
  const w = works(r);
  return [
    { test: "sensor izq. sobre negro", text: w.left ? "lee 1" : "lee 0", ok: w.left },
    { test: "sensor dcho. sobre negro", text: "lee 1", ok: true },
    { test: "motor izq.; adelante", text: w.motorL ? "adelante" : "atrás", ok: w.motorL },
    { test: "motor dcho.; adelante", text: w.motorR ? "adelante" : "atrás", ok: w.motorR },
    { test: "pilas; mínimo 7 V", text: r.fixes[4] ? "9 V" : "8,2 V", ok: true },
  ][part];
}

export const TESTS = ["recta", "curva a la izquierda", "curva a la derecha", "caja a 15 cm; frena", "caja a 90 cm; sigue"] as const;
export function runTests(r: Repair) {
  const w = works(r);
  const motors = w.motorL && w.motorR;
  return [motors, motors && w.left, motors && w.right, LIMITS[r.limit] > 15, motors && LIMITS[r.limit] <= 90];
}

export function checkRepair(r: Repair) {
  const done = r.fixes.filter(Boolean).length;
  if (done > MAX_REPAIRS) return { ok: false, message: `Has hecho ${done} reparaciones y solo hay recambios para ${MAX_REPAIRS}. Prueba cada pieza antes: algunas funcionaban bien.` };
  const t = runTests(r);
  const w = works(r);
  if (!w.motorL || !w.motorR) return { ok: false, message: !w.motorL && !w.motorR ? "Las dos ruedas giran hacia atrás. Mira qué dice la consola de cada motor." : "En la recta, el robot da vueltas sobre sí mismo: una rueda va hacia delante y la otra, hacia atrás." };
  if (!t[1]) return { ok: false, message: "Va recto y gira a la derecha, pero se sale en la curva a la izquierda. ¿Qué pieza vigila ese lado?" };
  if (!t[3]) return { ok: false, message: `No frena ante la caja a 15 cm, porque el programa espera a que esté a menos de ${LIMITS[r.limit]}.` };
  if (!t[4]) return { ok: false, message: `Se para con la caja a 90 cm, aunque hay sitio de sobra. Un umbral de ${LIMITS[r.limit]} cm es excesivo.` };
  return { ok: true, message: `Supera las cinco pruebas con ${done} reparaciones y un umbral de ${LIMITS[r.limit]} cm. Probar por partes ha evitado cambiar piezas buenas.` };
}

type State = { fixes: boolean[]; limit: number; part: number | null; checked: boolean };
const NONE = [false, false, false, false, false];
const INITIAL: State = { fixes: NONE, limit: 0, part: null, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const f = Array.isArray(s.fixes) ? s.fixes : [];
  const part = index(s.part, 5, -1);
  return { fixes: NONE.map((_, k) => f[k] === true), limit: index(s.limit, 4, 0), part: part < 0 ? null : part, checked: s.checked === true };
};

/** Pantalla de la consola serie. */
function Console({ x, y, w, lines }: { x: number; y: number; w: number; lines: { text: string; color?: string }[] }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={lines.length * 22 + 14} rx={6} fill="#1e293b" stroke={TPAL.ink} strokeWidth={1.4} />
      {lines.map((l, k) => (
        <T key={k} x={x + 12} y={y + 23 + k * 22} size={13.5} bold anchor="start" color={l.color ?? "#e2e8f0"}>
          {l.text}
        </T>
      ))}
    </g>
  );
}

function PartsScene({ beat }: { beat: number }) {
  const items = [
    { t: "sensores", y: 76 },
    { t: "motores", y: 142 },
    { t: "todo junto", y: 208 },
  ];
  return (
    <Lienzo label="Primero se prueban los sensores, después los motores y, por último, todo junto">
      {() => (
        <>
          <RobotTop x={120} y={146} k={3.4} left={beat === 0} right={beat === 0} />
          {items.map((it, k) => (
            <g key={it.t} opacity={beat >= k ? 1 : 0.18}>
              <rect x={288} y={it.y - 24} width={160} height={48} rx={8} fill={beat === k ? TPAL.accentSoft : "#ffffff"} stroke={beat >= k ? TPAL.accent : TPAL.steelDark} strokeWidth={beat === k ? 2.4 : 1.4} />
              <T x={314} y={it.y + 6} size={17} bold color={TPAL.accent}>
                {String(k + 1)}
              </T>
              <T x={378} y={it.y + 6} size={16} bold>
                {it.t}
              </T>
              {k < 2 && <Flecha x1={368} y1={it.y + 26} x2={368} y2={it.y + 41} width={2} />}
            </g>
          ))}
          <Badge x={240} y={278} text={beat < 2 ? "cada pieza por separado" : "solo si las partes funcionan"} tone={beat < 2 ? "accent" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function ConsoleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La consola muestra lo que mide el robot y permite localizar el fallo">
      {() => (
        <>
          <RobotTop x={90} y={122} k={2.2} eyes />
          <rect x={196} y={98} width={34} height={48} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2} />
          <path d="M136,176 V190 M196,176 V190 M136,183 H196" stroke={TPAL.muted} strokeWidth={1.8} />
          <T x={166} y={208} size={14.5} bold color={TPAL.muted}>
            12 cm
          </T>
          <Console
            x={270}
            y={72}
            w={186}
            lines={[
              { text: "distancia; 12" },
              { text: beat >= 1 ? "umbral 10; no frena" : "", color: "#fca5a5" },
              { text: beat >= 2 ? "umbral 20; frena" : "", color: "#86efac" },
            ]}
          />
          <Badge x={240} y={262} text={beat === 0 ? "el sensor mide bien" : beat === 1 ? "12 no es menor que 10" : "un solo cambio; prueba superada"} tone={beat === 0 ? "blue" : beat === 1 ? "warn" : "ok"} />
        </>
      )}
    </Lienzo>
  );
}

function CausesScene({ beat }: { beat: number }) {
  const rows = [
    { t: "circuito", a: "un motor no gira nunca", c: TPAL.warn },
    { t: "programa", a: "hace algo distinto", c: TPAL.accent },
    { t: "ajuste", a: "frena tarde", c: TPAL.blueprint },
  ];
  return (
    <Lienzo label="Tres causas de un fallo: el circuito, el programa o un valor mal ajustado">
      {() =>
        rows.map((r, k) =>
          beat >= k ? (
            <g key={r.t}>
              <rect x={30} y={44 + k * 80} width={124} height={54} rx={8} fill="#ffffff" stroke={r.c} strokeWidth={2.2} />
              <T x={92} y={77 + k * 80} size={16.5} bold color={r.c}>
                {r.t}
              </T>
              <Flecha x1={212} y1={71 + k * 80} x2={160} y2={71 + k * 80} width={2.4} color={r.c} />
              <T x={224} y={77 + k * 80} size={16} bold anchor="start">
                {r.a}
              </T>
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

const SPOTS = [
  { x: 188, y: 72, w: 34, h: 30 },
  { x: 188, y: 118, w: 34, h: 30 },
  { x: 88, y: 28, w: 66, h: 26 },
  { x: 88, y: 166, w: 66, h: 26 },
  { x: 74, y: 88, w: 46, h: 44 },
] as const;

function RepairScene({ state, onChange }: { state: State; onChange: (s: Omit<State, "checked">) => void }) {
  const tested = state.checked;
  const res = checkRepair(state);
  const pass = runTests(state);
  const used = state.fixes.filter(Boolean).length;
  const set = (d: Partial<State>) => onChange({ fixes: state.fixes, limit: state.limit, part: state.part, ...d });
  const p = state.part === null ? null : probe(state, state.part);
  return (
    <Lienzo label={`Robot averiado con ${used} piezas reparadas y umbral de ${LIMITS[state.limit]} cm`}>
      {() => (
        <>
          <rect x={52} y={56} width={136} height={108} rx={20} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          <path d="M136,98 L156,110 L136,122 Z" fill={TPAL.blueprint} />
          <T x={120} y={80} size={12.5} color={TPAL.muted}>
            pulsa una pieza
          </T>
          {SPOTS.map((s, k) => {
            const on = state.part === k;
            return (
              <Press key={k} label={`probar ${REPAIRS[k]}`} pressed={on} onPress={() => set({ part: k })}>
                <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={6} fill={k === 2 || k === 3 ? "#334155" : k === 4 ? "#fde68a" : "#ffffff"} stroke={on ? TPAL.accent : TPAL.ink} strokeWidth={on ? 3.4 : 1.6} />
                {k < 2 && <circle cx={s.x + 17} cy={s.y + 15} r={7} fill={on ? "#ef4444" : "#fecaca"} stroke={TPAL.ink} strokeWidth={1.4} />}
                {(k === 2 || k === 3) && (
                  <T x={s.x + 33} y={s.y + 18} size={13} bold color="#ffffff">
                    motor
                  </T>
                )}
                {k === 4 && (
                  <T x={s.x + 23} y={s.y + 27} size={13} bold>
                    pilas
                  </T>
                )}
              </Press>
            );
          })}
          <T x={36} y={46} size={12.5} color={TPAL.muted}>
            izquierda
          </T>
          <T x={36} y={184} size={12.5} color={TPAL.muted}>
            derecha
          </T>
          <Console x={12} y={206} w={222} lines={p ? [{ text: p.test }, { text: p.text, color: p.ok ? "#86efac" : "#fca5a5" }] : [{ text: "consola" }, { text: "esperando una prueba" }]} />
          {tested && <Badge x={122} y={292} text={used > MAX_REPAIRS ? "demasiados cambios" : res.ok ? "robot reparado" : `supera ${pass.filter(Boolean).length} de 5 pruebas`} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={20} text={`Reparaciones; ${used} de ${MAX_REPAIRS}`} />
          {FIX_TEXT.map((t, k) => (
            <Chip key={t} x={256 + (k % 2) * 105} y={26 + Math.floor(k / 2) * 28} w={101} text={t} label={`reparar ${REPAIRS[k]}`} active={state.fixes[k]} onPress={() => set({ fixes: state.fixes.map((v, i) => (i === k ? !v : v)) })} />
          ))}
          <Caption x={256} y={126} text="Frena si la distancia baja de" />
          {LIMITS.map((v, k) => (
            <Chip key={v} x={256 + k * 53} y={132} w={49} text={`${v} cm`} label={`umbral: ${v} cm`} active={state.limit === k} onPress={() => set({ limit: k })} />
          ))}
          <Caption x={256} y={174} text="Casos de prueba" />
          {TESTS.map((t, k) => (
            <SpecRow key={t} x={256} y={179 + k * 25} w={208} label={t} value={tested ? (pass[k] ? "sí" : "no") : ""} status={!tested ? "pending" : pass[k] ? "ok" : "fail"} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

export default function L43Depuracion() {
  const [state, setState] = useNotebookState("tec3-43", INITIAL, validate);
  const result = state.checked ? checkRepair(state) : null;
  const pages: NotebookPage[] = [
    { title: "Probar por partes", beats: 3, tutor: { say: ["Si pruebas todo a la vez y falla, no sabes dónde mirar."] } },
    { title: "Leer lo que ve el robot", beats: 3, tutor: { say: ["La consola te enseña los números que maneja la placa. Casi siempre delatan el fallo."], doubts: [{ id: "uno", label: "¿Por qué un cambio cada vez?", message: "Si cambias dos cosas y mejora, no sabes cuál lo ha arreglado. Y si empeora, tampoco cuál lo ha estropeado." }] } },
    { title: "Circuito, programa o ajuste", beats: 3, tutor: { say: ["Clasificar el síntoma ahorra tiempo: te dice por dónde empezar."], doubts: [{ id: "reinicia", label: "¿Y si la placa se reinicia sola?", message: "Suele ser la alimentación. Los motores piden mucha corriente al arrancar y, con pilas gastadas, la tensión baja demasiado." }] } },
    { title: "Repara el robot", done: result?.ok === true, tutor: { say: ["Prueba las cinco piezas antes de reparar nada."], doubts: [{ id: "pista", label: "Dame una pista", message: "Sobre negro, un sensor debe leer 1, y un motor con la orden «adelante» debe ir adelante. Busca las dos piezas que no lo cumplen y ajusta después el umbral." }] } },
  ];
  return (
    <Notebook lessonId="tec3-43" title="Pruebas y depuración del robot" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; método"
              title="Probar por partes"
              beat={beat}
              steps={[
                <p key="a">Cuando un robot falla, se <strong>aísla</strong> cada pieza. Primero, los sensores: ¿leen lo que deben?</p>,
                <p key="b">Después, los motores: ¿giran hacia donde se les ordena?</p>,
                <p key="c">Solo cuando cada parte funciona se prueba el conjunto.</p>,
              ]}
            >
              <PartsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; consola serie"
              title="Leer lo que ve el robot"
              beat={beat}
              steps={[
                <p key="a">El robot choca con una caja. En la <strong>consola serie</strong> se ve que el sensor mide 12&nbsp;cm, y es correcto.</p>,
                <p key="b">El fallo está en el programa: solo frena por debajo de 10&nbsp;cm.</p>,
                <p key="c">Se cambia <strong>una sola cosa</strong>, el umbral, y se repite la misma prueba.</p>,
              ]}
            >
              <ConsoleScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; causas"
              title="Circuito, programa o ajuste"
              beat={beat}
              steps={[
                <p key="a">El síntoma orienta la búsqueda. Si una pieza no responde nunca, se revisan los cables y las pilas.</p>,
                <p key="b">Si responde, pero hace algo distinto de lo previsto, se repasa el programa. Un motor que gira al revés suele tener los cables cambiados.</p>,
                <div key="c">
                  <p>Si funciona a medias, suele faltar ajustar un valor.</p>
                  <Note tone="blue">Un <strong>caso de prueba</strong> describe una situación y el resultado que se espera. Conviene repetirlos todos después de cada cambio.</Note>
                </div>,
              ]}
            >
              <CausesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="encontrar averías"
            title="Repara el robot"
            lead={<>El robot debe superar las cinco pruebas. Solo hay recambios para {MAX_REPAIRS} reparaciones.</>}
            hint="Pulsa las piezas del robot para probarlas y lee la consola. Repara las que fallen y ajusta el umbral."
            action="Pasar las cinco pruebas"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RepairScene state={state} onChange={(r) => setState((s) => ({ ...r, checked: s.checked && r.fixes === s.fixes && r.limit === s.limit }))} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
