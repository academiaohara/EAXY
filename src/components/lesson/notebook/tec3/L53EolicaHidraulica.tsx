"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { Turbine } from "./energia";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow } from "./piezas";
import { useTrialTime } from "./robotica";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 3. Energía eólica e hidráulica. */

/** Sitios del monte: viento a 30 m de altura (m/s), cercanía al pueblo y paso de aves. */
export const PLACES = [
  { name: "llano", x: 92, y: 226, wind: 5, near: true, birds: false },
  { name: "ladera", x: 130, y: 194, wind: 6, near: true, birds: false },
  { name: "collado", x: 168, y: 164, wind: 7, near: false, birds: false },
  { name: "cumbre", x: 212, y: 128, wind: 8, near: false, birds: true },
] as const;
export const BLADES = [10, 20, 30] as const;
export const TOWERS = [30, 60] as const;
export const STORM = ["frenar", "seguir girando"] as const;
export const NEED_KW = 100;
export type Mill = { place: number; blade: number; tower: number; storm: number };
/** Una torre alta recibe 1 m/s más. */
export const windAt = (m: Mill) => PLACES[m.place].wind + m.tower;
/** P = ½ · 1,2 · π r² · v³ · 0,4, en kW. */
export const powerOf = (m: Mill) => (0.5 * 1.2 * Math.PI * BLADES[m.blade] ** 2 * windAt(m) ** 3 * 0.4) / 1000;

export function checkMill(m: Mill) {
  const p = PLACES[m.place];
  const kw = Math.round(powerOf(m));
  if (BLADES[m.blade] >= TOWERS[m.tower]) return { ok: false, message: `Las palas de ${BLADES[m.blade]} m tocan el suelo: la torre mide ${TOWERS[m.tower]} m. Hace falta una más alta.` };
  if (p.birds) return { ok: false, message: "La cumbre tiene más viento, pero por ella pasan aves migratorias y chocarían con las palas. El estudio de impacto lo rechaza." };
  if (p.near && m.blade === 2) return { ok: false, message: "Unas palas tan grandes hacen demasiado ruido cerca del pueblo. Hay que alejarlas o hacerlas menores." };
  if (kw < NEED_KW) return { ok: false, message: `Produce ${kw} kW y el pueblo necesita ${NEED_KW}. Un poco más de viento o de pala aumenta mucho la potencia.` };
  if (m.storm === 1) return { ok: false, message: "Llega una tormenta con viento de más de 25 m/s, el rotor se acelera y las palas se rompen. Hay que pararlo a tiempo." };
  return { ok: true, message: `Produce ${kw} kW con viento de ${windAt(m)} m/s, sin molestar al pueblo, y se frena solo en la tormenta.` };
}

type State = Mill & { checked: boolean };
const INITIAL: State = { place: 0, blade: 0, tower: 0, storm: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { place: index(s.place, 4, 0), blade: index(s.blade, 3, 0), tower: index(s.tower, 2, 0), storm: index(s.storm, 2, 1), checked: s.checked === true };
};

function PartsScene({ beat }: { beat: number }) {
  const tag = (y: number, x: number, text: string, sub: string) => (
    <g>
      <line x1={x} y1={y} x2={276} y2={y} stroke={TPAL.muted} strokeWidth={1.6} />
      <T x={284} y={y + 1} size={16.5} bold anchor="start" color={TPAL.accent}>
        {text}
      </T>
      <T x={284} y={y + 19} size={14} anchor="start" color={TPAL.muted}>
        {sub}
      </T>
    </g>
  );
  return (
    <Lienzo label="Partes de un aerogenerador: palas, góndola con el generador y torre">
      {() => (
        <>
          <path d="M40,282 H240" stroke={TPAL.ink} strokeWidth={2.4} strokeLinecap="round" />
          <rect x={120} y={112} width={58} height={24} rx={6} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <Turbine x={140} y={282} tower={158} blade={84} angle={35} width={3.4} />
          {tag(66, 192, "palas", "el viento las hace girar")}
          {beat >= 1 && tag(126, 182, "góndola", "dentro está el generador")}
          {beat >= 2 && tag(216, 146, "torre", "a más altura, más viento")}
        </>
      )}
    </Lienzo>
  );
}

function CubeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Potencia con viento de 5 metros por segundo" : "Al duplicar el viento, la potencia se multiplica por 8"}>
      {() => (
        <>
          <path d="M70,264 H420" stroke={TPAL.ink} strokeWidth={2.2} />
          <rect x={126} y={238} width={70} height={26} fill="#bae6fd" stroke={TPAL.water} strokeWidth={2} />
          <T x={161} y={286} size={15.5} bold>
            5 m/s
          </T>
          {beat >= 1 && (
            <g>
              {Array.from({ length: 8 }, (_, k) => (
                <rect key={k} x={284} y={238 - k * 26} width={70} height={26} fill="#bae6fd" stroke={TPAL.water} strokeWidth={2} />
              ))}
              <T x={319} y={286} size={15.5} bold>
                10 m/s
              </T>
              <T x={319} y={44} size={18} bold color={TPAL.accent}>
                8 veces la potencia
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DamScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat < 2 ? "El agua de un embalse cae por una tubería y mueve una turbina" : "Cuando sobra energía, el agua se bombea de vuelta al embalse"}>
      {() => (
        <>
          <path d="M24,70 H150 V152 H24 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
          <path d="M150,54 H176 L206,236 H150 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2.2} strokeLinejoin="round" />
          <path d="M24,152 H150 V236 H24 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} />
          <path d="M142,140 L262,222" stroke={TPAL.steelStroke} strokeWidth={16} strokeLinecap="round" />
          <path d="M142,140 L262,222" stroke="#bae6fd" strokeWidth={10} strokeLinecap="round" />
          <path d="M296,236 H452 V256 H206 V236 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
          <circle cx={276} cy={226} r={22} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <path d="M276,208 V244 M258,226 H294 M263,213 L289,239 M289,213 L263,239" stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <T x={86} y={114} size={16} bold color={TPAL.water}>
            embalse
          </T>
          <T x={276} y={280} size={16} bold>
            turbina
          </T>
          {beat >= 1 && (
            <g>
              <path d="M184,70 H384" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />
              <Flecha x1={370} y1={150} x2={370} y2={74} width={2.2} color={TPAL.accent} />
              <Flecha x1={370} y1={150} x2={370} y2={232} width={2.2} color={TPAL.accent} />
              <T x={414} y={156} size={17} bold color={TPAL.accent}>
                50 m
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Flecha x1={272} y1={192} x2={208} y2={148} width={3} color={TPAL.ok} head={7} />
              <T x={284} y={160} size={16} bold color={TPAL.ok}>
                bombeo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function HillScene({ state, onChange }: { state: State; onChange: (m: Mill) => void }) {
  const tested = state.checked;
  const res = checkMill(state);
  const time = useTrialTime(tested);
  const kw = powerOf(state);
  const p = PLACES[state.place];
  const hits = BLADES[state.blade] >= TOWERS[state.tower];
  const loud = p.near && state.blade === 2;
  const set = (d: Partial<Mill>) => onChange({ place: state.place, blade: state.blade, tower: state.tower, storm: state.storm, ...d });
  const status = (ok: boolean) => (!tested ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  const broken = tested && !hits && !p.birds && !loud && kw >= NEED_KW && state.storm === 1;
  const blade = [12, 21, 30][state.blade];
  const tower = [30, 56][state.tower];
  const angle = tested && !hits && Number.isFinite(time) ? time * (40 + windAt(state) * 14) : 20;
  return (
    <Lienzo label={`Aerogenerador en el sitio ${p.name}, con palas de ${BLADES[state.blade]} m y torre de ${TOWERS[state.tower]} m`}>
      {() => (
        <>
          <path d="M8,226 H104 L212,128 L236,140 V250 H8 Z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} strokeLinejoin="round" />
          {[18, 42].map((x) => (
            <path key={x} d={`M${x},226 V212 L${x + 9},204 L${x + 18},212 V226 Z`} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none" />
          ))}
          <T x={40} y={243} size={12.5} bold color={TPAL.blueprint}>
            pueblo
          </T>
          <g pointerEvents="none">
            {[166, 184, 202].map((x, k) => (
              <path key={x} d={`M${x},${44 - (k % 2) * 8} q5,-6 9,0 q4,-6 9,0`} fill="none" stroke={TPAL.ink} strokeWidth={1.8} strokeLinecap="round" />
            ))}
            <T x={152} y={42} size={12} anchor="end" color={TPAL.muted}>
              paso de aves
            </T>
          </g>
          {PLACES.map((s, k) => {
            const on = state.place === k;
            return (
              <Press key={s.name} label={`colocar en: ${s.name}`} pressed={on} onPress={() => set({ place: k })}>
                <circle cx={s.x} cy={s.y} r={13} fill="#ffffff" fillOpacity={on ? 0 : 0.01} />
                <circle cx={s.x} cy={s.y} r={on ? 5 : 8} fill={on ? TPAL.accent : "#ffffff"} stroke={TPAL.accent} strokeWidth={2} strokeDasharray={on ? undefined : "3 3"} />
                <T x={s.x + [4, 4, 4, 2][k]} y={s.y + [17, 23, 23, 34][k]} size={12} bold anchor={k === 0 || k === 3 ? "middle" : "start"} color={TPAL.accent}>
                  {s.name}
                </T>
              </Press>
            );
          })}
          {broken ? (
            <g pointerEvents="none">
              <path d={`M${p.x},${p.y} V${q(p.y - tower)}`} stroke={TPAL.warn} strokeWidth={4} strokeLinecap="round" />
              <path d={`M${p.x},${q(p.y - tower)} l${q(blade * 0.35)},${q(-blade * 0.25)} M${q(p.x - 14)},${q(p.y - tower + 10)} l${q(-blade * 0.5)},8 M${q(p.x + 18)},${q(p.y - tower - 12)} l${q(blade * 0.4)},-8`} stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" />
            </g>
          ) : (
            <Turbine x={p.x} y={p.y} tower={tower} blade={blade} angle={angle} color={tested && !res.ok ? TPAL.warn : TPAL.steelStroke} width={2} />
          )}
          {tested && <Badge x={122} y={278} text={res.ok ? "pueblo abastecido" : hits ? "las palas tocan el suelo" : p.birds ? "peligro para las aves" : loud ? "demasiado ruido" : kw < NEED_KW ? "poca potencia" : "palas rotas"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={34} text="Largo de cada pala" />
          {BLADES.map((b, k) => (
            <Chip key={b} x={256 + k * 70} y={40} w={66} text={`${b} m`} label={`palas de ${b} m`} active={state.blade === k} onPress={() => set({ blade: k })} />
          ))}
          <Caption x={256} y={86} text="Altura de la torre" />
          {TOWERS.map((b, k) => (
            <Chip key={b} x={256 + k * 105} y={92} w={101} text={`${b} m`} label={`torre de ${b} m`} active={state.tower === k} onPress={() => set({ tower: k })} />
          ))}
          <Caption x={256} y={138} text="Si hay tormenta" />
          {STORM.map((b, k) => (
            <Chip key={b} x={256 + k * 105} y={144} w={101} text={b} label={`en la tormenta: ${b}`} active={state.storm === k} onPress={() => set({ storm: k })} />
          ))}
          <Caption x={256} y={190} text="Prueba" />
          <SpecRow x={256} y={196} w={208} label="viento en el rotor" value={tested ? `${windAt(state)} m/s` : "sin probar"} status={!tested ? "pending" : "ok"} />
          <SpecRow x={256} y={222} w={208} label={`potencia ≥ ${NEED_KW} kW`} value={tested && !hits ? `${Math.round(kw)} kW` : "sin probar"} status={!tested || hits ? "pending" : status(kw >= NEED_KW)} />
          <SpecRow x={256} y={248} w={208} label="sin daño al entorno" value={tested ? (p.birds || loud ? "no" : "sí") : "sin probar"} status={status(!p.birds && !loud)} />
          <SpecRow x={256} y={274} w={208} label="aguanta la tormenta" value={tested ? (state.storm === 0 ? "sí" : "no") : "sin probar"} status={status(state.storm === 0)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L53EolicaHidraulica() {
  const [state, setState] = useNotebookState("tec3-53", INITIAL, validate);
  const result = state.checked ? checkMill(state) : null;
  const pages: NotebookPage[] = [
    { title: "Del viento a la electricidad", beats: 3, tutor: { say: ["Un sensor mide de dónde viene el viento y la góndola gira para ponerse de frente."] } },
    { title: "El cubo del viento", beats: 2, tutor: { say: ["Por eso merece la pena buscar un sitio con algo más de viento."], doubts: [{ id: "pala", label: "¿Y si alargo las palas?", message: "La potencia crece con el área que barren. Con palas el doble de largas, el área y la potencia son cuatro veces mayores." }] } },
    { title: "El salto de agua", beats: 3, tutor: { say: ["Cuentan dos datos: cuánta agua pasa y desde qué altura cae."], doubts: [{ id: "impacto", label: "¿Qué impacto tiene un embalse?", message: "Inunda terreno y corta el paso de los peces. Se reduce con escalas para peces y dejando siempre un caudal mínimo en el río." }] } },
    { title: "Instala un aerogenerador", done: result?.ok === true, tutor: { say: ["El sitio con más viento no siempre es el mejor."], doubts: [{ id: "pista", label: "Dame una pista", message: "Descarta la cumbre por las aves. En el collado hay buen viento y el pueblo queda lejos." }] } },
  ];
  return (
    <Notebook lessonId="tec3-53" title="Energía eólica e hidráulica" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; aerogenerador"
              title="Del viento a la electricidad"
              beat={beat}
              steps={[
                <p key="a">En un <strong>aerogenerador</strong>, el viento empuja las palas y hace girar un eje.</p>,
                <p key="b">El eje mueve un <strong>generador</strong>, que produce electricidad.</p>,
                <p key="c">La torre lo eleva, porque lejos del suelo el viento sopla con más fuerza.</p>,
              ]}
            >
              <PartsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia eólica"
              title="El cubo del viento"
              beat={beat}
              steps={[
                <p key="a">La potencia no crece al mismo ritmo que el viento, sino con el <strong>cubo</strong> de su velocidad.</p>,
                <div key="b">
                  <p>Si la velocidad se duplica, la potencia se multiplica por:</p>
                  <Formula tex={String.raw`2^3 = 8`} />
                </div>,
              ]}
            >
              <CubeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; energía hidráulica"
              title="El salto de agua"
              beat={beat}
              steps={[
                <p key="a">En una central <strong>hidráulica</strong>, el agua cae por una tubería y mueve una turbina.</p>,
                <div key="b">
                  <p>Con 2&nbsp;m³/s, un salto de 50&nbsp;m y un rendimiento del 80&nbsp;%:</p>
                  <Formula tex={String.raw`9{,}8 \cdot 2 \cdot 50 \cdot 0{,}8 = 784\ \text{kW}`} />
                </div>,
                <div key="c">
                  <p>Si sobra electricidad, se puede <strong>bombear</strong> agua hacia arriba.</p>
                  <Note tone="blue">El embalse funciona entonces como una batería enorme.</Note>
                </div>,
              ]}
            >
              <DamScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="elegir sitio y tamaño"
            title="Instala un aerogenerador"
            lead={<>El pueblo necesita {NEED_KW}&nbsp;kW. La instalación debe respetar el entorno y resistir una tormenta.</>}
            hint="Pulsa un punto del monte para mover el aerogenerador y elige sus medidas."
            action="Soltar el freno"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <HillScene state={state} onChange={(m) => setState({ ...m, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
