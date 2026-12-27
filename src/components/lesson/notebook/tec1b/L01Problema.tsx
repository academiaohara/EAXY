"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Press, n } from "../tec3/piezas";
import { Persona } from "../tec4/sostenible";
import { Boton } from "../tec4/taller";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 1. La tecnología y las necesidades humanas. */

/** Puestos de la cafetería y segundos que tarda una persona en atender a cada alumno. */
export const STATIONS = [
  { name: "pedir", secs: 10 },
  { name: "preparar", secs: 30 },
  { name: "cobrar", secs: 15 },
] as const;
export const STAFF = 6;
export const STUDENTS = 120;
export const BREAK = 20;
export const APP = { rate: 12, cost: 300, budget: 100 } as const;
export type Plan = { people: number[]; app: boolean };
/** Alumnos por minuto que atiende cada puesto. */
export const rates = (p: Plan) => STATIONS.map((s, k) => (p.people[k] * 60) / s.secs + (k === 0 && p.app ? APP.rate : 0));

export function checkPlan(p: Plan) {
  const r = rates(p);
  const flow = Math.min(...r);
  const slow = STATIONS[r.indexOf(flow)].name;
  if (p.app) return { ok: false, message: `La app cuesta ${APP.cost} € y el límite es ${APP.budget} €. ${flow >= STUDENTS / BREAK ? "Además, se puede resolver sin comprar nada." : `Tampoco arregla la cola, que ahora se forma en ${slow}.`}` };
  if (flow === 0) return { ok: false, message: `No hay nadie en ${slow} y la fila no avanza.` };
  if (flow < STUDENTS / BREAK) return { ok: false, message: `El freno está en ${slow}: atiende a ${n(flow)} alumnos por minuto. Los 120 tardarían ${n(STUDENTS / flow, 0)} minutos.` };
  return { ok: true, message: `Todos los puestos atienden al menos a ${n(flow)} alumnos por minuto. Los 120 comen en ${n(STUDENTS / flow, 0)} minutos con las mismas personas.` };
}

type State = Plan & { checked: boolean };
const INITIAL: State = { people: [2, 2, 2], app: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const people = STATIONS.map((_, k) => index(Array.isArray(s.people) ? s.people[k] : null, STAFF + 1, 2));
  return { people: people.reduce((a, b) => a + b, 0) <= STAFF ? people : [2, 2, 2], app: s.app === true, checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  const rows = [
    ["necesidad", "volver a casa de noche"],
    ["problema", "la bici no se ve"],
    ["solución", "luz movida por la rueda"],
    ["innovación", "se usa y mejora algo"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "De la necesidad a la solución en una bicicleta" : "La solución se convierte en innovación cuando se usa"}>
      {() => (
        <>
          {rows.slice(0, beat === 0 ? 3 : 4).map(([a, b], k) => (
            <g key={a}>
              <Caja x={24} y={20 + k * 74} w={144} h={46} text={a} tone={k === 3 ? "ok" : k === 1 ? "warn" : "blue"} size={18} />
              <T x={188} y={49 + k * 74} size={18} bold anchor="start">
                {b}
              </T>
              {k > 0 && <Flecha x1={96} y1={-4 + k * 74} x2={96} y2={16 + k * 74} width={2.4} />}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function StatementScene({ beat }: { beat: number }) {
  const rows = [
    ["quién", "vecinos de 24 viviendas"],
    ["qué pasa", "no saben cuánta agua gastan"],
    ["dato", "ven el consumo cada 2 meses"],
    ["límite", "15 € por vivienda"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Enunciado que ya contiene la solución" : "Enunciado con usuario, problema, dato y límite"}>
      {() => (
        <>
          <Caja x={60} y={18} w={360} h={50} text="«Hace falta una app para ahorrar agua»" tone="warn" size={18} />
          {beat === 0 ? (
            <g>
              <Flecha x1={240} y1={116} x2={240} y2={76} color={TPAL.warn} width={2.4} />
              <T x={240} y={142} size={18} bold color={TPAL.warn}>
                ya es una solución
              </T>
            </g>
          ) : (
            rows.map(([a, b], k) => (
              <g key={a}>
                <Caja x={36} y={92 + k * 54} w={112} h={40} text={a} tone="ok" size={17} />
                <T x={168} y={118 + k * 54} size={17.5} bold anchor="start">
                  {b}
                </T>
              </g>
            ))
          )}
        </>
      )}
    </Lienzo>
  );
}

function NeckScene({ beat }: { beat: number }) {
  const caps = beat === 0 ? [12, 4, 8] : beat === 1 ? [20, 4, 8] : [12, 8, 8];
  const flow = Math.min(...caps);
  return (
    <Lienzo label={`Tres puestos seguidos que atienden a ${caps.join(", ")} por minuto; salen ${flow}`}>
      {() => (
        <>
          {caps.map((c, k) => {
            const h = c * 7;
            const x = 62 + k * 122;
            const changed = (beat === 1 && k === 0) || (beat === 2 && k === 1);
            return (
              <g key={k}>
                <rect x={x} y={q(150 - h / 2)} width={112} height={h} rx={5} fill={c === flow && beat < 2 ? TPAL.warnSoft : TPAL.waterSoft} stroke={c === flow && beat < 2 ? TPAL.warn : TPAL.water} strokeWidth={2.2} />
                <T x={x + 56} y={62} size={17} bold color={changed ? TPAL.accent : TPAL.ink}>
                  {`${c} por min`}
                </T>
                <T x={x + 56} y={250} size={17} bold>
                  {STATIONS[k].name}
                </T>
              </g>
            );
          })}
          <Flecha x1={14} y1={150} x2={56} y2={150} color={TPAL.water} width={3} head={7} />
          <Flecha x1={424} y1={150} x2={466} y2={150} color={TPAL.water} width={3} head={7} />
          <T x={240} y={296} size={19} bold color={beat === 2 ? TPAL.ok : TPAL.warn}>
            {`salen ${flow} por minuto`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CanteenScene({ state, onChange }: { state: State; onChange: (p: Plan) => void }) {
  const { people, app, checked } = state;
  const free = STAFF - people.reduce((a, b) => a + b, 0);
  const r = rates(state);
  const need = STUDENTS / BREAK;
  const move = (k: number, d: number) => onChange({ people: people.map((v, i) => (i === k ? v + d : v)), app });
  return (
    <Lienzo label={`Personas en cada puesto: ${STATIONS.map((s, k) => `${s.name} ${people[k]}`).join(", ")}; libres ${free}`}>
      {() => (
        <>
          {STATIONS.map((s, k) => {
            const x = 12 + k * 156;
            const good = r[k] >= need;
            return (
              <g key={s.name}>
                <rect x={x} y={12} width={144} height={186} rx={9} fill="#ffffff" stroke={checked ? (good ? TPAL.ok : TPAL.warn) : TPAL.panelBorder} strokeWidth={checked ? 2.2 : 1.4} />
                <T x={x + 72} y={36} size={17} bold>
                  {s.name}
                </T>
                <T x={x + 72} y={54} size={13} color={TPAL.muted}>
                  {`${s.secs} s por alumno`}
                </T>
                {Array.from({ length: people[k] }, (_, i) => (
                  <Persona key={i} x={x + 72 + (i - (people[k] - 1) / 2) * 22} y={112} k={0.78} />
                ))}
                <path d={`M${x + 12},118 H${x + 132}`} stroke={TPAL.woodStroke} strokeWidth={5} strokeLinecap="round" />
                <T x={x + 72} y={146} size={15} bold color={!checked ? TPAL.muted : good ? TPAL.ok : TPAL.warn}>
                  {checked ? `${n(r[k])} por min` : "sin probar"}
                </T>
                <Boton x={x + 14} y={162} w={54} text="quitar" label={`quitar de ${s.name}`} disabled={people[k] === 0} onPress={() => move(k, -1)} />
                <Boton x={x + 76} y={162} w={54} text="poner" label={`poner en ${s.name}`} disabled={free === 0} onPress={() => move(k, 1)} />
              </g>
            );
          })}
          <T x={14} y={230} size={15} bold anchor="start">
            {free === 0 ? "nadie libre" : `${free} ${free === 1 ? "persona libre" : "personas libres"}`}
          </T>
          {Array.from({ length: free }, (_, i) => (
            <Persona key={i} x={28 + i * 24} y={284} k={0.78} color={TPAL.steelDark} />
          ))}
          <Press label="app para pedir" pressed={app} onPress={() => onChange({ people, app: !app })}>
            <rect x={270} y={214} width={196} height={42} rx={7} fill={app ? TPAL.accentSoft : "#ffffff"} stroke={app ? TPAL.accent : TPAL.panelBorder} strokeWidth={1.6} />
            <T x={368} y={232} size={14} bold color={app ? TPAL.accent : TPAL.ink}>
              app para pedir; 300 €
            </T>
            <T x={368} y={248} size={12.5} color={TPAL.muted}>
              12 pedidos más por minuto
            </T>
          </Press>
          {checked && <Badge x={368} y={286} text={checkPlan(state).ok ? "comen todos" : "la cola sigue"} tone={checkPlan(state).ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L01Problema() {
  const [state, setState] = useNotebookState("tec1b-01", INITIAL, validate);
  const result = state.checked ? checkPlan(state) : null;
  const pages: NotebookPage[] = [
    { title: "De la necesidad a la innovación", beats: 2, tutor: { say: ["Pregúntate qué no se podía hacer antes de que existiera el objeto."], doubts: [{ id: "inv", label: "¿Inventar es innovar?", message: "No siempre. Una patente que nadie usa es una invención. Para ser innovación tiene que llegar a la gente y mejorar algo." }] } },
    { title: "Plantear bien el problema", beats: 2, tutor: { say: ["Si el enunciado nombra un objeto que hay que comprar o fabricar, ya contiene la solución."] } },
    { title: "Buscar el freno", beats: 3, tutor: { say: ["Mira el tramo más estrecho. Los demás no pueden dar más de lo que él deja pasar."] } },
    { title: "Acaba con la cola", done: result?.ok === true, tutor: { say: ["Calcula cuántos alumnos por minuto atiende una persona en cada puesto."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hacen falta 6 alumnos por minuto. Quien prepara tarda 30 s, así que cada persona atiende a 2 por minuto." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-01" title="La tecnología y las necesidades" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tecnología"
              title="De la necesidad a la innovación"
              beat={beat}
              steps={[
                <p key="a">La <strong>tecnología</strong> reúne conocimientos y técnicas para cubrir necesidades. Entre la necesidad y la solución hay un <strong>problema</strong> concreto.</p>,
                <p key="b">Una <strong>invención</strong> es algo nuevo. Pasa a ser <strong>innovación</strong> cuando la gente lo usa y mejora lo que había.</p>,
              ]}
            >
              <ChainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; el enunciado"
              title="Plantear bien el problema"
              beat={beat}
              steps={[
                <p key="a">Este enunciado fija la solución antes de entender qué ocurre. Así no se estudian otras alternativas.</p>,
                <p key="b">Un buen planteamiento dice <strong>quién</strong> tiene el problema, <strong>qué</strong> le pasa, con qué <strong>dato</strong> se mide y qué <strong>límites</strong> hay.</p>,
              ]}
            >
              <StatementScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; medir antes de decidir"
              title="Buscar el freno"
              beat={beat}
              steps={[
                <div key="a">
                  <p>En un proceso con pasos seguidos, manda el más lento. Es el <strong>cuello de botella</strong>.</p>
                  <Formula tex={String.raw`\text{salida} = \min(12,\ 4,\ 8) = 4`} />
                </div>,
                <p key="b">Mejorar otro paso cuesta dinero y no cambia el resultado.</p>,
                <Note key="c" tone="blue">Al ampliar el paso lento, la salida sube de 4 a 8 por minuto.</Note>,
              ]}
            >
              <NeckScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un problema con datos"
            title="Acaba con la cola"
            lead={<>En la cafetería, 120 alumnos tienen que comer en un recreo de 20&nbsp;min. Hay 6 personas y 100&nbsp;€ para cambios.</>}
            hint="Quita y pon personas en cada puesto. También puedes contratar la app."
            action="Abrir la cafetería"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <CanteenScene state={state} onChange={(p) => setState({ ...p, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
