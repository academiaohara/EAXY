"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 6. Memoria técnica, presentación y trabajo en equipo. */

export const totalMinutes = (times: readonly number[]) => times.reduce((a, b) => a + b, 0);

export function checkPresentation(times: readonly number[], showProto: boolean) {
  const tot = totalMinutes(times);
  if (!showProto) {
    return { ok: false, message: "Incluye la demostración del prototipo funcionando: sin verlo cuesta entender cómo trabaja." };
  }
  if (tot !== 8) {
    return { ok: false, message: `La exposición suma ${tot} minutos y debe durar exactamente 8 minutos.` };
  }
  if (times.some((t) => t > 3)) {
    return { ok: false, message: "Ningún bloque debe pasar de 3 minutos para mantener el ritmo del equipo." };
  }
  if (times[2] < 3) {
    return { ok: false, message: "La demostración en vivo del prototipo necesita al menos 3 minutos." };
  }
  return { ok: true, message: "Conseguido: 8 minutos bien equilibrados y 3 minutos dedicados a probar el prototipo." };
}

type Times = [number, number, number, number];
type State = { times: Times; showProto: boolean; checked: boolean };
const INITIAL: State = { times: [4, 2, 1, 3], showProto: false, checked: false };
const inRange = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 4;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.times) && s.times.length === 4 && s.times.every(inRange);
  return {
    times: ok ? (s.times as Times) : INITIAL.times,
    showProto: typeof s.showProto === "boolean" ? s.showProto : INITIAL.showProto,
    checked: s.checked === true,
  };
};

function DossierScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [progressive, setProgressive] = useState(false);

  const sections = [
    ["1. Problema", "Día 1 · observación"],
    ["2. Solución", "Día 2 · matriz"],
    ["3. Planos", "Día 3 · croquis y cotas"],
    ["4. Presupuesto", "Día 4 · materiales"],
    ["5. Pruebas", "Día 7 · ensayos"],
    ["6. Conclusiones", "Día 8 · mejoras"],
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Apartados de la memoria técnica y su redacción progresiva">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Memoria técnica · dossier del proyecto" />

      <ToggleChip
        x={230}
        y={34}
        w={222}
        h={24}
        label={progressive ? "Ocultar cuándo se escribe" : "Ver cuándo se redacta"}
        active={progressive}
        color={TPAL.blueprint}
        ariaLabel="Ver cuándo se redacta"
        onClick={() => setProgressive((v) => !v)}
      />

      {sections.map(([title, when], k) => {
        const col = k % 2;
        const row = Math.floor(k / 2);
        const x = 32 + col * 214;
        const y = 76 + row * 72;
        return (
          <g key={title}>
            <rect x={x} y={y} width={198} height={58} rx={8} fill="#ffffff" stroke={progressive ? TPAL.ok : TPAL.blueprint} strokeWidth={1.3} />
            <text x={x + 14} y={y + 24} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              {title}
            </text>
            <Badge x={x + 100} y={y + 44} text={progressive ? when : beat >= 1 ? "anotado en clase" : "sección obligatoria"} tone={progressive ? "ok" : "blue"} w={164} />
          </g>
        );
      })}
    </svg>
  );
}

function RolesScene({ beat }: { beat: number }) {
  const id = useTecId();

  const roles = [
    { name: "Coordinación", sub: "plazos y turnos", color: TPAL.blueprint, x: 28, y: 128 },
    { name: "Documentación", sub: "memoria y fotos", color: TPAL.accent, x: 250, y: 128 },
    { name: "Construcción", sub: "corte y montaje", color: TPAL.copperMid, x: 28, y: 214 },
    { name: "Pruebas", sub: "medidas y seguridad", color: TPAL.ok, x: 250, y: 214 },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estructura de presentación y roles de equipo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Presentación y roles de equipo" />

      {/* Hilo de la presentación */}
      {["Problema", "Solución", "Prototipo", "Mejoras"].map((b, k) => (
        <g key={b}>
          <rect x={28 + k * 108} y={42} width={96} height={44} rx={7} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
          <text x={76 + k * 108} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
            {`${k + 1}. ${b}`}
          </text>
        </g>
      ))}
      <Badge x={240} y={104} text="Diapositivas limpias + prototipo en funcionamiento" tone="ok" w={310} />

      {/* 4 roles */}
      {roles.map((r, k) => {
        if (k >= 2 && beat < 1) return null;
        return (
          <g key={r.name}>
            <rect x={r.x} y={r.y} width={202} height={70} rx={8} fill="#ffffff" stroke={r.color} strokeWidth={1.4} />
            <Badge x={r.x + 86} y={r.y + 20} text={r.name.toUpperCase()} tone="blue" w={140} />
            <text x={r.x + 16} y={r.y + 48} fontSize={11} fontWeight={600} fill={TPAL.ink}>
              {r.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function SafetyWorkshopScene({ beat }: { beat: number }) {
  const id = useTecId();

  const items = [
    { label: "Gafas de protección", sub: "al cortar o taladrar", color: TPAL.blueprint, x: 28, y: 44, minBeat: 0 },
    { label: "Pelo recogido y sin colgantes", sub: "evita enganches", color: TPAL.warn, x: 250, y: 44, minBeat: 0 },
    { label: "Mesa limpia y ordenada", sub: "herramientas en su sitio", color: TPAL.ok, x: 28, y: 172, minBeat: 1 },
    { label: "Sujetar con sargento", sub: "nunca con la mano libre", color: TPAL.accent, x: 250, y: 172, minBeat: 1 },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Normas básicas de seguridad en el taller">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Taller · seguridad colectiva" />

      {items.map(
        (it, k) =>
          beat >= it.minBeat && (
            <g key={it.label}>
              <rect x={it.x} y={it.y} width={202} height={110} rx={8} fill="#ffffff" stroke={it.color} strokeWidth={1.4} />
              <circle cx={it.x + 34} cy={it.y + 46} r={16} fill={`${it.color}1e`} stroke={it.color} strokeWidth={1.4} />
              <text x={it.x + 34} y={it.y + 51} textAnchor="middle" fontSize={14} fontWeight={700} fill={it.color}>
                {k + 1}
              </text>
              <text x={it.x + 62} y={it.y + 44} fontSize={11} fontWeight={700} fill={TPAL.ink}>
                {it.label}
              </text>
              <text x={it.x + 62} y={it.y + 62} fontSize={10} fill={TPAL.muted}>
                {it.sub}
              </text>
            </g>
          ),
      )}
    </svg>
  );
}

function PresentationChallengeScene({
  state,
  solved,
  onSetTime,
  onToggleProto,
}: {
  state: State;
  solved: boolean;
  onSetTime: (index: number, value: number) => void;
  onToggleProto: () => void;
}) {
  const id = useTecId();
  const tot = totalMinutes(state.times);
  const labels = ["problema", "diseño", "demostración", "conclusiones"] as const;
  const colors = [TPAL.blueprint, TPAL.accent, TPAL.ok, TPAL.copperMid] as const;

  // Barra proporcional de cronómetro (escala 12 min = 416 px)
  const scale = 416 / 12;
  const segments = state.times.reduce<{ x: number; w: number; idx: number }[]>((acc, t, idx) => {
    const prevEnd = acc.length ? acc[acc.length - 1].x + acc[acc.length - 1].w : 32;
    return [...acc, { x: prevEnd, w: t * scale, idx }];
  }, []);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: repartir 8 minutos de exposición técnica">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cronómetro · exposición de 8 minutos" />

      <Badge x={392} y={25} text={`Total: ${tot} / 8 min`} tone={tot === 8 && solved ? "ok" : tot === 8 ? "blue" : "warn"} w={122} />

      {/* Línea de tiempo 0..12 min */}
      <rect x={32} y={48} width={416} height={32} rx={6} fill="#e2e8f0" />
      {segments.map((seg) => (
        <g key={seg.idx}>
          <rect x={q(seg.x)} y={48} width={q(seg.w - 2)} height={32} rx={4} fill={colors[seg.idx]} />
          <text x={q(seg.x + seg.w / 2)} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
            {`${state.times[seg.idx]}m`}
          </text>
        </g>
      ))}
      <line x1={q(32 + 8 * scale)} x2={q(32 + 8 * scale)} y1={40} y2={85} stroke={TPAL.ink} strokeWidth={2} strokeDasharray="4 3" />
      <text x={q(32 + 8 * scale)} y={102} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        límite 8 min
      </text>

      <SvgButton
        x={124}
        y={114}
        w={232}
        h={28}
        label={`recurso: ${state.showProto ? "mostrar prototipo ✓" : "solo texto ✗"}`}
        aria={`recurso: ${state.showProto ? "mostrar prototipo" : "solo texto"}`}
        onPress={onToggleProto}
        color={state.showProto ? TPAL.ok : TPAL.warn}
      />

      {labels.map((lbl, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 24 : 248;
        const y = row === 0 ? 158 : 228;
        const cx = x + 104;
        const val = state.times[idx];
        const color = colors[idx];
        const onKey = (e: KeyboardEvent<SVGGElement>) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            e.stopPropagation();
            if (val < 4) onSetTime(idx, val + 1);
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            e.stopPropagation();
            if (val > 1) onSetTime(idx, val - 1);
          } else if (e.key === "Home") {
            e.preventDefault();
            e.stopPropagation();
            if (val !== 1) onSetTime(idx, 1);
          } else if (e.key === "End") {
            e.preventDefault();
            e.stopPropagation();
            if (val !== 4) onSetTime(idx, 4);
          }
        };
        return (
          <g key={lbl}>
            <rect x={x} y={y} width={208} height={58} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
            <text x={cx} y={y + 18} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={color}>
              {lbl.toUpperCase()}
            </text>
            <g
              role="button"
              tabIndex={val > 1 ? 0 : -1}
              aria-label={`Restar 1 minuto a ${lbl}`}
              aria-disabled={val <= 1}
              data-notebook-interactive="true"
              style={{ cursor: val > 1 ? "pointer" : "default", opacity: val > 1 ? 1 : 0.45 }}
              onClick={(e) => {
                e.stopPropagation();
                if (val > 1) onSetTime(idx, val - 1);
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && val > 1) {
                  e.preventDefault();
                  e.stopPropagation();
                  onSetTime(idx, val - 1);
                }
              }}
            >
              <rect x={x + 8} y={y + 26} width={58} height={22} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
              <text x={x + 37} y={y + 41} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
                − 1 min
              </text>
            </g>

            <g
              role="button"
              tabIndex={0}
              aria-label={`${lbl}: ${val} min`}
              data-notebook-interactive="true"
              style={{ cursor: "ew-resize" }}
              onKeyDown={onKey}
            >
              <rect x={x + 72} y={y + 26} width={64} height={22} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
              <text x={cx} y={y + 41} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                {`${val} min`}
              </text>
            </g>

            <g
              role="button"
              tabIndex={val < 4 ? 0 : -1}
              aria-label={`Sumar 1 minuto a ${lbl}`}
              aria-disabled={val >= 4}
              data-notebook-interactive="true"
              style={{ cursor: val < 4 ? "pointer" : "default", opacity: val < 4 ? 1 : 0.45 }}
              onClick={(e) => {
                e.stopPropagation();
                if (val < 4) onSetTime(idx, val + 1);
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && val < 4) {
                  e.preventDefault();
                  e.stopPropagation();
                  onSetTime(idx, val + 1);
                }
              }}
            >
              <rect x={x + 142} y={y + 26} width={58} height={22} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
              <text x={x + 171} y={y + 41} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
                + 1 min
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export default function L06MemoriaEquipo() {
  const [state, setState] = useNotebookState("tec2-06", INITIAL, validate);
  const result = state.checked ? checkPresentation(state.times, state.showProto) : null;
  const solved = result?.ok === true;
  const setTime = (index: number, value: number) =>
    setState((s) => ({
      ...s,
      times: s.times.map((t, i) => (i === index ? value : t)) as Times,
      checked: false,
    }));

  const pages: NotebookPage[] = [
    {
      title: "La memoria técnica",
      beats: 2,
      tutor: {
        say: ["La memoria técnica no se inventa al final: se va redactando en paralelo a cada fase del proyecto."],
        doubts: [{ id: "partes", label: "¿Qué no puede faltar?", message: "El problema, la solución elegida, los planos acotados, el presupuesto, los ensayos y las conclusiones." }],
      },
    },
    {
      title: "Presentación y roles del equipo",
      beats: 2,
      tutor: {
        say: ["Repartir roles claros y rotarlos permite que todo el equipo domine tanto la construcción como la explicación."],
        doubts: [{ id: "diapositivas", label: "¿Cuántas diapositivas pongo?", message: "Pocas y claras: una idea por diapositiva, fotos reales y el prototipo funcionando delante." }],
      },
    },
    {
      title: "Seguridad en el taller",
      beats: 2,
      tutor: {
        say: ["Un equipo responsable cuida la seguridad de todas las personas antes que la velocidad de montaje."],
        doubts: [{ id: "sargento", label: "¿Por qué usar sargento?", message: "Sujetar con la mano mientras cortas o taladras acerca los dedos a la herramienta; el sargento fija la pieza a la mesa." }],
      },
    },
    {
      title: "Reparte la exposición de 8 minutos",
      done: solved,
      tutor: {
        say: ["Dedica 3 minutos a enseñar el prototipo funcionando y mantén el total exacto en 8 minutos sin bloques de 4 min."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Activa el prototipo y prueba por ejemplo 2 min problema, 1 min diseño, 3 min demostración y 2 min conclusiones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-06" title="Memoria técnica, presentación y trabajo en equipo" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; documentar sobre la marcha">La memoria técnica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La memoria técnica recoge todo el recorrido: problema, solución elegida, planos, presupuesto, resultados de pruebas y mejoras finales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la redactas durante cada jornada de taller con fotos y notas en el cuaderno de bitácora, no pierdes datos ni decisiones.</p>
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
              <PageHeading eyebrow="Explicar; comunicar y cooperar">Presentación y roles del equipo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La presentación oral sigue el hilo problema → solución → prototipo → mejoras, con apoyo visual limpio y ensayo previo de tiempos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El equipo reparte roles (coordinación, documentación, construcción y pruebas), fija acuerdos claros y resuelve conflictos debatiendo ideas, no personas.</p>
                  </Reveal>
                </div>
                <div>
                  <RolesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; trabajar sin accidentes">Seguridad en el taller</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Antes de cortar o taladrar: gafas protectoras, pelo recogido y sin bufandas ni pulseras sueltas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sujeta siempre las piezas con sargentos o tornillo de banco y mantén la mesa despejada con cada herramienta en su lugar.</p>
                    <Note tone="blue">Si dudas con una máquina, pregunta antes de encenderla.</Note>
                  </Reveal>
                </div>
                <div>
                  <SafetyWorkshopScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte la exposición de 8 minutos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Organiza la defensa oral en exactamente 8 minutos equilibrados (ningún bloque &gt; 3 min), dedicando al menos 3 minutos a demostrar el prototipo funcionando.</p>
                <p className="nb-caption">Activa la demostración del prototipo y ajusta la duración de cada bloque.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PresentationChallengeScene state={state} solved={solved} onSetTime={setTime} onToggleProto={() => setState((s) => ({ ...s, showProto: !s.showProto, checked: false }))} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
