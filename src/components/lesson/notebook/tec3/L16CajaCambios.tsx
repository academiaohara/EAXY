"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, Turn, index } from "./hoja";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 4. Trenes de engranajes y caja de cambios. */

export const GEARS = [3.6, 2.1, 1.4, 1, 0.8] as const;
export const FINAL = 4;
/** Par del motor, en N·m; se supone igual en toda la franja y sin pérdidas. */
export const ENGINE = 120;
export const WHEEL = 0.3;
export const RPM_LOW = 1500;
export const RPM_HIGH = 4000;
/** Tramos de la ruta: velocidad en km/h y par que piden las ruedas, en N·m. */
export const ROUTE = [
  { name: "rampa del garaje", v: 20, need: 1200 },
  { name: "ciudad", v: 50, need: 350 },
  { name: "puerto", v: 60, need: 600 },
  { name: "autopista", v: 120, need: 300 },
] as const;

export const engineRpm = (v: number, g: number) => Math.round(((v * 1000) / 60 / (2 * Math.PI * WHEEL)) * GEARS[g] * FINAL);
export const wheelTorque = (g: number) => Math.round(ENGINE * GEARS[g] * FINAL);
export type LegFault = "calado" | "pasado" | "par" | null;
export function legFault(leg: number, g: number): LegFault {
  const { v, need } = ROUTE[leg];
  const rpm = engineRpm(v, g);
  if (rpm < RPM_LOW) return "calado";
  if (rpm > RPM_HIGH) return "pasado";
  return wheelTorque(g) < need ? "par" : null;
}

export function checkRoute(gears: number[]) {
  for (let k = 0; k < ROUTE.length; k += 1) {
    const { name, v, need } = ROUTE[k];
    const f = legFault(k, gears[k]);
    const g = `${gears[k] + 1}.ª`;
    const rpm = engineRpm(v, gears[k]);
    if (f === "calado") return { ok: false, message: `En «${name}» con ${g}, el motor cae a ${rpm} rpm: tiembla y se cala. Usa una marcha más corta.` };
    if (f === "pasado") return { ok: false, message: `En «${name}» con ${g}, el motor sube a ${rpm} rpm y pasa de ${RPM_HIGH}. Usa una marcha más larga.` };
    if (f === "par") return { ok: false, message: `En «${name}» con ${g}, las ruedas reciben ${wheelTorque(gears[k])} N·m y hacen falta ${need}: el coche pierde velocidad. Usa una marcha más corta.` };
  }
  return { ok: true, message: `Ruta completa. En ciudad el motor gira a ${engineRpm(50, gears[1])} rpm; ${gears[1] === 3 ? "es la opción que menos lo hace girar" : "también valdría una marcha más larga, con menos rpm"}.` };
}

type State = { gears: number[]; checked: boolean };
const INITIAL: State = { gears: [1, 1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const g = Array.isArray(s.gears) ? s.gears : [];
  return { gears: INITIAL.gears.map((d, k) => index(g[k], GEARS.length, d)), checked: s.checked === true };
};

function TrainScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const m = 4;
  const w = t * 1.6;
  const x1 = 96;
  const x2 = x1 + (12 + 24) * (m / 2);
  const x3 = x2 + (12 + 36) * (m / 2);
  return (
    <Lienzo label="Tren de dos etapas: 12 dientes con 24 y, en el mismo eje, 12 dientes con 36">
      {() => (
        <>
          <Gear cx={x1} cy={150} z={12} m={m} angle={w} />
          <Gear cx={x2} cy={150} z={24} m={m} angle={-w / 2} phase={Math.PI / 24} color={TPAL.muted} />
          {beat >= 1 && (
            <g>
              <Gear cx={x2} cy={150} z={12} m={m} angle={-w / 2} color={TPAL.copperDark} />
              <Gear cx={x3} cy={150} z={36} m={m} angle={w / 6} phase={Math.PI / 36} color={TPAL.accent} />
            </g>
          )}
          <T x={x1} y={112} size={14} bold color={TPAL.blueprint}>
            12
          </T>
          <T x={x2} y={88} size={14} bold color={TPAL.muted}>
            24
          </T>
          {beat >= 1 && (
            <T x={x3} y={64} size={14} bold color={TPAL.accent}>
              36
            </T>
          )}
          <Badge x={112} y={236} text="etapa 1; i = 2" tone="blue" />
          {beat >= 1 && <Badge x={264} y={256} text="etapa 2; i = 3" tone="accent" />}
          {beat >= 2 && <Badge x={400} y={150} text="total; i = 6" tone="ok" />}
          {beat >= 2 && (
            <T x={400} y={180} size={12} color={TPAL.muted}>
              seis veces más lento
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const RX = (rpm: number) => q(110 + (Math.min(rpm, 7000) / 7000) * 280);

function BandScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Revoluciones del motor a 50 km/h con cada marcha y franja en la que trabaja bien">
      {() => (
        <>
          <rect x={RX(RPM_LOW)} y={46} width={q(RX(RPM_HIGH) - RX(RPM_LOW))} height={218} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.2} strokeDasharray="5 4" />
          <T x={(RX(RPM_LOW) + RX(RPM_HIGH)) / 2} y={36} size={13} bold color={TPAL.ok}>
            trabaja bien
          </T>
          {beat >= 1 &&
            GEARS.map((_, k) => {
              const rpm = engineRpm(50, k);
              const ok = rpm >= RPM_LOW && rpm <= RPM_HIGH;
              const y = 58 + k * 41;
              return (
                <g key={k}>
                  <T x={98} y={y + 18} size={14} bold anchor="end">
                    {`${k + 1}.ª`}
                  </T>
                  <rect x={110} y={y} width={q(RX(rpm) - 110)} height={26} rx={4} fill={ok ? "#4ade80" : "#fdba74"} stroke={ok ? TPAL.ok : TPAL.warn} />
                  <T x={RX(rpm) - 8} y={y + 18} size={13} bold anchor="end">
                    {String(rpm)}
                  </T>
                </g>
              );
            })}
          <T x={RX(RPM_LOW)} y={282} size={12.5} color={TPAL.muted}>
            {String(RPM_LOW)}
          </T>
          <T x={RX(RPM_HIGH)} y={282} size={12.5} color={TPAL.muted}>
            {`${RPM_HIGH} rpm`}
          </T>
          {beat >= 2 && <Badge x={240} y={304} text="en 1.ª va forzado; en 5.ª casi se cala" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

function TorqueScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Par que llega a las ruedas con cada marcha">
      {() => (
        <>
          <line x1={40} x2={440} y1={246} y2={246} stroke={TPAL.ink} strokeWidth={1.4} />
          {GEARS.map((_, k) => {
            const v = wheelTorque(k);
            const h = q(v / 9.4);
            return (
              <g key={k} opacity={k === 0 || beat >= 1 ? 1 : 0.12}>
                <rect x={56 + k * 78} y={246 - h} width={54} height={h} rx={3} fill={k === 0 ? "#fb923c" : "#93c5fd"} stroke={TPAL.ink} strokeWidth={1} />
                <T x={83 + k * 78} y={236 - h} size={14} bold>
                  {String(v)}
                </T>
                <T x={83 + k * 78} y={266} size={14} bold color={TPAL.muted}>
                  {`${k + 1}.ª`}
                </T>
              </g>
            );
          })}
          <T x={300} y={50} size={13} color={TPAL.muted}>
            par en las ruedas; N·m
          </T>
          {beat >= 2 && <Badge x={240} y={296} text="corta para arrancar; larga para ir deprisa" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

function DiffScene({ beat }: { beat: number }) {
  const wheel = (x: number, y: number, rot: number, c: string) => <rect key={`${x}-${y}`} x={x - 7} y={y - 17} width={14} height={34} rx={4} fill={c} stroke={TPAL.ink} transform={`rotate(${rot} ${x} ${y})`} />;
  return (
    <Lienzo label="Un coche en una curva: la rueda exterior recorre más camino que la interior">
      {(id) => (
        <g transform="translate(-70 0)">
          <path d="M150,300 A190,190 0 0 1 340,110" fill="none" stroke={TPAL.accent} strokeWidth={3} strokeDasharray="8 6" />
          <path d="M226,300 A114,114 0 0 1 340,186" fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeDasharray="8 6" />
          <line x1={340} y1={110} x2={340} y2={186} stroke={TPAL.steelStroke} strokeWidth={7} />
          <circle cx={340} cy={148} r={16} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.6} />
          <line x1={356} y1={148} x2={430} y2={148} stroke={TPAL.steelStroke} strokeWidth={7} />
          {wheel(340, 110, 90, "#c4b5fd")}
          {wheel(340, 186, 90, "#93c5fd")}
          <T x={404} y={134} size={12.5} color={TPAL.muted}>
            viene del motor
          </T>
          <T x={340} y={84} size={13.5} bold color={TPAL.accent}>
            rueda exterior; más vueltas
          </T>
          <T x={292} y={222} size={13.5} bold anchor="start" color={TPAL.blueprint}>
            rueda interior; menos vueltas
          </T>
          {beat >= 1 && <Badge x={400} y={262} text="el diferencial las deja ir a su ritmo" tone="ok" />}
          {beat >= 1 && <Turn cx={340} cy={148} r={24} from={150} to={215} color={TPAL.copperDark} />}
        </g>
      )}
    </Lienzo>
  );
}

const LEG_W = 111;
const LX = (k: number) => 18 + k * LEG_W;
/** Perfil de la carretera: altura del suelo al principio y al final de cada tramo. */
const ROAD = [104, 66, 66, 24, 24] as const;

function RouteScene({ state, onChange }: { state: State; onChange: (g: number[]) => void }) {
  const { gears, checked } = state;
  const faults = ROUTE.map((_, k) => legFault(k, gears[k]));
  const stop = faults.findIndex((f) => f !== null);
  const at = !checked ? 0 : stop < 0 ? 3 : stop;
  const slope = (Math.atan2(ROAD[at + 1] - ROAD[at], LEG_W) * 180) / Math.PI;
  const cx = LX(at) + LEG_W / 2;
  const cy = (ROAD[at] + ROAD[at + 1]) / 2;
  return (
    <Lienzo label="Ruta con cuatro tramos: rampa del garaje, ciudad, puerto y autopista">
      {() => (
        <>
          <path d={`M${ROAD.map((y, k) => `${LX(k)},${y}`).join(" L")} V120 H18 Z`} fill={TPAL.stoneLight} stroke="none" />
          <path d={`M${ROAD.map((y, k) => `${LX(k)},${y}`).join(" L")}`} fill="none" stroke={TPAL.stoneStroke} strokeWidth={3} strokeLinejoin="round" />
          <g transform={`translate(${q(cx)} ${q(cy)}) rotate(${q(slope)})`}>
            <path d="M-22,-6 V-13 H-13 L-7,-21 H9 L15,-13 H23 V-6 Z" fill={checked && stop >= 0 ? "#fdba74" : "#93c5fd"} stroke={TPAL.ink} strokeWidth={1.3} />
            <circle cx={-12} cy={-6} r={5} fill={TPAL.ink} />
            <circle cx={13} cy={-6} r={5} fill={TPAL.ink} />
          </g>
          {ROUTE.map((leg, k) => {
            const seen = checked && (stop < 0 || k <= stop);
            const f = faults[k];
            const rpm = engineRpm(leg.v, gears[k]);
            const torque = wheelTorque(gears[k]);
            const x = LX(k);
            const mid = x + LEG_W / 2;
            const px = (r: number) => q(x + 8 + (Math.min(r, 6400) / 6400) * (LEG_W - 16));
            const rpmBad = f === "calado" || f === "pasado";
            return (
              <g key={leg.name}>
                {k > 0 && <line x1={x} x2={x} y1={126} y2={306} stroke={TPAL.panelBorder} strokeWidth={1} />}
                <T x={mid} y={138} size={13} bold>
                  {leg.name}
                </T>
                <T x={mid} y={155} size={12} color={TPAL.muted}>
                  {`${leg.v} km/h`}
                </T>
                <T x={mid} y={171} size={12} color={TPAL.muted}>
                  {`pide ${leg.need} N·m`}
                </T>
                {GEARS.map((_, g) => (
                  <Chip key={g} x={x + 5 + g * 20.4} y={180} w={18.5} h={26} text={String(g + 1)} label={`${leg.name}: marcha ${g + 1}`} active={gears[k] === g} onPress={() => onChange(gears.map((o, i) => (i === k ? g : o)))} />
                ))}
                <rect x={x + 8} y={220} width={LEG_W - 16} height={12} rx={3} fill={TPAL.warnSoft} stroke={TPAL.panelBorder} />
                <rect x={px(RPM_LOW)} y={220} width={q(px(RPM_HIGH) - px(RPM_LOW))} height={12} fill="#86efac" />
                {seen && <path d={`M${px(rpm)},${218} l-6,-8 h12 Z`} fill={rpmBad ? TPAL.warn : TPAL.ok} />}
                <T x={mid} y={250} size={12.5} bold color={!seen ? TPAL.muted : rpmBad ? TPAL.warn : TPAL.ok}>
                  {seen ? `${rpm} rpm` : "motor; rpm"}
                </T>
                <T x={mid} y={272} size={12.5} bold color={!seen ? TPAL.muted : f === "par" ? TPAL.warn : TPAL.ok}>
                  {seen ? `da ${torque} N·m` : "ruedas; N·m"}
                </T>
                {seen && (
                  <T x={mid} y={296} size={13} bold color={f ? TPAL.warn : TPAL.ok}>
                    {f === "calado" ? "se cala" : f === "pasado" ? "se pasa" : f === "par" ? "no puede" : "bien"}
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

export default function L16CajaCambios() {
  const [state, setState] = useNotebookState("tec3-16", INITIAL, validate);
  const result = state.checked ? checkRoute(state.gears) : null;
  const pages: NotebookPage[] = [
    {
      title: "Las relaciones se multiplican",
      beats: 3,
      tutor: { say: ["Las dos ruedas del eje central van unidas: giran a la vez."], doubts: [{ id: "por", label: "¿Por qué no se suman?", message: "La segunda etapa vuelve a reducir lo que ya había reducido la primera: la mitad y, de esa mitad, la tercera parte." }] },
    },
    { title: "El motor pide su ritmo", beats: 3, tutor: { say: ["El coche va siempre a 50 km/h. Lo que cambia es cuánto gira el motor."] } },
    {
      title: "Marcha corta, mucho par",
      beats: 3,
      tutor: { say: ["Lo que se gana en par se pierde en velocidad."], doubts: [{ id: "perdidas", label: "¿Llega todo ese par?", message: "Un poco menos: el rozamiento de los engranajes se lleva una parte. Aquí no la contamos para comparar mejor las marchas." }] },
    },
    { title: "Dos ruedas, dos caminos", beats: 2, tutor: { say: ["En una recta, las dos ruedas dan las mismas vueltas."] } },
    {
      title: "Elige marcha en cada tramo",
      done: result?.ok === true,
      tutor: { say: ["Cada tramo pide dos cosas: que el motor esté en su franja y que las ruedas tengan par suficiente."], doubts: [{ id: "pista", label: "Dame una pista", message: "El par en las ruedas es 480 por la relación de la marcha: 3,6; 2,1; 1,4; 1 y 0,8. Descarta las que no llegan." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-16" title="Trenes de engranajes y caja de cambios" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tren de engranajes"
              title="Las relaciones se multiplican"
              beat={beat}
              steps={[
                <p key="a">Una pareja de 12 y 24 dientes reduce la velocidad a la mitad.</p>,
                <p key="b">En el mismo eje va otra rueda de 12, que mueve una de 36. Esta <strong>segunda etapa</strong> reduce tres veces más.</p>,
                <Formula key="c" tex={String.raw`i = i_1 \cdot i_2 = 2 \cdot 3 = 6`} />,
              ]}
            >
              <TrainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; caja de cambios"
              title="El motor pide su ritmo"
              beat={beat}
              steps={[
                <p key="a">Un motor de gasolina trabaja bien en una franja de revoluciones. Por debajo tiembla y se cala; por encima gasta más y se fuerza.</p>,
                <p key="b">La <strong>caja de cambios</strong> cambia de pareja de engranajes. A la misma velocidad del coche, cada marcha hace girar el motor a un ritmo distinto.</p>,
                <p key="c">A 50 km/h, en este coche sirven la 2.ª, la 3.ª y la 4.ª.</p>,
              ]}
            >
              <BandScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; par"
              title="Marcha corta, mucho par"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Un motor da 120 N·m. En 1.ª, la caja reduce 3,6 veces y el grupo final, 4:</p>
                  <Formula tex={String.raw`120 \cdot 3{,}6 \cdot 4 = 1728\ \text{N·m}`} />
                </div>,
                <p key="b">En 5.ª llegan 384 N·m: menos de la cuarta parte.</p>,
                <Note key="c" tone="blue">Para arrancar o subir hace falta par: marcha corta. En llano y deprisa, marcha larga.</Note>,
              ]}
            >
              <TorqueScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; diferencial"
              title="Dos ruedas, dos caminos"
              beat={beat}
              steps={[
                <p key="a">En una curva, la rueda de fuera recorre más camino que la de dentro. Si fueran unidas al mismo eje, una patinaría.</p>,
                <p key="b">El <strong>diferencial</strong> reparte el giro para que cada rueda vaya a su ritmo. Además, incluye la última reducción.</p>,
              ]}
            >
              <DiffScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="cambiar de marcha"
            title="Elige marcha en cada tramo"
            lead={<>Completa la ruta con el motor entre {RPM_LOW} y {RPM_HIGH} rpm y par suficiente en las ruedas.</>}
            hint="Elige una marcha para cada tramo en el dibujo. Conducir recorre la ruta hasta que algo falle."
            action="Conducir"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RouteScene state={state} onChange={(gears) => setState({ gears, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
