"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 3. Perspectivas: isométrica, caballera y cónica. */

export const SYSTEMS = ["isométrica", "caballera", "cónica"] as const;
export const COEFFS = [0.5, 0.75, 1] as const;
export const ANGLES = [30, 45, 60] as const;
export const REAL_DEPTH = 40;
export const drawnDepth = (coeffIdx: number) => REAL_DEPTH * COEFFS[coeffIdx];

export function checkPerspective(sysIdx: number, coeffIdx: number, angleIdx: number) {
  const sys = SYSTEMS[sysIdx];
  const coeff = COEFFS[coeffIdx];
  const angle = ANGLES[angleIdx];
  if (sys !== "caballera") {
    return { ok: false, message: `Ahora está en perspectiva ${sys}; el encargo pide caballera normalizada.` };
  }
  if (angle !== 45) {
    return { ok: false, message: `En caballera el eje de profundidad se traza a 45° (ahora está a ${angle}°).` };
  }
  if (coeff !== 0.5) {
    return { ok: false, message: `Con coeficiente ${num(coeff)} la profundidad sale de ${num(drawnDepth(coeffIdx))} mm; en caballera normalizada se reduce a 0,5 (20 mm).` };
  }
  return { ok: true, message: "Conseguido: caballera normalizada a 45° con reducción 0,5 (40 mm reales se dibujan como 20 mm)." };
}

type State = { sysIdx: number; coeffIdx: number; angleIdx: number; checked: boolean };
const INITIAL: State = { sysIdx: 0, coeffIdx: 2, angleIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    sysIdx: inIdx(s.sysIdx, SYSTEMS.length) ? (s.sysIdx as number) : INITIAL.sysIdx,
    coeffIdx: inIdx(s.coeffIdx, COEFFS.length) ? (s.coeffIdx as number) : INITIAL.coeffIdx,
    angleIdx: inIdx(s.angleIdx, ANGLES.length) ? (s.angleIdx as number) : INITIAL.angleIdx,
    checked: s.checked === true,
  };
};

function CompareAxesScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showAngles, setShowAngles] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de ejes en caballera e isométrica">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Caballera vs isométrica" />

      {/* Caballera */}
      <rect x={24} y={48} width={206} height={212} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <Badge x={127} y={68} text="CABALLERA" tone="blue" w={104} />
      <line x1={96} y1={194} x2={176} y2={194} stroke={TPAL.ink} strokeWidth={1.6} />
      <line x1={96} y1={194} x2={96} y2={114} stroke={TPAL.ink} strokeWidth={1.6} />
      <line x1={96} y1={194} x2={152} y2={138} stroke={TPAL.warn} strokeWidth={1.8} />
      <rect x={96} y={138} width={56} height={56} fill={`${TPAL.blueprint}20`} stroke={TPAL.blueprint} strokeWidth={1.6} />
      <polygon points="96,138 124,110 180,110 152,138" fill="#dbeafe" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <polygon points="152,138 180,110 180,166 152,194" fill="#93c5fd" stroke={TPAL.blueprint} strokeWidth={1.3} />
      {showAngles && <Badge x={148} y={208} text="90° · 45° · ×0,5" tone="warn" w={106} />}
      <text x={127} y={244} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        frente real · fondo reducido
      </text>

      {/* Isométrica */}
      <rect x={250} y={48} width={206} height={212} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={353} y={68} text="ISOMÉTRICA" tone="ok" w={106} />
      <polygon points="353,108 403,137 353,166 303,137" fill="#d1fae5" stroke={TPAL.ok} strokeWidth={1.5} />
      <polygon points="303,137 353,166 353,218 303,189" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.5} />
      <polygon points="353,166 403,137 403,189 353,218" fill="#6ee7b7" stroke={TPAL.ok} strokeWidth={1.5} />
      {showAngles && <Badge x={353} y={224} text="120° · 120° · 120°" tone="ok" w={116} />}
      <text x={353} y={244} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        3 ejes iguales · sin deformar
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={274}
          w={200}
          h={26}
          label="Ver ángulos y reducción"
          active={showAngles}
          color={TPAL.accent}
          ariaLabel="Ver ángulos y reducción"
          onClick={() => setShowAngles((v) => !v)}
        />
      )}
    </svg>
  );
}

function ConicScene({ beat }: { beat: number }) {
  const id = useTecId();
  const pf = { x: 356, y: 122 };
  const front = { x: 64, y: 150, w: 94, h: 78 };
  const backX1 = q(front.x + (pf.x - front.x) * 0.42);
  const backY1 = q(front.y + (pf.y - front.y) * 0.42);
  const backX2 = q(front.x + front.w + (pf.x - (front.x + front.w)) * 0.42);
  const backY2 = q(front.y + front.h + (pf.y - (front.y + front.h)) * 0.42);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Perspectiva cónica con línea de horizonte y punto de fuga">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Perspectiva cónica · punto de fuga" />

      {/* Línea de horizonte */}
      <line x1={26} x2={454} y1={pf.y} y2={pf.y} stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="6 4" />
      <text x={34} y={pf.y - 6} fontSize={9.5} fontWeight={700} fill={TPAL.blueprintDark}>
        LH (línea de horizonte)
      </text>

      {/* Rayos de fuga */}
      <line x1={front.x} y1={front.y} x2={pf.x} y2={pf.y} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1.1} />
      <line x1={front.x + front.w} y1={front.y} x2={pf.x} y2={pf.y} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1.1} />
      <line x1={front.x + front.w} y1={front.y + front.h} x2={pf.x} y2={pf.y} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1.1} />

      {/* Prisma en cónica */}
      <polygon points={`${front.x},${front.y} ${backX1},${backY1} ${backX2},${backY1} ${front.x + front.w},${front.y}`} fill="#dbeafe" stroke={TPAL.blueprintDark} strokeWidth={1.4} />
      <polygon points={`${front.x + front.w},${front.y} ${backX2},${backY1} ${backX2},${backY2} ${front.x + front.w},${front.y + front.h}`} fill="#93c5fd" stroke={TPAL.blueprintDark} strokeWidth={1.4} />
      <rect x={front.x} y={front.y} width={front.w} height={front.h} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.8} />

      {/* Punto de fuga */}
      <circle cx={pf.x} cy={pf.y} r={5} fill={TPAL.warn} />
      <Badge x={356} y={96} text="PF (fuga)" tone="warn" w={82} />

      {beat >= 1 && <Badge x={240} y={276} text="Las paralelas de fondo convergen en el punto de fuga" tone="blue" w={332} />}
    </svg>
  );
}

function WhenToUseScene() {
  const id = useTecId();
  const cards = [
    { name: "Caballera", use: "Piezas con muchos arcos frontales (sin deformarlos)", tone: "blue" as const, y: 50 },
    { name: "Isométrica", use: "Manuales de montaje, piezas 3D y despieces", tone: "ok" as const, y: 128 },
    { name: "Cónica", use: "Arquitectura y cómo ve el ojo humano", tone: "accent" as const, y: 206 },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuándo usar cada perspectiva">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Elegir la perspectiva" />
      {cards.map((c) => (
        <g key={c.name}>
          <rect x={28} y={c.y} width={424} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          <Badge x={92} y={c.y + 32} text={c.name} tone={c.tone} w={96} />
          <text x={156} y={c.y + 36} fontSize={11} fill={TPAL.ink}>
            {c.use}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PerspectiveChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const sys = SYSTEMS[state.sysIdx];
  const coeff = COEFFS[state.coeffIdx];
  const angle = ANGLES[state.angleIdx];
  const depthMm = drawnDepth(state.coeffIdx);

  // Bloque 60 × 40 × 40 mm dibujado en zona izquierda [40..256]
  const ox = 86;
  const oy = 186;
  const fw = 92;
  const fh = 62;
  const rad = (angle * Math.PI) / 180;
  const dLen = 62 * coeff;
  const dx = q(Math.cos(rad) * dLen);
  const dy = q(Math.sin(rad) * dLen);
  const stroke = solved ? TPAL.ok : TPAL.blueprintDark;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar perspectiva caballera normalizada">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cubo 60×40×40 mm" />

      <Badge x={312} y={25} text={sys} tone={sys === "caballera" ? "ok" : "blue"} w={86} />
      <Badge x={412} y={25} text={`fondo: ${num(depthMm)} mm`} tone={coeff === 0.5 ? "ok" : "warn"} w={102} />

      <rect x={24} y={46} width={224} height={176} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 1.8 : 1.2} />

      {sys === "caballera" && (
        <g>
          <polygon points={`${ox},${oy - fh} ${q(ox + dx)},${q(oy - fh - dy)} ${q(ox + fw + dx)},${q(oy - fh - dy)} ${ox + fw},${oy - fh}`} fill="#dbeafe" stroke={stroke} strokeWidth={1.5} />
          <polygon points={`${ox + fw},${oy - fh} ${q(ox + fw + dx)},${q(oy - fh - dy)} ${q(ox + fw + dx)},${q(oy - dy)} ${ox + fw},${oy}`} fill="#93c5fd" stroke={stroke} strokeWidth={1.5} />
          <rect x={ox} y={oy - fh} width={fw} height={fh} fill={TPAL.blueprintSoft} stroke={stroke} strokeWidth={1.8} />
          <line x1={ox + fw} x2={q(ox + fw + 32)} y1={oy} y2={oy} stroke={TPAL.muted} strokeDasharray="3 2" strokeWidth={1} />
          <text x={q(ox + fw + 18)} y={oy + 14} fontSize={9.5} fontWeight={700} fill={angle === 45 ? TPAL.ok : TPAL.warn}>
            {`${angle}°`}
          </text>
        </g>
      )}

      {sys === "isométrica" && (
        <g>
          <polygon points="136,78 190,108 136,138 82,108" fill="#d1fae5" stroke={TPAL.ok} strokeWidth={1.5} />
          <polygon points="82,108 136,138 136,192 82,162" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.5} />
          <polygon points="136,138 190,108 190,162 136,192" fill="#6ee7b7" stroke={TPAL.ok} strokeWidth={1.5} />
          <text x={136} y={208} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
            3 ejes a 120°
          </text>
        </g>
      )}

      {sys === "cónica" && (
        <g>
          <line x1={38} x2={234} y1={94} y2={94} stroke={TPAL.accent} strokeDasharray="5 3" strokeWidth={1.2} />
          <circle cx={210} cy={94} r={4} fill={TPAL.warn} />
          <line x1={68} y1={128} x2={210} y2={94} stroke={TPAL.muted} strokeDasharray="3 3" />
          <line x1={142} y1={128} x2={210} y2={94} stroke={TPAL.muted} strokeDasharray="3 3" />
          <line x1={142} y1={190} x2={210} y2={94} stroke={TPAL.muted} strokeDasharray="3 3" />
          <polygon points="68,128 124,114 169,114 142,128" fill="#ede9fe" stroke={TPAL.accent} strokeWidth={1.3} />
          <polygon points="142,128 169,114 169,152 142,190" fill="#c4b5fd" stroke={TPAL.accent} strokeWidth={1.3} />
          <rect x={68} y={128} width={74} height={62} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.7} />
          <text x={210} y={84} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.warn}>
            PF
          </text>
        </g>
      )}

      {/* Panel derecho de telemetría */}
      <rect x={262} y={46} width={194} height={176} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={276} y={68} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        PARÁMETROS ACTUALES
      </text>
      <text x={276} y={96} fontSize={12} fontWeight={700} fill={TPAL.ink}>
        {`Sistema: ${sys}`}
      </text>
      <text x={276} y={122} fontSize={12} fill={TPAL.ink}>
        {`Ángulo fuga: ${angle}°`}
      </text>
      <text x={276} y={148} fontSize={12} fill={TPAL.ink}>
        {`Reducción: ${num(coeff)}`}
      </text>
      <text x={276} y={178} fontSize={12.5} fontWeight={700} fill={coeff === 0.5 && sys === "caballera" ? TPAL.ok : TPAL.blueprint}>
        {`40 · ${num(coeff)} = ${num(depthMm)} mm`}
      </text>

      {/* 3 botones de control */}
      <SvgButton x={24} y={240} w={136} h={30} label={`sistema: ${sys}`} aria={`sistema: ${sys}`} onPress={() => onSet({ sysIdx: (state.sysIdx + 1) % SYSTEMS.length })} color={sys === "caballera" ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={172} y={240} w={136} h={30} label={`coef.: ${num(coeff)}`} aria={`coeficiente: ${num(coeff)}`} onPress={() => onSet({ coeffIdx: (state.coeffIdx + 1) % COEFFS.length })} color={coeff === 0.5 ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={240} w={136} h={30} label={`ejes: ${angle}°`} aria={`ejes: ${angle}°`} onPress={() => onSet({ angleIdx: (state.angleIdx + 1) % ANGLES.length })} color={angle === 45 ? TPAL.ok : TPAL.accent} />

      <Badge x={240} y={292} text="Objetivo: caballera normalizada (45° y reducción 0,5)" tone="blue" w={316} />
    </svg>
  );
}

export default function L09Perspectivas() {
  const [state, setState] = useNotebookState("tec2-09", INITIAL, validate);
  const result = state.checked ? checkPerspective(state.sysIdx, state.coeffIdx, state.angleIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Caballera e isométrica",
      beats: 2,
      tutor: {
        say: ["Caballera deja el frente intacto y reduce el fondo; isométrica reparte los tres ejes a 120°."],
        doubts: [{ id: "reducir", label: "¿Por qué se reduce el fondo?", message: "Sin reducir, la profundidad en caballera parece demasiado alargada a la vista." }],
      },
    },
    {
      title: "Perspectiva cónica",
      beats: 2,
      tutor: {
        say: ["Es la más parecida a cómo vemos: las líneas paralelas de profundidad se juntan en un punto de fuga."],
        doubts: [{ id: "uso", label: "¿Se usa para acotar piezas?", message: "No: las medidas se deforman con la distancia; sirve para visualizar espacios o edificios." }],
      },
    },
    {
      title: "Cuándo usar cada una",
      beats: 1,
      tutor: {
        say: ["Cada sistema responde a una necesidad distinta de dibujo o comunicación."],
        doubts: [{ id: "manual", label: "¿Cuál llevan los manuales?", message: "Isométrica en casi todos los manuales de montaje porque se entiende de un vistazo." }],
      },
    },
    {
      title: "Configura caballera normalizada",
      done: solved,
      tutor: {
        say: ["Cambia sistema, coeficiente de reducción y ángulo del eje hasta obtener caballera normalizada."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Caballera, eje de fuga a 45° y coeficiente 0,5 (profundidad dibujada = 20 mm)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-09" title="Perspectivas: isométrica, caballera y cónica" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; volumen en un dibujo">Caballera e isométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En caballera la cara frontal conserva su forma real y el fondo se inclina a 45° reducido a la mitad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En isométrica los tres ejes forman 120° entre sí. Pulsa el botón para mostrar ángulos y reducción.</p>
                  </Reveal>
                </div>
                <div>
                  <CompareAxesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; visión real">Perspectiva cónica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Imita la visión humana: los objetos lejanos se ven más pequeños.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Todas las líneas de profundidad convergen en un punto de fuga (PF) sobre la línea de horizonte (LH).</p>
                    <Note tone="blue">Se usa mucho en arquitectura e ilustración, pero no para acotar piezas de taller.</Note>
                  </Reveal>
                </div>
                <div>
                  <ConicScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; criterio de elección">Cuándo usar cada una</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>No existe una perspectiva mejor para todo: elige según si necesitas frentes con círculos, claridad de montaje o sensación de espacio real.</p>
                </div>
                <div>
                  <WhenToUseScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura caballera normalizada</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Representa este bloque de 60 × 40 × 40 mm en perspectiva caballera normalizada (profundidad reducida a la mitad y ángulo correcto).</p>
                <p className="nb-caption">Pulsa los tres botones inferiores para ajustar sistema, coeficiente y ángulo de ejes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PerspectiveChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
