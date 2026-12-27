"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 5. Diseño asistido por ordenador en 2D. */

export const MATRICES = [
  { label: "2×2", cols: 2, rows: 2 },
  { label: "3×2", cols: 3, rows: 2 },
  { label: "3×4", cols: 3, rows: 4 },
] as const;

export const holeCount = (matrixIdx: number) => MATRICES[matrixIdx].cols * MATRICES[matrixIdx].rows;

export function checkLaserFile(matrixIdx: number, rounded: boolean, dimsHidden: boolean, dxf: boolean) {
  const n = holeCount(matrixIdx);
  if (n !== 12) return { ok: false, message: `La matriz tiene ${n} agujeros y el plano de corte pide 12 (3×4).` };
  if (!rounded) return { ok: false, message: "Las esquinas siguen vivas: aplica redondeo para evitar cortes peligrosos." };
  if (!dimsHidden) return { ok: false, message: "La capa de cotas sigue visible: la cortadora láser grabaría las líneas de cota sobre la placa." };
  if (!dxf) return { ok: false, message: "PNG es un mapa de píxeles; exporta en DXF vectorial para la cortadora láser." };
  return { ok: true, message: "Conseguido: placa 3×4 (12 agujeros), esquinas redondeadas, capa cotas oculta y archivo DXF listo para cortar." };
}

type State = { matrixIdx: number; rounded: boolean; dimsHidden: boolean; dxf: boolean; checked: boolean };
const INITIAL: State = { matrixIdx: 0, rounded: false, dimsHidden: false, dxf: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const matrixIdx = typeof s.matrixIdx === "number" && s.matrixIdx >= 0 && s.matrixIdx < MATRICES.length ? s.matrixIdx : INITIAL.matrixIdx;
  return {
    matrixIdx,
    rounded: s.rounded === true,
    dimsHidden: s.dimsHidden === true,
    dxf: s.dxf === true,
    checked: s.checked === true,
  };
};

function EntitiesScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [mirror, setMirror] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órdenes de dibujo, edición y anotación en CAD 2D">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Órdenes CAD 2D" />

      <rect x={24} y={46} width={136} height={70} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <Badge x={92} y={66} text="DIBUJO" tone="blue" w={86} />
      <text x={92} y={96} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        línea · círculo · arco
      </text>

      <rect x={172} y={46} width={136} height={70} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
      <Badge x={240} y={66} text="EDICIÓN" tone="accent" w={86} />
      <text x={240} y={96} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        matriz · simetría · giro
      </text>

      <rect x={320} y={46} width={136} height={70} rx={7} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
      <Badge x={388} y={66} text="ANOTACIÓN" tone="ok" w={98} />
      <text x={388} y={96} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        cotas · textos · tabla
      </text>

      {/* Pieza con simetría */}
      <rect x={44} y={132} width={392} height={126} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <line x1={240} x2={240} y1={144} y2={246} stroke={TPAL.warn} strokeWidth={1.4} strokeDasharray="8 3 2 3" />
      <text x={240} y={142} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.warn}>
        eje simetría
      </text>
      <path d="M240,162 h-92 v68 h42 l16,-24 h34 z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} strokeLinejoin="round" />
      {mirror && (
        <path d="M240,162 h92 v68 h-42 l-16,-24 h-34 z" fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} strokeLinejoin="round" />
      )}

      {beat >= 1 && (
        <ToggleChip
          x={148}
          y={272}
          w={184}
          h={26}
          label="Aplicar simetría"
          active={mirror}
          color={TPAL.accent}
          ariaLabel="Aplicar simetría"
          onClick={() => setMirror((v) => !v)}
        />
      )}
    </svg>
  );
}

function LayersScene() {
  const id = useTecId();
  const [on, setOn] = useState({ contorno: true, ejes: true, cotas: true });
  const toggle = (k: keyof typeof on) => setOn((p) => ({ ...p, [k]: !p[k] }));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capas de contorno, ejes y cotas en CAD 2D">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Capas · encender y apagar" />

      <rect x={44} y={50} width={392} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      {on.contorno && (
        <g>
          <rect x={110} y={96} width={260} height={100} rx={10} fill={`url(#${id}-blueprint)`} stroke={TPAL.blueprint} strokeWidth={2} />
          <circle cx={240} cy={146} r={22} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.8} />
        </g>
      )}
      {on.ejes && (
        <g>
          <line x1={90} x2={390} y1={146} y2={146} stroke={TPAL.warn} strokeWidth={1.3} strokeDasharray="8 3 2 3" />
          <line x1={240} x2={240} y1={76} y2={216} stroke={TPAL.warn} strokeWidth={1.3} strokeDasharray="8 3 2 3" />
        </g>
      )}
      {on.cotas && <DimLine x1={110} y1={196} x2={370} y2={196} label="120 mm" offset={18} color={TPAL.ok} />}

      <ToggleChip x={30} y={260} w={130} h={28} label={`Contorno: ${on.contorno ? "ON" : "OFF"}`} active={on.contorno} color={TPAL.blueprint} ariaLabel="Capa contorno" onClick={() => toggle("contorno")} />
      <ToggleChip x={175} y={260} w={130} h={28} label={`Ejes: ${on.ejes ? "ON" : "OFF"}`} active={on.ejes} color={TPAL.warn} ariaLabel="Capa ejes" onClick={() => toggle("ejes")} />
      <ToggleChip x={320} y={260} w={130} h={28} label={`Cotas: ${on.cotas ? "ON" : "OFF"}`} active={on.cotas} color={TPAL.ok} ariaLabel="Capa cotas" onClick={() => toggle("cotas")} />
    </svg>
  );
}

function ExportScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre archivo vectorial DXF y mapa de píxeles PNG">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Exportación · DXF vs PNG" />

      <rect x={28} y={54} width={202} height={192} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={129} y={76} text="DXF / SVG (vector)" tone="ok" w={140} />
      <circle cx={129} cy={142} r={34} fill="none" stroke={TPAL.ok} strokeWidth={2.2} />
      <text x={129} y={204} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        curvas matemáticas exactas
      </text>
      <text x={129} y={222} textAnchor="middle" fontSize={9.5} fill={TPAL.ink}>
        apto para corte láser / CNC
      </text>

      <rect x={250} y={54} width={202} height={192} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
      <Badge x={351} y={76} text="PNG (píxeles)" tone="warn" w={122} />
      {[-2, -1, 0, 1, 2].map((r) => (
        <rect key={r} x={q(335 + r * 10)} y={q(124 + Math.abs(r) * 8)} width={12} height={12} fill={TPAL.warn} fillOpacity={0.75} />
      ))}
      <text x={351} y={204} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        pierde precisión al ampliar
      </text>
      <text x={351} y={222} textAnchor="middle" fontSize={9.5} fill={TPAL.ink}>
        no sirve para cortar
      </text>

      <Badge x={240} y={276} text="Oculta la capa de cotas antes de enviar el DXF al láser" tone="blue" w={322} />
    </svg>
  );
}

function LaserChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const m = MATRICES[state.matrixIdx];
  const n = holeCount(state.matrixIdx);
  const px = 112;
  const py = 58;
  const pw = 256;
  const ph = 140;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: preparar placa CAD 2D para corte láser">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 2D · corte láser" />

      <Badge x={304} y={25} text={`${n} / 12 agujeros`} tone={n === 12 ? "ok" : "blue"} w={96} />
      <Badge x={412} y={25} text={state.dxf ? "DXF ✓" : "PNG ✗"} tone={state.dxf ? "ok" : "warn"} w={82} />

      {/* Placa metálica */}
      <rect
        x={px}
        y={py}
        width={pw}
        height={ph}
        rx={state.rounded ? 16 : 0}
        fill={`url(#${id}-steel)`}
        stroke={solved ? TPAL.ok : TPAL.steelStroke}
        strokeWidth={solved ? 2.2 : 1.7}
      />

      {/* Matriz de taladros */}
      {Array.from({ length: n }, (_, i) => {
        const c = i % m.cols;
        const r = Math.floor(i / m.cols);
        const cx = q(px + pw / 2 + (c - (m.cols - 1) / 2) * 58);
        const cy = q(py + ph / 2 + (r - (m.rows - 1) / 2) * 28);
        return <circle key={i} cx={cx} cy={cy} r={7} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.5} />;
      })}

      {/* Capa cotas (si está visible, se graba erróneamente) */}
      {!state.dimsHidden && (
        <g>
          <DimLine x1={px} y1={py + ph} x2={px + pw} y2={py + ph} label="120 mm (se grabaría)" offset={16} color={TPAL.warn} />
        </g>
      )}

      {/* 4 botones 2×2 */}
      <SvgButton x={28} y={232} w={204} h={28} label={`matriz: ${m.label} (${n})`} aria={`matriz: ${m.label}`} onPress={() => onSet({ matrixIdx: (state.matrixIdx + 1) % MATRICES.length })} color={n === 12 ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={248} y={232} w={204} h={28} label={`esquinas: ${state.rounded ? "redondeadas" : "vivas"}`} aria={`esquinas: ${state.rounded ? "redondeadas" : "vivas"}`} onPress={() => onSet({ rounded: !state.rounded })} color={state.rounded ? TPAL.ok : TPAL.warn} />
      <SvgButton x={28} y={268} w={204} h={28} label={`capa cotas: ${state.dimsHidden ? "oculta" : "visible"}`} aria={`capa cotas: ${state.dimsHidden ? "oculta" : "visible"}`} onPress={() => onSet({ dimsHidden: !state.dimsHidden })} color={state.dimsHidden ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={268} w={204} h={28} label={`formato: ${state.dxf ? "DXF" : "PNG"}`} aria={`formato: ${state.dxf ? "DXF" : "PNG"}`} onPress={() => onSet({ dxf: !state.dxf })} color={state.dxf ? TPAL.ok : TPAL.warn} />
    </svg>
  );
}

export default function L11Cad2d() {
  const [state, setState] = useNotebookState("tec2-11", INITIAL, validate);
  const result = state.checked ? checkLaserFile(state.matrixIdx, state.rounded, state.dimsHidden, state.dxf) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Dibujo, edición y anotación",
      beats: 2,
      tutor: {
        say: ["CAD divide el trabajo en crear entidades, editarlas (matriz, simetría) y anotarlas."],
        doubts: [{ id: "matriz", label: "¿Qué hace una matriz?", message: "Repite una pieza o agujero en filas y columnas con un paso exacto en un solo comando." }],
      },
    },
    {
      title: "Trabajar por capas",
      beats: 1,
      tutor: {
        say: ["Separar contorno, ejes y cotas en capas te deja ocultar lo que no necesitas al imprimir o cortar."],
        doubts: [{ id: "ocultar", label: "¿Se borra al ocultar?", message: "No: la capa sigue guardada, solo deja de verse o exportarse." }],
      },
    },
    {
      title: "Exportar a la máquina",
      beats: 1,
      tutor: {
        say: ["Las cortadoras láser entienden vectores (DXF, SVG), no imágenes de píxeles (PNG)."],
        doubts: [{ id: "cotas", label: "¿Por qué ocultar las cotas?", message: "Porque la máquina interpreta cada línea visible como un trazo para cortar o grabar." }],
      },
    },
    {
      title: "Prepara la placa para corte láser",
      done: solved,
      tutor: {
        say: ["Configura 12 agujeros en matriz, esquinas redondeadas, capa de cotas oculta y formato DXF."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Matriz 3×4, redondeadas, capa cotas oculta y DXF." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-11" title="Diseño asistido por ordenador en 2D" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; precisión y edición">Dibujo, edición y anotación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En CAD 2D dibujas entidades (línea, rectángulo, círculo) y luego las repites o reflejas con órdenes de edición.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Aplicar simetría» para ver cómo se completa la pieza a partir de la mitad.</p>
                  </Reveal>
                </div>
                <div>
                  <EntitiesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden en el plano">Trabajar por capas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada tipo de información vive en su propia capa: contorno, ejes y cotas.</p>
                  <Note tone="blue">Prueba a apagar y encender cada capa en la lámina.</Note>
                </div>
                <div>
                  <LayersScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; de la pantalla al taller">Exportar a la máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los archivos vectoriales (DXF, SVG) describen curvas exactas que entienden las máquinas de corte láser y vinilo.</p>
                  <p>Antes de exportar, oculta las cotas para no grabar números sobre la pieza.</p>
                </div>
                <div>
                  <ExportScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Prepara la placa para corte láser</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Envía esta placa a la cortadora láser: debe llevar 12 agujeros en matriz, esquinas redondeadas, sin cotas grabadas y en formato vectorial.</p>
                <p className="nb-caption">Pulsa los cuatro botones de configuración bajo la placa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LaserChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
