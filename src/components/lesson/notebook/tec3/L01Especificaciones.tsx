"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { Caption, Press, SpecRow, TrayCard, type SpecStatus } from "./piezas";

/** Tecnología 3.º ESO · 01 Desarrollo de proyectos · 1. Especificaciones técnicas. */

export const BASES = [
  { name: "Base estrecha de pino", width: 80, mass: 120, steel: false },
  { name: "Base ancha de pino", width: 160, mass: 240, steel: false },
  { name: "Base ancha de acero", width: 160, mass: 520, steel: true },
] as const;
export const TRAMOS = { p: { name: "pino", h: 60, mass: 60 }, a: { name: "aluminio", h: 40, mass: 30 } } as const;
export type Tramo = keyof typeof TRAMOS;

/** Medidas fijas del soporte: espesor de la base, cuna de apoyo, brazo y peso de la tablet. */
const BASE_H = 20;
const CUNA_H = 10;
const CUNA_MASS = 40;
const ARM = 100;
const TABLET_N = 6;
export const MAX_TRAMOS = 5;

export type Stand = { base: number; tramos: Tramo[] };

export const standHeight = (s: Stand) => BASE_H + s.tramos.reduce((t, k) => t + TRAMOS[k].h, 0) + CUNA_H;
export const standMass = (s: Stand) => BASES[s.base].mass + s.tramos.reduce((t, k) => t + TRAMOS[k].mass, 0) + CUNA_MASS;

/** Vuelca si el momento de la tablet respecto al borde delantero supera al del propio peso. */
export function tipsOver(s: Stand) {
  const half = BASES[s.base].width / 2;
  const weight = (standMass(s) * 9.8) / 1000;
  return TABLET_N * (ARM - half) > weight * half;
}

export function checkStand(s: Stand) {
  const h = standHeight(s);
  const m = standMass(s);
  if (tipsOver(s)) {
    return { ok: false, message: `Al apoyar la tablet de ${TABLET_N} N el soporte vuelca hacia delante: la base de ${BASES[s.base].width} mm es demasiado estrecha para un brazo de ${ARM} mm.` };
  }
  if (h < 180) return { ok: false, message: `El apoyo queda a ${h} mm y el pliego pide entre 180 y 220 mm: faltan ${180 - h} mm.` };
  if (h > 220) return { ok: false, message: `El apoyo queda a ${h} mm y el pliego pide entre 180 y 220 mm: sobran ${h - 220} mm.` };
  if (m > 500) return { ok: false, message: `No vuelca, pero pesa ${m} g y el límite es 500 g: sobran ${m - 500} g.` };
  return { ok: true, message: `Cumple el pliego: apoyo a ${h} mm (entre 180 y 220), ${m} g con un margen del ${Math.round((500 - m) / 5)} % y no vuelca con la tablet.` };
}

type State = Stand & { checked: boolean };
const INITIAL: State = { base: 0, tramos: ["p", "p"], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const tramos = Array.isArray(s.tramos) && s.tramos.length <= MAX_TRAMOS && s.tramos.every((t) => t === "p" || t === "a") ? (s.tramos as Tramo[]) : INITIAL.tramos;
  return { base: s.base === 0 || s.base === 1 || s.base === 2 ? s.base : INITIAL.base, tramos, checked: s.checked === true };
};

function SpecScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un requisito ambiguo se convierte en una especificación con magnitud, límite y unidad">
      <TecDefs id={id} />
      <rect x={150} y={44} width={180} height={34} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
      <text x={240} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.warn}>
        «Que sea ligero»
      </text>
      {["¿200 g?", "¿1 kg?", "¿menos que el anterior?"].map((t, k) => (
        <Badge key={t} x={[120, 222, 356][k]} y={98} text={t} tone="neutral" />
      ))}
      {beat >= 1 && (
        <g>
          <ForceArrow x1={240} y1={114} x2={240} y2={140} color={TPAL.accent} width={2} />
          {[
            { x: 130, w: 90, t: "masa", sub: "magnitud", c: TPAL.blueprint },
            { x: 226, w: 70, t: "≤ 500", sub: "límite", c: TPAL.accent },
            { x: 302, w: 48, t: "g", sub: "unidad", c: TPAL.ok },
          ].map((p) => (
            <g key={p.sub}>
              <rect x={p.x} y={148} width={p.w} height={36} rx={6} fill="#ffffff" stroke={p.c} strokeWidth={1.6} />
              <text x={p.x + p.w / 2} y={172} textAnchor="middle" fontSize={16} fontWeight={700} fill={p.c}>
                {p.t}
              </text>
              <text x={p.x + p.w / 2} y={200} textAnchor="middle" fontSize={10} fill={p.c}>
                {p.sub}
              </text>
            </g>
          ))}
        </g>
      )}
      {beat >= 2 && (
        <g>
          <rect x={150} y={236} width={110} height={10} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
          <rect x={160} y={246} width={90} height={34} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
          <rect x={174} y={254} width={62} height={18} rx={3} fill="#0f172a" />
          <text x={205} y={267} textAnchor="middle" fontSize={11} fontWeight={700} fill="#86efac">
            430 g
          </text>
          <rect x={178} y={214} width={54} height={22} rx={3} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
          <Badge x={350} y={258} text="430 g ≤ 500 g; cumple" tone="ok" w={150} />
        </g>
      )}
    </svg>
  );
}

const TIPOS = [
  { x: 24, y: 42, title: "Funcionales", line: "sostener una tablet", tag: "obligatorio", at: 0 },
  { x: 268, y: 42, title: "Técnicos y de seguridad", line: "altura 180–220 mm; sin aristas", tag: "obligatorio", at: 0 },
  { x: 24, y: 214, title: "Económicos y de plazo", line: "coste ≤ 6 €; entrega en 3 semanas", tag: "obligatorio", at: 1 },
  { x: 268, y: 214, title: "Ambientales y de uso", line: "madera reciclable; color a elegir", tag: "deseable", at: 1 },
] as const;

function TiposScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro tipos de requisitos alrededor de un soporte de tablet">
      <TecDefs id={id} />
      {/* soporte en el centro */}
      <g transform="translate(-18 12)">
      <rect x={196} y={182} width={88} height={12} rx={2} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
      <rect x={234} y={118} width={12} height={64} fill={TPAL.woodLight} stroke={TPAL.woodStroke} />
      <rect x={234} y={112} width={58} height={6} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
      <rect x={286} y={102} width={6} height={10} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />
      <rect x={262} y={74} width={8} height={40} rx={2} transform="rotate(18 266 94)" fill="#334155" stroke={TPAL.ink} />
      </g>
      {TIPOS.map((t) =>
        beat >= t.at ? (
          <g key={t.title}>
            <rect x={t.x} y={t.y} width={188} height={64} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
            <text x={t.x + 12} y={t.y + 22} fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
              {t.title}
            </text>
            <text x={t.x + 12} y={t.y + 42} fontSize={10.5} fill={TPAL.ink}>
              {t.line}
            </text>
            {beat >= 2 && <Badge x={t.x + 188 - 6} y={t.y + 64} text={t.tag} tone={t.tag === "deseable" ? "accent" : "ok"} anchor="end" />}
          </g>
        ) : null,
      )}
    </svg>
  );
}

function MargenScene({ beat }: { beat: number }) {
  const id = useTecId();
  const x0 = 60;
  const gx = (g: number) => q(x0 + (g / 600) * 360);
  const mx = (mm: number) => q(x0 + ((mm - 150) / 100) * 360);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Margen respecto a un límite y medida fuera de un rango">
      <TecDefs id={id} />
      <Caption x={x0} y={56} text="masa ≤ 500 g" />
      <rect x={x0} y={70} width={360} height={22} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} />
      <rect x={x0} y={70} width={gx(430) - x0} height={22} rx={4} fill={TPAL.ok} fillOpacity={0.8} />
      <line x1={gx(500)} x2={gx(500)} y1={62} y2={100} stroke={TPAL.warn} strokeWidth={2} />
      <text x={gx(500) + 6} y={60} fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        límite 500 g
      </text>
      <text x={gx(430) - 6} y={86} textAnchor="end" fontSize={11} fontWeight={700} fill="#ffffff">
        430 g
      </text>
      <DimLine x1={gx(430)} y1={92} x2={gx(500)} y2={92} label="70 g" offset={34} color={TPAL.ok} />
      <Badge x={240} y={160} text="margen = 70 / 500 = 0,14 = 14 %" tone="ok" w={230} />
      {beat >= 1 && (
        <g>
          <Caption x={x0} y={206} text="altura entre 180 y 220 mm" />
          <rect x={x0} y={220} width={360} height={22} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} />
          <rect x={mx(180)} y={220} width={mx(220) - mx(180)} height={22} fill={TPAL.okSoft} stroke={TPAL.ok} />
          {[150, 180, 220, 250].map((v) => (
            <text key={v} x={mx(v)} y={258} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
              {v}
            </text>
          ))}
          <line x1={mx(225)} x2={mx(225)} y1={214} y2={248} stroke={TPAL.warn} strokeWidth={2.4} />
          <Badge x={mx(225)} y={282} text="225 mm; 5 mm por encima" tone="warn" />
        </g>
      )}
    </svg>
  );
}

const S = 0.6;
const FLOOR = 250;

function StandScene({ state, onChange }: { state: State; onChange: (s: Stand) => void }) {
  const id = useTecId();
  const reduced = useReducedMotion();
  const base = BASES[state.base];
  const h = standHeight(state);
  const m = standMass(state);
  const ax = 116;
  const bw = q(base.width * S);
  const tested = state.checked;
  const tips = tipsOver(state);
  const heightOk = h >= 180 && h <= 220;
  const massOk = m <= 500;
  const topOf = (k: number) => FLOOR - BASE_H * S - state.tramos.slice(0, k + 1).reduce((t, tr) => t + TRAMOS[tr].h * S, 0);
  const blocks = state.tramos.map((t, k) => ({ t, k, y: q(topOf(k)), hh: q(TRAMOS[t].h * S) }));
  const cunaY = q(topOf(state.tramos.length - 1) - CUNA_H * S);
  const armX = q(ax + ARM * S);
  const pivotX = q(ax + bw / 2);
  const tilt = tested && tips ? 16 : 0;
  const tipStatus: SpecStatus = tested ? (tips ? "fail" : "ok") : "pending";
  const remove = (k: number) => onChange({ base: state.base, tramos: state.tramos.filter((_, j) => j !== k) });

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Soporte de tablet de ${h} mm y ${m} g sobre una balanza`}>
      <TecDefs id={id} />
      {/* balanza */}
      <rect x={34} y={FLOOR} width={188} height={8} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
      <rect x={54} y={FLOOR + 8} width={148} height={34} rx={5} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
      <rect x={92} y={FLOOR + 15} width={72} height={20} rx={3} fill="#0f172a" />
      <text x={128} y={FLOOR + 29} textAnchor="middle" fontSize={12} fontWeight={700} fill={massOk ? "#86efac" : "#fca5a5"}>
        {`${m} g`}
      </text>

      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: `${pivotX}px ${FLOOR}px`, transformBox: "view-box", transition: reduced ? "none" : "transform 0.6s ease-in" }}>
        <rect x={q(ax - bw / 2)} y={q(FLOOR - BASE_H * S)} width={bw} height={q(BASE_H * S)} rx={2} fill={base.steel ? `url(#${id}-steel-dark)` : `url(#${id}-wood)`} stroke={base.steel ? TPAL.steelStroke : TPAL.woodStroke} strokeWidth={1.2} />
        {blocks.map((b) => (
          <Press key={b.k} label={`quitar el tramo ${b.k + 1}, de ${TRAMOS[b.t].name}`} onPress={() => remove(b.k)}>
            <rect x={ax - 7} y={b.y} width={14} height={b.hh} fill={b.t === "p" ? TPAL.woodLight : `url(#${id}-steel)`} stroke={b.t === "p" ? TPAL.woodStroke : TPAL.steelStroke} strokeWidth={1.1} />
          </Press>
        ))}
        <rect x={ax - 7} y={cunaY} width={q(ARM * S + 7)} height={q(CUNA_H * S)} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.1} />
        <rect x={q(armX - 4)} y={q(cunaY - 8)} width={4} height={8} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1} />
        {tested && <rect x={q(armX - 14)} y={q(cunaY - 64)} width={9} height={66} rx={2} transform={`rotate(-14 ${q(armX - 10)} ${cunaY})`} fill="#334155" stroke={TPAL.ink} />}
      </g>
      {tested && !tips && <ForceArrow x1={q(armX - 30)} y1={q(cunaY - 96)} x2={q(armX - 30)} y2={q(cunaY - 70)} color={TPAL.warn} width={1.8} label="6 N" />}
      {!tested && <DimLine x1={q(ax - bw / 2 - 2)} y1={FLOOR} x2={q(ax - bw / 2 - 2)} y2={cunaY} label={`${h} mm`} offset={-14} color={heightOk ? TPAL.blueprint : TPAL.warn} />}

      <Caption x={262} y={40} text="Bandeja; pulsa para montar" />
      {BASES.map((b, k) => (
        <TrayCard key={b.name} x={262} y={46 + k * 32} w={196} h={28} title={b.name} sub={`${b.width} mm; ${b.mass} g`} swatch={b.steel ? TPAL.steelDark : TPAL.woodMid} active={state.base === k} label={`${b.name}; ${b.width} mm; ${b.mass} g`} onPress={() => onChange({ base: k, tramos: state.tramos })} />
      ))}
      {(["p", "a"] as const).map((t, k) => (
        <TrayCard key={t} x={262} y={148 + k * 32} w={196} h={28} title={`Tramo de ${TRAMOS[t].name}`} sub={`${TRAMOS[t].h} mm; ${TRAMOS[t].mass} g`} swatch={t === "p" ? TPAL.woodLight : TPAL.steelMid} label={`Tramo de ${TRAMOS[t].name}; añadir`} disabled={state.tramos.length >= MAX_TRAMOS} onPress={() => onChange({ base: state.base, tramos: [...state.tramos, t] })} />
      ))}
      <Caption x={262} y={226} text="Pliego de condiciones" />
      <SpecRow x={262} y={232} w={196} label="altura 180–220 mm" value={`${h} mm`} status={heightOk ? "ok" : "fail"} />
      <SpecRow x={262} y={258} w={196} label="masa ≤ 500 g" value={`${m} g`} status={massOk ? "ok" : "fail"} />
      <SpecRow x={262} y={284} w={196} label="no vuelca con 6 N" value={tested ? (tips ? "vuelca" : "estable") : "sin probar"} status={tipStatus} />
    </svg>
  );
}

export default function L01Especificaciones() {
  const [state, setState] = useNotebookState("tec3-01", INITIAL, validate);
  const result = state.checked ? checkStand(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De «ligero» a «masa ≤ 500 g»",
      beats: 3,
      tutor: {
        say: ["Una especificación técnica dice qué se mide, en qué unidad y cuál es el límite."],
        doubts: [{ id: "rango", label: "¿Siempre es un máximo?", message: "No: puede ser un mínimo (carga ≥ 40 N), un máximo (masa ≤ 500 g) o un rango (altura entre 180 y 220 mm)." }],
      },
    },
    {
      title: "Cuatro tipos de requisitos",
      beats: 3,
      tutor: {
        say: ["Los requisitos se agrupan según lo que piden: función, técnica, dinero y plazo, o ambiente y uso."],
        doubts: [{ id: "deseable", label: "¿Qué pasa si no cumplo uno deseable?", message: "El prototipo sigue siendo válido. Si falla uno obligatorio, no lo es." }],
      },
    },
    {
      title: "Margen y rango",
      beats: 2,
      tutor: {
        say: ["El margen dice cuánto te queda hasta el límite, en proporción al propio límite."],
        doubts: [{ id: "margen", label: "¿Para qué sirve el margen?", message: "Las piezas reales varían. Con margen, una pieza algo más pesada sigue cumpliendo." }],
      },
    },
    {
      title: "Monta un soporte que cumpla el pliego",
      done: solved,
      tutor: {
        say: ["Monta el soporte con piezas de la bandeja y pulsa Probar: se coloca la tablet."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira qué base aguanta la tablet sin volcar y después ajusta la altura con los tramos: los de aluminio pesan la mitad." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-01" title="Especificaciones técnicas" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; requisitos que se miden">De «ligero» a «masa ≤ 500 g»</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«Que sea ligero» es un requisito ambiguo: cada persona lo entiende de una forma y no hay manera de comprobarlo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una <strong>especificación técnica</strong> lo hace medible con tres partes: una magnitud, un límite y una unidad.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con la especificación, una balanza decide si el prototipo es válido. También sirve para comparar dos soluciones.</p>
                  </Reveal>
                </div>
                <div>
                  <SpecScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué se pide">Cuatro tipos de requisitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los <strong>funcionales</strong> dicen lo que debe hacer el objeto. Los <strong>técnicos y de seguridad</strong> fijan medidas, masa, tensión o normas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>económicos y de plazo</strong> limitan el coste y la fecha. Los <strong>ambientales y de uso</strong> piden materiales reciclables, accesibilidad o ergonomía.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada requisito es <strong>obligatorio</strong> (sin él el objeto no vale) o <strong>deseable</strong> (lo mejora).</p>
                  </Reveal>
                </div>
                <div>
                  <TiposScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; comprobar una medida">Margen y rango</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El prototipo pesa 430 g y el límite es 500 g. El margen es la distancia al límite dividida por el límite: 70 entre 500, un 14 %.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un rango hay dos límites. Una altura de 225 mm no cumple «entre 180 y 220 mm»: se pasa 5 mm del máximo.</p>
                    <Note tone="blue">Cumplir justo en el límite es arriesgado: deja algo de margen.</Note>
                  </Reveal>
                </div>
                <div>
                  <MargenScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; montar y probar">Monta un soporte que cumpla el pliego</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Monta un soporte de tablet que cumpla las tres condiciones del pliego.</p>
                <p className="nb-caption">Pulsa una base para cambiarla y un tramo de la bandeja para añadirlo. Pulsa un tramo del soporte para quitarlo. Con Probar se coloca la tablet.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton label="Probar" onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <StandScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
