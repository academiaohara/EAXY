"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 2. Acotación y escalas normalizadas. */

export const SCALES = [5, 10, 20, 50] as const;
export const WALL_MM = { w: 2400, h: 1200 };
export const A4_USEFUL = { w: 277, h: 190 };
export const paperSize = (denom: number) => ({ w: WALL_MM.w / denom, h: WALL_MM.h / denom });

export function checkScaleSheet(scaleIdx: number, realMeasure: boolean, cleanDims: boolean) {
  const d = SCALES[scaleIdx];
  const p = paperSize(d);
  if (p.w > A4_USEFUL.w || p.h > A4_USEFUL.h) {
    return { ok: false, message: `A escala 1:${d} la fachada mide ${num(p.w)} × ${num(p.h)} mm y se sale del A4 útil (277 × 190 mm).` };
  }
  if (d > 10) {
    return { ok: false, message: `Cabe, pero 1:${d} es más pequeña de lo necesario (${num(p.w)} mm). Hay una mayor escala normalizada que cabe.` };
  }
  if (!realMeasure) {
    return { ok: false, message: "Las cotas deben mostrar siempre la medida real (2400 y 1200), nunca la medida en el papel." };
  }
  if (!cleanDims) {
    return { ok: false, message: "Las líneas de cota no deben cruzarse ni quedar dentro de la pieza." };
  }
  return { ok: true, message: `Conseguido: escala 1:10 (${num(p.w)} × ${num(p.h)} mm en papel), cotas reales y limpias fuera de la fachada.` };
}

type State = { scaleIdx: number; realMeasure: boolean; cleanDims: boolean; checked: boolean };
const INITIAL: State = { scaleIdx: 0, realMeasure: false, cleanDims: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const scaleIdx = typeof s.scaleIdx === "number" && s.scaleIdx >= 0 && s.scaleIdx < SCALES.length ? s.scaleIdx : INITIAL.scaleIdx;
  return { scaleIdx, realMeasure: s.realMeasure === true, cleanDims: s.cleanDims === true, checked: s.checked === true };
};

function DimensionRulesScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showErrors, setShowErrors] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas correctas y errores típicos de acotación">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Acotación normalizada (mm)" />

      <rect x={28} y={48} width={424} height={192} rx={8} fill="#ffffff" stroke={showErrors ? TPAL.warn : TPAL.ok} strokeWidth={1.4} />
      <Badge x={378} y={66} text={showErrors ? "con errores" : "bien acotada"} tone={showErrors ? "warn" : "ok"} w={106} />

      {/* Pieza rectangular con taladro */}
      <rect x={140} y={108} width={200} height={84} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.8} />
      <circle cx={292} cy={150} r={20} fill="#ffffff" stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <line x1={264} x2={320} y1={150} y2={150} stroke={TPAL.ok} strokeWidth={1} strokeDasharray="6 3 1.5 3" />
      <line x1={292} x2={292} y1={122} y2={178} stroke={TPAL.ok} strokeWidth={1} strokeDasharray="6 3 1.5 3" />

      {!showErrors ? (
        <g>
          <DimLine x1={140} y1={192} x2={340} y2={192} label="100" offset={22} color={TPAL.blueprint} />
          <DimLine x1={140} y1={108} x2={140} y2={192} label="42" offset={28} color={TPAL.blueprint} />
          <line x1={306} y1={136} x2={364} y2={92} stroke={TPAL.ok} strokeWidth={1.3} />
          <Badge x={392} y={92} text="Ø20" tone="ok" w={52} />
        </g>
      ) : (
        <g>
          {/* Errores: cota repetida, cruzada y dentro */}
          <line x1={140} x2={340} y1={140} y2={172} stroke={TPAL.warn} strokeWidth={1.5} />
          <Badge x={212} y={154} text="100 mm" tone="warn" w={68} />
          <line x1={140} x2={340} y1={108} y2={108} stroke={TPAL.warn} strokeWidth={1.5} />
          <Badge x={240} y={90} text="repetida: 100" tone="warn" w={98} />
          <Badge x={140} y={216} text="sin unidad «mm» ni cruces" tone="warn" w={178} />
        </g>
      )}

      {beat >= 1 && (
        <ToggleChip
          x={148}
          y={260}
          w={184}
          h={26}
          label="Ver errores típicos"
          active={showErrors}
          color={TPAL.warn}
          ariaLabel="Ver errores típicos"
          onClick={() => setShowErrors((v) => !v)}
        />
      )}
    </svg>
  );
}

function ScalesTableScene({ beat }: { beat: number }) {
  const id = useTecId();
  const groups = [
    { title: "REDUCCIÓN", list: "1:2 · 1:5 · 1:10 · 1:50", ex: "edificios, muebles, piezas grandes", color: TPAL.blueprint, w: 32 },
    { title: "NATURAL", list: "1:1", ex: "el dibujo mide igual que el objeto", color: TPAL.ok, w: 62 },
    { title: "AMPLIACIÓN", list: "2:1 · 5:1 · 10:1", ex: "relojes, microchips, tornillos finos", color: TPAL.accent, w: 100 },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalas de reducción, natural y ampliación">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Escalas normalizadas" />

      {groups.map((g, k) => {
        const y = 48 + k * 72;
        return (
          <g key={g.title}>
            <rect x={26} y={y} width={428} height={60} rx={8} fill="#ffffff" stroke={g.color} strokeWidth={1.3} />
            <Badge x={88} y={y + 20} text={g.title} tone={k === 0 ? "blue" : k === 1 ? "ok" : "accent"} w={100} />
            <text x={152} y={y + 24} fontSize={12} fontWeight={700} fill={TPAL.ink}>
              {g.list}
            </text>
            <text x={42} y={y + 46} fontSize={10} fill={TPAL.muted}>
              {g.ex}
            </text>
            <rect x={q(436 - g.w)} y={y + 18} width={g.w} height={24} rx={3} fill={`${g.color}28`} stroke={g.color} strokeWidth={1.4} />
          </g>
        );
      })}

      {beat >= 1 && <Badge x={240} y={282} text="E = medida en el dibujo / medida real" tone="blue" w={278} />}
    </svg>
  );
}

function ConversionScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplo de conversión de medida real a papel y viceversa">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Convertir medidas · 1:50" />

      <rect x={26} y={50} width={428} height={96} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <Badge x={112} y={72} text="REAL → PAPEL (÷ 50)" tone="blue" w={148} />
      <text x={240} y={108} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ink}>
        2400 mm ÷ 50 = 48 mm
      </text>
      <text x={240} y={130} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        una pared de 2,4 m ocupa casi 5 cm en el plano
      </text>

      {beat >= 1 && (
        <g>
          <rect x={26} y={166} width={428} height={96} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
          <Badge x={112} y={188} text="PAPEL → REAL (× 20)" tone="ok" w={148} />
          <text x={240} y={224} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ink}>
            36 mm × 20 = 720 mm
          </text>
          <text x={240} y={246} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
            en escala 1:20 cada milímetro de papel vale 20 mm reales
          </text>
        </g>
      )}

      <Badge x={240} y={288} text="En un A4 útil caben 277 × 190 mm" tone="neutral" w={248} />
    </svg>
  );
}

function ScaleSheetChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const d = SCALES[state.scaleIdx];
  const p = paperSize(d);
  const fits = p.w <= A4_USEFUL.w && p.h <= A4_USEFUL.h;
  // Marco A4 dibujado en x=92..369, y=46..212 (escala visual 0.72 px por mm de papel A4)
  const k = 0.78;
  const ax = 122;
  const ay = 52;
  const aw = q(A4_USEFUL.w * k);
  const ah = q(A4_USEFUL.h * k);
  const dw = q(Math.min(p.w * k, aw + 74));
  const dh = q(Math.min(p.h * k, ah + 14));
  const ox = q(ax + 12);
  const oy = q(ay + ah - 18 - Math.min(p.h * k, ah - 30));
  const lblW = state.realMeasure ? "2400" : num(p.w);
  const lblH = state.realMeasure ? "1200" : num(p.h);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar escala y acotación de una fachada en un A4">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Lámina A4 · 2400 × 1200 mm" />

      <Badge x={312} y={25} text={`1:${d} · ${num(p.w)} mm`} tone={fits ? (d === 10 ? "ok" : "blue") : "warn"} w={108} />
      <Badge x={422} y={25} text={fits ? "cabe ✓" : "se sale ✗"} tone={fits ? "ok" : "warn"} w={86} />

      {/* Folio A4 útil */}
      <rect x={ax} y={ay} width={aw} height={ah} rx={4} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={solved ? 2 : 1.4} />
      <text x={ax + 2} y={ay - 6} fontSize={9} fontWeight={700} fill={TPAL.muted}>
        A4 ÚTIL (277 × 190 mm)
      </text>

      {/* Fachada dibujada */}
      <rect
        x={ox}
        y={oy}
        width={dw}
        height={dh}
        fill={fits ? TPAL.blueprintSoft : TPAL.warnSoft}
        stroke={fits ? TPAL.blueprint : TPAL.warn}
        strokeWidth={1.6}
      />
      {!fits && (
        <rect
          x={ax + aw}
          y={oy}
          width={Math.max(4, q(ox + dw - (ax + aw)))}
          height={dh}
          fill={`url(#${id}-warn-hatch)`}
          stroke={TPAL.warn}
          strokeWidth={1.2}
        />
      )}

      {/* Cotas limpias vs cruzadas */}
      {state.cleanDims ? (
        <g>
          <DimLine x1={ox} y1={oy + dh} x2={ox + Math.min(dw, aw - 24)} y2={oy + dh} label={lblW} offset={15} color={state.realMeasure ? TPAL.ok : TPAL.warn} />
          <DimLine x1={ox} y1={oy} x2={ox} y2={oy + dh} label={lblH} offset={24} color={state.realMeasure ? TPAL.ok : TPAL.warn} />
        </g>
      ) : (
        <g>
          <line x1={ox} x2={ox + Math.min(dw, aw - 24)} y1={oy + dh / 2} y2={oy + dh / 2} stroke={TPAL.warn} strokeWidth={1.5} />
          <line x1={ox + Math.min(dw, aw - 24) / 2} x2={ox + Math.min(dw, aw - 24) / 2} y1={oy} y2={oy + dh} stroke={TPAL.warn} strokeWidth={1.5} />
          <Badge x={q(ox + Math.min(dw, aw - 24) / 2)} y={q(oy + dh / 2)} text={`${lblW} × ${lblH}`} tone="warn" w={88} />
        </g>
      )}

      {/* 3 botones de control debajo de la lámina */}
      <SvgButton
        x={22}
        y={236}
        w={136}
        h={30}
        label={`escala: 1:${d}`}
        aria={`escala: 1:${d}`}
        onPress={() => onSet({ scaleIdx: (state.scaleIdx + 1) % SCALES.length })}
        color={fits && d === 10 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={236}
        w={136}
        h={30}
        label={`cifra: ${state.realMeasure ? "real" : "papel"}`}
        aria={`cifra: ${state.realMeasure ? "medida real" : "medida papel"}`}
        onPress={() => onSet({ realMeasure: !state.realMeasure })}
        color={state.realMeasure ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={322}
        y={236}
        w={136}
        h={30}
        label={`cotas: ${state.cleanDims ? "limpias" : "cruzadas"}`}
        aria={`cotas: ${state.cleanDims ? "fuera limpias" : "cruzadas"}`}
        onPress={() => onSet({ cleanDims: !state.cleanDims })}
        color={state.cleanDims ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Elige la mayor escala que quepa, con cotas reales y limpias" tone="blue" w={356} />
    </svg>
  );
}

export default function L08AcotacionEscalas() {
  const [state, setState] = useNotebookState("tec2-08", INITIAL, validate);
  const result = state.checked ? checkScaleSheet(state.scaleIdx, state.realMeasure, state.cleanDims) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Reglas de acotación",
      beats: 2,
      tutor: {
        say: ["Las cotas dan siempre la medida real en milímetros, fuera de la pieza y sin repetirse."],
        doubts: [{ id: "unidad", label: "¿Por qué no se escribe «mm»?", message: "Porque en dibujo técnico se sobreentiende que todas las cotas van en milímetros salvo aviso." }],
      },
    },
    {
      title: "Escalas normalizadas",
      beats: 2,
      tutor: {
        say: ["Reducción para objetos grandes, natural 1:1 y ampliación para piezas diminutas."],
        doubts: [{ id: "orden", label: "¿Cuál es el dibujo y cuál el real?", message: "Siempre dibujo : real. 1:10 es diez veces más pequeño; 5:1 es cinco veces más grande." }],
      },
    },
    {
      title: "Convertir medidas",
      beats: 2,
      tutor: {
        say: ["Para pasar al papel divides por el denominador de la escala; para saber el tamaño real multiplicas."],
        doubts: [{ id: "a4", label: "¿Cuánto mide un A4 útil?", message: "El folio es 297 × 210 mm; descontando los márgenes quedan unos 277 × 190 mm útiles." }],
      },
    },
    {
      title: "Prepara la lámina a escala",
      done: solved,
      tutor: {
        say: ["Elige la mayor escala normalizada que quepa en el A4 y corrige cifras y líneas de cota."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2400 ÷ 5 = 480 mm (no cabe). 2400 ÷ 10 = 240 mm (cabe justo). Activa medida real y cotas limpias." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-08" title="Acotación y escalas normalizadas" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; medidas claras">Reglas de acotación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada medida se acota una sola vez, fuera de la pieza, con líneas finas que no se cruzan y en milímetros sin unidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los círculos llevan diámetro (Ø) y los arcos, radio (R). Pulsa el botón para comparar con los errores más comunes.</p>
                  </Reveal>
                </div>
                <div>
                  <DimensionRulesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dibujo frente a realidad">Escalas normalizadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se usan escalas normalizadas de reducción (1:2, 1:5, 1:10…), natural (1:1) y ampliación (2:1, 5:1…).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Aunque cambie la escala, el número escrito en la cota es siempre la medida real de la pieza.</p>
                  </Reveal>
                </div>
                <div>
                  <ScalesTableScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; del objeto al papel">Convertir medidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para pasar una pared de 2400 mm a escala 1:50 divides 2400 entre 50: 48 mm en el papel.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para ir del papel a la realidad multiplicas: 36 mm a escala 1:20 representan 720 mm reales.</p>
                    <Note tone="blue">En un folio A4 útil dispones de 277 × 190 mm.</Note>
                  </Reveal>
                </div>
                <div>
                  <ConversionScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara la lámina a escala</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Debes dibujar una fachada de 2400 × 1200 mm en un A4 útil (277 × 190 mm) con la mayor escala normalizada posible y bien acotada.</p>
                <p className="nb-caption">Pulsa los tres botones bajo el folio para ajustar la escala, las cifras y la colocación de las cotas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ScaleSheetChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
