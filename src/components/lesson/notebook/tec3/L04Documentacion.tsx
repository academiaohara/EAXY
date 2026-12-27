"use client";

import { Feedback } from "../derivadas-1bach/shared";
import { Agarre } from "../interactivos/Agarre";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { Caption } from "./piezas";

/** Tecnología 3.º ESO · 01 Desarrollo de proyectos · 4. Documentación técnica. */

export const BOARD = 600;
export const SCALE = 5;
/** Cotas del plano (mm en el papel): largo y alto del marco. */
export const PLAN = { long: 36, short: 24 } as const;
export const NEED = [PLAN.long * SCALE, PLAN.long * SCALE, PLAN.short * SCALE, PLAN.short * SCALE];
const SNAP = 10;

/** Trozos del listón entre los tres cortes. */
export const pieces = (cuts: number[]) => {
  const c = [...cuts].sort((a, b) => a - b);
  return [c[0], c[1] - c[0], c[2] - c[1], BOARD - c[2]];
};

/** Montaje a tope: las dos piezas largas arriba y abajo; las dos cortas, a los lados. */
export function assemble(cuts: number[]) {
  const [top, bottom, left, right] = [...pieces(cuts)].sort((a, b) => b - a);
  return { top, bottom, left, right, closes: top === bottom && left === right };
}

export function checkCuts(cuts: number[]) {
  const ps = pieces(cuts);
  const f = assemble(cuts);
  const hint = `El plano está a escala 1:${SCALE}: cada milímetro del papel son ${SCALE} mm reales.`;
  if (!f.closes) return { ok: false, message: `Has cortado piezas de ${ps.join(", ")} mm. Los lados opuestos no miden igual (${f.top} y ${f.bottom}; ${f.left} y ${f.right}) y el marco no cierra. ${hint}` };
  if (f.top !== NEED[0] || f.left !== NEED[2]) return { ok: false, message: `El marco cierra, pero con listones de ${f.top} y ${f.left} mm, y el plano pide ${NEED[0]} y ${NEED[2]} mm. ${hint}` };
  return { ok: true, message: `El marco cierra y coincide con el plano: dos piezas de ${NEED[0]} mm y dos de ${NEED[2]} mm, las cotas ${PLAN.long} y ${PLAN.short} multiplicadas por ${SCALE}.` };
}

type State = { cuts: number[]; checked: boolean };
const INITIAL: State = { cuts: [150, 300, 450], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = s.cuts;
  const ok = Array.isArray(c) && c.length === 3 && c.every((v) => Number.isInteger(v) && v % SNAP === 0) && c[0] >= SNAP && c[0] < c[1] && c[1] < c[2] && c[2] <= BOARD - SNAP;
  return { cuts: ok ? (c as number[]) : INITIAL.cuts, checked: s.checked === true };
};

const DOCS = [
  { t: "Memoria", s: "problema; requisitos; decisión; conclusiones", at: 0 },
  { t: "Planos", s: "vistas; cotas; escala", at: 1 },
  { t: "Hoja de costes", s: "materiales; cantidades; precios", at: 1 },
  { t: "Manual", s: "uso; montaje; ensayos", at: 2 },
];

function DossierScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Documentos de un proyecto técnico">
      <TecDefs id={id} />
      {DOCS.map((d, k) =>
        beat >= d.at ? (
          <g key={d.t} filter={`url(#${id}-shadow)`}>
            <path d={`M${40 + k * 104},60 h76 l16,16 v150 h-92 Z`} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
            <path d={`M${116 + k * 104},60 v16 h16`} fill="none" stroke={TPAL.blueprint} />
            <text x={86 + k * 104} y={104} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
              {d.t}
            </text>
            {d.s.split("; ").map((line, j) => (
              <text key={line} x={86 + k * 104} y={130 + j * 16} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                {line}
              </text>
            ))}
            {[0, 1, 2].map((j) => (
              <line key={j} x1={52 + k * 104} x2={120 + k * 104} y1={188 + j * 10} y2={188 + j * 10} stroke={TPAL.panelBorder} />
            ))}
          </g>
        ) : null,
      )}
      {beat >= 2 && <Badge x={240} y={270} text="otra persona puede entenderlo, repetirlo y mejorarlo" tone="ok" />}
    </svg>
  );
}

const SECTIONS = ["Problema", "Requisitos", "Soluciones estudiadas", "Decisión", "Proceso de fabricación", "Pruebas", "Conclusiones y mejoras"];

function MemoriaScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Apartados de la memoria en orden">
      <TecDefs id={id} />
      <line x1={70} x2={70} y1={56} y2={282} stroke={TPAL.blueprint} strokeWidth={2} />
      {SECTIONS.map((s, k) => {
        const y = 60 + k * 36;
        const on = beat >= 1 && (k === 2 || k === 5);
        return (
          <g key={s}>
            <circle cx={70} cy={y} r={11} fill={on ? TPAL.accent : "#ffffff"} stroke={on ? TPAL.accent : TPAL.blueprint} strokeWidth={1.6} />
            <text x={70} y={y + 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={on ? "#ffffff" : TPAL.blueprintDark}>
              {k + 1}
            </text>
            <text x={92} y={y + 4} fontSize={12} fontWeight={on ? 700 : 500} fill={TPAL.ink}>
              {s}
            </text>
          </g>
        );
      })}
      {beat >= 1 && (
        <g>
          <Badge x={440} y={132} text="también las ideas descartadas" tone="accent" anchor="end" />
          <Badge x={440} y={240} text="también los fallos" tone="accent" anchor="end" />
        </g>
      )}
    </svg>
  );
}

function ScaleScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medida en el plano a escala y medida real de la pieza">
      <TecDefs id={id} />
      <rect x={40} y={52} width={140} height={96} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} />
      <Caption x={50} y={68} text="Plano; escala 1:5" />
      <rect x={70} y={96} width={72} height={14} fill="none" stroke={TPAL.ink} strokeWidth={1.4} />
      <DimLine x1={70} y1={96} x2={142} y2={96} label="36" offset={-14} color={TPAL.blueprint} />
      <ForceArrow x1={186} y1={100} x2={226} y2={100} color={TPAL.accent} width={2} label="× 5" />
      <rect x={234} y={92} width={216} height={18} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
      <DimLine x1={234} y1={110} x2={450} y2={110} label="180 mm reales" offset={16} color={TPAL.ok} />
      <Badge x={240} y={168} text="real = plano × 5" tone="accent" />
      {beat >= 1 && (
        <g>
          <rect x={30} y={206} width={290} height={16} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
          <DimLine x1={30} y1={222} x2={320} y2={222} label="450 mm reales" offset={16} color={TPAL.ok} />
          <ForceArrow x1={326} y1={214} x2={366} y2={214} color={TPAL.accent} width={2} label="÷ 10" />
          <rect x={374} y={208} width={45} height={12} fill="none" stroke={TPAL.ink} strokeWidth={1.4} />
          <DimLine x1={374} y1={208} x2={419} y2={208} label="45" offset={-14} color={TPAL.blueprint} />
          <text x={396} y={240} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            plano a 1:10
          </text>
        </g>
      )}
    </svg>
  );
}

const VERSIONS = [
  { v: "v1", d: "03-10", c: "primer diseño" },
  { v: "v2", d: "10-10", c: "brazo más corto; volcaba" },
  { v: "v3", d: "17-10", c: "base de 160 mm; prueba superada" },
];

function VersionScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres versiones de un diseño con fecha y cambios">
      <TecDefs id={id} />
      {VERSIONS.map((v, k) => (
        <g key={v.v}>
          <rect x={40} y={52 + k * 52} width={300} height={40} rx={6} fill="#ffffff" stroke={k === 2 ? TPAL.ok : TPAL.blueprint} />
          <text x={56} y={77 + k * 52} fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
            {`soporte_${v.v}`}
          </text>
          <text x={150} y={70 + k * 52} fontSize={9.5} fill={TPAL.muted}>
            {v.d}
          </text>
          <text x={150} y={84 + k * 52} fontSize={10.5} fill={TPAL.ink}>
            {v.c}
          </text>
        </g>
      ))}
      {beat >= 1 && (
        <g>
          <rect x={360} y={70} width={90} height={60} rx={20} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.4} />
          <text x={405} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.water}>
            copia
          </text>
          <ForceArrow x1={342} y1={150} x2={384} y2={134} color={TPAL.water} width={1.6} />
          <rect x={40} y={226} width={410} height={50} rx={6} fill={TPAL.accentSoft} stroke={TPAL.accent} />
          <text x={56} y={248} fontSize={11} fontWeight={700} fill={TPAL.accent}>
            Fuentes y licencias
          </text>
          <text x={56} y={266} fontSize={10.5} fill={TPAL.ink}>
            la cuna de la v2 sale de un repositorio con licencia CC BY
          </text>
        </g>
      )}
    </svg>
  );
}

const L0 = 30;
const PXMM = 0.7;
const BY = 246;
const lx = (mm: number) => q(L0 + mm * PXMM);

function CutScene({ state, onChange }: { state: State; onChange: (cuts: number[]) => void }) {
  const id = useTecId();
  const ps = pieces(state.cuts);
  const tested = state.checked;
  const setCut = (i: number, mm: number) => {
    const lo = i === 0 ? SNAP : state.cuts[i - 1] + SNAP;
    const hi = i === 2 ? BOARD - SNAP : state.cuts[i + 1] - SNAP;
    const v = Math.max(lo, Math.min(hi, Math.round(mm / SNAP) * SNAP));
    if (v !== state.cuts[i]) onChange(state.cuts.map((c, j) => (j === i ? v : c)));
  };
  const f = assemble(state.cuts);
  const k = Math.min(0.45, 150 / Math.max(f.top, NEED[0]), 76 / Math.max(f.left, NEED[2]));
  const fx = 300;
  const fy = 56;
  const ok = checkCuts(state.cuts).ok;
  const T = 8;
  const st = ok ? TPAL.ok : TPAL.warn;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Listón de ${BOARD} mm con cortes en ${state.cuts.join(", ")} mm`}>
      <TecDefs id={id} />
      {/* plano */}
      <rect x={20} y={18} width={240} height={150} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} />
      <Caption x={30} y={34} text="Plano del marco" />
      <rect x={184} y={22} width={70} height={18} fill="#ffffff" stroke={TPAL.ink} strokeWidth={0.8} />
      <text x={219} y={35} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`ESCALA 1:${SCALE}`}
      </text>
      {[
        [60, 66, 115, 8],
        [60, 151, 115, 8],
        [60, 74, 8, 77],
        [167, 74, 8, 77],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.3} />
      ))}
      <DimLine x1={60} y1={66} x2={175} y2={66} label={`${PLAN.long}`} offset={-10} color={TPAL.blueprint} />
      <DimLine x1={60} y1={74} x2={60} y2={151} label={`${PLAN.short}`} offset={18} color={TPAL.blueprint} />
      <text x={250} y={140} textAnchor="end" fontSize={9.5} fill={TPAL.muted}>
        4 listones a tope
      </text>

      {/* montaje */}
      <rect x={272} y={18} width={190} height={150} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} />
      <Caption x={282} y={34} text={tested ? "Montaje; plano a trazos" : "Montaje; pulsa Montar"} />
      {tested ? (
        <g>
          <rect x={fx - 2} y={fy - 2} width={q(NEED[0] * k + 4)} height={q(NEED[2] * k + 2 * T + 4)} fill="none" stroke={TPAL.ok} strokeDasharray="4 3" />
          <rect x={fx} y={fy} width={q(f.top * k)} height={T} fill={`url(#${id}-wood)`} stroke={st} />
          <rect x={fx} y={q(fy + T + f.left * k)} width={q(f.bottom * k)} height={T} fill={`url(#${id}-wood)`} stroke={st} />
          <rect x={fx} y={fy + T} width={T} height={q(f.left * k)} fill={`url(#${id}-wood)`} stroke={st} />
          <rect x={q(fx + f.top * k - T)} y={fy + T} width={T} height={q(f.right * k)} fill={`url(#${id}-wood)`} stroke={st} />
          <Badge x={367} y={154} text={ok ? "coincide con el plano" : f.closes ? "cierra; no es el del plano" : "huecos en las esquinas"} tone={ok ? "ok" : "warn"} />
        </g>
      ) : (
        <text x={367} y={100} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
          aquí se montan las 4 piezas
        </text>
      )}

      {/* listón real con regla */}
      <Caption x={L0} y={188} text={`Listón real de ${BOARD} mm; arrastra las 3 sierras`} />
      <rect x={L0} y={BY} width={q(BOARD * PXMM)} height={22} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} />
      {Array.from({ length: BOARD / 10 + 1 }, (_, i) => {
        const mm = i * 10;
        const big = mm % 100 === 0;
        return <line key={mm} x1={lx(mm)} x2={lx(mm)} y1={BY + 22} y2={BY + (big ? 34 : mm % 50 === 0 ? 30 : 27)} stroke={TPAL.ink} strokeWidth={big ? 1.1 : 0.7} />;
      })}
      {Array.from({ length: BOARD / 100 + 1 }, (_, i) => (
        <text key={i} x={lx(i * 100)} y={BY + 46} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
          {i * 100}
        </text>
      ))}
      {ps.map((p, i) => {
        const a = i === 0 ? 0 : [...state.cuts].sort((x, y) => x - y)[i - 1];
        return (
          <text key={i} x={lx(a + p / 2)} y={BY + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.woodStroke} pointerEvents="none">
            {p}
          </text>
        );
      })}
      {state.cuts.map((c, i) => (
        <Agarre key={i} x={lx(c)} y={BY} label={`corte ${i + 1}: ${c} mm`} onMove={(x) => setCut(i, (x - L0) / PXMM)} onStep={(d) => setCut(i, c + d * SNAP)}>
          <line x1={0} x2={0} y1={-18} y2={22} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="4 2" />
          <path d="M-9,-30 h18 l-4,12 h-10 Z" fill={TPAL.warn} />
          <text x={0} y={-34} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
            {c}
          </text>
        </Agarre>
      ))}
    </svg>
  );
}

export default function L04Documentacion() {
  const [state, setState] = useNotebookState("tec3-04", INITIAL, validate);
  const result = state.checked ? checkCuts(state.cuts) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué documentos lleva un proyecto",
      beats: 3,
      tutor: { say: ["La documentación permite que otra persona entienda el proyecto, lo repita o lo mejore."] },
    },
    {
      title: "La memoria, en orden",
      beats: 2,
      tutor: {
        say: ["La memoria cuenta el proyecto de principio a fin, en el orden en que se hizo."],
        doubts: [{ id: "fallos", label: "¿Por qué contar los fallos?", message: "Porque explican las decisiones. Quien repita el proyecto no volverá a cometerlos." }],
      },
    },
    {
      title: "Planos a escala",
      beats: 2,
      tutor: {
        say: ["En la escala 1:5, un milímetro del plano son cinco milímetros reales."],
        doubts: [{ id: "cotas", label: "¿Las cotas son del papel o reales?", message: "En un plano normalizado, las cotas son medidas reales. En este tema, las cotas se toman del papel para practicar la escala." }],
      },
    },
    {
      title: "Versiones y fuentes",
      beats: 2,
      tutor: { say: ["Guarda cada versión con fecha y anota qué cambió y por qué."] },
    },
    {
      title: "Corta las piezas siguiendo el plano",
      done: solved,
      tutor: {
        say: ["Arrastra las tres sierras sobre el listón y pulsa Montar para unir las cuatro piezas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Multiplica las medidas del plano por 5. El orden de las piezas en el listón da igual." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec3-04" title="Documentación técnica" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; documentar">Qué documentos lleva un proyecto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>memoria</strong> explica el problema, los requisitos, la decisión tomada y las conclusiones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>planos</strong> dan las vistas acotadas para fabricar. La <strong>hoja de costes</strong> lista materiales, cantidades y precios.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>manual</strong> explica el uso y el montaje, y el <strong>registro de pruebas</strong> guarda los ensayos.</p>
                  </Reveal>
                </div>
                <div>
                  <DossierScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la memoria">La memoria, en orden</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La memoria sigue el orden del proyecto: del problema a las conclusiones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Incluye las soluciones descartadas y las pruebas que fallaron: explican por qué se eligió la solución final.</p>
                  </Reveal>
                </div>
                <div>
                  <MemoriaScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; escalas">Planos a escala</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un plano a escala 1:5, la medida real es la del plano multiplicada por 5: 36 mm en el papel son 180 mm.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para dibujar, se divide: una pieza de 450 mm mide 45 mm en un plano a 1:10.</p>
                    <Note tone="blue">Mide siempre en el plano y convierte antes de marcar la madera.</Note>
                  </Reveal>
                </div>
                <div>
                  <ScaleScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; control de versiones">Versiones y fuentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada versión del diseño se guarda con un nombre claro (v1, v2…), su fecha y qué cambió y por qué.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Guarda copias en la nube del centro o en un repositorio, y cita las fuentes y las licencias de lo que reutilizas.</p>
                  </Reveal>
                </div>
                <div>
                  <VersionScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; leer el plano y cortar">Corta las piezas siguiendo el plano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Corta el listón de {BOARD} mm en las cuatro piezas del marco del plano.</p>
                <p className="nb-caption">Arrastra las sierras (o usa las flechas). Las marcas avanzan de 10 en 10 mm; no se cuenta el grosor del corte.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton label="Montar" onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CutScene state={state} onChange={(cuts) => setState({ cuts, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
