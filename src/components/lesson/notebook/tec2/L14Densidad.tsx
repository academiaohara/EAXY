"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { hsub } from "../svg-sub";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 1. Propiedades de los materiales y densidad. */

export const BUOY_MATS = [
  { name: "acero", density: 7.85, color: "#64748b" },
  { name: "aluminio", density: 2.7, color: "#94a3b8" },
  { name: "pino", density: 0.5, color: "#d97706" },
  { name: "corcho", density: 0.24, color: "#b45309" },
] as const;
export const BUOY_VOLS = [100, 200, 400] as const;
export const buoyMass = (matIdx: number, volIdx: number) => Math.round(BUOY_MATS[matIdx].density * BUOY_VOLS[volIdx] * 10) / 10;
export const buoyFloats = (matIdx: number) => BUOY_MATS[matIdx].density < 1;

export function checkBuoy(matIdx: number, volIdx: number, sealed: boolean) {
  const m = buoyMass(matIdx, volIdx);
  const mat = BUOY_MATS[matIdx];
  if (!buoyFloats(matIdx)) {
    return { ok: false, message: `${mat.name} tiene ρ = ${num(mat.density)} g/cm³ (> 1): se hunde en agua dulce.` };
  }
  if (m > 120) {
    return { ok: false, message: `Flota, pero pesa ${num(m)} g y el soporte admite como máximo 120 g.` };
  }
  if (!sealed) {
    return { ok: false, message: "Sin barniz impermeable acabaría absorbiendo agua y perdiendo flotabilidad." };
  }
  return { ok: true, message: `Conseguido: boya de ${mat.name} (${BUOY_VOLS[volIdx]} cm³, ${num(m)} g) protegida y flotando en agua dulce.` };
}

type State = { matIdx: number; volIdx: number; sealed: boolean; checked: boolean };
const INITIAL: State = { matIdx: 0, volIdx: 1, sealed: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    matIdx: inIdx(s.matIdx, BUOY_MATS.length) ? (s.matIdx as number) : INITIAL.matIdx,
    volIdx: inIdx(s.volIdx, BUOY_VOLS.length) ? (s.volIdx as number) : INITIAL.volIdx,
    sealed: s.sealed === true,
    checked: s.checked === true,
  };
};

function PropertiesScene() {
  const id = useTecId();
  const groups = [
    { name: "Físicas", ex: "densidad · conductividad · fusión", color: TPAL.blueprint },
    { name: "Mecánicas", ex: "dureza · elasticidad · tenacidad", color: TPAL.ok },
    { name: "Químicas", ex: "oxidación y corrosión", color: TPAL.warn },
    { name: "Ecológicas", ex: "reciclabilidad · huella ambiental", color: TPAL.accent },
    { name: "Tecnológicas", ex: "maleabilidad · ductilidad · corte", color: TPAL.copperMid },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco grupos de propiedades de los materiales">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Propiedades de los materiales" />
      {groups.map((g, k) => {
        const y = 46 + k * 52;
        return (
          <g key={g.name}>
            <rect x={26} y={y} width={428} height={42} rx={8} fill="#ffffff" stroke={g.color} strokeWidth={1.3} />
            <Badge x={96} y={y + 21} text={g.name} tone={k === 0 ? "blue" : k === 1 ? "ok" : k === 2 ? "warn" : "accent"} w={110} />
            <text x={168} y={y + 25} fontSize={11} fill={TPAL.ink}>
              {g.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FloatTestScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [inWater, setInWater] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de flotación en agua dulce según la densidad">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Densidad vs agua (1,0 g/cm³)" />

      {/* Cubeta de agua */}
      <rect x={44} y={94} width={392} height={148} rx={6} fill="#eff6ff" stroke={TPAL.blueprint} strokeWidth={1.6} />
      <line x1={44} x2={436} y1={118} y2={118} stroke={TPAL.blueprint} strokeWidth={1.4} strokeDasharray="6 3" />
      <text x={54} y={110} fontSize={9.5} fontWeight={700} fill={TPAL.blueprintDark}>
        AGUA DULCE · 1,0 g/cm³
      </text>

      {/* Corcho (0,24) */}
      <rect x={82} y={inWater ? 104 : 62} width={64} height={36} rx={4} fill="#fde68a" stroke="#b45309" strokeWidth={1.5} />
      <text x={114} y={inWater ? 126 : 84} textAnchor="middle" fontSize={10} fontWeight={700} fill="#78350f">
        corcho
      </text>
      <text x={114} y={260} textAnchor="middle" fontSize={9.5} fill={TPAL.ok}>
        {hsub("0,24 g/cm³")}
      </text>

      {/* Pino (0,5) */}
      <rect x={208} y={inWater ? 100 : 62} width={64} height={36} rx={4} fill="#fed7aa" stroke="#d97706" strokeWidth={1.5} />
      <text x={240} y={inWater ? 122 : 84} textAnchor="middle" fontSize={10} fontWeight={700} fill="#9a3412">
        pino
      </text>
      <text x={240} y={260} textAnchor="middle" fontSize={9.5} fill={TPAL.ok}>
        {hsub("0,50 g/cm³")}
      </text>

      {/* Acero (7,85) */}
      <rect x={334} y={inWater ? 202 : 62} width={64} height={36} rx={4} fill="#cbd5e1" stroke="#475569" strokeWidth={1.5} />
      <text x={366} y={inWater ? 224 : 84} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        acero
      </text>
      <text x={366} y={260} textAnchor="middle" fontSize={9.5} fill={TPAL.warn}>
        {hsub("7,85 g/cm³")}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={274}
          w={200}
          h={26}
          label={inWater ? "Sacar del agua" : "Soltar en el agua"}
          active={inWater}
          color={TPAL.blueprint}
          ariaLabel="Soltar en el agua"
          onClick={() => setInWater((v) => !v)}
        />
      )}
    </svg>
  );
}

function DensityFormulaScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de masa y densidad">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Fórmula: ρ = m / V" />

      <rect x={28} y={54} width={424} height={96} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <Badge x={118} y={76} text="CALCULAR MASA" tone="blue" w={132} />
      <text x={240} y={114} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
        {hsub("Acero 1000 cm³ · 7,85 g/cm³ = 7,85 kg")}
      </text>

      <rect x={28} y={170} width={424} height={96} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={118} y={192} text="CALCULAR DENSIDAD" tone="ok" w={146} />
      <text x={240} y={230} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
        {hsub("270 g / 100 cm³ = 2,7 g/cm³ (aluminio)")}
      </text>

      <Badge x={240} y={288} text="Si ρ < 1 g/cm³ flota en agua dulce" tone="ok" w={252} />
    </svg>
  );
}

function BuoyChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mat = BUOY_MATS[state.matIdx];
  const vol = BUOY_VOLS[state.volIdx];
  const m = buoyMass(state.matIdx, state.volIdx);
  const floats = buoyFloats(state.matIdx);
  const blockY = floats ? q(116 + Math.min(20, mat.density * 24)) : 178;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diseñar una boya que flote y pese 120 gramos o menos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Boya · agua dulce (1,0 g/cm³)" />

      <Badge x={312} y={25} text={`${num(m)} g`} tone={m <= 120 ? "ok" : "warn"} w={82} />
      <Badge x={412} y={25} text={floats ? "flota ✓" : "se hunde ✗"} tone={floats ? "ok" : "warn"} w={96} />

      {/* Tanque de ensayo */}
      <rect x={28} y={50} width={226} height={168} rx={8} fill="#eff6ff" stroke={solved ? TPAL.ok : TPAL.blueprint} strokeWidth={solved ? 2 : 1.4} />
      <line x1={28} x2={254} y1={128} y2={128} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="6 3" />
      <text x={38} y={68} fontSize={9} fontWeight={700} fill={TPAL.blueprintDark}>
        AGUA DULCE · 1,0 g/cm³
      </text>

      {/* Boya */}
      <rect
        x={101}
        y={blockY}
        width={80}
        height={36}
        rx={state.sealed ? 10 : 2}
        fill={mat.color}
        fillOpacity={0.65}
        stroke={state.sealed ? TPAL.ok : TPAL.ink}
        strokeWidth={state.sealed ? 2.4 : 1.5}
      />
      <text x={141} y={blockY + 22} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        {mat.name}
      </text>

      {/* Panel derecho de datos */}
      <rect x={268} y={50} width={186} height={168} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={282} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        DATOS DE LA BOYA
      </text>
      <text x={282} y={102} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`ρ = ${num(mat.density)} g/cm³`)}
      </text>
      <text x={282} y={128} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`V = ${vol} cm³`)}
      </text>
      <text x={282} y={156} fontSize={13.5} fontWeight={700} fill={m <= 120 ? TPAL.ok : TPAL.warn}>
        {`m = ${num(m)} g`}
      </text>
      <text x={282} y={182} fontSize={9.5} fill={state.sealed ? TPAL.ok : TPAL.warn}>
        {state.sealed ? "barniz impermeable ✓" : "sin protección ✗"}
      </text>
      <text x={282} y={200} fontSize={9.5} fill={TPAL.muted}>
        límite: ≤ 120 g
      </text>

      {/* 3 botones */}
      <SvgButton x={24} y={236} w={136} h={30} label={`material: ${mat.name}`} aria={`material: ${mat.name}`} onPress={() => onSet({ matIdx: (state.matIdx + 1) % BUOY_MATS.length })} color={floats ? TPAL.ok : TPAL.warn} />
      <SvgButton x={172} y={236} w={136} h={30} label={`volumen: ${vol} cm³`} aria={`volumen: ${vol} cm³`} onPress={() => onSet({ volIdx: (state.volIdx + 1) % BUOY_VOLS.length })} color={TPAL.blueprint} />
      <SvgButton x={320} y={236} w={136} h={30} label={`acabado: ${state.sealed ? "barniz" : "ninguno"}`} aria={`acabado: ${state.sealed ? "barniz impermeable" : "sin proteger"}`} onPress={() => onSet({ sealed: !state.sealed })} color={state.sealed ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={290} text="Hay varias soluciones válidas (pino o corcho ≤ 120 g)" tone="blue" w={328} />
    </svg>
  );
}

export default function L14Densidad() {
  const [state, setState] = useNotebookState("tec2-14", INITIAL, validate);
  const result = state.checked ? checkBuoy(state.matIdx, state.volIdx, state.sealed) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Grupos de propiedades",
      beats: 1,
      tutor: {
        say: ["Elegimos un material comparando sus propiedades físicas, mecánicas, químicas, ecológicas y tecnológicas."],
        doubts: [{ id: "dureza", label: "¿Qué mide la dureza?", message: "La resistencia a ser rayado o penetrado por otro material." }],
      },
    },
    {
      title: "Densidad y flotación",
      beats: 2,
      tutor: {
        say: ["Un material flota en agua dulce si su densidad es menor que 1,0 g/cm³."],
        doubts: [{ id: "hielo", label: "¿Por qué flota el hielo?", message: "Su densidad es 0,92 g/cm³, menor que la del agua líquida." }],
      },
    },
    {
      title: "Masa y densidad",
      beats: 1,
      tutor: {
        say: ["Con ρ = m / V puedes calcular el peso antes de fabricar una pieza."],
        doubts: [{ id: "despeje", label: "¿Cómo saco la masa?", message: "Multiplica densidad por volumen: m = ρ · V." }],
      },
    },
    {
      title: "Diseña una boya ligera",
      done: solved,
      tutor: {
        say: ["Elige un material que flote, un volumen que mantenga la masa ≤ 120 g y protege la superficie con barniz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con pino de 100 o 200 cm³ (50 o 100 g), o corcho de cualquier volumen, y añade barniz impermeable." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-14" title="Propiedades de los materiales y densidad" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué miramos">Grupos de propiedades</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para decidir si un material sirve en un proyecto evaluamos cinco familias de propiedades: físicas, mecánicas, químicas, ecológicas y tecnológicas.</p>
                </div>
                <div>
                  <PropertiesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ρ < 1 flota">Densidad y flotación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La densidad relaciona masa y volumen. En agua dulce (1,0 g/cm³), todo material menos denso flota.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Soltar en el agua» para comprobarlo con corcho, pino y acero.</p>
                  </Reveal>
                </div>
                <div>
                  <FloatTestScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; ρ = m / V">Masa y densidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Si conoces la densidad y el volumen puedes calcular la masa exacta de la pieza antes de cortarla.</p>
                  <Note tone="blue">En g/cm³: 1 cm³ de aluminio pesa 2,7 g y 1 cm³ de acero pesa 7,85 g.</Note>
                </div>
                <div>
                  <DensityFormulaScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña una boya ligera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Prepara una boya que flote en agua dulce, pese como máximo 120 g y no se empape con el tiempo.</p>
                <p className="nb-caption">Cambia material, volumen y acabado. Hay varias combinaciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <BuoyChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
