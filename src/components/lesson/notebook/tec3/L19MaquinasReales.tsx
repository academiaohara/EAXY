"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { Link } from "../tec1/piezas";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { Chain, beltPath } from "./mecanica";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 7. Lavadora y bicicleta. */

/** Diámetros de las poleas, en mm. */
export const MOTOR_PULLEY = [20, 25, 30] as const;
export const DRUM_PULLEY = [240, 300, 360] as const;
export const SPIN = [800, 1000, 1200, 1400] as const;
export const MOTOR_TORQUE = 2.5;
export const MOTOR_MAX = 15000;
/** Par que pide el tambor lleno al lavar, en N·m. */
export const WASH_TORQUE = 25;
export const DRUM_RADIUS = 0.25;
export const MIN_G = 400;

export type Washer = { motor: number; drum: number; spin: number };

export const washRatio = (w: Washer) => DRUM_PULLEY[w.drum] / MOTOR_PULLEY[w.motor];
export const drumTorque = (w: Washer) => Math.round(MOTOR_TORQUE * washRatio(w) * 10) / 10;
export const motorRpm = (w: Washer) => Math.round(SPIN[w.spin] * washRatio(w));
/** Aceleración en el borde del tambor, en veces la de la gravedad. */
export const gForce = (rpm: number) => Math.round((((2 * Math.PI * rpm) / 60) ** 2 * DRUM_RADIUS) / 9.8);

export function checkWasher(w: Washer) {
  const i = n(washRatio(w), 1);
  if (drumTorque(w) < WASH_TORQUE) return { ok: false, message: `Al lavar, el tambor recibe ${n(drumTorque(w), 1)} N·m y la ropa mojada pide ${WASH_TORQUE}: no arranca. Con i = ${i} falta reducción.` };
  if (motorRpm(w) > MOTOR_MAX) return { ok: false, message: `Lava bien, pero para centrifugar a ${SPIN[w.spin]} rpm el motor tendría que girar a ${motorRpm(w)} rpm y no pasa de ${MOTOR_MAX}. Reduce menos o centrifuga más despacio.` };
  if (gForce(SPIN[w.spin]) < MIN_G) return { ok: false, message: `Lava bien, pero a ${SPIN[w.spin]} rpm la ropa sale empapada: recibe ${gForce(SPIN[w.spin])} g y hacen falta ${MIN_G}.` };
  return { ok: true, message: `Con i = ${i}, el tambor lava con ${n(drumTorque(w), 1)} N·m y centrifuga a ${SPIN[w.spin]} rpm: ${gForce(SPIN[w.spin])} g con el motor a ${motorRpm(w)} rpm.` };
}

type State = Washer & { checked: boolean };
const INITIAL: State = { motor: 2, drum: 0, spin: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { motor: index(s.motor, 3, 2), drum: index(s.drum, 3, 0), spin: index(s.spin, 4, 0), checked: s.checked === true };
};

function MethodScene({ beat }: { beat: number }) {
  const cols = ["Energía", "Motor", "Transmisión", "Trabajo"];
  const rows = [
    { name: "Lavadora", y: 86, c: TPAL.blueprint, v: ["eléctrica", "eléctrico", "poleas y correa", "gira el tambor"] },
    { name: "Bicicleta", y: 196, c: TPAL.accent, v: ["la del ciclista", "piernas y pedales", "plato y cadena", "gira la rueda"] },
  ];
  return (
    <Lienzo label="Lavadora y bicicleta analizadas en cuatro partes: energía, motor, transmisión y trabajo">
      {() => (
        <>
          {cols.map((c, k) => (
            <T key={c} x={68 + k * 115} y={40} size={13.5} bold color={TPAL.muted}>
              {c}
            </T>
          ))}
          {rows.map((r, j) =>
            beat >= j ? (
              <g key={r.name}>
                <T x={16} y={r.y - 14} size={14} bold anchor="start" color={r.c}>
                  {r.name}
                </T>
                {r.v.map((v, k) => (
                  <g key={v}>
                    <rect x={16 + k * 115} y={r.y - 4} width={103} height={48} rx={7} fill="#ffffff" stroke={r.c} strokeWidth={1.3} />
                    <T x={67.5 + k * 115} y={r.y + 25} size={12} bold>
                      {v}
                    </T>
                    {k < 3 && <Link x1={120 + k * 115} y1={r.y + 20} x2={130 + k * 115} y2={r.y + 20} color={r.c} />}
                  </g>
                ))}
              </g>
            ) : null,
          )}
          {beat >= 2 && <Badge x={240} y={284} text="después; relación, par, pérdidas y seguridad" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function PulleysScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const a = { x: 116, y: 226, r: 18 };
  const b = { x: 250, y: 132, r: 84 };
  const w = t * 3;
  const spoke = (c: { x: number; y: number; r: number }, ang: number, k: string) => <line key={k} x1={c.x} y1={c.y} x2={q(c.x + (c.r - 4) * Math.cos(ang))} y2={q(c.y + (c.r - 4) * Math.sin(ang))} stroke={TPAL.steelStroke} strokeWidth={3} />;
  return (
    <Lienzo label="Polea de 30 mm en el motor y de 140 mm en el tambor, unidas por una correa">
      {(id) => (
        <>
          <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <circle cx={a.x} cy={a.y} r={a.r} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.6} />
          {[0, 1, 2].map((k) => spoke(b, (w * 30) / 140 + (k * 2 * Math.PI) / 3, `b${k}`))}
          {spoke(a, w, "a")}
          <path d={beltPath(a, b)} fill="none" stroke={TPAL.ink} strokeWidth={4} />
          <T x={116} y={266} size={14} bold color={TPAL.blueprint}>
            motor; 30 mm
          </T>
          <T x={250} y={36} size={14} bold color={TPAL.accent}>
            tambor; 140 mm
          </T>
          {beat >= 1 && <Badge x={402} y={110} text="7000 rpm entran" tone="blue" />}
          {beat >= 1 && <Badge x={402} y={150} text="1500 rpm salen" tone="accent" />}
          {beat >= 2 && <Badge x={330} y={270} text="4,7 veces más par en el tambor" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function SpinScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="La ropa gira pegada al tambor y el agua sale por los agujeros">
      {() => (
        <>
          <circle cx={140} cy={150} r={92} fill="#f8fafc" stroke={TPAL.steelStroke} strokeWidth={6} strokeDasharray="20 6" />
          <path d="M212,112 A82,82 0 0 1 206,198 L186,186 A58,58 0 0 0 190,122 Z" fill="#c4b5fd" stroke={TPAL.accent} strokeWidth={1.4} />
          <circle cx={140} cy={150} r={5} fill={TPAL.ink} />
          <line x1={140} y1={150} x2={140} y2={62} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="5 4" />
          <T x={132} y={112} size={13} bold anchor="end" color={TPAL.blueprint}>
            25 cm
          </T>
          <Turn cx={140} cy={150} r={106} from={-150} to={-100} />
          {beat >= 1 && <ForceArrow x1={184} y1={152} x2={150} y2={152} color={TPAL.warn} />}
          {beat >= 1 && (
            <T x={126} y={178} size={13} bold color={TPAL.warn}>
              hacia el centro
            </T>
          )}
          {beat >= 2 && (
            <g>
              {[122, 150, 178].map((y) => (
                <path key={y} d={`M246,${y} q8,4 0,10 q-8,-6 0,-10`} fill={TPAL.water} />
              ))}
              <T x={362} y={104} size={14} bold color={TPAL.water}>
                el agua sigue recta y sale
              </T>
              <Badge x={362} y={150} text="1500 rpm; unas 629 g" tone="accent" />
              <T x={362} y={188} size={12.5} color={TPAL.muted}>
                1 kg de ropa aprieta como 629 kg
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BikeScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const w = t * 1.1;
  const m = 1.5;
  const a = { x: 130, y: 214, r: 12 };
  const b = { x: 262, y: 214, r: 36 };
  return (
    <Lienzo label="Bicicleta con plato de 48 dientes y piñón de 16">
      {() => (
        <>
          <circle cx={130} cy={214} r={74} fill="none" stroke={TPAL.ink} strokeWidth={6} />
          <circle cx={404} cy={214} r={70} fill="none" stroke={TPAL.ink} strokeWidth={6} />
          <path d="M130,214 L216,112 L262,214 L366,112 H216 M366,112 L404,214 M216,112 L208,90 M366,112 L360,84 h22" fill="none" stroke={TPAL.blueprint} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M190,88 h36" stroke={TPAL.ink} strokeWidth={7} strokeLinecap="round" />
          <Gear cx={b.x} cy={b.y} z={48} m={m} angle={w} color={TPAL.accent} />
          <Gear cx={a.x} cy={a.y} z={16} m={m} angle={w * 3} color={TPAL.copperDark} />
          <Chain a={a} b={b} offset={w * b.r} />
          <line x1={b.x} y1={b.y} x2={q(b.x + 48 * Math.cos(w))} y2={q(b.y + 48 * Math.sin(w))} stroke={TPAL.ink} strokeWidth={5} strokeLinecap="round" />
          <line x1={a.x} y1={a.y} x2={q(a.x + 70 * Math.cos(w * 3))} y2={q(a.y + 70 * Math.sin(w * 3))} stroke={TPAL.muted} strokeWidth={1.6} />
          {beat >= 1 && <Badge x={130} y={36} text="piñón de 16; 3 vueltas" tone="blue" />}
          {beat >= 1 && <Badge x={330} y={36} text="plato de 48; 1 vuelta" tone="accent" />}
        </>
      )}
    </Lienzo>
  );
}

function WasherScene({ state, onChange }: { state: State; onChange: (w: Washer) => void }) {
  const tested = state.checked;
  const washOk = drumTorque(state) >= WASH_TORQUE;
  const motorOk = motorRpm(state) <= MOTOR_MAX;
  const dryOk = gForce(SPIN[state.spin]) >= MIN_G;
  const run = tested && washOk;
  const t = useLiveClock(run, 1);
  const a = { x: 66, y: 220, r: MOTOR_PULLEY[state.motor] * 0.42 };
  const b = { x: 126, y: 122, r: DRUM_PULLEY[state.drum] * 0.19 };
  const rot = t * (motorOk ? 5 : 1.4);
  const set = (d: Partial<Washer>) => onChange({ motor: state.motor, drum: state.drum, spin: state.spin, ...d });
  const text = !washOk ? "el tambor no arranca" : !motorOk ? "el motor no llega" : !dryOk ? "la ropa sale empapada" : "lava y centrifuga";
  return (
    <Lienzo label={`Lavadora por detrás: polea de ${MOTOR_PULLEY[state.motor]} mm en el motor y de ${DRUM_PULLEY[state.drum]} mm en el tambor`}>
      {(id) => (
        <>
          <rect x={20} y={28} width={210} height={234} rx={10} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
          <circle cx={b.x} cy={b.y} r={88} fill={TPAL.waterSoft} stroke={TPAL.steelDark} strokeWidth={2} />
          <circle cx={b.x} cy={b.y} r={q(b.r)} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          {[0, 1, 2].map((k) => {
            const ang = rot + (k * 2 * Math.PI) / 3;
            return <line key={k} x1={b.x} y1={b.y} x2={q(b.x + (b.r - 4) * Math.cos(ang))} y2={q(b.y + (b.r - 4) * Math.sin(ang))} stroke={TPAL.steelStroke} strokeWidth={4} />;
          })}
          <rect x={44} y={200} width={44} height={40} rx={5} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <circle cx={a.x} cy={a.y} r={q(a.r)} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
          <path d={beltPath(a, b)} fill="none" stroke={tested && !washOk ? TPAL.warn : TPAL.ink} strokeWidth={3.6} />
          <T x={100} y={246} size={12} bold anchor="start" color={TPAL.muted}>
            {`motor; ${n(MOTOR_TORQUE)} N·m`}
          </T>
          {tested && <Badge x={125} y={290} text={text} tone={washOk && motorOk && dryOk ? "ok" : "warn"} />}

          <T x={248} y={28} size={11.5} bold anchor="start" color={TPAL.muted}>
            polea del motor; mm
          </T>
          {MOTOR_PULLEY.map((v, k) => (
            <Chip key={v} x={248 + k * 73} y={34} w={69} text={String(v)} label={`polea del motor: ${v} mm`} active={state.motor === k} onPress={() => set({ motor: k })} />
          ))}
          <T x={248} y={84} size={11.5} bold anchor="start" color={TPAL.muted}>
            polea del tambor; mm
          </T>
          {DRUM_PULLEY.map((v, k) => (
            <Chip key={v} x={248 + k * 73} y={90} w={69} text={String(v)} label={`polea del tambor: ${v} mm`} active={state.drum === k} onPress={() => set({ drum: k })} />
          ))}
          <T x={248} y={140} size={11.5} bold anchor="start" color={TPAL.muted}>
            centrifugado; rpm
          </T>
          {SPIN.map((v, k) => (
            <Chip key={v} x={248 + k * 54.7} y={146} w={51} text={String(v)} label={`centrifugado: ${v} rpm`} active={state.spin === k} onPress={() => set({ spin: k })} />
          ))}
          <Caption x={248} y={196} text="Prueba" />
          <SpecRow x={248} y={202} w={215} label={`lavar; ${WASH_TORQUE} N·m`} value={tested ? `${n(drumTorque(state), 1)} N·m` : "sin probar"} status={!tested ? "pending" : washOk ? "ok" : "fail"} />
          <SpecRow x={248} y={230} w={215} label={`motor ≤ ${MOTOR_MAX} rpm`} value={tested ? `${motorRpm(state)}` : "sin probar"} status={!tested ? "pending" : motorOk ? "ok" : "fail"} />
          <SpecRow x={248} y={258} w={215} label={`escurrir; ${MIN_G} g`} value={tested ? `${gForce(SPIN[state.spin])} g` : "sin probar"} status={!tested ? "pending" : dryOk ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L19MaquinasReales() {
  const [state, setState] = useNotebookState("tec3-19", INITIAL, validate);
  const result = state.checked ? checkWasher(state) : null;
  const pages: NotebookPage[] = [
    { title: "Leer una máquina", beats: 3, tutor: { say: ["Sigue el camino de la energía, desde la entrada hasta el trabajo final."] } },
    {
      title: "La lavadora reduce con poleas",
      beats: 3,
      tutor: { say: ["La polea pequeña va en el motor: gira muchas veces por cada vuelta del tambor."], doubts: [{ id: "directo", label: "¿Todas llevan correa?", message: "No. Algunas llevan el motor unido directamente al tambor: tienen menos piezas y no necesitan reducir." }] },
    },
    {
      title: "Por qué se escurre la ropa",
      beats: 3,
      tutor: { say: ["No hay una fuerza que empuje el agua hacia fuera: le falta la que la sujeta dentro."], doubts: [{ id: "g", label: "¿Qué es una g?", message: "La aceleración de la gravedad, 9,8 m/s². Con 2 g, todo parecería pesar el doble." }] },
    },
    { title: "La bicicleta multiplica la velocidad", beats: 2, tutor: { say: ["Es lo contrario de la lavadora: la rueda grande va en la entrada."] } },
    {
      title: "Ajusta la lavadora",
      done: result?.ok === true,
      tutor: { say: ["Lavar pide par; centrifugar pide velocidad. La misma pareja de poleas debe servir para las dos cosas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para lavar, la relación debe ser 10 o más. Para centrifugar, multiplica esa relación por las rpm y comprueba que el motor llegue." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-19" title="Analizar máquinas reales: lavadora y bicicleta" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; método"
              title="Leer una máquina"
              beat={beat}
              steps={[
                <p key="a">Casi todas las máquinas tienen cuatro partes: de dónde sacan la <strong>energía</strong>, qué hace de <strong>motor</strong>, cómo se <strong>transmite</strong> el movimiento y qué <strong>trabajo</strong> realizan.</p>,
                <p key="b">En la bicicleta, el motor es quien pedalea.</p>,
                <p key="c">Con las partes claras, ya se puede calcular la relación de transmisión, estimar el par y buscar dónde se pierde energía o dónde hay peligro.</p>,
              ]}
            >
              <MethodScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; lavadora"
              title="La lavadora reduce con poleas"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El motor lleva una polea pequeña y el tambor, una grande:</p>
                  <Formula tex={String.raw`i = \dfrac{140}{30} \approx 4{,}7`} />
                </div>,
                <div key="b">
                  <p>Si el motor gira a 7000 rpm:</p>
                  <Formula tex={String.raw`n_2 = 7000 \cdot \dfrac{30}{140} = 1500\ \text{rpm}`} />
                </div>,
                <p key="c">A cambio de girar más despacio, el tambor recibe más par para mover la ropa mojada.</p>,
              ]}
            >
              <PulleysScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; centrifugado"
              title="Por qué se escurre la ropa"
              beat={beat}
              steps={[
                <p key="a">Al centrifugar, la ropa gira pegada a la pared del tambor.</p>,
                <p key="b">La pared la empuja hacia el centro y la obliga a girar. En los agujeros nada sujeta el agua.</p>,
                <div key="c">
                  <p>La aceleración crece con el cuadrado de la velocidad de giro ω:</p>
                  <Formula tex={String.raw`a = \omega^2 r \approx 157^2 \cdot 0{,}25 \approx 6160\ \text{m/s}^2`} />
                </div>,
              ]}
            >
              <SpinScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; bicicleta"
              title="La bicicleta multiplica la velocidad"
              beat={beat}
              steps={[
                <p key="a">Los pedales mueven el plato. La cadena pasa el movimiento al piñón, que va unido a la rueda trasera.</p>,
                <div key="b">
                  <p>Por cada vuelta de pedal, la rueda da:</p>
                  <Formula tex={String.raw`\dfrac{48}{16} = 3\ \text{vueltas}`} />
                  <Note tone="blue">Avanzas más por pedalada, pero hay que empujar más fuerte. En una cuesta se pasa a un piñón mayor.</Note>
                </div>,
              ]}
            >
              <BikeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="ajustar una máquina"
            title="Ajusta la lavadora"
            lead={<>El tambor debe lavar con {WASH_TORQUE} N·m y escurrir la ropa a {MIN_G} g o más, sin que el motor pase de {MOTOR_MAX} rpm.</>}
            hint="Elige las dos poleas y la velocidad de centrifugado en el dibujo. Hay varias combinaciones que sirven."
            action="Poner en marcha"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <WasherScene state={state} onChange={(w) => setState({ ...w, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
