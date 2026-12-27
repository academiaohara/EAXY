"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 8. Fabricación digital: impresión 3D y corte láser. */

export const LAYER_HEIGHTS = [0.1, 0.2, 0.3] as const;
export const INFILLS = [0, 20, 60] as const;
export const PART_H_MM = 40;
export const layerCount = (layerIdx: number) => Math.round(PART_H_MM / LAYER_HEIGHTS[layerIdx]);
export const printMinutes = (layerIdx: number, infillIdx: number) => {
  const base = Math.round(layerCount(layerIdx) * 0.18);
  const mult = [0.7, 1, 1.5][infillIdx];
  return Math.round(base * mult);
};

export function checkPrintJob(layerIdx: number, infillIdx: number, supervised: boolean) {
  const inf = INFILLS[infillIdx];
  const mins = printMinutes(layerIdx, infillIdx);
  if (inf < 20) return { ok: false, message: "Con 0 % de relleno la pieza sale hueca y frágil: sube el relleno al menos al 20 %." };
  if (mins > 60) return { ok: false, message: `Tarda ${mins} min y pasa del límite de clase (60 min): usa una capa más gruesa o menos relleno.` };
  if (!supervised) return { ok: false, message: "Las máquinas de fabricación digital solo se usan con supervisión y protección." };
  return { ok: true, message: `Conseguido: capa de ${num(LAYER_HEIGHTS[layerIdx])} mm (${layerCount(layerIdx)} capas), relleno ${inf} %, ${mins} min y supervisada.` };
}

type State = { layerIdx: number; infillIdx: number; supervised: boolean; checked: boolean };
const INITIAL: State = { layerIdx: 0, infillIdx: 0, supervised: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    layerIdx: inIdx(s.layerIdx, LAYER_HEIGHTS.length) ? (s.layerIdx as number) : INITIAL.layerIdx,
    infillIdx: inIdx(s.infillIdx, INFILLS.length) ? (s.infillIdx as number) : INITIAL.infillIdx,
    supervised: s.supervised === true,
    checked: s.checked === true,
  };
};

function AdditiveVsSubtractiveScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [waste, setWaste] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre fabricación aditiva y sustractiva">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Aditiva vs sustractiva" />

      <rect x={26} y={50} width={206} height={200} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={129} y={72} text="ADITIVA (3D)" tone="ok" w={118} />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={86} y={q(164 - k * 14)} width={86} height={12} rx={2} fill={TPAL.ok} fillOpacity={0.35 + k * 0.16} stroke={TPAL.ok} strokeWidth={1} />
      ))}
      <text x={129} y={208} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        {waste ? "muy poco desperdicio" : "añade capa a capa"}
      </text>

      <rect x={248} y={50} width={206} height={200} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
      <Badge x={351} y={72} text="SUSTRACTIVA (CNC)" tone="warn" w={138} />
      <rect x={306} y={120} width={90} height={58} fill={waste ? "none" : TPAL.steelLight} stroke={TPAL.steelStroke} strokeDasharray={waste ? "4 3" : undefined} />
      <path d="M306,178 v-32 h28 v16 h34 v-16 h28 v32 z" fill={TPAL.warn} fillOpacity={0.45} stroke={TPAL.warn} strokeWidth={1.4} />
      <text x={351} y={208} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        {waste ? "genera viruta / recortes" : "quita material del bloque"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={268}
          w={200}
          h={26}
          label="Comparar residuo"
          active={waste}
          color={TPAL.blueprint}
          ariaLabel="Comparar residuo"
          onClick={() => setWaste((v) => !v)}
        />
      )}
    </svg>
  );
}

function LayersMathScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo del número de capas en impresión 3D">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Capas = altura / espesor capa" />

      <rect x={36} y={64} width={408} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={114} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
        Cubo de 40 mm con capa de 0,2 mm
      </text>
      <text x={240} y={154} textAnchor="middle" fontSize={18} fontWeight={700} fill={TPAL.blueprintDark}>
        40 / 0,2 = 200 capas
      </text>
      <text x={240} y={196} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Más capas = mejor acabado, pero más tiempo de impresión
      </text>
    </svg>
  );
}

function LaserCncSafetyScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seguridad en máquinas de fabricación digital">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Seguridad en CNC y láser" />
      {[
        { title: "Corte láser", desc: "lee planos 2D (DXF / SVG) · usar extractor de humos", tone: "warn" as const, y: 58 },
        { title: "Fresadora CNC", desc: "talla en 3 ejes · gafas y sujeción firme", tone: "accent" as const, y: 134 },
        { title: "Regla de oro", desc: "siempre bajo supervisión y sin prisas", tone: "ok" as const, y: 210 },
      ].map((c) => (
        <g key={c.title}>
          <rect x={28} y={c.y} width={424} height={58} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <Badge x={102} y={c.y + 29} text={c.title} tone={c.tone} w={116} />
          <text x={176} y={c.y + 33} fontSize={10.5} fill={TPAL.ink}>
            {c.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PrintChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const h = LAYER_HEIGHTS[state.layerIdx];
  const inf = INFILLS[state.infillIdx];
  const layers = layerCount(state.layerIdx);
  const mins = printMinutes(state.layerIdx, state.infillIdx);
  const barW = q(Math.min(184, (mins / 120) * 184));
  const limX = q(248 + (60 / 120) * 184);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: laminar una pieza 3D resistente en 60 minutos o menos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Laminador 3D · límite 60 min" />

      <Badge x={312} y={25} text={`${layers} capas`} tone="blue" w={82} />
      <Badge x={412} y={25} text={`${mins} min`} tone={mins <= 60 ? "ok" : "warn"} w={86} />

      {/* Vista en corte del relleno */}
      <rect x={24} y={50} width={196} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <rect x={68} y={84} width={108} height={92} rx={4} fill={inf === 0 ? "#ffffff" : TPAL.blueprintSoft} stroke={inf >= 20 ? TPAL.blueprintDark : TPAL.warn} strokeWidth={3} />
      {inf === 20 && (
        <g stroke={TPAL.blueprint} strokeWidth={1.2}>
          <line x1={68} y1={114} x2={176} y2={114} />
          <line x1={68} y1={146} x2={176} y2={146} />
          <line x1={104} y1={84} x2={104} y2={176} />
          <line x1={140} y1={84} x2={140} y2={176} />
        </g>
      )}
      {inf === 60 && (
        <g stroke={TPAL.blueprintDark} strokeWidth={1.5}>
          {[98, 114, 130, 146, 162].map((ly) => <line key={`h${ly}`} x1={68} y1={ly} x2={176} y2={ly} />)}
          {[88, 108, 128, 148, 168].map((lx) => <line key={`v${lx}`} x1={lx} y1={84} x2={lx} y2={176} />)}
        </g>
      )}
      <text x={122} y={196} textAnchor="middle" fontSize={10} fontWeight={700} fill={inf >= 20 ? TPAL.ok : TPAL.warn}>
        {inf === 0 ? "hueca (frágil)" : `relleno ${inf} %`}
      </text>

      {/* Telemetría derecha */}
      <rect x={236} y={50} width={220} height={164} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={250} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        RESUMEN DE IMPRESIÓN
      </text>
      <text x={250} y={100} fontSize={11.5} fill={TPAL.ink}>
        {`Altura pieza: ${PART_H_MM} mm`}
      </text>
      <text x={250} y={124} fontSize={11.5} fill={TPAL.ink}>
        {`Capa: ${num(h)} mm → ${layers} capas`}
      </text>
      <text x={250} y={148} fontSize={13.5} fontWeight={700} fill={mins <= 60 ? TPAL.ok : TPAL.warn}>
        {`Tiempo: ${mins} min`}
      </text>
      <rect x={248} y={164} width={184} height={12} rx={5} fill="#e2e8f0" />
      <rect x={248} y={164} width={barW} height={12} rx={5} fill={mins <= 60 ? TPAL.ok : TPAL.warn} />
      <line x1={limX} x2={limX} y1={160} y2={180} stroke={TPAL.ink} strokeWidth={2} />
      <text x={limX} y={192} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.ink}>
        máx. 60 min
      </text>

      {/* 3 botones */}
      <SvgButton x={24} y={232} w={136} h={30} label={`capa: ${num(h)} mm`} aria={`capa: ${num(h)} mm`} onPress={() => onSet({ layerIdx: (state.layerIdx + 1) % LAYER_HEIGHTS.length })} color={TPAL.blueprint} />
      <SvgButton x={172} y={232} w={136} h={30} label={`relleno: ${inf} %`} aria={`relleno: ${inf} %`} onPress={() => onSet({ infillIdx: (state.infillIdx + 1) % INFILLS.length })} color={inf >= 20 ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={232} w={136} h={30} label={state.supervised ? "supervisada ✓" : "sin supervisar"} aria={`seguridad: ${state.supervised ? "supervisada" : "sin supervisión"}`} onPress={() => onSet({ supervised: !state.supervised })} color={state.supervised ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Hay varias configuraciones válidas (≤ 60 min)" tone="blue" w={310} />
    </svg>
  );
}

export default function L21FabricacionDigital() {
  const [state, setState] = useNotebookState("tec2-21", INITIAL, validate);
  const result = state.checked ? checkPrintJob(state.layerIdx, state.infillIdx, state.supervised) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Aditiva y sustractiva",
      beats: 2,
      tutor: {
        say: ["La impresión 3D añade material capa a capa; CNC y corte láser lo quitan de una pieza mayor."],
        doubts: [{ id: "flujo", label: "¿Qué va primero?", message: "Diseño CAD → archivo → laminador/CAM → fabricación → acabado." }],
      },
    },
    {
      title: "Altura de capa y relleno",
      beats: 1,
      tutor: {
        say: ["Capas finas dan mejor acabado pero tardan más; el relleno aporta resistencia."],
        doubts: [{ id: "cero", label: "¿Qué pasa con 0 % de relleno?", message: "Sale hueca por dentro y se aplasta con facilidad." }],
      },
    },
    {
      title: "Corte láser y CNC",
      beats: 1,
      tutor: {
        say: ["Ambas máquinas se usan solo con supervisión, gafas y extracción de humos."],
        doubts: [{ id: "dxf", label: "¿Qué archivo usa el láser?", message: "Planos vectoriales 2D como DXF o SVG." }],
      },
    },
    {
      title: "Configura la impresión en 3D",
      done: solved,
      tutor: {
        say: ["Ajusta capa y relleno para imprimir con resistencia (≥ 20 %) en 60 min o menos y bajo supervisión."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba capa de 0,2 mm con 20 % de relleno (36 min), o 0,3 mm con 20 % o 60 %." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-21" title="Fabricación digital: impresión 3D y corte láser" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; añadir o quitar">Aditiva y sustractiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La fabricación digital parte de un archivo CAD para fabricar por adición (impresión 3D) o sustracción (CNC y láser).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Comparar residuo» para ver la diferencia de desperdicio.</p>
                  </Reveal>
                </div>
                <div>
                  <AdditiveVsSubtractiveScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; parámetros de laminado">Altura de capa y relleno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al dividir la altura de la pieza entre el espesor de capa sabes cuántas capas se imprimirán.</p>
                  <Note tone="blue">Aumentar el relleno mejora la resistencia, pero consume más plástico y tiempo.</Note>
                </div>
                <div>
                  <LayersMathScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; taller digital seguro">Corte láser y CNC</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Son máquinas guiadas por ordenador de gran precisión y requieren supervisión y protecciones siempre.</p>
                </div>
                <div>
                  <LaserCncSafetyScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura la impresión en 3D</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Prepara una pieza de 40 mm que sea resistente (relleno ≥ 20 %), termine en 60 min o menos y cumpla seguridad.</p>
                <p className="nb-caption">Hay varias combinaciones válidas de capa y relleno.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PrintChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
