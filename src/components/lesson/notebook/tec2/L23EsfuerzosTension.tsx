"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { hsub } from "../svg-sub";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 1. Esfuerzos y resistencia de una estructura. */

export const TIE_FORCE_N = 6000;
export const TIE_SECTIONS = [150, 300, 600] as const;
export const TIE_MATS = [
  { name: "madera", maxMPa: 12 },
  { name: "aluminio", maxMPa: 40 },
  { name: "acero", maxMPa: 60 },
] as const;

export const tieStress = (secIdx: number) => TIE_FORCE_N / TIE_SECTIONS[secIdx];
export const safetyFactor = (matIdx: number, secIdx: number) => Math.round((TIE_MATS[matIdx].maxMPa / tieStress(secIdx)) * 10) / 10;

export function checkTieRod(matIdx: number, secIdx: number) {
  const s = tieStress(secIdx);
  const cs = safetyFactor(matIdx, secIdx);
  if (s > 20) return { ok: false, message: `La tensión es ${num(s)} MPa (> 20 MPa): aumenta la sección para repartir los 6000 N.` };
  if (cs < 2) return { ok: false, message: `Con ${TIE_MATS[matIdx].name} el coeficiente de seguridad es ${num(cs)} (< 2): elige un material más resistente o mayor sección.` };
  return { ok: true, message: `Conseguido: tirante de ${TIE_MATS[matIdx].name} (${TIE_SECTIONS[secIdx]} mm²), σ = ${num(s)} MPa y CS = ${num(cs)}.` };
}

type State = { matIdx: number; secIdx: number; checked: boolean };
const INITIAL: State = { matIdx: 0, secIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    matIdx: inIdx(s.matIdx, TIE_MATS.length) ? (s.matIdx as number) : INITIAL.matIdx,
    secIdx: inIdx(s.secIdx, TIE_SECTIONS.length) ? (s.secIdx as number) : INITIAL.secIdx,
    checked: s.checked === true,
  };
};

function EffortsOverviewScene() {
  const id = useTecId();
  const list = [
    { name: "Tracción", ex: "cable de ascensor, tirante", color: TPAL.blueprint },
    { name: "Compresión", ex: "columna, pata de mesa", color: TPAL.warn },
    { name: "Flexión", ex: "estantería, viga de puente", color: TPAL.ok },
    { name: "Torsión", ex: "destornillador, eje de rueda", color: TPAL.accent },
    { name: "Cortadura", ex: "tijeras, remache", color: TPAL.copperMid },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cinco esfuerzos mecánicos principales">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Los cinco esfuerzos" />
      {list.map((e, k) => {
        const y = 46 + k * 52;
        return (
          <g key={e.name}>
            <rect x={26} y={y} width={428} height={42} rx={8} fill="#ffffff" stroke={e.color} strokeWidth={1.3} />
            <Badge x={96} y={y + 21} text={e.name} tone={k === 0 ? "blue" : k === 1 ? "warn" : k === 2 ? "ok" : "accent"} w={106} />
            <text x={166} y={y + 25} fontSize={11} fill={TPAL.ink}>
              {e.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function StressExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [doubled, setDoubled] = useState(false);
  const area = doubled ? 200 : 100;
  const sigma = 3000 / area;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto de duplicar la sección sobre la tensión mecánica">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="σ = F / A · F = 3000 N" />

      <rect x={36} y={56} width={408} height={184} rx={8} fill="#ffffff" stroke={doubled ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
      <ForceArrow x1={120} y1={134} x2={72} y2={134} color={TPAL.warn} width={2.4} />
      <ForceArrow x1={360} y1={134} x2={408} y2={134} color={TPAL.warn} width={2.4} />
      <rect x={124} y={doubled ? 104 : 119} width={232} height={doubled ? 60 : 30} rx={5} fill={doubled ? TPAL.okSoft : TPAL.blueprintSoft} stroke={doubled ? TPAL.ok : TPAL.blueprint} strokeWidth={1.8} />
      <text x={240} y={138} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        {`A = ${area} mm²`}
      </text>
      <Badge x={240} y={206} text={`σ = 3000 / ${area} = ${sigma} MPa`} tone={doubled ? "ok" : "blue"} w={224} />

      {beat >= 1 && (
        <ToggleChip x={140} y={262} w={200} h={28} label="Duplicar sección" active={doubled} color={TPAL.ok} ariaLabel="Duplicar sección" onClick={() => setDoubled((v) => !v)} />
      )}
    </svg>
  );
}

function SafetyFactorScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coeficiente de seguridad en ingeniería">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Coeficiente de seguridad (CS)" />

      <rect x={32} y={62} width={416} height={184} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <text x={240} y={108} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprintDark}>
        CS = Resistencia / Tensión trabajo
      </text>
      <text x={240} y={148} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        Si CS = 1 → está al límite de rotura
      </text>
      <text x={240} y={178} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
        Si CS ≥ 2 → margen seguro de trabajo ✓
      </text>
      <text x={240} y={214} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Cubre sobrecargas imprevistas y defectos del material
      </text>
    </svg>
  );
}

function TieRodChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mat = TIE_MATS[state.matIdx];
  const sec = TIE_SECTIONS[state.secIdx];
  const s = tieStress(state.secIdx);
  const cs = safetyFactor(state.matIdx, state.secIdx);
  const barH = q(18 + (sec / 600) * 34);
  const ok = s <= 20 && cs >= 2;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dimensionar un tirante de 6000 N con CS mayor o igual que 2">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tirante · F = 6000 N" />

      <Badge x={312} y={25} text={`σ = ${num(s)} MPa`} tone={s <= 20 ? "ok" : "warn"} w={96} />
      <Badge x={418} y={25} text={`CS = ${num(cs)}`} tone={cs >= 2 ? "ok" : "warn"} w={82} />

      <rect x={24} y={50} width={220} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <ForceArrow x1={62} y1={132} x2={34} y2={132} color={TPAL.warn} width={2.3} />
      <ForceArrow x1={206} y1={132} x2={234} y2={132} color={TPAL.warn} width={2.3} />
      <rect x={64} y={q(132 - barH / 2)} width={140} height={barH} rx={4} fill={ok ? TPAL.okSoft : TPAL.warnSoft} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={1.8} />
      <text x={134} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {`${sec} mm²`}
      </text>
      <text x={134} y={196} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        {mat.name}
      </text>

      <rect x={256} y={50} width={200} height={164} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={270} y={76} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        COMPROBACIÓN
      </text>
      <text x={270} y={106} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`σ = 6000 / ${sec} = ${num(s)} MPa`)}
      </text>
      <text x={270} y={134} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`Máx. ${mat.name}: ${mat.maxMPa} MPa`)}
      </text>
      <text x={270} y={168} fontSize={14} fontWeight={700} fill={cs >= 2 ? TPAL.ok : TPAL.warn}>
        {`CS = ${num(cs)}`}
      </text>
      <text x={270} y={194} fontSize={9.5} fill={TPAL.muted}>
        objetivo: σ ≤ 20 MPa y CS ≥ 2
      </text>

      <SvgButton x={32} y={232} w={198} h={30} label={`material: ${mat.name}`} aria={`material: ${mat.name}`} onPress={() => onSet({ matIdx: (state.matIdx + 1) % TIE_MATS.length })} color={cs >= 2 ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={250} y={232} w={198} h={30} label={`sección: ${sec} mm²`} aria={`sección: ${sec} mm²`} onPress={() => onSet({ secIdx: (state.secIdx + 1) % TIE_SECTIONS.length })} color={s <= 20 ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Hay varias soluciones válidas (aluminio o acero)" tone="blue" w={322} />
    </svg>
  );
}

export default function L23EsfuerzosTension() {
  const [state, setState] = useNotebookState("tec2-23", INITIAL, validate);
  const result = state.checked ? checkTieRod(state.matIdx, state.secIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Los cinco esfuerzos",
      beats: 1,
      tutor: {
        say: ["Tracción estira, compresión aplasta, flexión curva, torsión retuerce y cortadura cizalla."],
        doubts: [{ id: "ej", label: "¿Qué esfuerzo sufre una estantería?", message: "Flexión: la carga curva el balda entre sus apoyos." }],
      },
    },
    {
      title: "Tensión y sección",
      beats: 2,
      tutor: {
        say: ["Al duplicar el área de la sección manteniendo la fuerza, la tensión baja a la mitad."],
        doubts: [{ id: "mpa", label: "¿Qué unidad es MPa?", message: "1 MPa = 1 N/mm²." }],
      },
    },
    {
      title: "Coeficiente de seguridad",
      beats: 1,
      tutor: {
        say: ["No diseñamos al límite de rotura: dividimos la resistencia entre la tensión de trabajo."],
        doubts: [{ id: "min", label: "¿Por qué mayor que 1?", message: "Para absorber sobrecargas inesperadas o pequeñas imperfecciones del material." }],
      },
    },
    {
      title: "Dimensiona el tirante de 6000 N",
      done: solved,
      tutor: {
        say: ["Consigue σ ≤ 20 MPa y coeficiente de seguridad CS ≥ 2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con 300 mm² sale σ = 20 MPa (valen aluminio y acero). Con 600 mm² sale σ = 10 MPa." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-23" title="Esfuerzos y resistencia de una estructura" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo trabajan las barras">Los cinco esfuerzos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Las cargas sobre una estructura generan esfuerzos de tracción, compresión, flexión, torsión y cortadura.</p>
                </div>
                <div>
                  <EffortsOverviewScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; σ = F / A">Tensión y sección</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tensión mide la fuerza repartida por cada milímetro cuadrado de sección.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Duplicar sección» para ver cómo cae la tensión a la mitad.</p>
                  </Reveal>
                </div>
                <div>
                  <StressExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; margen frente al fallo">Coeficiente de seguridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El coeficiente de seguridad compara lo que aguanta el material con la tensión que soporta realmente.</p>
                  <Note tone="blue">En ingeniería siempre se busca un CS bastante mayor que 1.</Note>
                </div>
                <div>
                  <SafetyFactorScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dimensiona el tirante de 6000 N</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este tirante soporta 6000 N. Elige material y sección para que σ ≤ 20 MPa y el coeficiente de seguridad sea al menos 2.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TieRodChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
