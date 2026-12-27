"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { hsub } from "../svg-sub";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 6. Modelado 3D y representación digital de piezas. */

export const PART_MATERIALS = [
  { name: "acero", density: 7.85, color: "#64748b" },
  { name: "aluminio", density: 2.7, color: "#94a3b8" },
  { name: "PLA", density: 1.24, color: "#3b82f6" },
] as const;

export const CAVITIES = [
  { name: "macizo", cutCm3: 0 },
  { name: "taladro ciego", cutCm3: 4 },
  { name: "taladro pasante", cutCm3: 8 },
] as const;

export const BASE_VOL_CM3 = 24; // 40 × 30 × 20 mm
export const partVolume = (cavityIdx: number) => BASE_VOL_CM3 - CAVITIES[cavityIdx].cutCm3;
export const partMass = (matIdx: number, cavityIdx: number) =>
  Math.round(partVolume(cavityIdx) * PART_MATERIALS[matIdx].density * 10) / 10;

export function checkPart3d(matIdx: number, cavityIdx: number, rounded: boolean) {
  const mat = PART_MATERIALS[matIdx];
  const m = partMass(matIdx, cavityIdx);
  if (mat.name !== "aluminio") {
    return {
      ok: false,
      message: mat.name === "PLA" ? "El encargo exige una pieza metálica; el PLA es plástico." : `Con acero pesa ${num(m)} g y supera el límite de 50 g.`,
    };
  }
  if (m > 50) return { ok: false, message: `Aún pesa ${num(m)} g (límite 50 g): quita material con el taladro pasante.` };
  if (!rounded) return { ok: false, message: "Falta suavizar las aristas vivas con redondeo antes de fabricar." };
  return { ok: true, message: `Conseguido: aluminio con taladro pasante (${partVolume(cavityIdx)} cm³, ${num(m)} g) y aristas redondeadas.` };
}

type State = { matIdx: number; cavityIdx: number; rounded: boolean; checked: boolean };
const INITIAL: State = { matIdx: 0, cavityIdx: 0, rounded: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    matIdx: inIdx(s.matIdx, PART_MATERIALS.length) ? (s.matIdx as number) : INITIAL.matIdx,
    cavityIdx: inIdx(s.cavityIdx, CAVITIES.length) ? (s.cavityIdx as number) : INITIAL.cavityIdx,
    rounded: s.rounded === true,
    checked: s.checked === true,
  };
};

function WorkflowScene() {
  const id = useTecId();
  const steps = [
    { name: "1. Croquis 2D", desc: "perfil plano acotado", color: TPAL.blueprint },
    { name: "2. Extrusión", desc: "da altura al perfil", color: TPAL.accent },
    { name: "3. Operaciones", desc: "taladros y redondeos", color: TPAL.warn },
    { name: "4. Material", desc: "volumen × densidad", color: TPAL.ok },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo de modelado 3D en cuatro pasos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Del croquis a la pieza 3D" />
      {steps.map((s, k) => {
        const x = k % 2 === 0 ? 28 : 250;
        const y = k < 2 ? 56 : 176;
        return (
          <g key={s.name}>
            <rect x={x} y={y} width={202} height={96} rx={8} fill="#ffffff" stroke={s.color} strokeWidth={1.4} />
            <Badge x={q(x + 101)} y={y + 24} text={s.name} tone={k === 0 ? "blue" : k === 1 ? "accent" : k === 2 ? "warn" : "ok"} w={132} />
            <text x={q(x + 101)} y={y + 62} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.ink}>
              {s.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HoleOpsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [through, setThrough] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre taladro ciego y taladro pasante">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Corte en sección · taladros" />

      <rect x={64} y={58} width={352} height={176} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      {/* Bloque en corte */}
      <rect x={144} y={96} width={192} height={100} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {/* Agujero */}
      <rect x={212} y={96} width={56} height={through ? 100 : 52} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.6} />
      <line x1={240} x2={240} y1={78} y2={214} stroke={TPAL.ok} strokeWidth={1.2} strokeDasharray="6 3 2 3" />

      <Badge x={240} y={216} text={through ? "pasante: atraviesa (−8 cm³)" : "ciego: no llega al fondo (−4 cm³)"} tone={through ? "ok" : "blue"} w={218} />

      {beat >= 1 && (
        <ToggleChip
          x={134}
          y={258}
          w={212}
          h={28}
          label="Alternar pasante / ciego"
          active={through}
          color={TPAL.ok}
          ariaLabel="Alternar pasante / ciego"
          onClick={() => setThrough((v) => !v)}
        />
      )}
    </svg>
  );
}

function MassFormulaScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo de volumen y masa de un bloque de aluminio">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Volumen y masa · m = V · ρ" />

      <IsoBlock x={68} y={120} w={104} h={58} dx={22} dy={-16} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#93c5fd" stroke={TPAL.blueprint} />
      <text x={120} y={208} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        40 × 30 × 20 mm
      </text>

      <rect x={232} y={66} width={220} height={172} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <text x={248} y={102} fontSize={12} fill={TPAL.ink}>
        {hsub("V = 4 · 3 · 2 = 24 cm³")}
      </text>
      <text x={248} y={136} fontSize={12} fill={TPAL.ink}>
        {hsub("ρ (aluminio) = 2,7 g/cm³")}
      </text>
      <text x={248} y={178} fontSize={15} fontWeight={700} fill={TPAL.ok}>
        m = 24 · 2,7 = 64,8 g
      </text>
      <text x={248} y={206} fontSize={9.5} fill={TPAL.muted}>
        1 cm³ = 1000 mm³
      </text>
    </svg>
  );
}

function PartChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mat = PART_MATERIALS[state.matIdx];
  const cav = CAVITIES[state.cavityIdx];
  const vol = partVolume(state.cavityIdx);
  const m = partMass(state.matIdx, state.cavityIdx);
  const barW = q(Math.min(184, (m / 200) * 184));
  const limitX = q(248 + (50 / 200) * 184);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: aligerar una pieza metálica 3D a 50 gramos o menos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Pieza 3D · límite 50 g" />

      <Badge x={312} y={25} text={`${vol} cm³`} tone="blue" w={72} />
      <Badge x={412} y={25} text={`${num(m)} g`} tone={m <= 50 && mat.name === "aluminio" ? "ok" : "warn"} w={92} />

      {/* Bloque 3D */}
      <rect x={24} y={48} width={196} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <rect x={68} y={96} width={108} height={70} rx={state.rounded ? 14 : 0} fill={mat.color} fillOpacity={0.28} stroke={solved ? TPAL.ok : mat.color} strokeWidth={2.2} />
      <polygon points={`68,96 92,76 200,76 176,96`} fill={mat.color} fillOpacity={0.18} stroke={solved ? TPAL.ok : mat.color} strokeWidth={1.5} />
      <polygon points={`176,96 200,76 200,146 176,166`} fill={mat.color} fillOpacity={0.42} stroke={solved ? TPAL.ok : mat.color} strokeWidth={1.5} />
      {state.cavityIdx > 0 && (
        <ellipse
          cx={134}
          cy={86}
          rx={state.cavityIdx === 2 ? 22 : 14}
          ry={7}
          fill="#ffffff"
          stroke={TPAL.ink}
          strokeWidth={1.6}
        />
      )}
      <text x={122} y={196} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {cav.name}
      </text>

      {/* Telemetría derecha */}
      <rect x={236} y={48} width={220} height={164} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={250} y={72} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        PROPIEDADES DE LA PIEZA
      </text>
      <text x={250} y={98} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`ρ = ${num(mat.density)} g/cm³`)}
      </text>
      <text x={250} y={122} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`V = ${BASE_VOL_CM3} − ${cav.cutCm3} = ${vol} cm³`)}
      </text>
      <text x={250} y={148} fontSize={14} fontWeight={700} fill={m <= 50 && mat.name === "aluminio" ? TPAL.ok : TPAL.warn}>
        {`m = ${num(m)} g`}
      </text>

      <rect x={248} y={164} width={184} height={12} rx={5} fill="#e2e8f0" />
      <rect x={248} y={164} width={barW} height={12} rx={5} fill={m <= 50 ? TPAL.ok : TPAL.warn} />
      <line x1={limitX} x2={limitX} y1={160} y2={180} stroke={TPAL.ink} strokeWidth={2} />
      <text x={limitX} y={192} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
        máx. 50 g
      </text>

      {/* 3 botones */}
      <SvgButton x={24} y={232} w={136} h={30} label={`material: ${mat.name}`} aria={`material: ${mat.name}`} onPress={() => onSet({ matIdx: (state.matIdx + 1) % PART_MATERIALS.length })} color={mat.name === "aluminio" ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={172} y={232} w={136} h={30} label={`vaciado: ${state.cavityIdx === 0 ? "macizo" : state.cavityIdx === 1 ? "ciego" : "pasante"}`} aria={`vaciado: ${cav.name}`} onPress={() => onSet({ cavityIdx: (state.cavityIdx + 1) % CAVITIES.length })} color={state.cavityIdx === 2 ? TPAL.ok : TPAL.accent} />
      <SvgButton x={320} y={232} w={136} h={30} label={`aristas: ${state.rounded ? "redond." : "vivas"}`} aria={`aristas: ${state.rounded ? "redondeadas" : "vivas"}`} onPress={() => onSet({ rounded: !state.rounded })} color={state.rounded ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Objetivo: pieza metálica ≤ 50 g y aristas redondeadas" tone="blue" w={322} />
    </svg>
  );
}

export default function L12Modelado3d() {
  const [state, setState] = useNotebookState("tec2-12", INITIAL, validate);
  const result = state.checked ? checkPart3d(state.matIdx, state.cavityIdx, state.rounded) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Del croquis al sólido",
      beats: 1,
      tutor: {
        say: ["Casi toda pieza 3D nace de un croquis 2D extruido, al que luego añades operaciones y material."],
        doubts: [{ id: "cnc", label: "¿Qué se saca de un modelo 3D?", message: "Vistas automáticas, volumen, masa exacta y archivos para imprimir en 3D o fresar." }],
      },
    },
    {
      title: "Taladro ciego y pasante",
      beats: 2,
      tutor: {
        say: ["El taladro ciego se detiene dentro de la pieza; el pasante la atraviesa entera."],
        doubts: [{ id: "masa", label: "¿Qué ocurre con la masa?", message: "Al quitar material disminuye el volumen y la pieza pesa menos." }],
      },
    },
    {
      title: "Volumen y masa",
      beats: 1,
      tutor: {
        say: ["Multiplica el volumen (cm³) por la densidad del material (g/cm³) para conocer la masa antes de fabricar."],
        doubts: [{ id: "conv", label: "¿Cómo paso de mm³ a cm³?", message: "Divide entre 1000: 24 000 mm³ son 24 cm³." }],
      },
    },
    {
      title: "Aligera la pieza metálica",
      done: solved,
      tutor: {
        say: ["Elige un metal ligero, aplica el taladro pasante y redondea las aristas vivas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Aluminio, taladro pasante (16 cm³ × 2,7 = 43,2 g) y aristas redondeadas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-12" title="Modelado 3D y representación digital de piezas" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pieza virtual">Del croquis al sólido</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un modelo 3D guarda la geometría y el material de la pieza: de él salen planos, masa y archivos de fabricación.</p>
                </div>
                <div>
                  <WorkflowScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; quitar material">Taladro ciego y pasante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En modelado 3D los agujeros y cortes retiran material del sólido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para comparar en sección un taladro ciego con uno pasante.</p>
                  </Reveal>
                </div>
                <div>
                  <HoleOpsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; calcular antes de fabricar">Volumen y masa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Conociendo las medidas y la densidad del material sabes cuánto pesará la pieza sin necesidad de fabricarla.</p>
                  <Note tone="blue">m = volumen × densidad (en gramos si V está en cm³ y ρ en g/cm³).</Note>
                </div>
                <div>
                  <MassFormulaScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Aligera la pieza metálica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este bloque de 40 × 30 × 20 mm debe ser metálico, pesar como máximo 50 g y tener las aristas suavizadas para manipularlo con seguridad.</p>
                <p className="nb-caption">Cambia material, vaciado y aristas observando la masa en vivo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PartChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
