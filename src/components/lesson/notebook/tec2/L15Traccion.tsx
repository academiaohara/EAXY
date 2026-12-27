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

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 2. Ensayos: la curva de tracción. */

export const TEST_FORCE_N = 12000;
export const TENSILE_MATS = [
  { name: "vidrio", ductile: false, yieldMPa: 60 },
  { name: "aluminio", ductile: true, yieldMPa: 150 },
  { name: "acero dulce", ductile: true, yieldMPa: 250 },
] as const;
export const SECTIONS_MM2 = [25, 50, 100] as const;
export const stressMPa = (secIdx: number) => TEST_FORCE_N / SECTIONS_MM2[secIdx];

export function checkTensile(matIdx: number, secIdx: number) {
  const mat = TENSILE_MATS[matIdx];
  const s = stressMPa(secIdx);
  if (!mat.ductile) {
    return { ok: false, message: "El vidrio es frágil: rompe de golpe sin avisar. Elige un material dúctil." };
  }
  if (s > mat.yieldMPa) {
    return { ok: false, message: `La tensión es ${num(s)} MPa y supera el límite elástico del ${mat.name} (${mat.yieldMPa} MPa): queda deformado.` };
  }
  return { ok: true, message: `Conseguido: barra dúctil de ${mat.name} con ${SECTIONS_MM2[secIdx]} mm² (${num(s)} MPa ≤ ${mat.yieldMPa} MPa) en zona elástica.` };
}

type State = { matIdx: number; secIdx: number; checked: boolean };
const INITIAL: State = { matIdx: 0, secIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    matIdx: inIdx(s.matIdx, TENSILE_MATS.length) ? (s.matIdx as number) : INITIAL.matIdx,
    secIdx: inIdx(s.secIdx, SECTIONS_MM2.length) ? (s.secIdx as number) : INITIAL.secIdx,
    checked: s.checked === true,
  };
};

function StressStrainScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva tensión deformación de un metal dúctil">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Curva de tracción (σ frente a ε)" />

      {/* Ejes */}
      <line x1={62} y1={244} x2={432} y2={244} stroke={TPAL.ink} strokeWidth={1.6} />
      <line x1={62} y1={244} x2={62} y2={58} stroke={TPAL.ink} strokeWidth={1.6} />
      <text x={432} y={262} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        ε = ΔL / L₀
      </text>
      <text x={54} y={54} textAnchor="end" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        σ = F / A
      </text>

      {/* Zonas sombreadas */}
      <rect x={62} y={76} width={118} height={168} fill={TPAL.okSoft} fillOpacity={0.55} />
      <rect x={180} y={76} width={220} height={168} fill={TPAL.warnSoft} fillOpacity={0.45} />
      <line x1={180} x2={180} y1={76} y2={244} stroke={TPAL.ok} strokeDasharray="4 3" strokeWidth={1.5} />

      {/* Curva dúctil */}
      <path d="M62,244 L180,122 C240,108 320,102 384,142" fill="none" stroke={TPAL.blueprintDark} strokeWidth={2.6} />
      <circle cx={384} cy={142} r={5} fill={TPAL.warn} />
      <text x={384} y={130} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.warn}>
        rotura
      </text>

      <Badge x={121} y={284} text="zona elástica" tone="ok" w={106} />
      <Badge x={290} y={284} text="zona plástica" tone="warn" w={112} />
    </svg>
  );
}

function ElasticPlasticScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [released, setReleased] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comportamiento elástico y plástico al soltar la carga">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Al soltar la carga" />

      {/* Barra elástica */}
      <rect x={28} y={54} width={424} height={92} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={112} y={76} text="ZONA ELÁSTICA" tone="ok" w={122} />
      <rect x={68} y={98} width={released ? 180 : 216} height={24} rx={4} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={368} y={114} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        {released ? "recupera L₀ ✓" : "estirada (reversible)"}
      </text>

      {/* Barra plástica */}
      <rect x={28} y={164} width={424} height={92} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
      <Badge x={112} y={186} text="ZONA PLÁSTICA" tone="warn" w={122} />
      <rect x={68} y={208} width={released ? 210 : 240} height={24} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
      <text x={368} y={224} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        {released ? "deformada para siempre" : "pasa el límite elástico"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={144}
          y={272}
          w={192}
          h={26}
          label={released ? "Volver a cargar" : "Soltar la carga"}
          active={released}
          color={TPAL.blueprint}
          ariaLabel="Soltar la carga"
          onClick={() => setReleased((v) => !v)}
        />
      )}
    </svg>
  );
}

function DuctileBrittleScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre material dúctil y material frágil">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Dúctil vs frágil" />

      <rect x={28} y={56} width={202} height={206} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={129} y={78} text="DÚCTIL" tone="ok" w={88} />
      <path d="M62,190 L108,116 C140,108 168,112 198,144" fill="none" stroke={TPAL.ok} strokeWidth={2.8} />
      <text x={129} y={226} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        cobre · acero dulce
      </text>
      <text x={129} y={244} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        avisa deformándose
      </text>

      <rect x={250} y={56} width={202} height={206} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
      <Badge x={351} y={78} text="FRÁGIL" tone="warn" w={88} />
      <path d="M292,190 L316,108" fill="none" stroke={TPAL.warn} strokeWidth={2.8} />
      <circle cx={316} cy={108} r={5} fill={TPAL.warn} />
      <text x={351} y={226} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        vidrio · fundición
      </text>
      <text x={351} y={244} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        rompe de golpe
      </text>
    </svg>
  );
}

function TensileChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mat = TENSILE_MATS[state.matIdx];
  const sec = SECTIONS_MM2[state.secIdx];
  const s = stressMPa(state.secIdx);
  const okElastic = mat.ductile && s <= mat.yieldMPa;
  const barH = q(16 + (sec / 100) * 32);
  const ratio = Math.min(1.3, s / mat.yieldMPa);
  const gaugeW = q(Math.min(184, (ratio / 1.3) * 184));
  const yieldX = q(264 + (1 / 1.3) * 184);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir material dúctil y sección para 12000 N">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tracción · F = 12 000 N" />

      <Badge x={312} y={25} text={`${num(s)} MPa`} tone={okElastic ? "ok" : "warn"} w={86} />
      <Badge x={412} y={25} text={okElastic ? "elástica ✓" : !mat.ductile ? "frágil ✗" : "cede ✗"} tone={okElastic ? "ok" : "warn"} w={88} />

      {/* Probeta sometida a 12 000 N */}
      <rect x={24} y={50} width={214} height={168} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <ForceArrow x1={62} y1={134} x2={34} y2={134} color={TPAL.warn} width={2.4} />
      <ForceArrow x1={200} y1={134} x2={228} y2={134} color={TPAL.warn} width={2.4} />
      <rect x={64} y={q(134 - barH / 2)} width={134} height={barH} rx={4} fill={okElastic ? TPAL.okSoft : TPAL.warnSoft} stroke={okElastic ? TPAL.ok : TPAL.warn} strokeWidth={1.8} />
      <text x={131} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {`${sec} mm²`}
      </text>
      <text x={131} y={196} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        {mat.name}
      </text>

      {/* Panel derecho de tensión */}
      <rect x={250} y={50} width={206} height={168} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={264} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        CÁLCULO DE TENSIÓN
      </text>
      <text x={264} y={102} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`σ = 12 000 / ${sec} = ${num(s)} MPa`)}
      </text>
      <text x={264} y={128} fontSize={11.5} fill={TPAL.ink}>
        {hsub(`Límite elástico: ${mat.yieldMPa} MPa`)}
      </text>
      <rect x={264} y={150} width={180} height={12} rx={5} fill="#e2e8f0" />
      <rect x={264} y={150} width={Math.min(180, gaugeW)} height={12} rx={5} fill={okElastic ? TPAL.ok : TPAL.warn} />
      <line x1={yieldX} x2={yieldX} y1={146} y2={166} stroke={TPAL.ink} strokeWidth={2} />
      <text x={yieldX} y={178} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
        {`σₑ = ${mat.yieldMPa}`}
      </text>
      <text x={264} y={200} fontSize={9.5} fontWeight={700} fill={mat.ductile ? TPAL.ok : TPAL.warn}>
        {mat.ductile ? "dúctil (avisa)" : "frágil (rompe sin avisar)"}
      </text>

      {/* 2 botones */}
      <SvgButton x={36} y={236} w={194} h={30} label={`material: ${mat.name}`} aria={`material: ${mat.name}`} onPress={() => onSet({ matIdx: (state.matIdx + 1) % TENSILE_MATS.length })} color={mat.ductile ? TPAL.ok : TPAL.warn} />
      <SvgButton x={250} y={236} w={194} h={30} label={`sección: ${sec} mm²`} aria={`sección: ${sec} mm²`} onPress={() => onSet({ secIdx: (state.secIdx + 1) % SECTIONS_MM2.length })} color={TPAL.blueprint} />

      <Badge x={240} y={290} text="Objetivo: material dúctil sin superar su límite elástico" tone="blue" w={332} />
    </svg>
  );
}

export default function L15Traccion() {
  const [state, setState] = useNotebookState("tec2-15", INITIAL, validate);
  const result = state.checked ? checkTensile(state.matIdx, state.secIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tensión y deformación",
      beats: 1,
      tutor: {
        say: ["La curva tensión-deformación separa la zona elástica (reversible) de la plástica (permanente)."],
        doubts: [{ id: "mpa", label: "¿Qué es 1 MPa?", message: "1 newton por milímetro cuadrado (1 N/mm²)." }],
      },
    },
    {
      title: "Zona elástica y plástica",
      beats: 2,
      tutor: {
        say: ["En la zona elástica la pieza vuelve a su tamaño inicial al quitar la fuerza."],
        doubts: [{ id: "plastica", label: "¿Qué pasa si pasas el límite?", message: "Queda estirada de forma permanente aunque retires la carga." }],
      },
    },
    {
      title: "Dúctil frente a frágil",
      beats: 1,
      tutor: {
        say: ["Los dúctiles avisan deformándose; los frágiles parten de golpe."],
        doubts: [{ id: "ejemplo", label: "Un ejemplo de cada", message: "Dúctil: cobre o acero dulce. Frágil: vidrio o hierro fundido." }],
      },
    },
    {
      title: "Soporta 12 000 N en zona elástica",
      done: solved,
      tutor: {
        say: ["Elige un material dúctil y una sección suficiente para que σ ≤ σₑ."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con 50 mm², σ = 240 MPa (aguanta el acero dulce). Con 100 mm², σ = 120 MPa (valen aluminio y acero dulce)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-15" title="Ensayos: la curva de tracción" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; σ = F / A">Tensión y deformación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>En un ensayo de tracción se estira una probeta midiendo la tensión (σ = F / A, en MPa) frente al alargamiento relativo (ε = ΔL / L₀).</p>
                  <Note tone="blue">Antes del límite elástico la curva es una recta: si sueltas, recupera su longitud.</Note>
                </div>
                <div>
                  <StressStrainScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; reversible vs permanente">Zona elástica y plástica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mientras no superes el límite elástico, la deformación desaparece al retirar la carga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Soltar la carga» para comparar las dos zonas.</p>
                  </Reveal>
                </div>
                <div>
                  <ElasticPlasticScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo rompen">Dúctil frente a frágil</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un material dúctil se deforma mucho antes de romper (avisa). Uno frágil parte casi sin deformarse.</p>
                </div>
                <div>
                  <DuctileBrittleScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Soporta 12 000 N en zona elástica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una barra debe soportar 12 000 N sin quedar deformada y usando un material dúctil que avise antes de romper.</p>
                <p className="nb-caption">Cambia el material y la sección transversal. Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TensileChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
