"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, ForceArrow, TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { Card, Link } from "../tec1/piezas";
import { Caption, Press, SpecRow, TrayCard } from "./piezas";

/** Tecnología 3.º ESO · 01 Desarrollo de proyectos · 2. Simulación digital de soluciones. */

/** Materiales del listón: resistencia a flexión (MPa), densidad (kg/m³) y cuánto aguanta la pieza real frente al modelo. */
export const MATERIALS = [
  { name: "Pino", sigma: 40, rho: 500, real: 0.8, fill: TPAL.woodLight, why: "los nudos del pino" },
  { name: "Haya", sigma: 60, rho: 700, real: 0.9, fill: TPAL.woodMid, why: "las vetas de la haya" },
  { name: "DM", sigma: 20, rho: 750, real: 0.95, fill: "#d6c3a1", why: "la cola del DM" },
] as const;
export const SECTIONS = [
  [20, 20],
  [10, 40],
  [20, 40],
] as const;
export const SPAN = 300;
export const LOAD = 1000;
export const MAX_MASS = 100;

export type Beam = { mat: number; sec: number; canto: boolean };

/** Ancho b y canto h de la sección (mm), según esté de canto o tumbada. */
export function dims(b: Beam): { b: number; h: number } {
  const [s, l] = SECTIONS[b.sec];
  return b.canto ? { b: s, h: l } : { b: l, h: s };
}
/** Carga en el centro que aguanta según el modelo: F = 2·σ·b·h² / (3·L). */
export const simLoad = (beam: Beam) => {
  const { b, h } = dims(beam);
  return Math.round((2 * MATERIALS[beam.mat].sigma * b * h * h) / (3 * SPAN));
};
export const realLoad = (beam: Beam) => {
  const { b, h } = dims(beam);
  return Math.round(((2 * MATERIALS[beam.mat].sigma * b * h * h) / (3 * SPAN)) * MATERIALS[beam.mat].real);
};
export const beamMass = (beam: Beam) => {
  const [s, l] = SECTIONS[beam.sec];
  return Math.round(s * l * SPAN * 1e-6 * MATERIALS[beam.mat].rho);
};

export function checkBeam(beam: Beam) {
  const sim = simLoad(beam);
  const real = realLoad(beam);
  const mass = beamMass(beam);
  const m = MATERIALS[beam.mat];
  if (real < LOAD) {
    if (sim >= LOAD)
      return { ok: false, message: `El simulador decía ${sim} N, pero el listón real se rompe a ${real} N: ${m.why} no están en el modelo. Elige una solución con más margen.` };
    return { ok: false, message: `Se rompe a ${real} N, antes de llegar a ${LOAD} N. El simulador ya lo avisaba: ${sim} N.` };
  }
  if (mass > MAX_MASS) return { ok: false, message: `Aguanta ${real} N, pero el listón pesa ${mass} g y el límite es ${MAX_MASS} g.` };
  const { b, h } = dims(beam);
  return { ok: true, message: `Conseguido: ${m.name} de ${b} × ${h} mm (${b} de ancho y ${h} de canto). El modelo daba ${sim} N y el ensayo real ${real} N, con ${mass} g.` };
}

type State = Beam & { checked: boolean };
const INITIAL: State = { mat: 0, sec: 0, canto: true, checked: false };
const idx = (v: unknown, k: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < 3 ? v : k);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mat: idx(s.mat, 0), sec: idx(s.sec, 0), canto: s.canto !== false, checked: s.checked === true };
};

function FlowScene({ beat }: { beat: number }) {
  const id = useTecId();
  const boxes = ["Idea", "Diseño CAD", "Simulación", "Prototipo", "Producto"];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo de un proyecto con la simulación antes del prototipo">
      <TecDefs id={id} />
      {boxes.map((b, k) => (
        <g key={b}>
          <Card x={62 + k * 90} y={140} w={76} h={40} label={b} color={k === 2 && beat >= 1 ? TPAL.accent : k === 3 && beat >= 2 ? TPAL.ok : TPAL.ink} />
          {k < 4 && <Link x1={100 + k * 90} y1={140} x2={114 + k * 90} y2={140} />}
        </g>
      ))}
      {beat >= 1 && (
        <g>
          <path d="M242,118 C242,70 152,70 152,116" fill="none" stroke={TPAL.accent} strokeWidth={1.6} strokeDasharray="5 4" />
          <ForceArrow x1={153} y1={104} x2={152} y2={116} color={TPAL.accent} width={1.6} />
          <Badge x={197} y={62} text="fallo; se corrige en el ordenador" tone="accent" />
          <Badge x={240} y={184} text="corregir aquí cuesta minutos" tone="accent" />
        </g>
      )}
      {beat >= 2 && <Badge x={332} y={214} text="el prototipo valida el modelo" tone="ok" />}
    </svg>
  );
}

function KindsScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres simulaciones: encaje de piezas en CAD, esfuerzo en una viga y corriente en un circuito">
      <TecDefs id={id} />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={20 + k * 150} y={40} width={140} height={246} rx={8} fill="#ffffff" stroke={beat >= k ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={1.2} opacity={beat >= k ? 1 : 0.35} />
      ))}
      <Caption x={90} y={62} text="CAD 3D; encajes" anchor="middle" />
      <rect x={44} y={130} width={70} height={60} fill={`url(#${id}-blueprint)`} stroke={TPAL.blueprint} />
      <rect x={66} y={104} width={26} height={40} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
      <rect x={66} y={130} width={26} height={14} fill={`url(#${id}-warn-hatch)`} stroke={TPAL.warn} />
      <text x={90} y={222} textAnchor="middle" fontSize={10.5} fill={TPAL.warn} fontWeight={700}>
        choque de 2 mm
      </text>
      <text x={90} y={240} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        se ve antes de imprimir
      </text>
      {beat >= 1 && (
        <g>
          <Caption x={240} y={62} text="Estructura; esfuerzos" anchor="middle" />
          <defs>
            <linearGradient id={`${id}-stress`} x1="0" x2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>
          <path d="M186,140 Q240,158 294,140 L294,152 Q240,170 186,152 Z" fill={`url(#${id}-stress)`} stroke={TPAL.ink} strokeWidth={0.8} />
          <polygon points="186,152 178,166 194,166" fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          <polygon points="294,152 286,166 302,166" fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          <ForceArrow x1={240} y1={106} x2={240} y2={146} color={TPAL.warn} width={2} />
          <text x={240} y={222} textAnchor="middle" fontSize={10.5} fill={TPAL.warn} fontWeight={700}>
            rojo; más esfuerzo
          </text>
          <text x={240} y={240} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            se compara con el material
          </text>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Caption x={390} y={62} text="Circuito virtual" anchor="middle" />
          <rect x={340} y={100} width={100} height={80} rx={4} fill="none" stroke={TPAL.ink} strokeWidth={1.4} />
          <rect x={330} y={128} width={20} height={24} fill="#ffffff" stroke={TPAL.ink} />
          <text x={340} y={144} textAnchor="middle" fontSize={9}>
            9 V
          </text>
          <rect x={374} y={93} width={32} height={14} fill="#ffffff" stroke={TPAL.ink} />
          <circle cx={440} cy={140} r={9} fill="#fde68a" stroke={TPAL.ink} />
          <text x={390} y={222} textAnchor="middle" fontSize={10.5} fill={TPAL.ok} fontWeight={700}>
            I = 20 mA; LED a salvo
          </text>
          <text x={390} y={240} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            sin quemar ningún LED
          </text>
        </g>
      )}
    </svg>
  );
}

function SectionIcon({ x, y, b, h, scale = 1.3, fill }: { x: number; y: number; b: number; h: number; scale?: number; fill: string }) {
  return <rect x={q(x - (b * scale) / 2)} y={q(y - (h * scale) / 2)} width={q(b * scale)} height={q(h * scale)} fill={fill} stroke={TPAL.woodStroke} strokeWidth={1.2} />;
}

function ModelScene({ beat }: { beat: number }) {
  const id = useTecId();
  const canto = simLoad({ mat: 0, sec: 1, canto: true });
  const plano = simLoad({ mat: 0, sec: 1, canto: false });
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El mismo listón aguanta cuatro veces más de canto que tumbado">
      <TecDefs id={id} />
      <Caption x={20} y={26} text="Listón de pino de 10 × 40 mm; 300 mm entre apoyos" />
      <SectionIcon x={110} y={110} b={40} h={10} fill={TPAL.woodLight} />
      <text x={110} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        tumbado; h = 10 mm
      </text>
      <rect x={70} y={q(270 - (plano / canto) * 100)} width={80} height={q((plano / canto) * 100)} fill={TPAL.warn} fillOpacity={0.8} />
      <text x={110} y={290} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        {`${plano} N`}
      </text>
      {beat >= 1 && (
        <g>
          <SectionIcon x={330} y={110} b={10} h={40} fill={TPAL.woodLight} />
          <text x={330} y={150} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
            de canto; h = 40 mm
          </text>
          <rect x={290} y={170} width={80} height={100} fill={TPAL.ok} fillOpacity={0.8} />
          <text x={330} y={290} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
            {`${canto} N`}
          </text>
          <Badge x={220} y={220} text="×4" tone="accent" w={44} />
        </g>
      )}
    </svg>
  );
}

function RealityScene({ beat }: { beat: number }) {
  const id = useTecId();
  const cases = [
    { beam: { mat: 0, sec: 1, canto: true }, label: "pino 10 × 40" },
    { beam: { mat: 1, sec: 0, canto: true }, label: "haya 20 × 20" },
    { beam: { mat: 2, sec: 2, canto: false }, label: "DM 40 × 20" },
  ];
  const H = (v: number) => q((v / 1600) * 170);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga que predice el modelo frente a la que aguanta la pieza real">
      <TecDefs id={id} />
      <line x1={40} x2={448} y1={q(250 - H(1000))} y2={q(250 - H(1000))} stroke={TPAL.ink} strokeDasharray="5 4" />
      <text x={446} y={q(244 - H(1000))} textAnchor="end" fontSize={10} fill={TPAL.ink}>
        1000 N
      </text>
      {cases.map((c, k) => {
        const s = simLoad(c.beam);
        const r = realLoad(c.beam);
        const x = 66 + k * 132;
        return (
          <g key={c.label}>
            <rect x={x} y={q(250 - H(s))} width={36} height={H(s)} fill={TPAL.blueprint} fillOpacity={0.75} />
            <text x={x + 18} y={q(244 - H(s))} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
              {s}
            </text>
            {beat >= 1 && (
              <g>
                <rect x={x + 40} y={q(250 - H(r))} width={36} height={H(r)} fill={r >= 1000 ? TPAL.ok : TPAL.warn} fillOpacity={0.8} />
                <text x={x + 58} y={q(244 - H(r))} textAnchor="middle" fontSize={10} fontWeight={700} fill={r >= 1000 ? TPAL.ok : TPAL.warn}>
                  {r}
                </text>
              </g>
            )}
            <text x={x + 38} y={268} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
              {c.label}
            </text>
          </g>
        );
      })}
      <rect x={60} y={282} width={12} height={12} fill={TPAL.blueprint} fillOpacity={0.75} />
      <text x={78} y={292} fontSize={10} fill={TPAL.ink}>
        modelo
      </text>
      {beat >= 1 && (
        <g>
          <rect x={140} y={282} width={12} height={12} fill={TPAL.ok} fillOpacity={0.8} />
          <text x={158} y={292} fontSize={10} fill={TPAL.ink}>
            ensayo real; verde si llega a 1000 N
          </text>
        </g>
      )}
    </svg>
  );
}

const PX = 0.8;

function BeamScene({ state, onChange }: { state: State; onChange: (b: Beam) => void }) {
  const id = useTecId();
  const reduced = useReducedMotion();
  const mat = MATERIALS[state.mat];
  const { b, h } = dims(state);
  const sim = simLoad(state);
  const real = realLoad(state);
  const mass = beamMass(state);
  const tested = state.checked;
  const broke = tested && real < LOAD;
  const th = q(h * PX);
  const top = 112;
  const x1 = 60;
  const x2 = x1 + SPAN * PX;
  const mid = (x1 + x2) / 2;
  const sag = tested ? (broke ? 0 : q(Math.min(14, (LOAD / real) * 12))) : 0;
  const square = SECTIONS[state.sec][0] === SECTIONS[state.sec][1];
  const tr = reduced ? "none" : "transform 0.5s ease-in";
  const barW = 130;
  const bx = (v: number) => q(Math.min(barW, (v / 2500) * barW));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Listón de ${mat.name.toLowerCase()} de ${b} × ${h} mm sobre dos apoyos con ${LOAD} N en el centro`}>
      <TecDefs id={id} />
      {/* apoyos */}
      <polygon points={`${x1},${q(top + th)} ${x1 - 12},${q(top + th + 20)} ${x1 + 12},${q(top + th + 20)}`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
      <polygon points={`${x2},${q(top + th)} ${x2 - 12},${q(top + th + 20)} ${x2 + 12},${q(top + th + 20)}`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
      {/* listón: entero, curvado o roto */}
      {broke ? (
        <g>
          <g style={{ transform: "rotate(9deg)", transformOrigin: `${x1}px ${top}px`, transformBox: "view-box", transition: tr }}>
            <rect x={x1 - 10} y={top} width={q(mid - x1 + 10)} height={th} fill={mat.fill} stroke={TPAL.warn} strokeWidth={1.4} />
          </g>
          <g style={{ transform: "rotate(-9deg)", transformOrigin: `${x2}px ${top}px`, transformBox: "view-box", transition: tr }}>
            <rect x={mid} y={top} width={q(x2 - mid + 10)} height={th} fill={mat.fill} stroke={TPAL.warn} strokeWidth={1.4} />
          </g>
          <Badge x={mid} y={top + th + 46} text={`se rompe a ${real} N`} tone="warn" />
        </g>
      ) : (
        <path
          d={`M${x1 - 10},${top} Q${mid},${q(top + 2 * sag)} ${x2 + 10},${top} L${x2 + 10},${q(top + th)} Q${mid},${q(top + th + 2 * sag)} ${x1 - 10},${q(top + th)} Z`}
          fill={mat.fill}
          stroke={tested ? TPAL.ok : TPAL.woodStroke}
          strokeWidth={1.3}
        />
      )}
      {/* carga */}
      <rect x={mid - 22} y={q(top - 30 + sag)} width={44} height={26} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
      <text x={mid} y={q(top - 13 + sag)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        {`${LOAD} N`}
      </text>
      <text x={mid} y={q(top + th + 36)} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        {broke ? "" : `${SPAN} mm entre apoyos`}
      </text>

      {/* sección pulsable */}
      <Press label={`sección: ${b} × ${h} mm, ${square ? "cuadrada" : state.canto ? "de canto" : "tumbada"}; girar`} onPress={() => onChange({ mat: state.mat, sec: state.sec, canto: !state.canto })}>
        <rect x={24} y={206} width={96} height={90} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
        <SectionIcon x={72} y={244} b={b} h={h} scale={1.2} fill={mat.fill} />
        <text x={72} y={290} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent}>
          {square ? "cuadrada" : state.canto ? "de canto; girar" : "tumbada; girar"}
        </text>
      </Press>
      {/* simulación en vivo */}
      <Caption x={136} y={222} text="Simulación" />
      <rect x={136} y={230} width={barW} height={14} rx={3} fill="#ffffff" stroke={TPAL.panelBorder} />
      <rect x={136} y={230} width={bx(sim)} height={14} rx={3} fill={TPAL.blueprint} fillOpacity={0.75} />
      <line x1={q(136 + bx(LOAD))} x2={q(136 + bx(LOAD))} y1={226} y2={248} stroke={TPAL.ink} strokeDasharray="3 2" />
      <text x={136} y={262} fontSize={10.5} fontWeight={700} fill={TPAL.blueprint}>
        {`modelo: ${sim} N`}
      </text>
      <text x={136} y={282} fontSize={10.5} fontWeight={700} fill={tested ? (broke ? TPAL.warn : TPAL.ok) : TPAL.muted}>
        {tested ? `ensayo: ${real} N` : "ensayo: sin hacer"}
      </text>

      <Caption x={316} y={40} text="Material" />
      {MATERIALS.map((m, k) => (
        <TrayCard key={m.name} x={316} y={46 + k * 32} w={142} h={28} title={m.name} sub={`${m.sigma} MPa; ${m.rho} kg/m³`} swatch={m.fill} active={state.mat === k} label={`material: ${m.name}`} onPress={() => onChange({ mat: k, sec: state.sec, canto: state.canto })} />
      ))}
      <Caption x={316} y={154} text="Listón" />
      {SECTIONS.map(([s, l], k) => (
        <TrayCard key={k} x={316} y={160 + k * 30} w={142} h={26} title={`${s} × ${l} mm`} swatch={mat.fill} active={state.sec === k} label={`listón: ${s} × ${l} mm`} onPress={() => onChange({ mat: state.mat, sec: k, canto: state.canto })} />
      ))}
      <SpecRow x={316} y={256} w={142} label={`≥ ${LOAD} N`} value={tested ? `${real} N` : "—"} status={tested ? (broke ? "fail" : "ok") : "pending"} />
      <SpecRow x={316} y={282} w={142} label={`≤ ${MAX_MASS} g`} value={`${mass} g`} status={mass <= MAX_MASS ? "ok" : "fail"} />
    </svg>
  );
}

export default function L02Simulacion() {
  const [state, setState] = useNotebookState("tec3-02", INITIAL, validate);
  const result = state.checked ? checkBeam(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Probar antes de construir",
      beats: 3,
      tutor: {
        say: ["Simular es probar el diseño en el ordenador antes de gastar material."],
        doubts: [{ id: "sim", label: "¿Y si la simulación dice que funciona?", message: "Entonces vale la pena construir el prototipo. La simulación descarta ideas; el prototipo confirma la buena." }],
      },
    },
    {
      title: "Qué se puede simular",
      beats: 3,
      tutor: { say: ["Hay simuladores para encajes de piezas, estructuras, circuitos y procesos de fabricación."] },
    },
    {
      title: "De canto aguanta más",
      beats: 2,
      tutor: {
        say: ["En la fórmula, el canto h va al cuadrado: el doble de canto aguanta cuatro veces más."],
        doubts: [{ id: "b", label: "¿Y el ancho b?", message: "Va sin elevar: el doble de ancho aguanta el doble." }],
      },
    },
    {
      title: "Un modelo simplifica la realidad",
      beats: 2,
      tutor: {
        say: ["El modelo supone un material perfecto. La madera real tiene nudos y vetas, y aguanta menos."],
        doubts: [{ id: "margen", label: "¿Entonces no me fío del modelo?", message: "Te fías para comparar y descartar. Para decidir, deja margen y valida con un ensayo real." }],
      },
    },
    {
      title: "Simula y ensaya una balda",
      done: solved,
      tutor: {
        say: ["El simulador se actualiza al cambiar la pieza. Ensayar rompe un listón real."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba el listón de 10 × 40 de canto: es ligero, y su canto alto aguanta mucho. Busca en el simulador una carga bastante por encima de 1000 N." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-02" title="Simulación digital de soluciones" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; simular">Probar antes de construir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Simular</strong> es probar un diseño en el ordenador antes de fabricarlo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la simulación encuentra un fallo, se corrige el diseño CAD y se vuelve a simular. No se gasta material ni tiempo de taller.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Solo la idea que pasa la simulación llega al prototipo, que confirma si el modelo acertó.</p>
                  </Reveal>
                </div>
                <div>
                  <FlowScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; herramientas">Qué se puede simular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En <strong>CAD 3D</strong>, el programa avisa si dos piezas se pisan antes de imprimirlas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un <strong>cálculo de estructuras</strong> colorea dónde trabaja más el material y lo compara con lo que aguanta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un <strong>circuito virtual</strong> calcula corrientes y tensiones sin quemar ningún componente.</p>
                  </Reveal>
                </div>
                <div>
                  <KindsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el modelo de una viga">De canto aguanta más</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El simulador de vigas calcula la carga que aguanta un listón apoyado en sus extremos, con el peso en el centro:</p>
                    <Formula tex={String.raw`F = \dfrac{2\,\sigma\, b\, h^2}{3\,L}`} />
                    <p className="nb-caption">σ es la resistencia del material; b, el ancho; h, el canto; y L, la distancia entre apoyos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El mismo listón, puesto de canto, tiene cuatro veces más h²: aguanta cuatro veces más sin añadir material.</p>
                  </Reveal>
                </div>
                <div>
                  <ModelScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; validar">Un modelo simplifica la realidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El modelo trata la madera como un material perfecto y uniforme.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el ensayo, cada pieza real aguanta algo menos. La haya de 20 × 20 pasaba en el modelo y se rompe antes de 1000 N.</p>
                    <Note tone="blue">El modelo sirve para comparar y descartar. Al decidir, deja margen y valida con un prototipo.</Note>
                  </Reveal>
                </div>
                <div>
                  <RealityScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; simular y ensayar">Simula y ensaya una balda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La balda debe aguantar {LOAD} N en el centro en el ensayo real, con un listón de {MAX_MASS} g como máximo.</p>
                <p className="nb-caption">Elige material y listón, y pulsa la sección para girarla. El simulador responde al momento; Ensayar carga un listón real.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton label="Ensayar" onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <BeamScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

