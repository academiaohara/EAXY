"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 5. Ejes, rodamientos, frenos y acoplamientos. */

export const LINKS = ["rígida", "elástica", "embrague"] as const;
/** Pérdida por rozamiento de cada apoyo, en W. */
export const SUPPORTS = [
  { name: "en seco", watts: 90 },
  { name: "engrasado", watts: 18 },
  { name: "de bolas", watts: 4 },
] as const;
/** Par de cada freno, en N·m. */
export const BRAKES = [15, 30, 60] as const;
export const MAX_LOSS = 20;
export const MAX_TIME = 2;
/** Momento angular del tambor en marcha: 2 kg·m² a 30 rad/s. */
const SPIN = 60;
export const ENERGY = 900;
export type Drum = { link: number; support: number; brake: number; key: number };
export const stopOf = (d: Drum) => SPIN / BRAKES[d.brake];
const frees = (d: Drum) => d.link === 2;

export function checkDrum(d: Drum) {
  const s = SUPPORTS[d.support];
  if (!d.key) return { ok: false, message: "El eje gira, pero el tambor resbala sobre él. Falta una chaveta que los una." };
  if (s.watts > MAX_LOSS) return { ok: false, message: `El tambor gira, pero el cojinete en seco pierde ${s.watts} W. Se calienta y acabaría gripándose.` };
  if (!frees(d)) return { ok: false, message: `Al pisar el freno, el motor sigue empujando porque la unión ${LINKS[d.link]} no se puede soltar. El tambor no se para.` };
  if (stopOf(d) > MAX_TIME) return { ok: false, message: `El embrague suelta el motor, pero el tambor tarda ${n(stopOf(d))} s en pararse. Necesita un freno con más par.` };
  return { ok: true, message: `El embrague suelta el motor y el tambor se para en ${n(stopOf(d))} s. Sus ${ENERGY} J acaban como calor en el freno.` };
}

type State = Drum & { checked: boolean };
const INITIAL: State = { link: 0, support: 0, brake: 0, key: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { link: index(s.link, 3, 0), support: index(s.support, 3, 0), brake: index(s.brake, 3, 0), key: index(s.key, 2, 0), checked: s.checked === true };
};

const Shaft = ({ x1, x2, y, w = 14 }: { x1: number; x2: number; y: number; w?: number }) => <rect x={x1} y={y - w / 2} width={x2 - x1} height={w} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />;

/** Apoyo de un eje en corte: bolas, película de grasa o contacto directo. */
function Support({ x, y, kind, k = 1 }: { x: number; y: number; kind: number; k?: number }) {
  const w = 24 * k;
  return (
    <g pointerEvents="none">
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={q(x - w / 2)} y={q(s < 0 ? y - 29 * k : y + 17 * k)} width={q(w)} height={q(12 * k)} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          {kind === 2 ? (
            <circle cx={x} cy={q(y + s * 12 * k)} r={q(5 * k)} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
          ) : (
            <rect x={q(x - w / 2)} y={q(s < 0 ? y - 17 * k : y + 7 * k)} width={q(w)} height={q(10 * k)} fill={kind === 1 ? "#fcd34d" : TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.2} />
          )}
        </g>
      ))}
      <path d={`M${q(x - 16 * k)},${q(y + 44 * k)} H${q(x + 16 * k)} M${x},${q(y + 29 * k)} V${q(y + 44 * k)}`} stroke={TPAL.steelStroke} strokeWidth={3} />
    </g>
  );
}

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un eje apoyado en dos rodamientos" : "Una chaveta une la rueda al eje"}>
      {() => (
        <>
          <Shaft x1={60} x2={420} y={130} w={20} />
          <Support x={110} y={130} kind={2} k={1.4} />
          <Support x={370} y={130} kind={2} k={1.4} />
          <T x={240} y={beat === 0 ? 110 : 240} size={18} bold color={beat === 0 ? TPAL.steelStroke : TPAL.accent}>
            {beat === 0 ? "eje" : "rueda"}
          </T>
          <T x={110} y={222} size={17} bold color={TPAL.blueprint}>
            rodamiento
          </T>
          {beat >= 1 && (
            <g>
              <rect x={210} y={60} width={60} height={60} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
              <rect x={210} y={140} width={60} height={60} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
              <rect x={218} y={112} width={44} height={14} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.8} />
              <path d="M262,118 L300,84" stroke={TPAL.copperDark} strokeWidth={1.8} />
              <T x={304} y={80} size={17} bold color={TPAL.copperDark} anchor="start">
                chaveta
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Unión de dos ejes: rígida, elástica o embrague (abierto si `open`). */
function Link({ x, y, kind, open = false, k = 1 }: { x: number; y: number; kind: number; open?: boolean; k?: number }) {
  const gap = kind === 2 ? (open ? 9 : 1) : kind === 1 ? 4 : 0;
  const c = kind === 2 ? TPAL.ok : TPAL.blueprint;
  const f = kind === 2 ? TPAL.okSoft : TPAL.blueprintSoft;
  return (
    <g pointerEvents="none">
      {kind === 1 && <rect x={q(x - 4 * k)} y={q(y - 17 * k)} width={q(8 * k)} height={q(34 * k)} fill={TPAL.copperMid} />}
      <rect x={q(x - (gap + 10) * k)} y={q(y - 22 * k)} width={q(10 * k)} height={q(44 * k)} rx={2} fill={f} stroke={c} strokeWidth={2} />
      <rect x={q(x + gap * k)} y={q(y - 22 * k)} width={q(10 * k)} height={q(44 * k)} rx={2} fill={f} stroke={c} strokeWidth={2} />
    </g>
  );
}

function LinkScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un acoplamiento elástico une dos ejes para siempre" : "Un embrague une o suelta los ejes sin parar el motor"}>
      {() => (
        <>
          <Shaft x1={60} x2={228} y={beat === 0 ? 140 : 90} />
          <Shaft x1={252} x2={420} y={beat === 0 ? 140 : 90} />
          <Link x={240} y={beat === 0 ? 140 : 90} kind={beat === 0 ? 1 : 2} k={1.3} />
          <T x={240} y={beat === 0 ? 206 : 146} size={17} bold color={beat === 0 ? TPAL.blueprint : TPAL.ok}>
            {beat === 0 ? "acoplamiento elástico" : "embrague unido; giran los dos"}
          </T>
          {beat >= 1 && (
            <g>
              <Shaft x1={60} x2={220} y={200} />
              <Shaft x1={262} x2={420} y={200} />
              <Link x={240} y={200} kind={2} open k={1.3} />
              <T x={240} y={256} size={17} bold color={TPAL.muted}>
                embrague suelto; gira solo el motor
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BrakeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "A 20 metros por segundo, el coche lleva 200 kilojulios" : "Al doble de velocidad lleva cuatro veces más energía"}>
      {() => (
        <>
          <rect x={90} y={140} width={64} height={64} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.6} />
          <T x={122} y={178} size={16} bold color={TPAL.warn}>
            200 kJ
          </T>
          <T x={122} y={232} size={18} bold>
            20 m/s
          </T>
          {beat >= 1 && (
            <g>
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={260 + (k % 2) * 64} y={76 + Math.floor(k / 2) * 64} width={64} height={64} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.6} />
              ))}
              <T x={324} y={62} size={17} bold color={TPAL.warn}>
                800 kJ
              </T>
              <T x={324} y={232} size={18} bold>
                40 m/s
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DrumScene({ state, onChange }: { state: State; onChange: (d: Drum) => void }) {
  const tested = state.checked;
  const d: Drum = { link: state.link, support: state.support, brake: state.brake, key: state.key };
  const res = checkDrum(d);
  const y = 88;
  const turns = d.key === 1;
  const stops = turns && frees(d);
  const X = (t: number) => q(44 + t * 38);
  const br = 13 + d.brake * 6;
  const loss = SUPPORTS[d.support].watts;
  return (
    <Lienzo label={`Unión ${LINKS[d.link]}, apoyo ${SUPPORTS[d.support].name}, freno de ${BRAKES[d.brake]} N·m, ${d.key ? "con" : "sin"} chaveta`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Máquina en corte" />
          <Shaft x1={50} x2={78} y={y} w={12} />
          <Shaft x1={84} x2={234} y={y} w={12} />
          <rect x={12} y={y - 24} width={42} height={48} rx={5} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={33} y={y + 4} size={11.5} bold>
            motor
          </T>
          <Link x={80} y={y} kind={d.link} open={tested && d.link === 2} k={0.9} />
          <Support x={114} y={y} kind={d.support} k={0.95} />
          {[y - 50, y + 7].map((v) => (
            <rect key={v} x={138} y={v} width={52} height={43} fill={TPAL.accentSoft} stroke={tested && !turns ? TPAL.warn : TPAL.accent} strokeWidth={2} />
          ))}
          <T x={164} y={y - 28} size={11.5} bold color={TPAL.accent}>
            tambor
          </T>
          {d.key === 1 && <rect x={146} y={y - 11} width={36} height={8} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.2} />}
          <rect x={206} y={y - br} width={9} height={br * 2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          {[-1, 1].map((s) => (
            <rect key={s} x={s < 0 ? 197 : 217} y={y - br} width={7} height={12} fill={TPAL.warn} />
          ))}
          <path d="M44,170 V244 H232" fill="none" stroke={TPAL.ink} strokeWidth={1.6} />
          <T x={50} y={166} size={11.5} color={TPAL.muted} anchor="start">
            velocidad del tambor al frenar
          </T>
          <path d={`M${X(MAX_TIME)},178 V244`} stroke={TPAL.ok} strokeWidth={1.6} strokeDasharray="4 3" />
          {[0, 2, 4].map((t) => (
            <T key={t} x={X(t)} y={259} size={11.5}>
              {`${t} s`}
            </T>
          ))}
          {tested && <path d={!turns ? "M44,243 H232" : stops ? `M44,186 L${X(stopOf(d))},243 H232` : "M44,186 L70,196 H232"} fill="none" stroke={res.ok ? TPAL.ok : TPAL.warn} strokeWidth={3} strokeLinejoin="round" />}
          {tested && <Badge x={122} y={284} text={res.ok ? "para a tiempo" : !turns ? "el tambor resbala" : loss > MAX_LOSS ? "cojinete caliente" : !stops ? "no se para" : "tarda en parar"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={22} title="Unión con el motor" options={LINKS} active={d.link} name="unión" onPick={(link) => onChange({ ...d, link })} />
          <Fila y={68} title="Cojinete" options={SUPPORTS.map((v) => v.name)} active={d.support} name="cojinete" onPick={(support) => onChange({ ...d, support })} />
          <Fila y={114} title="Par del freno" options={BRAKES.map((v) => `${v} N·m`)} active={d.brake} name="freno" onPick={(brake) => onChange({ ...d, brake })} />
          <Fila y={160} title="Chaveta del tambor" options={["sin chaveta", "con chaveta"]} active={d.key} name="chaveta" onPick={(key) => onChange({ ...d, key })} />
          <SpecRow x={256} y={208} w={208} label="el tambor gira" value={!tested ? "sin probar" : turns ? "sí" : "no"} status={mark(tested, turns)} />
          <SpecRow x={256} y={234} w={208} label={`pérdida ≤ ${MAX_LOSS} W`} value={tested ? `${loss} W` : "sin probar"} status={mark(tested, loss <= MAX_LOSS)} />
          <SpecRow x={256} y={260} w={208} label={`se para en ≤ ${MAX_TIME} s`} value={!tested ? "sin probar" : !turns ? "no gira" : stops ? `${n(stopOf(d))} s` : "no se para"} status={mark(tested, stops && stopOf(d) <= MAX_TIME)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L18Ejes() {
  const [state, setState] = useNotebookState("tec4-18", INITIAL, validate);
  const result = state.checked ? checkDrum(state) : null;
  const pages: NotebookPage[] = [
    { title: "Apoyar y sujetar", beats: 2, tutor: { say: ["El dibujo es un corte: se ve el interior como si la máquina estuviera partida por la mitad."], doubts: [{ id: "arbol", label: "¿Eje y árbol son lo mismo?", message: "Casi. Un eje solo sostiene las ruedas. Si además transmite par, se llama árbol." }] } },
    { title: "Unir dos ejes", beats: 2, tutor: { say: ["En un coche, el embrague permite cambiar de marcha sin apagar el motor."], doubts: [{ id: "cardan", label: "¿Y si los ejes forman un ángulo?", message: "Se usa una junta cardan, que transmite el giro entre ejes inclinados." }] } },
    { title: "Frenar es gastar energía", beats: 2, tutor: { say: ["Por eso importa tanto la velocidad: ir al doble obliga al freno a disipar cuatro veces más."], doubts: [{ id: "regen", label: "¿Siempre se pierde esa energía?", message: "No. Un vehículo eléctrico recupera una parte: el motor trabaja como generador y carga la batería." }] } },
    { title: "Para un tambor en marcha", done: result?.ok === true, tutor: { say: ["El freno tiene que parar el tambor sin apagar el motor."], doubts: [{ id: "pista", label: "Dame una pista", message: "Si el motor sigue unido al tambor, el freno lucha contra él. Busca la unión que se puede soltar." }] } },
  ];
  return (
    <Notebook lessonId="tec4-18" title="Ejes, embragues y frenos" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; soporte"
              title="Apoyar y sujetar"
              beat={beat}
              steps={[
                <p key="a">El <strong>eje</strong> sostiene las piezas que giran. Los <strong>rodamientos</strong> lo apoyan y reducen el rozamiento.</p>,
                <p key="b">La <strong>chaveta</strong> encaja a la vez en el eje y en la rueda. Sin ella, la rueda resbalaría.</p>,
              ]}
            >
              <PartsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; uniones"
              title="Unir dos ejes"
              beat={beat}
              steps={[
                <p key="a">Un <strong>acoplamiento</strong> une dos ejes de forma permanente. El elástico absorbe vibraciones y pequeños desvíos.</p>,
                <p key="b">Un <strong>embrague</strong> los une o los suelta cuando hace falta, sin parar el motor.</p>,
              ]}
            >
              <LinkScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; frenos"
              title="Frenar es gastar energía"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>freno</strong> convierte en calor la energía cinética. Para un coche de 1000&nbsp;kg a 20&nbsp;m/s:</p>
                  <Formula tex={String.raw`\dfrac{1}{2} \cdot 1000 \cdot 20^2 = 200\,000\ \text{J}`} />
                </div>,
                <div key="b">
                  <p>La velocidad va al cuadrado. Al doble de velocidad, cuatro veces más energía.</p>
                  <Note tone="blue">Un freno que trabaja mucho necesita ventilación.</Note>
                </div>,
              ]}
            >
              <BrakeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="eje, unión y freno"
            title="Para un tambor en marcha"
            lead={<>El tambor tiene que girar con el motor, perder {MAX_LOSS}&nbsp;W o menos y pararse en {MAX_TIME}&nbsp;s sin apagar el motor.</>}
            hint="Elige las piezas del eje. La máquina arranca y después frena."
            action="Arrancar y frenar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DrumScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
