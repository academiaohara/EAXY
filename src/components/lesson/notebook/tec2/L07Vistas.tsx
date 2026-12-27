"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";

/** Tecnología 2.º ESO · 02 Dibujo técnico y diseño digital · 1. Croquis y vistas normalizadas. */

/** Cuadrícula 2×2 de alturas [A1, A2, B1, B2] donde fila A es el fondo y fila B es el frente. */
export type Heights = [number, number, number, number];
export const TARGET_FRONT: readonly [number, number] = [3, 1];
export const TARGET_LEFT: readonly [number, number] = [3, 2];

export const frontProfile = (h: Heights): [number, number] => [Math.max(h[0], h[2]), Math.max(h[1], h[3])];
export const leftProfile = (h: Heights): [number, number] => [Math.max(h[0], h[1]), Math.max(h[2], h[3])];

export function checkBlockViews(h: Heights) {
  const f = frontProfile(h);
  const l = leftProfile(h);
  const fOk = f[0] === TARGET_FRONT[0] && f[1] === TARGET_FRONT[1];
  const lOk = l[0] === TARGET_LEFT[0] && l[1] === TARGET_LEFT[1];
  if (!fOk && !lOk) {
    return { ok: false, message: `El alzado sale [${f[0]}, ${f[1]}] (objetivo [3, 1]) y el perfil [${l[0]}, ${l[1]}] (objetivo [3, 2]).` };
  }
  if (!fOk) return { ok: false, message: `El perfil ya coincide, pero el alzado sale [${f[0]}, ${f[1]}] y debe ser [3, 1].` };
  if (!lOk) return { ok: false, message: `El alzado ya coincide, pero el perfil izquierdo sale [${l[0]}, ${l[1]}] y debe ser [3, 2].` };
  return { ok: true, message: `Conseguido: con alturas [${h.join(", ")}] el alzado es [3, 1] y el perfil izquierdo es [3, 2].` };
}

type State = { heights: Heights; checked: boolean };
const INITIAL: State = { heights: [1, 1, 1, 1], checked: false };
const inH = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 3;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const hs = s.heights;
  const ok = Array.isArray(hs) && hs.length === 4 && hs.every(inH);
  return { heights: ok ? ([...hs] as Heights) : INITIAL.heights, checked: s.checked === true };
};

function SketchVsPlanScene({ beat }: { beat: number }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre croquis a mano alzada y plano normalizado">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Del croquis al plano" />

      {/* Croquis */}
      <rect x={24} y={48} width={196} height={212} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
      <Badge x={122} y={68} text="CROQUIS" tone="warn" w={92} />
      <path d="M64,186 l2,-62 l58,-2 l1,26 l56,2 l-2,36 z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} strokeLinejoin="round" />
      <line x1={64} x2={180} y1={198} y2={198} stroke={TPAL.muted} strokeWidth={1.1} strokeDasharray="3 2" />
      <text x={122} y={214} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        ~60 mm
      </text>
      <text x={122} y={236} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        mano alzada · rápido
      </text>
      <text x={122} y={250} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        cotas esenciales
      </text>

      <ForceArrow x1={226} y1={154} x2={254} y2={154} color={TPAL.blueprint} width={2.2} />

      {/* Plano */}
      <rect x={260} y={48} width={196} height={212} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <Badge x={358} y={68} text="PLANO" tone="blue" w={84} />
      <path d="M300,182 v-60 h58 v26 h58 v34 z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.9} strokeLinejoin="round" />
      <DimLine x1={300} y1={182} x2={416} y2={182} label="60" offset={16} color={TPAL.blueprint} />
      <text x={358} y={236} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        CAD / regla · a escala
      </text>
      <text x={358} y={250} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        normas ISO y cajetín
      </text>

      {beat >= 1 && <Badge x={240} y={288} text="El croquis captura la idea; el plano sirve para fabricar" tone="ok" w={322} />}
    </svg>
  );
}

function EuropeanViewsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [guides, setGuides] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Disposición de vistas en el sistema europeo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Sistema europeo · 3 vistas" />

      {/* Alzado */}
      <rect x={44} y={54} width={118} height={82} rx={6} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
      <path d="M62,122 v-48 h34 v24 h48 v24 z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} strokeLinejoin="round" />
      <text x={103} y={148} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        ALZADO (frente)
      </text>

      {/* Planta (debajo del alzado) */}
      <rect x={44} y={170} width={118} height={82} rx={6} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
      <rect x={62} y={188} width={82} height={46} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.7} />
      <line x1={96} x2={96} y1={188} y2={234} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={103} y={264} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        PLANTA (arriba)
      </text>

      {/* Perfil izquierdo (a la derecha del alzado) */}
      <rect x={198} y={54} width={104} height={82} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
      <rect x={222} y={74} width={56} height={48} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.7} />
      <line x1={222} x2={278} y1={98} y2={98} stroke={TPAL.accent} strokeWidth={1.4} />
      <text x={250} y={148} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent}>
        PERFIL IZQ.
      </text>

      {/* Líneas de correspondencia */}
      {guides && (
        <g pointerEvents="none">
          <line x1={62} x2={62} y1={122} y2={188} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
          <line x1={96} x2={96} y1={98} y2={188} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
          <line x1={144} x2={144} y1={98} y2={188} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
          <line x1={144} x2={222} y1={74} y2={74} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
          <line x1={144} x2={222} y1={98} y2={98} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
          <line x1={144} x2={222} y1={122} y2={122} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
        </g>
      )}

      {/* Mini pieza 3D de referencia */}
      <rect x={324} y={54} width={132} height={198} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={390} y={72} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        PIEZA 3D
      </text>
      <IsoBlock x={348} y={142} w={74} h={30} dx={14} dy={-10} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#93c5fd" stroke={TPAL.blueprint} />
      <IsoBlock x={348} y={114} w={30} h={28} dx={14} dy={-10} frontFill={TPAL.blueprintSoft} topFill="#eff6ff" sideFill="#93c5fd" stroke={TPAL.blueprint} />
      <text x={390} y={208} textAnchor="middle" fontSize={9.5} fill={TPAL.ink}>
        se alinea siempre
      </text>
      <text x={390} y={222} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        ancho, alto y fondo
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={278}
          w={200}
          h={24}
          label="Ver líneas de proyección"
          active={guides}
          color={TPAL.blueprint}
          ariaLabel="Ver líneas de proyección"
          onClick={() => setGuides((v) => !v)}
        />
      )}
    </svg>
  );
}

function LinesScene({ beat }: { beat: number }) {
  const id = useTecId();
  const rows = [
    { name: "Gruesa continua", use: "Contornos y aristas visibles", w: 2.8, dash: undefined, color: TPAL.ink },
    { name: "Fina continua", use: "Cotas, rayados y referencias", w: 1.1, dash: undefined, color: TPAL.blueprint },
    { name: "De trazos", use: "Aristas ocultas", w: 1.4, dash: "6 4", color: TPAL.warn },
    { name: "Trazo y punto", use: "Ejes de simetría y centros", w: 1.2, dash: "10 3 2 3", color: TPAL.ok },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de líneas normalizadas en dibujo técnico">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Líneas normalizadas (ISO)" />

      {rows.map((r, k) => {
        const y = 52 + k * 58;
        const show = k < 2 || beat >= 1;
        return (
          <g key={r.name} opacity={show ? 1 : 0.25}>
            <rect x={28} y={y} width={424} height={46} rx={8} fill="#ffffff" stroke={show ? TPAL.panelBorder : "#e2e8f0"} strokeWidth={1.2} />
            <line x1={44} x2={166} y1={y + 23} y2={y + 23} stroke={r.color} strokeWidth={r.w} strokeDasharray={r.dash} strokeLinecap="round" />
            <text x={184} y={y + 20} fontSize={11.5} fontWeight={700} fill={r.color}>
              {r.name}
            </text>
            <text x={184} y={y + 36} fontSize={10} fill={TPAL.muted}>
              {r.use}
            </text>
          </g>
        );
      })}

      <Badge x={240} y={292} text="Cada línea comunica un dato distinto sin añadir texto" tone="blue" w={310} />
    </svg>
  );
}

function ViewBar({
  x,
  y,
  title,
  current,
  target,
}: {
  x: number;
  y: number;
  title: string;
  current: readonly [number, number];
  target: readonly [number, number];
}) {
  const match = current[0] === target[0] && current[1] === target[1];
  const cellW = 46;
  const unitH = 18;
  const base = y + 72;

  return (
    <g>
      <rect x={x} y={y} width={114} height={98} rx={8} fill="#ffffff" stroke={match ? TPAL.ok : TPAL.panelBorder} strokeWidth={match ? 1.8 : 1.2} />
      <text x={q(x + 57)} y={y + 14} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={match ? TPAL.ok : TPAL.muted}>
        {title}
      </text>
      {[0, 1].map((i) => {
        const cx = x + 11 + i * cellW;
        const ch = current[i] * unitH;
        const th = target[i] * unitH;
        return (
          <g key={i}>
            {/* Silueta objetivo punteada */}
            {th > 0 && (
              <rect
                x={cx}
                y={base - th}
                width={cellW - 4}
                height={th}
                fill="none"
                stroke={TPAL.accent}
                strokeWidth={1.6}
                strokeDasharray="4 3"
              />
            )}
            {/* Vista actual */}
            {ch > 0 && (
              <rect
                x={cx + 2}
                y={base - ch + 2}
                width={cellW - 8}
                height={Math.max(2, ch - 2)}
                fill={match ? TPAL.okSoft : TPAL.blueprintSoft}
                stroke={match ? TPAL.ok : TPAL.blueprint}
                strokeWidth={1.4}
              />
            )}
          </g>
        );
      })}
      <line x1={x + 8} x2={x + 106} y1={base} y2={base} stroke={TPAL.steelStroke} strokeWidth={1.4} />
      <text x={q(x + 57)} y={y + 90} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={match ? TPAL.ok : TPAL.ink}>
        {`[${current[0]}, ${current[1]}] / [${target[0]}, ${target[1]}]`}
      </text>
    </g>
  );
}

function ViewsChallengeScene({
  state,
  solved,
  onSetHeight,
}: {
  state: State;
  solved: boolean;
  onSetHeight: (idx: number, next: number) => void;
}) {
  const id = useTecId();
  const front = frontProfile(state.heights);
  const left = leftProfile(state.heights);
  const labels = ["A1", "A2", "B1", "B2"] as const;
  const totalCubes = state.heights.reduce((a, b) => a + b, 0);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar alturas 2 por 2 para cumplir alzado y perfil">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Planta 2×2 · alturas" />

      <Badge x={338} y={25} text={`${totalCubes} cubos`} tone={solved ? "ok" : "blue"} w={76} />
      <Badge
        x={424}
        y={25}
        text={front[0] === TARGET_FRONT[0] && front[1] === TARGET_FRONT[1] && left[0] === TARGET_LEFT[0] && left[1] === TARGET_LEFT[1] ? "coincide ✓" : "ajusta"}
        tone={front[0] === TARGET_FRONT[0] && front[1] === TARGET_FRONT[1] && left[0] === TARGET_LEFT[0] && left[1] === TARGET_LEFT[1] ? "ok" : "warn"}
        w={78}
      />

      {/* Planta 2×2 interactiva */}
      <rect x={24} y={48} width={196} height={212} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 1.8 : 1.2} />
      <text x={122} y={66} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        PULSA UNA CASILLA (+1 HASTA 3)
      </text>

      {labels.map((lbl, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = 42 + col * 84;
        const cy = 78 + row * 82;
        const val = state.heights[idx];
        const shade = ["#f8fafc", "#dbeafe", "#93c5fd", "#3b82f6"][val];
        const onKey = (e: KeyboardEvent<SVGGElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            onSetHeight(idx, (val + 1) % 4);
          } else if (e.key === "ArrowUp" || e.key === "ArrowRight") {
            e.preventDefault();
            e.stopPropagation();
            onSetHeight(idx, Math.min(3, val + 1));
          } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
            e.preventDefault();
            e.stopPropagation();
            onSetHeight(idx, Math.max(0, val - 1));
          }
        };
        return (
          <g
            key={lbl}
            role="button"
            tabIndex={0}
            aria-label={`casilla ${lbl}: ${val}`}
            data-notebook-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              onSetHeight(idx, (val + 1) % 4);
            }}
            onKeyDown={onKey}
          >
            <rect x={cx} y={cy} width={76} height={72} rx={8} fill={shade} stroke={val === 0 ? TPAL.muted : TPAL.blueprintDark} strokeWidth={1.5} />
            <text x={cx + 38} y={cy + 22} textAnchor="middle" fontSize={10} fontWeight={700} fill={val === 3 ? "#dbeafe" : TPAL.muted} pointerEvents="none">
              {lbl}
            </text>
            <text x={cx + 38} y={cy + 48} textAnchor="middle" fontSize={22} fontWeight={700} fill={val === 3 ? "#ffffff" : TPAL.ink} pointerEvents="none">
              {val}
            </text>
          </g>
        );
      })}

      {/* Flechas de observación */}
      <text x={122} y={252} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.blueprintDark}>
        ↑ mirar alzado (frente)
      </text>

      {/* Paneles de proyección en vivo */}
      <ViewBar x={236} y={48} title="ALZADO" current={front} target={TARGET_FRONT} />
      <ViewBar x={356} y={48} title="PERFIL IZQ." current={left} target={TARGET_LEFT} />

      <rect x={236} y={160} width={234} height={100} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.2} />
      <text x={353} y={182} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent}>
        REGLA DE PROYECCIÓN
      </text>
      <text x={353} y={202} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Alzado: altura máxima de cada columna
      </text>
      <text x={353} y={218} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Perfil izq.: altura máxima de cada fila
      </text>
      <text x={353} y={240} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.accent}>
        Línea discontinua = objetivo
      </text>

      <Badge x={240} y={288} text="Hay varias combinaciones válidas · comprueba ambas vistas" tone="blue" w={344} />
    </svg>
  );
}

export default function L07Vistas() {
  const [state, setState] = useNotebookState("tec2-07", INITIAL, validate);
  const result = state.checked ? checkBlockViews(state.heights) : null;
  const solved = result?.ok === true;
  const setHeight = (idx: number, next: number) =>
    setState((s) => ({
      heights: s.heights.map((v, i) => (i === idx ? next : v)) as Heights,
      checked: false,
    }));

  const pages: NotebookPage[] = [
    {
      title: "Del croquis al plano",
      beats: 2,
      tutor: {
        say: ["El croquis se hace rápido a mano alzada; el plano se dibuja a escala y con norma."],
        doubts: [{ id: "mano", label: "¿El croquis lleva medidas?", message: "Sí, las cotas esenciales para no olvidar ningún tamaño al pasarlo a limpio." }],
      },
    },
    {
      title: "Sistema europeo de vistas",
      beats: 2,
      tutor: {
        say: ["Alzado de frente, planta debajo y perfil izquierdo a la derecha del alzado."],
        doubts: [{ id: "derecho", label: "¿Por qué va a la derecha?", message: "Porque en el sistema europeo proyectas detrás del objeto, como una sombra sobre la pared." }],
      },
    },
    {
      title: "Tipos de líneas normalizadas",
      beats: 2,
      tutor: {
        say: ["El grosor y el trazado de cada línea dicen si una arista se ve, está oculta o es un eje."],
        doubts: [{ id: "oculta", label: "¿Siempre se dibujan las ocultas?", message: "Solo cuando aclaran huecos o escalones que no se aprecian en el contorno exterior." }],
      },
    },
    {
      title: "Construye la pieza desde sus vistas",
      done: solved,
      tutor: {
        say: ["Cambia la altura de cada columna hasta que el alzado sea [3, 1] y el perfil izquierdo [3, 2]."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La columna derecha no puede pasar de 1 (A2 ≤ 1, B2 ≤ 1), así que el 3 y el 2 van en la columna izquierda (A1=3, B1=2)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-07" title="Croquis y vistas normalizadas" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de la idea al documento">Del croquis al plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El croquis es un dibujo a mano alzada que respeta las proporciones y recoge las cotas esenciales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El plano es el documento definitivo: dibujado con regla o CAD, a escala y siguiendo normas para que cualquiera lo fabrique.</p>
                  </Reveal>
                </div>
                <div>
                  <SketchVsPlanScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres vistas alineadas">Sistema europeo de vistas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El alzado es la vista principal (de frente). La planta se dibuja debajo del alzado y el perfil izquierdo, a su derecha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Activa las líneas de proyección para ver cómo coinciden anchos, altos y fondos entre las tres vistas.</p>
                    <Note tone="blue">Una pieza nunca tiene las vistas sueltas: siempre guardan alineación.</Note>
                  </Reveal>
                </div>
                <div>
                  <EuropeanViewsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; código visual">Tipos de líneas normalizadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Línea gruesa continua para aristas visibles y línea fina continua para cotas y referencias.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Línea de trazos para aristas ocultas y de trazo y punto para ejes de simetría y centros de agujeros.</p>
                  </Reveal>
                </div>
                <div>
                  <LinesScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye la pieza desde sus vistas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta las alturas (0 a 3 cubos) en la planta 2×2 para que el alzado coincida con [3, 1] y el perfil izquierdo con [3, 2].</p>
                <p className="nb-caption">Pulsa cada casilla o usa las flechas del teclado. Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ViewsChallengeScene state={state} solved={solved} onSetHeight={setHeight} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
