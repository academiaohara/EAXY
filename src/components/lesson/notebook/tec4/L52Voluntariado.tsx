"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { Caja } from "./control";
import { mark } from "./fila";
import { Leccion } from "./programacion";
import { Persona } from "./sostenible";

/** Tecnología 4.º ESO · 07 Tecnología sostenible · 7. Voluntariado tecnológico y servicio a la comunidad. */

export const PEOPLE = [
  { name: "Ada", hours: 3, skills: ["electrónica", "programas"] },
  { name: "Bruno", hours: 4, skills: ["electrónica"] },
  { name: "Carla", hours: 3, skills: ["programas", "enseñar"] },
  { name: "Dani", hours: 2, skills: ["enseñar"] },
] as const;
/** Tareas en su orden; `skill` vacío significa que puede hacerla cualquiera. */
export const TASKS = [
  { name: "preguntar", hours: 1, skill: "" },
  { name: "reparar", hours: 4, skill: "electrónica" },
  { name: "instalar", hours: 2, skill: "programas" },
  { name: "formar", hours: 2, skill: "enseñar" },
  { name: "escribir la guía", hours: 1, skill: "" },
] as const;
export type Team = { who: number[] };
const knows = (p: number, task: number) => TASKS[task].skill === "" || (PEOPLE[p].skills as readonly string[]).includes(TASKS[task].skill);
export const loadOf = (s: Team, p: number) => TASKS.reduce((sum, t, k) => sum + (s.who[k] === p ? t.hours : 0), 0);

export function checkTeam(s: Team) {
  const free = s.who.findIndex((p) => p < 0);
  if (free === 0) return { ok: false, message: "Nadie ha preguntado a la asociación qué necesita. Sin ese paso, el resto puede no servirle." };
  if (free > 0) return { ok: false, message: `Nadie se ocupa de «${TASKS[free].name}». Todas las tareas necesitan una persona.` };
  const wrong = s.who.findIndex((p, k) => !knows(p, k));
  if (wrong >= 0) return { ok: false, message: `La tarea «${TASKS[wrong].name}» pide saber de ${TASKS[wrong].skill} y ${PEOPLE[s.who[wrong]].name} no tiene esa formación.` };
  const over = PEOPLE.findIndex((p, k) => loadOf(s, k) > p.hours);
  if (over >= 0) return { ok: false, message: `${PEOPLE[over].name} tendría ${loadOf(s, over)} horas de trabajo y puede dedicar ${PEOPLE[over].hours}. Reparte de otra forma.` };
  return { ok: true, message: "Cada tarea tiene a alguien que sabe hacerla y con tiempo. Los ordenadores se entregan funcionando, con formación y guía." };
}

const INITIAL: Team = { who: [-1, -1, -1, -1, -1] };
const read = (s: Partial<Team>): Team => ({ who: TASKS.map((_, k) => index(Array.isArray(s.who) ? s.who[k] : undefined, 4, -1)) });

function AskScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El grupo propone una aplicación y la asociación necesita otra cosa" : "Al preguntar, se descubre que faltan ordenadores que funcionen"}>
      {() => (
        <>
          <Persona x={80} y={250} k={1.8} color={TPAL.blueprint} />
          <Persona x={400} y={250} k={1.8} color={TPAL.accent} />
          <T x={80} y={284} size={17} bold color={TPAL.blueprint}>
            el grupo
          </T>
          <T x={400} y={284} size={17} bold color={TPAL.accent}>
            la asociación
          </T>
          <path d="M20,40 H226 V102 H112 L92,130 V102 H20 Z" fill={beat === 0 ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={beat === 0 ? TPAL.warn : TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
          <T x={123} y={78} size={18} bold color={beat === 0 ? TPAL.warn : TPAL.blueprint}>
            {beat === 0 ? "os hacemos una app" : "¿qué necesitáis?"}
          </T>
          {beat >= 1 && (
            <g>
              <path d="M250,40 H462 V102 H390 V130 L368,102 H250 Z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} strokeLinejoin="round" />
              <T x={356} y={68} size={17} bold color={TPAL.ok}>
                ordenadores que
              </T>
              <T x={356} y={90} size={17} bold color={TPAL.ok}>
                funcionen
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PhasesScene({ beat }: { beat: number }) {
  const steps = ["detectar", "planificar", "construir y probar", "entregar y formar", "evaluar"];
  return (
    <Lienzo label={beat === 0 ? "Cinco fases: detectar, planificar, construir, entregar y evaluar" : "La comunidad participa al detectar, probar, entregar y evaluar"}>
      {() => (
        <>
          {steps.map((t, k) => {
            const y = 38 + k * 58;
            const shared = beat >= 1 && k !== 1;
            return (
              <g key={t}>
                <Caja x={170} y={y} w={210} h={38} size={17} text={t} color={shared ? TPAL.ok : TPAL.blueprint} fill={shared ? TPAL.okSoft : TPAL.blueprintSoft} />
                {k < 4 && <Flecha x1={170} y1={y + 21} x2={170} y2={y + 38} width={2.2} head={6} />}
                {shared && (
                  <T x={294} y={y + 6} size={16} anchor="start" color={TPAL.ok}>
                    con la comunidad
                  </T>
                )}
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function ResultScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "15 ordenadores reparados evitan 4500 kilos de CO2" : "Y ahorran 6000 euros"}>
      {() => (
        <>
          {Array.from({ length: 15 }, (_, k) => {
            const x = 40 + (k % 5) * 82;
            const y = 28 + Math.floor(k / 5) * 52;
            return (
              <g key={k}>
                <rect x={x + 6} y={y} width={44} height={28} rx={3} fill="#93c5fd" stroke={TPAL.ink} strokeWidth={2} />
                <path d={`M${x},${y + 34} H${x + 56}`} stroke={TPAL.ink} strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          })}
          <Caja x={130} y={226} w={190} h={52} size={19} text="4500 kg de CO₂" color={TPAL.ok} fill={TPAL.okSoft} />
          {beat >= 1 && <Caja x={350} y={226} w={190} h={52} size={19} text="6000 €" color={TPAL.accent} fill={TPAL.accentSoft} />}
          <T x={240} y={290} size={16} color={TPAL.muted}>
            lo que se evita al no comprar 15 nuevos
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TeamScene({ state: s, tested, onChange }: { state: Team; tested: boolean; onChange: (s: Team) => void }) {
  const res = checkTeam(s);
  const cx = (p: number) => 196 + p * 78;
  const done = s.who.filter((p) => p >= 0).length;
  const skilled = done === 5 && s.who.every((p, k) => knows(p, k));
  const onTime = PEOPLE.every((p, k) => loadOf(s, k) <= p.hours);
  return (
    <Lienzo label={`Reparto: ${TASKS.map((t, k) => `${t.name}, ${s.who[k] < 0 ? "nadie" : PEOPLE[s.who[k]].name}`).join("; ")}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Tarea" />
          {PEOPLE.map((p, k) => (
            <g key={p.name}>
              <T x={cx(k)} y={22} size={15} bold color={TPAL.blueprint}>
                {p.name}
              </T>
              {p.skills.map((t, i) => (
                <T key={t} x={cx(k)} y={38 + i * 14} size={12} color={TPAL.muted}>
                  {t}
                </T>
              ))}
            </g>
          ))}
          {TASKS.map((t, k) => {
            const y = 58 + k * 33;
            const bad = tested && s.who[k] >= 0 && !knows(s.who[k], k);
            return (
              <g key={t.name}>
                <T x={12} y={y + 13} size={13.5} bold anchor="start">
                  {`${k + 1}. ${t.name}`}
                </T>
                <T x={12} y={y + 27} size={12} anchor="start" color={TPAL.muted}>
                  {`${t.hours} h; ${t.skill || "cualquiera"}`}
                </T>
                {PEOPLE.map((p, i) => {
                  const on = s.who[k] === i;
                  const color = !on ? TPAL.panelBorder : bad ? TPAL.warn : TPAL.accent;
                  return (
                    <Press key={p.name} label={`${t.name}: ${p.name}`} pressed={on} onPress={() => onChange({ who: s.who.map((w, j) => (j === k ? (on ? -1 : i) : w)) })}>
                      <rect x={cx(i) - 35} y={y} width={70} height={28} rx={6} fill={on ? (bad ? TPAL.warnSoft : TPAL.accentSoft) : "#ffffff"} stroke={color} strokeWidth={on ? 2 : 1.2} />
                      {on && (
                        <T x={cx(i)} y={y + 19} size={14} bold color={color}>
                          {`${t.hours} h`}
                        </T>
                      )}
                    </Press>
                  );
                })}
              </g>
            );
          })}
          <T x={12} y={236} size={13} bold anchor="start" color={TPAL.muted}>
            horas; disponibles
          </T>
          {PEOPLE.map((p, k) => {
            const load = loadOf(s, k);
            const over = load > p.hours;
            return (
              <g key={p.name}>
                <rect x={cx(k) - 35} y={225} width={70} height={14} rx={4} fill={TPAL.steelLight} stroke={TPAL.steelDark} strokeWidth={1} />
                <rect x={cx(k) - 35} y={225} width={q(70 * Math.min(1, load / p.hours))} height={14} rx={4} fill={over ? TPAL.warn : TPAL.ok} fillOpacity={0.75} />
                <T x={cx(k)} y={253} size={12.5} bold color={over ? TPAL.warn : TPAL.muted}>
                  {`${load} de ${p.hours} h`}
                </T>
              </g>
            );
          })}
          <SpecRow x={12} y={262} w={146} label="5 tareas" value={String(done)} status={mark(tested, done === 5)} />
          <SpecRow x={166} y={262} w={146} label="saben hacerla" value={!tested ? undefined : skilled ? "sí" : "no"} status={mark(tested, skilled)} />
          <SpecRow x={320} y={262} w={146} label="tienen tiempo" value={!tested ? undefined : onTime ? "sí" : "no"} status={mark(tested, onTime)} />
          {tested && res.ok && <Badge x={239} y={303} text="equipo organizado" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

export default function L52Voluntariado() {
  return (
    <Leccion
      id="tec4-52"
      title="Voluntariado tecnológico"
      teoria={[
        {
          eyebrow: "servicio a la comunidad",
          title: "Preguntar antes de construir",
          tutor: { say: ["La mejor idea es la que resuelve un problema que alguien tiene."], doubts: [{ id: "ejemplos", label: "¿Qué se puede hacer?", message: "Reparar equipos, hacer accesible una web, medir la calidad del aire de un barrio o imprimir en 3D una ayuda para abrir botes." }] },
          scene: (beat) => <AskScene beat={beat} />,
          steps: [
            <p key="a">El <strong>voluntariado tecnológico</strong> pone conocimientos técnicos al servicio de otras personas. Un error frecuente es llegar con la solución ya decidida.</p>,
            <p key="b">Se empieza por escuchar. La <strong>necesidad real</strong> puede ser más sencilla y más útil que la idea inicial.</p>,
          ],
        },
        {
          eyebrow: "fases",
          title: "Un proyecto con la comunidad",
          tutor: { say: ["Entregar no es el final: alguien tendrá que mantenerlo."] },
          scene: (beat) => <PhasesScene beat={beat} />,
          steps: [
            <p key="a">Tiene las fases de cualquier proyecto técnico. La <strong>formación</strong> y la guía permiten que siga funcionando cuando el grupo se va.</p>,
            <p key="b">Lo que cambia es la participación. La comunidad explica qué necesita, prueba el resultado, aprende a usarlo y dice si ha servido.</p>,
          ],
        },
        {
          eyebrow: "evaluación",
          title: "Medir lo que se consigue",
          tutor: { say: ["Un número convence más que «ha salido bien»."], doubts: [{ id: "teoria", label: "¿Es un ahorro seguro?", message: "Es una estimación: supone que cada equipo reparado sustituye a uno nuevo. También hay que preguntar si se usan." }] },
          scene: (beat) => <ResultScene beat={beat} />,
          steps: [
            <div key="a">
              <p>Un grupo repara 15&nbsp;ordenadores. Si fabricar uno nuevo emite unos 300&nbsp;kg de CO₂, se evitan:</p>
              <Formula tex={String.raw`15 \cdot 300 = 4500\ \text{kg}`} />
            </div>,
            <div key="b">
              <p>Si cada uno costara 400&nbsp;€:</p>
              <Formula tex={String.raw`15 \cdot 400 = 6000\ \text{€}`} />
              <Note tone="green">Falta el dato más importante: cuántas personas los usan un mes después.</Note>
            </div>,
          ],
        },
      ]}
      reto={{
        eyebrow: "ordenadores reparados",
        title: "Organiza un equipo voluntario",
        lead: <>El grupo va a reparar los ordenadores de una asociación. Reparte las cinco tareas entre personas que sepan hacerlas y tengan tiempo.</>,
        hint: "Pulsa una casilla para dar una tarea a una persona. Debajo de cada nombre está lo que sabe hacer.",
        action: "Revisar el reparto",
        initial: INITIAL,
        read,
        check: checkTeam,
        scene: (s, tested, onChange) => <TeamScene state={s} tested={tested} onChange={onChange} />,
        tutor: { say: ["Empieza por la tarea que menos personas pueden hacer."], doubts: [{ id: "pista", label: "Dame una pista", message: "Reparar lleva 4 horas y solo una persona con electrónica las tiene." }] },
      }}
    />
  );
}
