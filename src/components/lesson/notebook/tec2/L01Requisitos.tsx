"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { euros } from "../tec1/piezas";
import { SvgButton } from "../tec1/robot";
import { Badge, CadBackdrop, DimLine, ForceArrow, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "../tec1/dibujo-tec";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 1. Necesidades, investigación y requisitos. */

export const standCost = (base: number, rounded: boolean) => Math.round((1.5 + 0.25 * base + (rounded ? 0.5 : 0)) * 100) / 100;
export const standStable = (base: number, angle: number) => base >= 10 && angle >= 50 && angle <= 70;

export function checkSpec(angle: number, base: number, rounded: boolean) {
  const cost = standCost(base, rounded);
  if (angle < 50 || angle > 70) {
    return { ok: false, message: `Con ${angle}° la pantalla queda mal orientada: el ángulo de visión debe estar entre 50° y 70°.` };
  }
  if (base < 10) {
    return { ok: false, message: `Con una base de ${base} cm el soporte vuelca con un móvil de 300 g: hacen falta al menos 10 cm.` };
  }
  if (base > 12 || cost > 5) {
    return { ok: false, message: `Supera las restricciones: base máxima 12 cm y coste ≤ 5,00 € (actual: ${base} cm, ${euros(cost)}).` };
  }
  if (!rounded) {
    return { ok: false, message: "Seguridad: las aristas vivas pueden cortar; redondea los bordes del soporte." };
  }
  return { ok: true, message: `Conseguido: soporte estable a ${angle}° con base de ${base} cm, aristas redondeadas y coste ${euros(cost)}.` };
}

type State = { angle: number; base: number; rounded: boolean; checked: boolean };
const INITIAL: State = { angle: 30, base: 6, rounded: false, checked: false };
const inStep = (v: unknown, lo: number, hi: number, step: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi && (v - lo) % step === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    angle: inStep(s.angle, 30, 80, 10) ? (s.angle as number) : INITIAL.angle,
    base: inStep(s.base, 6, 14, 2) ? (s.base as number) : INITIAL.base,
    rounded: typeof s.rounded === "boolean" ? s.rounded : INITIAL.rounded,
    checked: s.checked === true,
  };
};

function CycleScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(true, 0.9);
  const phases = [
    { name: "Observar", sub: "entorno", color: TPAL.blueprint },
    { name: "Especificar", sub: "requisitos", color: TPAL.accent },
    { name: "Diseñar", sub: "ideas", color: TPAL.ok },
    { name: "Prototipar", sub: "construir", color: TPAL.copperMid },
    { name: "Probar", sub: "evaluar", color: TPAL.warn },
  ] as const;
  const cx = 240;
  const cy = 166;
  const r = 92;
  const theta = (t * 0.85) % (Math.PI * 2);
  const orbX = q(cx + Math.cos(theta - Math.PI / 2) * r);
  const orbY = q(cy + Math.sin(theta - Math.PI / 2) * r);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo iterativo del proyecto tecnológico">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Proyecto tecnológico · ciclo iterativo" />

      <circle cx={cx} cy={cy} r={r} fill="none" stroke={TPAL.blueprintGrid} strokeWidth={8} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="6 4" />
      <circle cx={orbX} cy={orbY} r={5.5} fill={TPAL.ok} />

      {phases.map((p, k) => {
        const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
        const px = q(cx + Math.cos(a) * r);
        const py = q(cy + Math.sin(a) * r);
        return (
          <g key={p.name}>
            <rect x={q(px - 48)} y={q(py - 20)} width={96} height={40} rx={8} fill="#ffffff" stroke={p.color} strokeWidth={1.5} />
            <text x={px} y={q(py - 2)} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={p.color}>
              {p.name}
            </text>
            <text x={px} y={q(py + 12)} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              {p.sub}
            </text>
          </g>
        );
      })}

      {beat >= 1 && (
        <g>
          <circle cx={cx} cy={cy} r={34} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
          <text x={cx} y={cy - 3} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
            MEJORA
          </text>
          <text x={cx} y={cy + 11} textAnchor="middle" fontSize={9.5} fill={TPAL.ink}>
            continua
          </text>
          <Badge x={240} y={294} text="si un ensayo falla → volver a diseñar" tone="blue" w={228} />
        </g>
      )}
    </svg>
  );
}

function SpecScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [strong, setStrong] = useState(false);
  const [cheap, setCheap] = useState(false);
  const [compact, setCompact] = useState(false);

  const rows = [
    {
      vague: "«Debe ser fuerte»",
      exact: "«Debe aguantar ≥ 2 kg sin volcar»",
      active: strong,
      toggle: () => setStrong((v) => !v),
      aria: "Concretar requisito fuerte",
      y: 44,
    },
    {
      vague: "«Debe ser barato»",
      exact: "«Coste de materiales ≤ 5,00 €»",
      active: cheap,
      toggle: () => setCheap((v) => !v),
      aria: "Concretar requisito barato",
      y: 126,
    },
    {
      vague: "«Debe ser pequeño»",
      exact: "«Plegado ocupa ≤ 15 × 10 cm»",
      active: compact,
      toggle: () => setCompact((v) => !v),
      aria: "Concretar requisito pequeño",
      y: 208,
    },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformación de requisitos vagos en especificaciones medibles">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Especificaciones · hacerlas medibles" />

      {rows.map((r, k) => (
        <g key={r.aria}>
          <rect x={26} y={r.y} width={428} height={68} rx={8} fill="#ffffff" stroke={r.active ? TPAL.ok : TPAL.panelBorder} strokeWidth={1.3} />
          <Badge x={80} y={r.y + 16} text={r.active ? "MEDIBLE ✓" : "SUBJETIVO"} tone={r.active ? "ok" : "warn"} w={88} />
          <text x={38} y={r.y + 44} fontSize={12.5} fontWeight={700} fill={r.active ? TPAL.ok : TPAL.ink}>
            {r.active ? r.exact : r.vague}
          </text>
          {(beat >= 1 || k === 0) && (
            <ToggleChip
              x={310}
              y={r.y + 22}
              w={130}
              h={26}
              label={r.active ? "Ver vago" : "Concretar"}
              active={r.active}
              color={TPAL.blueprint}
              ariaLabel={r.aria}
              onClick={r.toggle}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function TypesScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro tipos de requisitos de un proyecto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Clasificación de requisitos" />

      {/* 1. Funcionales */}
      <g>
        <rect x={28} y={40} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
        <Badge x={90} y={56} text="FUNCIONALES" tone="blue" w={102} />
        <rect x={54} y={78} width={28} height={46} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
        <line x1={62} x2={74} y1={116} y2={116} stroke={TPAL.blueprint} strokeWidth={1.6} />
        <text x={96} y={96} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
          qué debe hacer
        </text>
        <text x={96} y={114} fontSize={10} fill={TPAL.muted}>
          sujetar, plegarse
        </text>
      </g>

      {/* 2. Restricciones */}
      <g>
        <rect x={250} y={40} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.copperMid} strokeWidth={1.4} />
        <Badge x={316} y={56} text="RESTRICCIONES" tone="neutral" w={108} />
        <circle cx={284} cy={100} r={14} fill={TPAL.copperLight} stroke={TPAL.copperMid} strokeWidth={1.4} />
        <text x={284} y={105} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.copperDark}>
          €
        </text>
        <text x={312} y={96} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
          límites fijos
        </text>
        <text x={312} y={114} fontSize={10} fill={TPAL.muted}>
          coste, plazo, talla
        </text>
      </g>

      {beat >= 1 && (
        <>
          {/* 3. Seguridad */}
          <g>
            <rect x={28} y={176} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.4} />
            <Badge x={88} y={192} text="SEGURIDAD" tone="warn" w={98} />
            <polygon points="68,214 52,244 84,244" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
            <text x={68} y={240} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
              !
            </text>
            <text x={98} y={230} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              evitar riesgos
            </text>
            <text x={98} y={248} fontSize={10} fill={TPAL.muted}>
              sin aristas cortantes
            </text>
          </g>

          {/* 4. Uso y aspecto */}
          <g>
            <rect x={250} y={176} width={202} height={116} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
            <Badge x={314} y={192} text="USO Y ASPECTO" tone="ok" w={106} />
            <circle cx={284} cy={234} r={13} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
            <path d="M278,234 l4,4 l8,-9" fill="none" stroke={TPAL.ok} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
            <text x={312} y={230} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              comodidad
            </text>
            <text x={312} y={248} fontSize={10} fill={TPAL.muted}>
              accesible y limpio
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

function StandChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const cost = standCost(state.base, state.rounded);
  const stable = standStable(state.base, state.angle);
  const x0 = 56;
  const y0 = 204;
  const k = 12; // px/cm -> 12 cm = 144 px
  const basePx = q(state.base * k);
  const maxBasePx = q(12 * k);
  const rad = (state.angle * Math.PI) / 180;
  const arm = 88;
  const ax = q(x0 + 28 + Math.cos(rad) * arm);
  const ay = q(y0 - Math.sin(rad) * arm);
  const specCard = (
    x: number,
    title: string,
    value: number,
    display: string,
    ariaLabel: string,
    min: number,
    max: number,
    step: number,
    stepLabel: string,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 104;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(max, value + step));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(min, value - step));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        apply(min);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        apply(max);
      }
    };
    return (
      <g key={title}>
        <rect x={x} y={252} width={208} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={266} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={value > min ? 0 : -1}
          aria-label={`Reducir ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={value <= min}
          data-notebook-interactive="true"
          style={{ cursor: value > min ? "pointer" : "default", opacity: value > min ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value > min) apply(value - step);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value > min) {
              e.preventDefault();
              e.stopPropagation();
              apply(value - step);
            }
          }}
        >
          <rect x={x + 8} y={272} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 37} y={286} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`− ${stepLabel}`}
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onKey}
        >
          <rect x={x + 72} y={272} width={64} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={286} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {display}
          </text>
        </g>

        <g
          role="button"
          tabIndex={value < max ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={value >= max}
          data-notebook-interactive="true"
          style={{ cursor: value < max ? "pointer" : "default", opacity: value < max ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value < max) apply(value + step);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value < max) {
              e.preventDefault();
              e.stopPropagation();
              apply(value + step);
            }
          }}
        >
          <rect x={x + 142} y={272} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 171} y={286} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`+ ${stepLabel}`}
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: especificaciones técnicas del soporte de móvil">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Pliego técnico · soporte de móvil" />

      {/* Límite máximo de base 12 cm */}
      <rect x={x0} y={y0 - 114} width={maxBasePx} height={114} fill="none" stroke={state.base > 12 ? TPAL.warn : TPAL.muted} strokeDasharray="5 4" strokeWidth={1.2} />
      <text x={x0 + maxBasePx} y={84} textAnchor="end" fontSize={9.5} fill={state.base > 12 ? TPAL.warn : TPAL.muted}>
        límite 12 cm
      </text>

      {/* Base de madera */}
      <rect
        x={x0}
        y={y0 - 12}
        width={basePx}
        height={12}
        rx={state.rounded ? 5 : 0}
        fill={`url(#${id}-wood)`}
        stroke={solved ? TPAL.ok : TPAL.woodStroke}
        strokeWidth={1.6}
      />

      {/* Respaldo inclinado y móvil encima */}
      <line x1={x0 + 28} y1={y0 - 12} x2={ax} y2={ay} stroke={TPAL.steelStroke} strokeWidth={7} strokeLinecap={state.rounded ? "round" : "butt"} />
      <line x1={q(x0 + 28 + Math.cos(rad) * 14)} y1={q(y0 - 12 - Math.sin(rad) * 14)} x2={q(ax + Math.cos(rad) * 4)} y2={q(ay - Math.sin(rad) * 4)} stroke={TPAL.blueprint} strokeWidth={3.5} />

      {/* Arco de ángulo */}
      <path d={`M${x0 + 58},${y0 - 12} A30,30 0 0 0 ${q(x0 + 28 + Math.cos(rad) * 30)},${q(y0 - 12 - Math.sin(rad) * 30)}`} fill="none" stroke={TPAL.accent} strokeWidth={1.5} />
      <text
        x={q(x0 + 28 + Math.cos(rad / 2) * 44)}
        y={q(y0 - 12 - Math.sin(rad / 2) * 44 + 4)}
        textAnchor="start"
        fontSize={10.5}
        fontWeight={700}
        fill={TPAL.accent}
      >
        {`${state.angle}°`}
      </text>

      <DimLine x1={x0} y1={y0} x2={x0 + basePx} y2={y0} label={`${state.base} cm`} offset={18} color={state.base <= 12 && state.base >= 10 ? TPAL.ok : TPAL.warn} />

      {/* Zoom de arista + telemetría a la derecha */}
      <rect x={252} y={38} width={202} height={172} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={1.3} />
      <text x={264} y={56} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        DETALLE Y COMPROBACIÓN
      </text>
      {/* Esquina ampliada */}
      {state.rounded ? (
        <path d="M268,98 v-24 h24 a10,10 0 0 1 10,10 v14 z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      ) : (
        <path d="M268,98 v-24 h34 v24 z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
      )}
      <text x={316} y={84} fontSize={11} fontWeight={700} fill={state.rounded ? TPAL.ok : TPAL.warn}>
        {state.rounded ? "aristas redondeadas ✓" : "aristas vivas ✗"}
      </text>
      <text x={316} y={98} fontSize={9.5} fill={TPAL.muted}>
        {state.rounded ? "seguro al tacto" : "riesgo de corte"}
      </text>

      <Badge x={304} y={128} text={stable ? "Estable ✓" : "Inestable ✗"} tone={stable ? "ok" : "warn"} w={86} />
      <Badge x={402} y={128} text={`Coste: ${euros(cost)}`} tone={cost <= 5 ? "blue" : "warn"} w={92} />

      <ForceArrow x1={264} y1={154} x2={440} y2={154} color={TPAL.panelBorder} width={1.2} />
      <SvgButton
        x={264}
        y={166}
        w={178}
        h={28}
        label={`aristas: ${state.rounded ? "redondeadas" : "vivas"}`}
        aria={`aristas: ${state.rounded ? "redondeadas" : "vivas"}`}
        onPress={() => onSet({ rounded: !state.rounded })}
        color={state.rounded ? TPAL.ok : TPAL.warn}
      />

      {specCard(24, "ÁNGULO", state.angle, `${state.angle}°`, `ángulo: ${state.angle} °`, 30, 80, 10, "10°", TPAL.accent, (angle) => angle !== state.angle && onSet({ angle }))}
      {specCard(248, "BASE", state.base, `${state.base} cm`, `base: ${state.base} cm`, 6, 14, 2, "2 cm", TPAL.blueprint, (base) => base !== state.base && onSet({ base }))}
    </svg>
  );
}

export default function L01Requisitos() {
  const [state, setState] = useNotebookState("tec2-01", INITIAL, validate);
  const result = state.checked ? checkSpec(state.angle, state.base, state.rounded) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "El proyecto como ciclo",
      beats: 2,
      tutor: {
        say: ["Un proyecto tecnológico nunca sale perfecto a la primera: se prueba, se falla y se mejora."],
        doubts: [{ id: "volver", label: "¿Por qué volver atrás?", message: "Detectar un fallo en el prototipo ahorra tiempo y material antes de fabricar el producto final." }],
      },
    },
    {
      title: "De la necesidad a la especificación",
      beats: 2,
      tutor: {
        say: ["Un requisito dice qué hace falta; una especificación lo mide con un número y su unidad."],
        doubts: [{ id: "medir", label: "¿Cómo sé si es medible?", message: "Si dos personas pueden comprobarlo con una regla, una báscula o una factura y estar de acuerdo, es medible." }],
      },
    },
    {
      title: "Tipos de requisitos",
      beats: 2,
      tutor: {
        say: ["Separar función, límites, seguridad y aspecto evita olvidar algo clave antes de diseñar."],
        doubts: [{ id: "seguridad", label: "¿La seguridad es opcional?", message: "Nunca: una solución insegura se descarta aunque cumpla el precio y la función." }],
      },
    },
    {
      title: "Ajusta el pliego del soporte",
      done: solved,
      tutor: {
        say: ["Combina comodidad de lectura, estabilidad, presupuesto máximo de 5 € y seguridad."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con un ángulo entre 50° y 70°, una base entre 10 y 12 cm y recuerda redondear las aristas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-01" title="Necesidades, investigación y requisitos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; observar y mejorar">El proyecto como ciclo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un proyecto no es una línea recta: parte de observar una necesidad en tu entorno (quién la tiene, dónde y cuándo) e investigar qué existe ya.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando pruebas un prototipo y detectas fallos, vuelves al diseño para ajustar medidas o materiales hasta cumplir los requisitos.</p>
                  </Reveal>
                </div>
                <div>
                  <CycleScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; de lo vago a lo medible">De la necesidad a la especificación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Decir «que sea fuerte» o «que sea barato» no basta: nadie sabría cuándo darlo por bueno.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las especificaciones concretan cada requisito con un número y una unidad para poder verificarlo al final.</p>
                    <Note tone="blue">Pulsa «Concretar» en cada fila para ver cómo se traduce en una especificación comprobable.</Note>
                  </Reveal>
                </div>
                <div>
                  <SpecScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro familias">Tipos de requisitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Funcionales: qué debe hacer el objeto (sujetar un móvil, plegarse). Restricciones: límites de presupuesto, tiempo, materiales o tamaño.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De seguridad: sin aristas cortantes ni materiales tóxicos. De uso y aspecto: fácil de manejar, accesible y con buen acabado.</p>
                  </Reveal>
                </div>
                <div>
                  <TypesScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el pliego del soporte</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Diseña un soporte de móvil que mantenga un ángulo cómodo (50°–70°), sea estable (base ≥ 10 cm), quepa en 12 cm, cueste ≤ 5,00 € y no tenga aristas vivas.</p>
                <p className="nb-caption">Ajusta ángulo, base y acabado de las aristas directamente sobre el plano.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <StandChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
