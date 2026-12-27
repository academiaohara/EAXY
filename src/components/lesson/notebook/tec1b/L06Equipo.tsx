"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Persona } from "../tec4/sostenible";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 6. Trabajo cooperativo y organización del equipo. */

export const TEAM = ["Ana", "Leo", "Iris"] as const;
/** Horas que tarda cada persona en cada tarea. */
export const TASKS = [
  { name: "planos", hours: [3, 5, 6] },
  { name: "programa", hours: [6, 3, 5] },
  { name: "montaje", hours: [6, 5, 4] },
  { name: "ensayo", hours: [3, 4, 2] },
  { name: "memoria", hours: [3, 5, 4] },
] as const;
export const CAP = 7;
const BUILD = 2;
const TEST = 3;
export const loads = (who: number[]) => TEAM.map((_, p) => TASKS.reduce((s, t, k) => s + (who[k] === p ? t.hours[p] : 0), 0));

export function checkTeam(who: number[]) {
  const l = loads(who);
  const missing = TASKS.filter((_, k) => who[k] < 0);
  if (missing.length) return { ok: false, message: `Nadie responde de esta tarea: ${missing[0].name}.` };
  const over = l.findIndex((h) => h > CAP);
  if (over >= 0) return { ok: false, message: `${TEAM[over]} acumula ${l[over]} h y solo dispone de ${CAP}.` };
  if (who[BUILD] === who[TEST]) return { ok: false, message: `${TEAM[who[BUILD]]} monta el prototipo y también lo ensaya. Quien lo construye pasa por alto sus propios fallos.` };
  return { ok: true, message: `${TEAM.map((p, k) => `${p}, ${l[k]} h`).join("; ")}. Nadie se pasa y el ensayo lo hace alguien que no lo montó.` };
}

type State = { who: number[]; checked: boolean };
const INITIAL: State = { who: TASKS.map(() => -1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { who: TASKS.map((_, k) => index(Array.isArray(s.who) ? s.who[k] : null, TEAM.length, -1)), checked: s.checked === true };
};

function RolesScene({ beat }: { beat: number }) {
  const roles = [
    ["coordinación", "plazos y reuniones"],
    ["diseño", "planos y cálculos"],
    ["construcción", "montaje"],
    ["ensayos", "medir y registrar"],
    ["documentación", "memoria y fuentes"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Un equipo con un objetivo común" : "Cinco responsabilidades de un proyecto"}>
      {() =>
        beat === 0 ? (
          <>
            <Caja x={150} y={40} w={180} h={54} text="mismo objetivo" tone="ok" size={20} />
            {[110, 240, 370].map((x) => (
              <g key={x}>
                <Persona x={x} y={266} k={1.7} />
                <Flecha x1={x} y1={164} x2={q(240 + (x - 240) * 0.5)} y2={104} width={2.4} />
              </g>
            ))}
          </>
        ) : (
          <>
            {roles.map(([a, b], k) => (
              <g key={a}>
                <Caja x={28} y={12 + k * 60} w={166} text={a} tone="blue" size={18} />
                <T x={216} y={40 + k * 60} size={18} bold anchor="start">
                  {b}
                </T>
              </g>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function VersionScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos copias del plano con cotas distintas" : "Un único archivo compartido con versiones numeradas"}>
      {() =>
        beat === 0 ? (
          <>
            <Caja x={180} y={24} w={120} h={48} text="plano" tone="blue" size={18} />
            <Flecha x1={206} y1={78} x2={132} y2={128} width={2.4} />
            <Flecha x1={274} y1={78} x2={348} y2={128} width={2.4} />
            <Caja x={40} y={136} w={170} h={64} text="copia de Ana" sub="agujero de 6 mm" tone="warn" size={18} />
            <Caja x={270} y={136} w={170} h={64} text="copia de Leo" sub="agujero de 8 mm" tone="warn" size={18} />
            <T x={240} y={254} size={20} bold color={TPAL.warn}>
              ¿cuál se fabrica?
            </T>
          </>
        ) : (
          <>
            {["v1", "v2", "v3"].map((v, k) => (
              <g key={v}>
                <Caja x={40 + k * 150} y={64} w={100} h={56} text={v} tone={k === 2 ? "ok" : "plain"} size={22} />
                {k < 2 && <Flecha x1={146 + k * 150} y1={92} x2={184 + k * 150} y2={92} width={2.6} />}
              </g>
            ))}
            <T x={390} y={48} size={17} bold color={TPAL.ok}>
              la vigente
            </T>
            <Flecha x1={390} y1={126} x2={390} y2={160} width={2.4} />
            <rect x={96} y={168} width={362} height={108} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
            {["agujero de 8 mm", "motivo; el tornillo M6 rozaba", "descartado; agujero de 6 mm"].map((t, k) => (
              <T key={t} x={116} y={198 + k * 30} size={18} bold={k === 0} anchor="start">
                {t}
              </T>
            ))}
          </>
        )
      }
    </Lienzo>
  );
}

function DisputeScene({ beat }: { beat: number }) {
  const rows = [
    ["masa", "0,9 kg", "1,4 kg"],
    ["coste", "6 €", "14 €"],
    ["se hunde", "4 mm", "1 mm"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Dos opiniones enfrentadas sobre el material" : "Madera y aluminio comparados con datos medidos"}>
      {() => (
        <>
          <Caja x={186} y={18} w={120} text="madera" tone="blue" size={19} />
          <Caja x={330} y={18} w={120} text="aluminio" tone="accent" size={19} />
          {beat === 0 ? (
            <g>
              <Persona x={246} y={196} k={1.6} />
              <Persona x={390} y={196} k={1.6} color={TPAL.accent} />
              <T x={246} y={234} size={18} bold>
                «es mejor»
              </T>
              <T x={390} y={234} size={18} bold>
                «ni hablar»
              </T>
            </g>
          ) : (
            rows.map((r, k) => (
              <g key={r[0]}>
                <path d={`M30,${q(80 + k * 64)} H456`} stroke={TPAL.panelBorder} strokeWidth={1.4} />
                <T x={42} y={120 + k * 64} size={19} bold anchor="start">
                  {r[0]}
                </T>
                <T x={246} y={120 + k * 64} size={21} bold color={k < 2 ? TPAL.ok : TPAL.ink}>
                  {r[1]}
                </T>
                <T x={390} y={120 + k * 64} size={21} bold color={k === 2 ? TPAL.ok : TPAL.ink}>
                  {r[2]}
                </T>
              </g>
            ))
          )}
        </>
      )}
    </Lienzo>
  );
}

function BoardScene({ state, onChange }: { state: State; onChange: (who: number[]) => void }) {
  const { who, checked } = state;
  const l = loads(who);
  const ok = checked && checkTeam(who).ok;
  const cx = (p: number) => 184 + p * 116;
  return (
    <Lienzo label={`Reparto: ${TASKS.map((t, k) => `${t.name} ${who[k] < 0 ? "sin asignar" : TEAM[who[k]]}`).join(", ")}`}>
      {() => (
        <>
          {TEAM.map((p, k) => (
            <T key={p} x={cx(k)} y={24} size={17} bold color={TPAL.blueprint}>
              {p}
            </T>
          ))}
          {TASKS.map((t, r) => (
            <g key={t.name}>
              <T x={112} y={55 + r * 36} size={16} bold anchor="end">
                {t.name}
              </T>
              {TEAM.map((p, c) => {
                const active = who[r] === c;
                return (
                  <Press key={p} label={`${t.name}: ${p}, ${t.hours[c]} h`} pressed={active} onPress={() => onChange(who.map((v, i) => (i === r ? c : v)))}>
                    <rect x={cx(c) - 52} y={34 + r * 36} width={104} height={31} rx={6} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.panelBorder} strokeWidth={active ? 2.2 : 1.3} />
                    <T x={cx(c)} y={55 + r * 36} size={16} bold color={active ? TPAL.accent : TPAL.ink}>
                      {`${t.hours[c]} h`}
                    </T>
                  </Press>
                );
              })}
            </g>
          ))}
          <T x={112} y={248} size={14} bold anchor="end" color={TPAL.muted}>
            carga
          </T>
          {TEAM.map((p, c) => {
            const over = l[c] > CAP;
            const w = 104;
            return (
              <g key={p}>
                <rect x={cx(c) - 52} y={234} width={w} height={20} rx={3} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={1.4} />
                <rect x={cx(c) - 52} y={234} width={q((Math.min(l[c], CAP) / CAP) * w)} height={20} rx={3} fill={over ? TPAL.warn : TPAL.blueprint} fillOpacity={0.35} />
                <T x={cx(c)} y={249} size={14} bold color={over ? TPAL.warn : TPAL.ink}>
                  {`${l[c]} de ${CAP} h`}
                </T>
              </g>
            );
          })}
          {checked && <Badge x={300} y={290} text={ok ? "equipo organizado" : "hay que repartir mejor"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

export default function L06Equipo() {
  const [state, setState] = useNotebookState("tec1b-06", INITIAL, validate);
  const result = state.checked ? checkTeam(state.who) : null;
  const pages: NotebookPage[] = [
    { title: "Cada tarea, un responsable", beats: 2, tutor: { say: ["Tener un papel no impide ayudar a los demás. Indica quién responde de cada cosa."] } },
    { title: "Una sola versión", beats: 2, tutor: { say: ["Anota también lo que descartas. Dentro de un mes nadie recordará el motivo."], doubts: [{ id: "acta", label: "¿Qué se apunta en una reunión?", message: "Qué se ha decidido, quién lo hace y para cuándo. Con esas tres cosas basta." }] } },
    { title: "Discutir con datos", beats: 2, tutor: { say: ["La tabla no decide sola. El equipo acuerda antes qué criterio importa más."] } },
    { title: "Reparte el trabajo", done: result?.ok === true, tutor: { say: ["Empieza por las tareas en las que una persona es mucho más rápida que las otras."], doubts: [{ id: "pista", label: "Dame una pista", message: "Ana puede llevar los planos y la memoria en 6 h. Quedan tres tareas para Leo e Iris, y el montaje y el ensayo van separados." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-06" title="Trabajo en equipo" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; organización"
              title="Cada tarea, un responsable"
              beat={beat}
              steps={[
                <p key="a">Un <strong>equipo</strong> comparte un objetivo y responde del resultado entre todos.</p>,
                <p key="b">Cada <strong>rol</strong> dice quién responde de una parte. Una persona puede tener varios.</p>,
              ]}
            >
              <RolesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; información compartida"
              title="Una sola versión"
              beat={beat}
              steps={[
                <p key="a">Si cada persona guarda su copia, los cambios se separan y nadie sabe cuál vale.</p>,
                <p key="b">Con un archivo común y <strong>versiones numeradas</strong>, todos usan la última. El <strong>registro de decisiones</strong> guarda el motivo de cada cambio.</p>,
              ]}
            >
              <VersionScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; desacuerdos"
              title="Discutir con datos"
              beat={beat}
              steps={[
                <p key="a">Un desacuerdo técnico no se resuelve insistiendo ni votando. Falta saber qué se compara.</p>,
                <div key="b">
                  <p>Se acuerdan los <strong>criterios</strong> y se mide cada opción.</p>
                  <Note tone="blue">Si lo principal es que no se hunda, gana el aluminio. Si lo es el coste, gana la madera.</Note>
                </div>,
              ]}
            >
              <DisputeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="un reparto que funcione"
            title="Reparte el trabajo"
            lead={<>Cada persona dispone de 7&nbsp;h. Quien monta el prototipo no puede ser quien lo ensaye.</>}
            hint="Pulsa una casilla para dar esa tarea a esa persona. El número son las horas que tardaría."
            action="Empezar el proyecto"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BoardScene state={state} onChange={(who) => setState({ who, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
