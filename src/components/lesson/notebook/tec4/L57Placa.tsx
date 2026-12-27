"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";
import { Leccion } from "./programacion";
import { Soldadura, type Joint, u } from "./taller";

/** Tecnología 4.º ESO · 08 Taller, simulación y fabricación · 5. Montaje de circuitos: soldadura y placas. */

/** Pista de 50 mm y 35 µm de cobre; resistividad en Ω·mm. La lámpara pide 2 A. */
const RHO = 1.72e-5;
const TRACK = 50;
const COPPER = 0.035;
export const AMPS = 2;
export const MAX_DROP = 50;
export const WIDTHS = [0.3, 1, 2.5] as const;
/** Ancho máximo sin tocar la pista vecina, en mm. */
export const ROOM = 1.5;
export const TOUCH = ["el terminal", "la pista", "los dos"] as const;
export const HEAT = [1, 3, 10] as const;
export type Board = { led: number; cap: number; width: number; touch: number; heat: number };

export const milliohms = (w: number) => ((RHO * TRACK) / (w * COPPER)) * 1000;
export const dropOf = (b: Board) => milliohms(WIDTHS[b.width]) * AMPS;
export const jointOf = (b: Board): Joint => (b.heat === 2 ? "quemada" : b.heat === 0 || b.touch !== 2 ? "fría" : "buena");

export function checkBoard(b: Board) {
  if (WIDTHS[b.width] > ROOM) return { ok: false, message: "Las dos pistas se tocan: hay un cortocircuito antes de encender. Entre ellas solo cabe 1,5\u00a0mm de cobre." };
  if (b.cap === 0) return { ok: false, message: "El condensador está al revés: se hincha y puede reventar. La franja marca la patilla negativa." };
  if (b.led === 1) return { ok: false, message: "El LED está al revés y no deja pasar la corriente. Su patilla larga es la positiva." };
  if (b.heat === 2) return { ok: false, message: "Con 10\u00a0segundos de calor, la pista se despega de la placa." };
  if (b.touch !== 2) return { ok: false, message: `Solo has calentado ${TOUCH[b.touch]}. El estaño no se pega a lo que está frío y queda una bola mate.` };
  if (b.heat === 0) return { ok: false, message: "En 1\u00a0segundo no da tiempo a calentar el cobre. La soldadura queda fría y hace mal contacto." };
  if (dropOf(b) > MAX_DROP) return { ok: false, message: `La pista es tan fina que pierde ${u(dropOf(b), "mV", 0)} y se calienta. Hace falta más cobre.` };
  return { ok: true, message: `La lámpara luce: soldadura en cono, componentes bien puestos y ${u(dropOf(b), "mV", 0)} perdidos en la pista.` };
}

function BoardScene({ beat }: { beat: number }) {
  const parts = [
    { name: "resistencia", h: 18, w: 62, c: TPAL.copperLight },
    { name: "zócalo", h: 34, w: 62, c: TPAL.steelStroke },
    { name: "condensador", h: 76, w: 44, c: TPAL.blueprint },
  ];
  return (
    <Lienzo label={beat === 0 ? "Placa con pistas de cobre por debajo" : "Se sueldan primero los componentes bajos y después los altos"}>
      {() => (
        <>
          <rect x={50} y={190} width={380} height={18} fill="#15803d" fillOpacity={0.75} stroke={TPAL.ink} strokeWidth={2} />
          <path d="M84,212 H200 M232,212 H396" stroke={TPAL.copperMid} strokeWidth={7} />
          <T x={240} y={246} size={18} bold color={TPAL.copperDark}>
            pistas de cobre
          </T>
          {beat >= 1 &&
            parts.map((p, k) => (
              <g key={p.name}>
                <path d={`M${130 + k * 112 - 16},186 V222 M${130 + k * 112 + 16},186 V222`} stroke={TPAL.steelStroke} strokeWidth={3} />
                <rect x={130 + k * 112 - p.w / 2} y={186 - p.h} width={p.w} height={p.h} rx={5} fill={p.c} stroke={TPAL.ink} strokeWidth={2} />
                <T x={130 + k * 112} y={172 - p.h} size={16} bold>
                  {`${k + 1}. ${p.name}`}
                </T>
              </g>
            ))}
          {beat >= 1 && (
            <T x={240} y={286} size={17} bold color={TPAL.ok}>
              de más bajo a más alto
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TrackScene({ beat }: { beat: number }) {
  const rows = [
    { w: 0.3, h: 9, c: TPAL.warn },
    { w: 1, h: 30, c: TPAL.ok },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una pista de 0,3 milímetros tiene 82 miliohmios" : "Una de 1 milímetro tiene unos 25"}>
      {() => (
        <>
          {rows.slice(0, beat + 1).map((r, k) => {
            const y = 96 + k * 116;
            return (
              <g key={r.w}>
                <path d={`M60,${y} H300`} stroke={TPAL.copperMid} strokeWidth={r.h} />
                <circle cx={60} cy={y} r={19} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.8} />
                <circle cx={300} cy={y} r={19} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.8} />
                <circle cx={60} cy={y} r={7} fill="#ffffff" />
                <circle cx={300} cy={y} r={7} fill="#ffffff" />
                <T x={180} y={y - 28} size={17} bold color={TPAL.copperDark}>
                  {`${n(r.w)} mm de ancho`}
                </T>
                <T x={396} y={y + 7} size={20} bold color={r.c}>
                  {`${n(milliohms(r.w), 0)} mΩ`}
                </T>
              </g>
            );
          })}
          <T x={180} y={286} size={16} color={TPAL.muted}>
            las dos miden 50 mm de largo
          </T>
        </>
      )}
    </Lienzo>
  );
}

function JointScene({ beat }: { beat: number }) {
  const all: { kind: Joint; name: string; sub: string; c: string }[] = [
    { kind: "buena", name: "buena", sub: "cono brillante", c: TPAL.ok },
    { kind: "fría", name: "fría", sub: "bola mate", c: TPAL.warn },
    { kind: "exceso", name: "exceso", sub: "toca al vecino", c: TPAL.warn },
  ];
  return (
    <Lienzo label={beat === 0 ? "Una buena soldadura tiene forma de cono" : "Soldadura buena, fría y con exceso de estaño"}>
      {() => (
        <>
          {all.slice(0, beat === 0 ? 1 : 3).map((j, k) => (
            <g key={j.kind}>
              <Soldadura x={88 + k * 152} y={160} k={1.25} kind={j.kind} />
              <T x={88 + k * 152} y={240} size={19} bold color={j.c}>
                {j.name}
              </T>
              <T x={88 + k * 152} y={266} size={16} color={TPAL.muted}>
                {j.sub}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function LampScene({ b, tested, onChange }: { b: Board; tested: boolean; onChange: (b: Board) => void }) {
  const res = checkBoard(b);
  const joint = jointOf(b);
  const parts = b.led === 0 && b.cap === 1;
  const track = WIDTHS[b.width] <= ROOM && dropOf(b) <= MAX_DROP;
  const w = [4, 12, 28][b.width];
  const on = tested && res.ok;
  return (
    <Lienzo label={`Placa con pistas de ${n(WIDTHS[b.width])} milímetros, LED con la patilla larga al ${b.led ? "menos" : "más"} y condensador con la franja al ${b.cap ? "menos" : "más"}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Placa de la lámpara" />
          <rect x={14} y={30} width={216} height={130} rx={6} fill="#15803d" fillOpacity={0.7} stroke={TPAL.ink} strokeWidth={1.8} />
          <path d="M34,83 H206" stroke={TPAL.copperLight} strokeWidth={w} />
          <path d="M34,107 H206" stroke={TPAL.copperLight} strokeWidth={w} />
          <T x={24} y={62} size={18} bold color="#ffffff">
            +
          </T>
          <T x={24} y={140} size={18} bold color="#ffffff">
            −
          </T>
          {/* Condensador visto desde arriba, con la franja en la patilla negativa. */}
          <circle cx={88} cy={95} r={25} fill={TPAL.blueprintDark} stroke={TPAL.ink} strokeWidth={1.8} />
          <path d={b.cap === 1 ? "M66,107 A25,25 0 0 0 110,107 Z" : "M66,83 A25,25 0 0 1 110,83 Z"} fill="#e2e8f0" />
          <T x={88} y={148} size={12} bold color="#ffffff">
            condensador
          </T>
          {on && <circle cx={170} cy={95} r={42} fill="#fde047" fillOpacity={0.55} />}
          <circle cx={170} cy={95} r={24} fill={on ? "#fef08a" : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.8} />
          <path d={`M170,${b.led === 0 ? 76 : 114} V95`} stroke={TPAL.warn} strokeWidth={5} strokeLinecap="round" />
          <path d={`M170,${b.led === 0 ? 110 : 80} V95`} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
          <T x={170} y={148} size={12} bold color="#ffffff">
            LED
          </T>
          <Caption x={12} y={182} text="Soldadura vista de lado" />
          <Soldadura x={76} y={242} k={0.95} kind={tested ? joint : null} />
          <T x={186} y={234} size={14} bold color={!tested ? TPAL.muted : joint === "buena" ? TPAL.ok : TPAL.warn}>
            {tested ? joint : "sin estaño"}
          </T>
          {tested && <Badge x={122} y={302} text={res.ok ? "la lámpara luce" : "no la enchufes"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="Patilla larga del LED" options={["al +", "al −"]} active={b.led} name="LED" onPick={(led) => onChange({ ...b, led })} />
          <Fila y={62} title="Franja del condensador" options={["al +", "al −"]} active={b.cap} name="condensador" onPick={(cap) => onChange({ ...b, cap })} />
          <Fila y={104} title="Ancho de las pistas; milímetros" options={WIDTHS.map((v) => n(v))} active={b.width} name="pista" onPick={(width) => onChange({ ...b, width })} />
          <Fila y={146} title="La punta del soldador toca" options={TOUCH} active={b.touch} name="toca" onPick={(touch) => onChange({ ...b, touch })} />
          <Fila y={188} title="Tiempo de calor" options={HEAT.map((v) => `${v} s`)} active={b.heat} name="calor" onPick={(heat) => onChange({ ...b, heat })} />
          <SpecRow x={256} y={228} w={208} label="componentes bien puestos" value={!tested ? undefined : parts ? "sí" : "no"} status={mark(tested, parts)} />
          <SpecRow x={256} y={255} w={208} label={`pista; pierde ≤ ${MAX_DROP} mV`} value={!tested ? undefined : WIDTHS[b.width] > ROOM ? "se tocan" : `${n(dropOf(b), 0)} mV`} status={mark(tested, track)} />
          <SpecRow x={256} y={282} w={208} label="soldadura en cono" value={!tested ? undefined : joint === "buena" ? "sí" : "no"} status={mark(tested, joint === "buena")} />
        </>
      )}
    </Lienzo>
  );
}

export default function L57Placa() {
  return (
    <Leccion<Board>
      id="tec4-57"
      title="Montar y soldar una placa"
      teoria={[
        {
          eyebrow: "placa",
          title: "De la prueba a la placa",
          steps: [
            <p key="a">En una <strong>placa de circuito impreso</strong>, los cables son pistas de cobre. Se fabrica cuando el circuito ya ha funcionado en una protoboard.</p>,
            <p key="b">Los componentes se sueldan <strong>de más bajo a más alto</strong>. Así, al dar la vuelta a la placa, ninguno se cae.</p>,
          ],
          scene: (beat) => <BoardScene beat={beat} />,
          tutor: { say: ["LED, diodos, chips y condensadores electrolíticos tienen un lado bueno. Las resistencias, no."], doubts: [{ id: "polo", label: "¿Cómo sé cuál es cada patilla?", message: "En un LED, la larga es la positiva. En un condensador electrolítico, la franja señala la negativa." }] },
        },
        {
          eyebrow: "pistas",
          title: "Una pista también es resistencia",
          steps: [
            <div key="a">
              <p>Una pista fina tiene poco cobre. Con 50&nbsp;mm de largo, 0,3 de ancho y 0,035 de grueso:</p>
              <Formula tex={String.raw`\dfrac{1{,}72 \cdot 10^{-5} \cdot 50}{0{,}3 \cdot 0{,}035} \approx 0{,}082\ \Omega`} />
            </div>,
            <p key="b">Con más <strong>ancho</strong> hay menos resistencia y se calienta menos. Pero no puede tocar a la pista vecina.</p>,
          ],
          scene: (beat) => <TrackScene beat={beat} />,
          tutor: { say: ["La tensión que se pierde es la corriente por la resistencia de la pista."] },
        },
        {
          eyebrow: "soldar",
          title: "Un cono brillante",
          steps: [
            <p key="a">Se calientan <strong>a la vez</strong> la pista y el terminal, 2 o 3&nbsp;segundos. Entonces se acerca el estaño, que se funde y los moja.</p>,
            <div key="b">
              <p>Si algo estaba frío, queda una <strong>bola mate</strong> que hace mal contacto. Si sobra estaño, une dos pistas.</p>
              <Note tone="red">La punta está a unos 350&nbsp;°C. Usa soporte, gafas y ventilación.</Note>
            </div>,
          ],
          scene: (beat) => <JointScene beat={beat} />,
          tutor: { say: ["Antes de conectar la placa, comprueba con el polímetro que no hay cortocircuitos."] },
        },
      ]}
      reto={{
        eyebrow: "una lámpara de camping",
        title: "Suelda una lámpara",
        lead: <>El LED de la lámpara consume {AMPS}&nbsp;A. Monta la placa sin averías y con {MAX_DROP}&nbsp;mV perdidos en la pista como máximo.</>,
        hint: "Coloca los dos componentes, elige las pistas y decide cómo sueldas. Las pistas miden 50\u00a0mm y entre ellas cabe 1,5\u00a0mm de cobre.",
        action: "Soldar y encender",
        initial: { led: 1, cap: 0, width: 0, touch: 0, heat: 0 },
        read: (s) => ({ led: index(s.led, 2, 1), cap: index(s.cap, 2, 0), width: index(s.width, 3, 0), touch: index(s.touch, 3, 0), heat: index(s.heat, 3, 0) }),
        check: checkBoard,
        scene: (s, tested, onChange) => <LampScene b={s} tested={tested} onChange={(v) => onChange({ ...s, ...v })} />,
        tutor: { say: ["Cada componente con polaridad lleva una marca. Búscala antes de soldar."], doubts: [{ id: "pista", label: "Dame una pista", message: "La pista de 0,3\u00a0mm tiene 82\u00a0mΩ. Multiplica por los 2\u00a0A de la lámpara y compara con el límite." }] },
      }}
    />
  );
}
