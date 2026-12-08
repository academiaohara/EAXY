"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MANIM } from "@/components/lesson/anim/palette";
import {
  advanceInclineMotion,
  getInclineForces,
  type InclineMotionState,
  type InclineParameters,
} from "@/lib/lesson/inclined-plane-motion";
import type { ToolBlock } from "@/components/lesson/slide/tool-ui";

type Props = { block: ToolBlock };

const FRAME_WIDTH = 720;
const FRAME_HEIGHT = 360;
const RAMP_START: [number, number] = [70, 285];
const RAMP_LENGTH = 260;
const POSITION_SCALE = 52;

function safe(value: number | undefined, fallback: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value! : fallback));
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  color,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  color: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-1 text-xs text-[color:var(--stage-muted,#b8c2d0)]">
      <span className="flex justify-between gap-3">
        <span>{label}</span>
        <output className="font-mono tabular-nums text-[color:var(--stage-ink,#fff)]">
          {value.toLocaleString("es-ES", { maximumFractionDigits: 2 })}{unit}
        </output>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer accent-[var(--stage-accent,#d9a441)]"
        style={{ accentColor: color }}
      />
    </label>
  );
}

function Arrow({
  from,
  to,
  color,
  label,
  labelOffset = [0, 0],
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  label: string;
  labelOffset?: [number, number];
}) {
  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        markerEnd="url(#incline-arrow)"
      />
      <text
        x={to[0] + labelOffset[0]}
        y={to[1] + labelOffset[1]}
        fill={color}
        fontSize="16"
        fontWeight="700"
        paintOrder="stroke"
        stroke="#fff8eb"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        {label}
      </text>
    </g>
  );
}

export function PlanoInclinadoFisicoTool({ block }: Props) {
  const defaultMass = block.tool.startsWith("fb1-") ? 5 : 10;
  const defaultFriction = block.tool.startsWith("fb1-") ? 0.2 : 0.3;
  const [parameters, setParameters] = useState<InclineParameters>(() => ({
    mass: Math.round(safe(block.params?.a, defaultMass, 1, 20)),
    angleDeg: Math.round(safe(block.params?.b, 30, 0, 80)),
    friction: safe(block.params?.c, defaultFriction, 0, 1),
  }));
  const [motion, setMotion] = useState<InclineMotionState & { finished: boolean }>({
    position: 0,
    velocity: 0,
    finished: false,
  });
  const motionRef = useRef<InclineMotionState>({ position: 0, velocity: 0 });
  const [playing, setPlaying] = useState(false);
  const [slowMotion, setSlowMotion] = useState(false);

  const forces = useMemo(
    () => getInclineForces(parameters, motion.velocity),
    [parameters, motion.velocity],
  );

  useEffect(() => {
    if (!playing) return;

    let animationFrame = 0;
    let previousTimestamp: number | null = null;
    const update = (timestamp: number) => {
      const elapsed = previousTimestamp === null ? 0 : (timestamp - previousTimestamp) / 1000;
      previousTimestamp = timestamp;
      const next = advanceInclineMotion(
        motionRef.current,
        parameters,
        Math.min(elapsed, 0.05) * (slowMotion ? 0.3 : 1),
      );
      motionRef.current = next;
      setMotion(next);
      if (next.finished) {
        setPlaying(false);
        return;
      }
      animationFrame = window.requestAnimationFrame(update);
    };

    animationFrame = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [parameters, playing, slowMotion]);

  function updateParameter(key: keyof InclineParameters, value: number) {
    setPlaying(false);
    motionRef.current = { position: 0, velocity: 0 };
    setMotion({ position: 0, velocity: 0, finished: false });
    setParameters((current) => ({ ...current, [key]: value }));
  }

  function reset() {
    setPlaying(false);
    setSlowMotion(false);
    motionRef.current = { position: 0, velocity: 0 };
    setMotion({ position: 0, velocity: 0, finished: false });
  }

  function start() {
    if (!forces.slides && Math.abs(motion.velocity) < 1e-4) return;
    if (motion.finished) reset();
    setPlaying(true);
  }

  const angle = (parameters.angleDeg * Math.PI) / 180;
  const upSlope: [number, number] = [Math.cos(angle), -Math.sin(angle)];
  const outNormal: [number, number] = [-Math.sin(angle), -Math.cos(angle)];
  const rampEnd: [number, number] = [
    RAMP_START[0] + RAMP_LENGTH * upSlope[0],
    RAMP_START[1] + RAMP_LENGTH * upSlope[1],
  ];
  const along = RAMP_LENGTH * 0.68 - motion.position * POSITION_SCALE;
  const blockCenter: [number, number] = [
    RAMP_START[0] + along * upSlope[0] + outNormal[0] * 25,
    RAMP_START[1] + along * upSlope[1] + outNormal[1] * 25,
  ];
  const vectorScale = 52 / Math.max(forces.weight, 1);
  const arrowEnd = (x: number, y: number, dx: number, dy: number, magnitude: number): [number, number] => [
    x + dx * Math.min(90, magnitude * vectorScale),
    y + dy * Math.min(90, magnitude * vectorScale),
  ];
  const status = motion.finished
    ? "El bloque ha llegado al pie del plano."
    : playing
      ? slowMotion
        ? "En movimiento · cámara lenta"
        : "En movimiento"
      : forces.slides
        ? "Listo para deslizar"
        : "En reposo: el rozamiento estático equilibra la componente del peso.";

  return (
    <section className="overflow-hidden rounded-2xl border border-[color:var(--stage-border,#3d4f66)] bg-[color:var(--stage-surface,#1a2332)] p-3 sm:p-4" data-testid="plano-inclinado-fisico">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.8fr)] xl:items-center">
        <div className="overflow-hidden rounded-xl bg-[#f3ead8] p-2 sm:p-3">
          <svg
            viewBox={`0 0 ${FRAME_WIDTH} ${FRAME_HEIGHT}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`Bloque en un plano inclinado ${parameters.angleDeg} grados, aceleración ${forces.acceleration.toLocaleString("es-ES", { maximumFractionDigits: 2 })} metros por segundo al cuadrado`}
            data-testid="plano-inclinado-escena"
          >
            <defs>
              <linearGradient id="rampa-madera" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#d4a66d" />
                <stop offset="0.35" stopColor="#ad7444" />
                <stop offset="1" stopColor="#71452d" />
              </linearGradient>
              <linearGradient id="bloque-lacado" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#90c2df" />
                <stop offset="0.48" stopColor="#4286af" />
                <stop offset="1" stopColor="#245779" />
              </linearGradient>
              <filter id="rampa-sombra" x="-30%" y="-30%" width="160%" height="170%">
                <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#382315" floodOpacity="0.24" />
              </filter>
              <marker id="incline-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0 0 L6 3 L0 6 Z" fill="context-stroke" />
              </marker>
            </defs>
            <rect x="0" y="0" width={FRAME_WIDTH} height={FRAME_HEIGHT} rx="12" fill="#f3ead8" />
            <path d="M25 300H690" stroke="#aa9b83" strokeWidth="3" />
            <polygon
              points={`${RAMP_START[0]},${RAMP_START[1]} ${rampEnd[0]},${rampEnd[1]} ${rampEnd[0]},${RAMP_START[1]}`}
              fill="#d6c7ac"
              opacity="0.58"
            />
            <polygon
              points={`${RAMP_START[0]},${RAMP_START[1]} ${rampEnd[0]},${rampEnd[1]} ${rampEnd[0] - outNormal[0] * 16},${rampEnd[1] - outNormal[1] * 16} ${RAMP_START[0] - outNormal[0] * 16},${RAMP_START[1] - outNormal[1] * 16}`}
              fill="url(#rampa-madera)"
              stroke="#67432c"
              strokeWidth="2"
              filter="url(#rampa-sombra)"
            />
            <path d={`M${RAMP_START[0]} ${RAMP_START[1]} L${rampEnd[0]} ${rampEnd[1]}`} stroke="#f2d3a6" strokeOpacity="0.8" strokeWidth="3" />
            <path d={`M${RAMP_START[0]} ${RAMP_START[1] + 16} L${rampEnd[0]},${RAMP_START[1] + 16}`} stroke="#705239" strokeOpacity="0.35" strokeWidth="2" />
            <path d={`M${RAMP_START[0] + 2} ${RAMP_START[1] - 1} A42 42 0 0 1 ${RAMP_START[0] + 40 * Math.cos(angle)} ${RAMP_START[1] - 40 * Math.sin(angle)}`} fill="none" stroke="#5f574b" strokeWidth="2" />
            <text x={RAMP_START[0] + 52} y={RAMP_START[1] - 10} fill="#433a30" fontSize="15" fontWeight="700">θ = {parameters.angleDeg}°</text>

            <ellipse
              cx={blockCenter[0] + 5}
              cy={blockCenter[1] + 24}
              rx="39"
              ry="9"
              fill="#493522"
              opacity="0.22"
              transform={`rotate(${-parameters.angleDeg} ${blockCenter[0]} ${blockCenter[1]})`}
            />
            <g transform={`translate(${blockCenter[0]} ${blockCenter[1]}) rotate(${-parameters.angleDeg})`} filter="url(#rampa-sombra)">
              <path d="M-34 -23h60l8 7v39h-68z" fill="#245779" opacity="0.7" />
              <rect x="-34" y="-25" width="68" height="48" rx="6" fill="url(#bloque-lacado)" stroke="#1b4b68" strokeWidth="2" />
              <path d="M-27 -18h50" stroke="#d8eef9" strokeOpacity="0.72" strokeWidth="3" strokeLinecap="round" />
              <text x="0" y="7" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">{parameters.mass} kg</text>
            </g>

            <g data-testid="plano-inclinado-vectores">
              <Arrow from={blockCenter} to={[blockCenter[0], blockCenter[1] + 58]} color={MANIM.red} label="P" labelOffset={[7, 7]} />
              <Arrow
                from={blockCenter}
                to={arrowEnd(blockCenter[0], blockCenter[1], outNormal[0], outNormal[1], forces.normal)}
                color={MANIM.green}
                label="N"
                labelOffset={[-13, -5]}
              />
              {forces.friction > 0.1 ? (
                <Arrow
                  from={blockCenter}
                  to={arrowEnd(blockCenter[0], blockCenter[1], upSlope[0], upSlope[1], forces.friction)}
                  color={MANIM.orange}
                  label="Fᵣ"
                  labelOffset={[4, -5]}
                />
              ) : null}
            </g>
            <text x="682" y="330" textAnchor="end" fill="#665d51" fontSize="13">P: peso · N: normal · Fᵣ: rozamiento</text>
          </svg>
        </div>

        <div className="grid content-start gap-4">
          <div className="grid gap-3 rounded-xl bg-white/5 p-3">
            <Slider label="Masa del bloque" value={parameters.mass} min={1} max={20} step={1} unit=" kg" color={MANIM.blue} onChange={(value) => updateParameter("mass", value)} />
            <Slider label="Ángulo del plano" value={parameters.angleDeg} min={0} max={80} step={1} unit="°" color={MANIM.orange} onChange={(value) => updateParameter("angleDeg", value)} />
            <Slider label="Rozamiento μ" value={parameters.friction} min={0} max={1} step={0.05} color={MANIM.red} onChange={(value) => updateParameter("friction", value)} />
          </div>

          <div className="grid grid-cols-2 gap-2" aria-live="polite">
            <div className="rounded-lg bg-white/5 p-2">
              <p className="text-[0.68rem] text-[color:var(--stage-muted,#b8c2d0)]">Aceleración</p>
              <p className="font-mono text-lg tabular-nums text-[color:var(--stage-ink,#fff)]">{forces.acceleration.toLocaleString("es-ES", { maximumFractionDigits: 2 })} m/s²</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <p className="text-[0.68rem] text-[color:var(--stage-muted,#b8c2d0)]">Velocidad</p>
              <p className="font-mono text-lg tabular-nums text-[color:var(--stage-ink,#fff)]">{motion.velocity.toLocaleString("es-ES", { maximumFractionDigits: 2 })} m/s</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <p className="text-[0.68rem] text-[color:var(--stage-muted,#b8c2d0)]">Normal N</p>
              <p className="font-mono text-lg tabular-nums text-[color:var(--stage-ink,#fff)]">{forces.normal.toLocaleString("es-ES", { maximumFractionDigits: 1 })} N</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <p className="text-[0.68rem] text-[color:var(--stage-muted,#b8c2d0)]">Fricción Fᵣ</p>
              <p className="font-mono text-lg tabular-nums text-[color:var(--stage-ink,#fff)]">{forces.friction.toLocaleString("es-ES", { maximumFractionDigits: 1 })} N</p>
            </div>
          </div>

          <p className="min-h-10 text-sm text-[color:var(--stage-ink,#fff)]" data-testid="plano-inclinado-estado">{status}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={playing ? () => setPlaying(false) : start} className="rounded-lg bg-[color:var(--stage-accent,#d9a441)] px-3 py-2 text-sm font-semibold text-[#231a10] hover:brightness-110" data-testid="plano-inclinado-play">
              {playing ? "Pausar" : motion.velocity > 0 && !motion.finished ? "Reanudar" : "Iniciar"}
            </button>
            <button type="button" onClick={() => setSlowMotion((value) => !value)} aria-pressed={slowMotion} className="rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-[color:var(--stage-ink,#fff)] hover:bg-white/10">
              {slowMotion ? "Velocidad normal" : "Cámara lenta"}
            </button>
            <button type="button" onClick={reset} className="rounded-lg border border-white/25 px-3 py-2 text-sm font-medium text-[color:var(--stage-ink,#fff)] hover:bg-white/10">
              Reiniciar
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[color:var(--stage-muted,#b8c2d0)]">
            Modelo: Fᵣ = μ·N y a = g·(sen θ − μ·cos θ) cuando desliza. Con el bloque en reposo, el rozamiento se ajusta hasta su máximo μ·N. La aceleración no depende de la masa.
          </p>
        </div>
      </div>
    </section>
  );
}
