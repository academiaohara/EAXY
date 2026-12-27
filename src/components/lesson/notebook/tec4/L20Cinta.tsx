"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { beltPath } from "../tec3/mecanica";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 03 Sistemas mecánicos · 7. Aplicación: una cinta transportadora. */

export const MOTORS = [
  { watts: 60, cost: 70 },
  { watts: 120, cost: 100 },
  { watts: 250, cost: 180 },
] as const;
export const RPM = 1400;
export const RATIOS = [10, 20, 40] as const;
/** Diámetro del tambor en mm. */
export const DRUMS = [60, 100, 170] as const;
export const FORCE = 200;
export const ETA = 0.75;
export const SPEED: readonly [number, number] = [0.3, 0.5];
export const BUDGET = 210;
export type Belt = { motor: number; ratio: number; drum: number; guard: number; stop: number };
export const speedOf = (b: Belt) => (Math.PI * (DRUMS[b.drum] / 1000) * RPM) / RATIOS[b.ratio] / 60;
/** Potencia que tiene que dar el motor con la cinta cargada, en W. */
export const powerOf = (b: Belt) => (FORCE * speedOf(b)) / ETA;
export const costOf = (b: Belt) => MOTORS[b.motor].cost + 40 + (b.guard ? 30 : 0) + (b.stop ? 30 : 10);
const pulls = (b: Belt) => MOTORS[b.motor].watts >= powerOf(b);
const pace = (b: Belt) => speedOf(b) >= SPEED[0] && speedOf(b) <= SPEED[1];

export function checkBelt(b: Belt) {
  if (!pace(b)) return { ok: false, message: speedOf(b) > SPEED[1] ? `La cinta iría a ${n(speedOf(b))} m/s y las cajas se caerían. Reduce más o pon un tambor menor.` : `La cinta iría a ${n(speedOf(b))} m/s y las cajas se amontonarían. Reduce menos o pon un tambor mayor.` };
  if (!pulls(b)) return { ok: false, message: `Hacen falta ${n(powerOf(b), 0)} W y el motor da ${MOTORS[b.motor].watts}. Con las cajas encima, se para.` };
  if (!b.guard) return { ok: false, message: "La cinta funciona, pero el tambor está al aire y puede atrapar una mano. Le falta un resguardo." };
  if (!b.stop) return { ok: false, message: "Con un solo botón en un extremo, quien esté en el otro no llega a parar la cinta. La parada tiene que alcanzarse desde cualquier punto." };
  if (costOf(b) > BUDGET) return { ok: false, message: `Todo funciona, pero cuesta ${costOf(b)} € y hay ${BUDGET}. Hacen falta ${n(powerOf(b), 0)} W y este motor da ${MOTORS[b.motor].watts}.` };
  return { ok: true, message: `La cinta va a ${n(speedOf(b))} m/s, pide ${n(powerOf(b), 0)} W y cuesta ${costOf(b)} €. Además, es segura.` };
}

type State = Belt & { checked: boolean };
const INITIAL: State = { motor: 0, ratio: 0, drum: 1, guard: 0, stop: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { motor: index(s.motor, 3, 0), ratio: index(s.ratio, 3, 0), drum: index(s.drum, 3, 1), guard: index(s.guard, 2, 0), stop: index(s.stop, 2, 0), checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  const parts = [
    { t: "motor", v: "1400 rpm", c: TPAL.steelStroke, bg: TPAL.steelLight },
    { t: "reductora", v: "70 rpm", c: TPAL.accent, bg: TPAL.accentSoft },
    { t: "tambor", v: "0,37 m/s", c: TPAL.blueprint, bg: TPAL.blueprintSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "El motor mueve la reductora y la reductora mueve el tambor" : "De 1400 a 70 vueltas por minuto y de ahí a 0,37 metros por segundo"}>
      {() => (
        <>
          {parts.map((p, k) => (
            <g key={p.t}>
              <rect x={36 + k * 146} y={96} width={112} height={62} rx={8} fill={p.bg} stroke={p.c} strokeWidth={2.6} />
              <T x={92 + k * 146} y={133} size={18} bold color={p.c}>
                {p.t}
              </T>
              {k < 2 && <Flecha x1={152 + k * 146} y1={127} x2={178 + k * 146} y2={127} color={TPAL.ink} width={3} head={8} />}
              {beat >= 1 && (
                <T x={92 + k * 146} y={192} size={18} bold color={p.c}>
                  {p.v}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function PowerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Mover la cinta pide unos 30 vatios útiles" : "Con pérdidas, el motor tiene que dar unos 40 vatios"}>
      {() => (
        <>
          <T x={70} y={86} size={17} bold color={TPAL.ok} anchor="start">
            llega a la cinta
          </T>
          <rect x={70} y={98} width={210} height={40} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.6} />
          <T x={175} y={124} size={18} bold color={TPAL.ok}>
            30 W
          </T>
          {beat >= 1 && (
            <g>
              <T x={70} y={182} size={17} bold color={TPAL.blueprint} anchor="start">
                da el motor
              </T>
              <rect x={70} y={194} width={280} height={40} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} />
              <T x={362} y={220} size={18} bold color={TPAL.blueprint} anchor="start">
                40 W
              </T>
              <rect x={280} y={194} width={70} height={40} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
              <T x={315} y={260} size={16} bold color={TPAL.warn}>
                pérdidas
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Cinta con dos tambores; (x, y) es el centro del izquierdo. */
function Conveyor({ x, y, w, r, shift = 0, guard = false, stop, boxes = 3, k = 1 }: { x: number; y: number; w: number; r: number; shift?: number; guard?: boolean; stop?: number; boxes?: number; k?: number }) {
  const span = w / boxes;
  return (
    <g pointerEvents="none">
      <path d={beltPath({ x, y, r: r + 2 }, { x: x + w, y, r: r + 1.9 })} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={4} />
      {[x, x + w].map((c) => (
        <g key={c}>
          <circle cx={c} cy={y} r={r} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <circle cx={c} cy={y} r={2.6} fill={TPAL.ink} />
        </g>
      ))}
      {Array.from({ length: boxes }, (_, i) => (
        <rect key={i} x={q(x + ((i * span + 6 * k + shift) % w) - 9 * k)} y={q(y - r - 4 - 18 * k)} width={18 * k} height={18 * k} rx={2} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.6} />
      ))}
      {guard && [x, x + w].map((c) => <rect key={c} x={q(c - r - 7)} y={q(y - r + 3)} width={q(2 * r + 14)} height={q(2 * r + 6)} rx={4} fill="#fde68a" fillOpacity={0.85} stroke={TPAL.copperMid} strokeWidth={2} />)}
      {stop === 1 && <path d={`M${x - 10},${y + 1} H${x + w + 10}`} stroke="#dc2626" strokeWidth={2.6} />}
      {stop === 0 && <circle cx={x + w + r + 14} cy={y} r={6} fill="#dc2626" stroke={TPAL.ink} strokeWidth={1.4} />}
    </g>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Los resguardos tapan los tambores" : "Un cable de parada recorre toda la cinta"}>
      {() => (
        <>
          <Conveyor x={90} y={150} w={300} r={26} guard stop={beat >= 1 ? 1 : undefined} k={1.7} />
          <T x={90} y={218} size={17} bold color={TPAL.copperMid}>
            resguardo
          </T>
          {beat >= 1 && (
            <T x={240} y={218} size={17} bold color="#dc2626">
              cable de parada
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BeltScene({ state, onChange }: { state: State; onChange: (b: Belt) => void }) {
  const tested = state.checked;
  const b: Belt = { motor: state.motor, ratio: state.ratio, drum: state.drum, guard: state.guard, stop: state.stop };
  const res = checkBelt(b);
  const runs = tested && pulls(b);
  const clock = useLiveClock(runs, 1);
  const v = speedOf(b);
  const r = DRUMS[b.drum] * 0.12 + 3;
  const safe = b.guard === 1 && b.stop === 1;
  return (
    <Lienzo label={`Motor de ${MOTORS[b.motor].watts} vatios, reductora ${RATIOS[b.ratio]} a 1 y tambor de ${DRUMS[b.drum]} milímetros`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Cinta con 200 N de carga" />
          <Conveyor x={40} y={90} w={156} r={r} shift={clock * v * 90} guard={b.guard === 1} stop={b.stop} />
          <path d={`M40,${90 + r} V160`} stroke={TPAL.ink} strokeWidth={2} strokeDasharray="4 3" />
          <rect x={14} y={160} width={56} height={30} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} />
          <T x={42} y={179} size={12.5} bold color={TPAL.accent}>
            {`${RATIOS[b.ratio]}:1`}
          </T>
          <path d="M70,175 H86" stroke={TPAL.steelStroke} strokeWidth={5} />
          <rect x={86} y={156} width={62} height={38} rx={6} fill={tested && !pulls(b) ? TPAL.warnSoft : TPAL.steelMid} stroke={tested && !pulls(b) ? TPAL.warn : TPAL.steelStroke} strokeWidth={2} />
          <T x={117} y={179} size={13} bold>
            {`${MOTORS[b.motor].watts} W`}
          </T>
          {tested && (
            <T x={122} y={224} size={13.5} bold color={runs && pace(b) ? TPAL.ok : TPAL.warn}>
              {runs ? `${n(v)} m/s` : "parada"}
            </T>
          )}
          {tested && <Badge x={122} y={262} text={res.ok ? "cinta en marcha" : !pace(b) ? "mala velocidad" : !pulls(b) ? "falta potencia" : !safe ? "peligrosa" : "demasiado cara"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Motor; 1400 rpm" options={MOTORS.map((m) => `${m.watts} W`)} active={b.motor} name="motor" onPick={(motor) => onChange({ ...b, motor })} />
          <Fila y={62} title="Reductora" options={RATIOS.map((v2) => `${v2}:1`)} active={b.ratio} name="reductora" onPick={(ratio) => onChange({ ...b, ratio })} />
          <Fila y={104} title="Diámetro del tambor" options={DRUMS.map((d) => `${d} mm`)} active={b.drum} name="tambor" onPick={(drum) => onChange({ ...b, drum })} />
          <Fila y={146} title="Resguardos" options={["sin ellos", "en los tambores"]} active={b.guard} name="resguardos" onPick={(guard) => onChange({ ...b, guard })} />
          <Fila y={188} title="Parada de emergencia" options={["botón al final", "cable a lo largo"]} active={b.stop} name="parada" onPick={(stop) => onChange({ ...b, stop })} />
          <SpecRow x={256} y={224} w={208} label="0,3 a 0,5 m/s" value={!tested ? "sin probar" : runs ? `${n(v)} m/s` : "parada"} status={mark(tested, runs && pace(b))} />
          <SpecRow x={256} y={248} w={208} label="potencia" value={tested ? `pide ${n(powerOf(b), 0)} W` : "sin probar"} status={mark(tested, pulls(b))} />
          <SpecRow x={256} y={272} w={208} label="segura" value={!tested ? "sin probar" : safe ? "sí" : "no"} status={mark(tested, safe)} />
          <SpecRow x={256} y={296} w={208} label={`precio ≤ ${BUDGET} €`} value={`${costOf(b)} €`} status={mark(tested, costOf(b) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L20Cinta() {
  const [state, setState] = useNotebookState("tec4-20", INITIAL, validate);
  const result = state.checked ? checkBelt(state) : null;
  const pages: NotebookPage[] = [
    { title: "Del motor a la cinta", beats: 2, tutor: { say: ["La cinta avanza lo mismo que un punto del borde del tambor."], doubts: [{ id: "lenta", label: "¿Cómo la hago más lenta?", message: "Con una reductora de mayor relación o con un tambor más pequeño." }] } },
    { title: "La potencia del motor", beats: 2, tutor: { say: ["Elige siempre un motor que dé algo más de lo que hace falta."], doubts: [{ id: "eta", label: "¿De dónde sale el 75 %?", message: "Es el producto de los rendimientos de la reductora, los rodamientos y la cinta. Cada uno pierde un poco." }] } },
    { title: "Una cinta segura", beats: 2, tutor: { say: ["Antes de reparar una máquina, se desconecta y se bloquea para que nadie la arranque por error."] } },
    { title: "Monta la cinta", done: result?.ok === true, tutor: { say: ["Primero la velocidad, después la potencia y siempre la seguridad."], doubts: [{ id: "pista", label: "Dame una pista", message: "Hay una pareja de reductora y tambor para cada relación. Si reduces el doble, el tambor tiene que ser mayor." }] } },
  ];
  return (
    <Notebook lessonId="tec4-20" title="Una cinta transportadora" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; velocidad"
              title="Del motor a la cinta"
              beat={beat}
              steps={[
                <p key="a">El <strong>motor</strong> gira rápido, la <strong>reductora</strong> baja la velocidad y el <strong>tambor</strong> arrastra la cinta.</p>,
                <div key="b">
                  <p>Con una reductora 20:1, el tambor gira a 70&nbsp;rpm. Si mide 0,1&nbsp;m de diámetro:</p>
                  <Formula tex={String.raw`v = \dfrac{\pi \cdot 0{,}1 \cdot 70}{60} \approx 0{,}37\ \text{m/s}`} />
                </div>,
              ]}
            >
              <ChainScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia"
              title="La potencia del motor"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>potencia útil</strong> es la fuerza por la velocidad. Con 100&nbsp;N a 0,3&nbsp;m/s:</p>
                  <Formula tex={String.raw`100 \cdot 0{,}3 = 30\ \text{W}`} />
                </div>,
                <div key="b">
                  <p>Si el rendimiento del conjunto es del 75&nbsp;%, el motor tiene que dar más:</p>
                  <Formula tex={String.raw`\dfrac{30}{0{,}75} = 40\ \text{W}`} />
                </div>,
              ]}
            >
              <PowerScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; seguridad"
              title="Una cinta segura"
              beat={beat}
              steps={[
                <p key="a">Los <strong>resguardos</strong> tapan los tambores, las correas y los engranajes, donde se puede atrapar una mano.</p>,
                <div key="b">
                  <p>La <strong>parada de emergencia</strong> tiene que alcanzarse desde cualquier punto de la cinta.</p>
                  <Note tone="blue">Un cable a lo largo detiene la cinta al tirar de él.</Note>
                </div>,
              ]}
            >
              <SafetyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una máquina completa"
            title="Monta la cinta"
            lead={<>La cinta debe ir de 0,3 a 0,5&nbsp;m/s con {FORCE}&nbsp;N de carga, ser segura y costar {BUDGET}&nbsp;€ como máximo.</>}
            hint={<>Elige las piezas y arranca. El rendimiento del conjunto es del 75&nbsp;%.</>}
            action="Arrancar la cinta"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BeltScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
