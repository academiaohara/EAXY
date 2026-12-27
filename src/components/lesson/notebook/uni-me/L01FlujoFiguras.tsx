"use client";

import { useTween } from "../tween";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { L1, es } from "./transformador";
import {
  AcSource,
  ClosedFluxLoops,
  GaugeBar,
  HelicalCoilBack,
  HelicalCoilFront,
  LaminatedCore,
  PAL,
  PolarityDot,
  Terminal,
  Voltmeter,
  useSvgPrefix,
} from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas de alta calidad para «Flujo, tensión y espiras» (me1-01). */

// ── 1. Hoja 1 · Principio del transformador ───────────────────────────────

export function TransformerPrincipleFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const fluxAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const secAlpha = useTween(beat >= 2 ? 1 : 0, beat, 380);

  const core = { x: 138, y: 50, w: 204, h: 196, t: 34 };
  const pCoil = { cx: 155, y0: 88, y1: 208, turns: 9, width: 48 };
  const sCoil = { cx: 325, y0: 112, y1: 184, turns: 5, width: 48 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Núcleo laminado con primario y secundario; el flujo magnético común recorre el núcleo"
    >
      {/* Circuito primario izquierdo */}
      <g stroke={PAL.primary} strokeWidth={2} fill="none" strokeLinejoin="round">
        <polyline points="131,94 68,94 68,133" />
        <polyline points="131,202 68,202 68,163" />
      </g>
      <AcSource cx={68} cy={148} r={15} color={PAL.primary} />
      <PolarityDot cx={123} cy={104} color={PAL.primary} />

      {/* Flecha de corriente magnetizante I₀ */}
      <g>
        <line x1={88} y1={85} x2={114} y2={85} stroke={PAL.primary} strokeWidth={1.6} />
        <polygon points="116,85 109,81.5 109,88.5" fill={PAL.primary} />
        <text x={101} y={76} textAnchor="middle" fontSize={12} fontWeight={600} fill={PAL.primary}>
          I<tspan baselineShift="sub" fontSize="0.72em">0</tspan>
        </text>
      </g>

      {/* Flecha de tensión U₁ */}
      <g>
        <line x1={38} y1={186} x2={38} y2={110} stroke={PAL.primary} strokeWidth={1.5} />
        <polygon points="38,108 34.5,115 41.5,115" fill={PAL.primary} />
        <text x={24} y={153} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.primary}>
          U<tspan baselineShift="sub" fontSize="0.72em">1</tspan>
        </text>
      </g>

      {/* Espiras traseras */}
      <HelicalCoilBack
        {...pCoil}
        darkColor={PAL.primaryDark}
      />
      <HelicalCoilBack
        {...sCoil}
        darkColor={PAL.secondaryDark}
        opacity={0.36 + 0.64 * secAlpha}
      />

      {/* Núcleo laminado */}
      <LaminatedCore {...core} idPrefix={idPrefix} />

      {/* Flujo magnético común (Paso 2+) */}
      <ClosedFluxLoops
        {...core}
        color={PAL.fluxBright}
        opacity={fluxAlpha}
      />
      {fluxAlpha > 0.02 && (
        <g opacity={fluxAlpha} pointerEvents="none">
          <rect
            x={198}
            y={128}
            width={84}
            height={42}
            rx={10}
            fill={PAL.fluxTint}
            stroke="#f59e0b80"
            strokeWidth={1.2}
          />
          <text x={240} y={146} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.flux}>
            Φ(t)
          </text>
          <text x={240} y={161} textAnchor="middle" fontSize={10.5} fontWeight={500} fill={PAL.flux}>
            flujo común
          </text>
        </g>
      )}

      {/* Espiras frontales */}
      <HelicalCoilFront
        {...pCoil}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-p`}
      />
      <HelicalCoilFront
        {...sCoil}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        opacity={0.36 + 0.64 * secAlpha}
        idPrefix={`${idPrefix}-s`}
      />

      {/* Rótulos de espiras bajo las columnas */}
      <text x={155} y={266} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
        N<tspan baselineShift="sub" fontSize="0.72em">1</tspan>
        <tspan fontWeight={500} fontSize={11.5} fill={PAL.muted}> (primario)</tspan>
      </text>
      <text
        x={325}
        y={266}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={PAL.secondary}
        opacity={0.45 + 0.55 * secAlpha}
      >
        N<tspan baselineShift="sub" fontSize="0.72em">2</tspan>
        <tspan fontWeight={500} fontSize={11.5} fill={PAL.muted}> (secundario)</tspan>
      </text>

      {/* Salida del secundario y relación por espira (Paso 3) */}
      {secAlpha > 0.02 && (
        <g opacity={secAlpha}>
          <g stroke={PAL.secondary} strokeWidth={2} fill="none">
            <line x1={349} y1={118} x2={410} y2={118} />
            <line x1={349} y1={178} x2={410} y2={178} />
          </g>
          <Terminal cx={412} cy={118} color={PAL.secondary} />
          <Terminal cx={412} cy={178} color={PAL.secondary} />
          <PolarityDot cx={357} cy={128} color={PAL.secondary} />

          <line x1={434} y1={172} x2={434} y2={124} stroke={PAL.secondary} strokeWidth={1.5} />
          <polygon points="434,122 430.5,129 437.5,129" fill={PAL.secondary} />
          <text x={452} y={153} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.secondary}>
            U<tspan baselineShift="sub" fontSize="0.72em">2</tspan>
          </text>

          {/* Pastilla resumen inferior */}
          <rect
            x={116}
            y={282}
            width={248}
            height={26}
            rx={13}
            fill={PAL.cardBg}
            stroke={PAL.cardBorder}
            strokeWidth={1}
          />
          <text x={240} y={299} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
            {hsub("Misma tensión por espira: U₁ / N₁ = U₂ / N₂")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 2. Hoja 2 · Curva B–H y codo de saturación ────────────────────────────

const K_KNEE = 7.5;
const rawBh = (h: number) =>
  -Math.log(Math.exp(-K_KNEE * 1.18 * h) + Math.exp(-K_KNEE * (1.01 + 0.035 * (h - 1)))) / K_KNEE;
const RAW_0 = rawBh(0);
const RAW_1 = rawBh(1);
const bhSmooth = (h: number) => (rawBh(h) - RAW_0) / (RAW_1 - RAW_0);

const BH_CURVE_D = Array.from({ length: 91 }, (_, k) => {
  const h = (k / 90) * 3.0;
  const x = q(66 + (h / 3.05) * 384);
  const y = q(258 - (bhSmooth(h) / 1.32) * 220);
  return `${k ? "L" : "M"}${x},${y}`;
}).join(" ");

export function SaturationKneeFigure({ beat }: { beat: number }) {
  const satAlpha = useTween(beat >= 1 ? 1 : 0, beat, 420);

  const px = (h: number) => q(66 + (h / 3.05) * 384);
  const py = (b: number) => q(258 - (b / 1.32) * 220);

  const hNom = 1;
  const bNom = bhSmooth(hNom); // 1.0
  const xNom = px(hNom);
  const yNom = py(bNom);

  const hSat = 2.05;
  const bSat = bhSmooth(hSat); // ~1.07
  const xSat = px(hSat);
  const ySat = py(bSat);

  const xZoneEnd = px(1.0);
  const xSatStart = px(1.16);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva de magnetización B-H con el punto nominal antes del codo y el aumento brusco de corriente en saturación"
    >
      {/* Bandas de régimen de trabajo */}
      <rect x={66} y={36} width={q(xZoneEnd - 66)} height={222} fill="#f0f7ff" />
      <text x={q((66 + xZoneEnd) / 2)} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
        Zona lineal
      </text>

      {satAlpha > 0.02 && (
        <g opacity={satAlpha}>
          <rect x={xSatStart} y={36} width={q(450 - xSatStart)} height={222} fill="#fff4ef" />
          <text x={q((xZoneEnd + xSatStart) / 2)} y={248} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
            codo
          </text>
          <text x={410} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.alert}>
            Saturación
          </text>
        </g>
      )}

      {/* Rejilla tenue de referencia */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        <line x1={66} y1={py(0.5)} x2={450} y2={py(0.5)} />
        <line x1={66} y1={yNom} x2={450} y2={yNom} />
        <line x1={px(2)} y1={36} x2={px(2)} y2={258} />
      </g>

      {/* Prolongación recta ideal sin saturación */}
      <line
        x1={66}
        y1={258}
        x2={px(1.22)}
        y2={py(1.22 * 1.14)}
        stroke={PAL.muted}
        strokeWidth={1.2}
        strokeDasharray="4 4"
        opacity={0.7}
      />

      {/* Ejes cartesianos */}
      <g stroke={PAL.ink} strokeWidth={1.4}>
        <line x1={66} y1={258} x2={454} y2={258} />
        <line x1={66} y1={258} x2={66} y2={30} />
      </g>
      <polygon points="458,258 450,254.5 450,261.5" fill={PAL.ink} />
      <polygon points="66,26 62.5,34 69.5,34" fill={PAL.ink} />

      <text x={74} y={34} fontSize={12} fontWeight={600} fill={PAL.ink}>
        Φ <tspan fontWeight={400} fill={PAL.muted}>(∝ B)</tspan>
      </text>
      <text x={454} y={298} textAnchor="end" fontSize={12} fontWeight={600} fill={PAL.ink}>
        corriente de vacío I<tspan baselineShift="sub" fontSize="0.72em">0</tspan>{" "}
        <tspan fontWeight={400} fill={PAL.muted}>(∝ H)</tspan>
      </text>

      {/* Curva B-H suave */}
      <path d={BH_CURVE_D} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

      {/* Proyecciones y punto nominal */}
      <g>
        <line x1={xNom} y1={yNom} x2={xNom} y2={258} stroke={PAL.nominal} strokeWidth={1.3} strokeDasharray="4 3" />
        <line x1={66} y1={yNom} x2={xNom} y2={yNom} stroke={PAL.nominal} strokeWidth={1.3} strokeDasharray="4 3" />
        <text x={xNom} y={275} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.nominal}>
          I<tspan baselineShift="sub" fontSize="0.72em">0n</tspan>
        </text>
        <text x={58} y={q(yNom + 4)} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.nominal}>
          Φ<tspan baselineShift="sub" fontSize="0.72em">n</tspan>
        </text>

        <circle cx={xNom} cy={yNom} r={9} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.2} />
        <circle cx={xNom} cy={yNom} r={4.5} fill={PAL.nominal} />

        {/* Llamada limpia debajo-derecha del punto nominal */}
        <line x1={xNom + 6} y1={yNom + 7} x2={220} y2={134} stroke={PAL.nominal} strokeWidth={1.1} />
        <rect x={216} y={124} width={108} height={34} rx={7} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
        <text x={270} y={139} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
          Punto nominal
        </text>
        <text x={270} y={152} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
          justo antes del codo
        </text>
      </g>

      {/* Punto saturado y comparación (Paso 2) */}
      {satAlpha > 0.02 && (
        <g opacity={satAlpha}>
          <line x1={xSat} y1={ySat} x2={xSat} y2={258} stroke={PAL.alert} strokeWidth={1.3} strokeDasharray="4 3" />
          <line x1={66} y1={ySat} x2={xSat} y2={ySat} stroke={PAL.alert} strokeWidth={1.3} strokeDasharray="4 3" />
          <text x={xSat} y={275} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            ≈ 2·I<tspan baselineShift="sub" fontSize="0.72em">0n</tspan>
          </text>

          {/* Pequeña cota vertical mostrando el +7 % de flujo */}
          <line x1={xSat + 10} y1={ySat} x2={xSat + 16} y2={ySat} stroke={PAL.alert} strokeWidth={1.1} />
          <line x1={xSat + 10} y1={yNom} x2={xSat + 16} y2={yNom} stroke={PAL.alert} strokeWidth={1.1} />
          <line x1={xSat + 13} y1={ySat} x2={xSat + 13} y2={yNom} stroke={PAL.alert} strokeWidth={1.1} />
          <text x={xSat + 20} y={q((ySat + yNom) / 2 + 4)} fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            +7 % Φ
          </text>

          <circle cx={xSat} cy={ySat} r={9} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.2} />
          <circle cx={xSat} cy={ySat} r={4.5} fill={PAL.alert} />

          <rect x={286} y={44} width={76} height={22} rx={11} fill="#ffffff" stroke="#c2410c55" strokeWidth={1} />
          <text x={324} y={59} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            Saturado
          </text>

          {/* Doble flecha horizontal mostrando cómo se dispara I₀ */}
          <line x1={xNom + 6} y1={214} x2={xSat - 6} y2={214} stroke={PAL.alert} strokeWidth={1.8} />
          <polygon points={`${xNom + 3},214 ${xNom + 10},210.5 ${xNom + 10},217.5`} fill={PAL.alert} />
          <polygon points={`${xSat - 3},214 ${xSat - 10},210.5 ${xSat - 10},217.5`} fill={PAL.alert} />
          <rect x={210} y={189} width={96} height={20} rx={6} fill="#ffffff" stroke="#c2410c44" strokeWidth={0.9} />
          <text x={258} y={203} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            {hsub("I₀ se duplica (× 2)")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 3 · Núcleo de aire vs núcleo de hierro ────────────────────────

export function AirVsIronCoreFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const fluxAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);

  const pAir = { cx: 68, y0: 76, y1: 168, turns: 6, width: 34 };
  const sAir = { cx: 168, y0: 94, y1: 150, turns: 4, width: 34 };

  const ironCore = { x: 278, y: 58, w: 164, h: 130, t: 24, dx: 6, dy: -5 };
  const pIron = { cx: 290, y0: 84, y1: 162, turns: 6, width: 34 };
  const sIron = { cx: 430, y0: 98, y1: 148, turns: 4, width: 34 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Comparación de bobinas sin núcleo de aire frente a núcleo de chapa de acero al silicio"
    >
      {/* Tarjeta izquierda: sin núcleo (aire) */}
      <rect x={10} y={10} width={222} height={220} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={121} y={31} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        Sin núcleo (aire)
      </text>

      {/* Carretes fantasma en línea discontinua */}
      <rect
        x={56}
        y={64}
        width={24}
        height={116}
        rx={3}
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth={1.1}
        strokeDasharray="3 3"
      />
      <rect
        x={156}
        y={82}
        width={24}
        height={80}
        rx={3}
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth={1.1}
        strokeDasharray="3 3"
      />

      <HelicalCoilBack {...pAir} darkColor={PAL.primaryDark} />
      <HelicalCoilBack {...sAir} darkColor={PAL.secondaryDark} />

      {/* Líneas de flujo dipolar dispersas por el aire */}
      {fluxAlpha > 0.02 && (
        <g opacity={fluxAlpha} fill="none" stroke={PAL.fluxBright} strokeLinecap="round" pointerEvents="none">
          {/* Lazo izquierdo interior */}
          <path d="M64,74 C60,48 22,52 22,122 C22,192 60,196 64,170" strokeWidth={1.6} strokeDasharray="4 3" />
          {/* Lazo izquierdo exterior */}
          <path d="M62,74 C56,38 14,42 14,122 C14,202 56,206 62,170" strokeWidth={1.1} strokeDasharray="4 3" opacity={0.65} />
          {/* Lazo derecho que se cierra antes de llegar al secundario */}
          <path d="M72,74 C78,46 126,52 126,122 C126,192 78,198 72,170" strokeWidth={1.6} strokeDasharray="4 3" />
          {/* Lazo amplio que apenas roza el secundario */}
          <path d="M74,74 C82,36 184,42 184,122 C184,202 82,208 74,170" strokeWidth={1.1} strokeDasharray="4 3" opacity={0.55} />
          {/* Eje central vertical por la bobina primaria */}
          <line x1={68} y1={182} x2={68} y2={60} strokeWidth={1.7} />
          <polygon points="68,56 64.5,64 71.5,64" fill={PAL.fluxBright} stroke="none" />
          <polygon points="126,128 122.5,120 129.5,120" fill={PAL.fluxBright} stroke="none" />
          <polygon points="22,128 18.5,120 25.5,120" fill={PAL.fluxBright} stroke="none" />
        </g>
      )}

      <HelicalCoilFront
        {...pAir}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-air-p`}
      />
      <HelicalCoilFront
        {...sAir}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-air-s`}
      />

      <text x={68} y={196} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
        {hsub("N₁")}
      </text>
      <text x={168} y={196} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.secondary}>
        {hsub("N₂")}
      </text>
      <text
        x={121}
        y={218}
        textAnchor="middle"
        fontSize={11}
        fontWeight={500}
        fill={fluxAlpha > 0.5 ? PAL.flux : PAL.muted}
      >
        {fluxAlpha > 0.5 ? "Casi todo el flujo se cierra por el aire" : "Sin camino magnético de baja reluctancia"}
      </text>

      {/* Tarjeta derecha: núcleo de hierro */}
      <rect x={248} y={10} width={222} height={220} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={359} y={31} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        Núcleo de acero al silicio
      </text>

      {/* Etiqueta de chapas aisladas */}
      <text x={458} y={47} textAnchor="end" fontSize={9.5} fontWeight={600} fill={PAL.steelStroke}>
        chapas aisladas
      </text>
      <line x1={438} y1={50} x2={446} y2={56} stroke={PAL.steelStroke} strokeWidth={0.9} />

      <HelicalCoilBack {...pIron} darkColor={PAL.primaryDark} />
      <HelicalCoilBack {...sIron} darkColor={PAL.secondaryDark} />

      <LaminatedCore {...ironCore} idPrefix={idPrefix} />

      <ClosedFluxLoops {...ironCore} color={PAL.fluxBright} opacity={fluxAlpha} />

      <HelicalCoilFront
        {...pIron}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-iron-p`}
      />
      <HelicalCoilFront
        {...sIron}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-iron-s`}
      />

      <text x={290} y={202} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
        {hsub("N₁")}
      </text>
      <text x={430} y={202} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.secondary}>
        {hsub("N₂")}
      </text>
      <text
        x={359}
        y={218}
        textAnchor="middle"
        fontSize={11}
        fontWeight={600}
        fill={fluxAlpha > 0.5 ? PAL.nominal : PAL.muted}
      >
        {fluxAlpha > 0.5 ? "El hierro guía el flujo al secundario" : "Permeabilidad miles de veces mayor"}
      </text>

      {/* Panel comparativo inferior */}
      <rect x={10} y={238} width={460} height={74} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={22} y={255} fontSize={11} fontWeight={600} fill={PAL.muted}>
        Corriente magnetizante necesaria para crear el mismo flujo Φ:
      </text>
      <GaugeBar
        x={86}
        y={264}
        w={236}
        value={1}
        max={1}
        color={PAL.alert}
        label="Aire"
        text="enorme (× 1 000+)"
      />
      <GaugeBar
        x={86}
        y={288}
        w={236}
        value={0.03}
        max={1}
        color={PAL.nominal}
        label="Hierro"
        text="muy pequeña (< 5 % Iₙ)"
      />
    </svg>
  );
}

// ── 4. Hoja 4 · Corriente de conexión (inrush) ────────────────────────────

const INRUSH_DATA = (() => {
  const x0 = 56;
  const x1 = 452;
  const yZero = 152;
  const scaleY = 42;
  const x = (t: number) => q(x0 + (t / (6 * Math.PI)) * (x1 - x0));
  const y = (v: number) => q(yZero - v * scaleY);
  const phiSteady = (t: number) => -Math.cos(t);
  const phiTrans = (t: number) => -Math.cos(t) + 1.4 * Math.exp(-t / 14);
  const knee = 1.15;

  const samples = Array.from({ length: 181 }, (_, k) => {
    const t = (k / 180) * 6 * Math.PI;
    return { t, px: x(t), fs: phiSteady(t), ft: phiTrans(t) };
  });

  const steadyPath = samples
    .map((s, k) => `${k ? "L" : "M"}${s.px},${y(s.fs)}`)
    .join(" ");
  const transPath = samples
    .map((s, k) => `${k ? "L" : "M"}${s.px},${y(s.ft)}`)
    .join(" ");

  const yKnee = y(knee);
  const transAreaPath = [
    `M${x(0)},${yKnee}`,
    ...samples.map((s) => `L${s.px},${y(s.ft)}`),
    `L${x(6 * Math.PI)},${yKnee}`,
    "Z",
  ].join(" ");

  // Picos de corriente unidireccionales: pequeños en lineal, bruscos por encima del codo.
  const currentRaw = (phi: number) =>
    Math.max(0, 0.04 * phi) + 1.55 * Math.max(0, phi - knee) ** 2;
  const peakCurr = currentRaw(phiTrans(Math.PI));
  const iBase = 286;
  const iMaxH = 54;
  const iy = (phi: number) => q(iBase - (currentRaw(phi) / peakCurr) * iMaxH);

  const currentLine = samples
    .map((s, k) => `${k ? "L" : "M"}${s.px},${iy(s.ft)}`)
    .join(" ");
  const currentArea = [
    `M${x(0)},${iBase}`,
    ...samples.map((s) => `L${s.px},${iy(s.ft)}`),
    `L${x(6 * Math.PI)},${iBase}`,
    "Z",
  ].join(" ");

  return {
    x0,
    x1,
    yZero,
    yKnee,
    iBase,
    x,
    y,
    phiTrans,
    steadyPath,
    transPath,
    transAreaPath,
    currentLine,
    currentArea,
  };
})();

export function InrushCurrentFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const satAlpha = useTween(beat >= 1 ? 1 : 0, beat, 440);
  const clipId = `${idPrefix}-knee-clip`;
  const currGradId = `${idPrefix}-inrush-fill`;

  const peakT = Math.PI;
  const peakX = INRUSH_DATA.x(peakT);
  const peakY = INRUSH_DATA.y(INRUSH_DATA.phiTrans(peakT));

  const ticks = [
    { t: 0, label: "0" },
    { t: Math.PI, label: "T/2" },
    { t: 2 * Math.PI, label: "T" },
    { t: 3 * Math.PI, label: "3T/2" },
    { t: 4 * Math.PI, label: "2T" },
    { t: 5 * Math.PI, label: "5T/2" },
    { t: 6 * Math.PI, label: "3T" },
  ];

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Flujo transitorio al conectar en vacío frente al régimen y picos unidireccionales de corriente de conexión"
    >
      <defs>
        <clipPath id={clipId}>
          <rect
            x={INRUSH_DATA.x0}
            y={24}
            width={INRUSH_DATA.x1 - INRUSH_DATA.x0}
            height={q(INRUSH_DATA.yKnee - 24)}
          />
        </clipPath>
        <linearGradient id={currGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PAL.alert} stopOpacity={0.42} />
          <stop offset="100%" stopColor={PAL.alert} stopOpacity={0.08} />
        </linearGradient>
      </defs>

      {/* Leyenda superior derecha */}
      <g fontSize={11} fontWeight={600}>
        <line x1={224} y1={20} x2={244} y2={20} stroke={PAL.primary} strokeWidth={2.6} />
        <text x={249} y={24} fill={PAL.primary}>
          transitorio
        </text>
        <line x1={322} y1={20} x2={342} y2={20} stroke={PAL.muted} strokeWidth={2} strokeDasharray="5 4" />
        <text x={347} y={24} fill={PAL.muted}>
          régimen (±Φ<tspan baselineShift="sub" fontSize="0.72em">máx</tspan>)
        </text>
      </g>

      {/* Rejilla de guía horizontal (+Φmáx, 0, -Φmáx) */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        <line x1={56} y1={INRUSH_DATA.y(1)} x2={452} y2={INRUSH_DATA.y(1)} />
        <line x1={56} y1={INRUSH_DATA.y(-1)} x2={452} y2={INRUSH_DATA.y(-1)} />
      </g>

      {/* Ejes del panel superior (flujo) */}
      <line x1={56} y1={INRUSH_DATA.yZero} x2={456} y2={INRUSH_DATA.yZero} stroke={PAL.muted} strokeWidth={1.1} />
      <line x1={56} y1={204} x2={56} y2={28} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="56,24 52.5,32 59.5,32" fill={PAL.ink} />

      <text x={64} y={34} fontSize={12} fontWeight={700} fill={PAL.ink}>
        Flujo Φ(t)
      </text>
      <g fontSize={10.5} fill={PAL.muted} textAnchor="end">
        <text x={49} y={q(INRUSH_DATA.y(1) + 4)}>{hsub("+Φₘ")}</text>
        <text x={49} y={q(INRUSH_DATA.yZero + 4)}>0</text>
        <text x={49} y={q(INRUSH_DATA.y(-1) + 4)}>{hsub("−Φₘ")}</text>
      </g>

      {/* Sombreado de saturación por encima del codo (Paso 2) */}
      {satAlpha > 0.02 && (
        <g opacity={satAlpha}>
          <path
            d={INRUSH_DATA.transAreaPath}
            fill={PAL.alert}
            fillOpacity={0.22}
            clipPath={`url(#${clipId})`}
          />
          {/* Guías verticales desde los picos hasta la corriente de conexión */}
          {[Math.PI, 3 * Math.PI, 5 * Math.PI].map((tp) => (
            <line
              key={tp}
              x1={INRUSH_DATA.x(tp)}
              y1={INRUSH_DATA.y(INRUSH_DATA.phiTrans(tp))}
              x2={INRUSH_DATA.x(tp)}
              y2={INRUSH_DATA.iBase}
              stroke={PAL.alert}
              strokeWidth={0.9}
              strokeDasharray="2 3"
              opacity={0.45}
            />
          ))}
          <line
            x1={56}
            y1={INRUSH_DATA.yKnee}
            x2={452}
            y2={INRUSH_DATA.yKnee}
            stroke={PAL.alert}
            strokeWidth={1.3}
            strokeDasharray="5 4"
          />
          <text x={452} y={q(INRUSH_DATA.yKnee - 5)} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            codo
          </text>
        </g>
      )}

      {/* Curvas de flujo */}
      <path d={INRUSH_DATA.steadyPath} fill="none" stroke={PAL.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <path d={INRUSH_DATA.transPath} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />

      {/* Punto inicial Φr */}
      <circle cx={56} cy={INRUSH_DATA.y(0.4)} r={3.8} fill={PAL.primary} stroke="#ffffff" strokeWidth={1.2} />
      <text x={48} y={q(INRUSH_DATA.y(0.4) + 3)} textAnchor="end" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Φ<tspan baselineShift="sub" fontSize="0.72em">r</tspan>
      </text>

      {/* Primer pico ≈ 2Φmáx + Φr */}
      <circle cx={peakX} cy={peakY} r={3.8} fill={PAL.primary} stroke="#ffffff" strokeWidth={1.2} />
      <text x={q(peakX + 10)} y={q(peakY - 6)} fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        ≈ 2·Φ<tspan baselineShift="sub" fontSize="0.72em">máx</tspan> + Φ<tspan baselineShift="sub" fontSize="0.72em">r</tspan>
      </text>

      {/* Panel inferior: corriente de conexión i₀(t) (Paso 2) */}
      {satAlpha > 0.02 && (
        <g opacity={satAlpha}>
          <rect x={56} y={220} width={396} height={70} rx={6} fill="#fff9f6" stroke="#fed7aa" strokeWidth={0.9} />
          <line x1={56} y1={INRUSH_DATA.iBase} x2={456} y2={INRUSH_DATA.iBase} stroke={PAL.ink} strokeWidth={1.2} />
          <line x1={56} y1={290} x2={56} y2={220} stroke={PAL.ink} strokeWidth={1.2} />
          <text x={64} y={234} fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            i<tspan baselineShift="sub" fontSize="0.72em">0</tspan>(t)
          </text>
          <text x={444} y={234} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.alert}>
            picos solo en un sentido; se amortiguan
          </text>
          <path d={INRUSH_DATA.currentArea} fill={`url(#${currGradId})`} />
          <path d={INRUSH_DATA.currentLine} fill="none" stroke={PAL.alert} strokeWidth={2.2} strokeLinejoin="round" />
        </g>
      )}

      {/* Marcas de tiempo compartidas */}
      {ticks.map((tk) => (
        <g key={tk.label}>
          <line
            x1={INRUSH_DATA.x(tk.t)}
            y1={beat >= 1 ? 286 : INRUSH_DATA.yZero - 3}
            x2={INRUSH_DATA.x(tk.t)}
            y2={beat >= 1 ? 291 : INRUSH_DATA.yZero + 3}
            stroke={PAL.muted}
            strokeWidth={1}
          />
          <text
            x={INRUSH_DATA.x(tk.t)}
            y={beat >= 1 ? 305 : 172}
            textAnchor="middle"
            fontSize={10.5}
            fill={PAL.muted}
          >
            {hsub(tk.label)}
          </text>
        </g>
      ))}
      <text x={476} y={beat >= 1 ? 305 : 172} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.muted}>
        t
      </text>
    </svg>
  );
}

// ── 5. Hoja 6 · Reto interactivo de tomas del primario ────────────────────

const ACTIVE_TURNS: Record<number, number> = {
  540: 5,
  570: 6,
  600: 7,
  630: 9,
  660: 10,
};

export function TapChallengeFigure({
  n1,
  ratio,
  i0,
  u2,
  solved,
  onPick,
}: {
  n1: number;
  ratio: number;
  i0: number;
  u2: number;
  solved: boolean;
  onPick: (n: number) => void;
}) {
  const idPrefix = useSvgPrefix();
  const saturated = ratio > 1 + 1e-9;
  const nominalFlux = Math.abs(ratio - 1) <= 1e-9;
  const u2Ok = Math.abs(u2 - 230) <= 0.5;

  const core = { x: 170, y: 40, w: 158, h: 168, t: 26, dx: 6, dy: -5 };
  const pCoil = { cx: 183, y0: 54, y1: 194, turns: 10, width: 38 };
  const sCoil = { cx: 315, y0: 84, y1: 164, turns: 5, width: 38 };
  const tapY = (k: number) => 88 + k * 24;
  const activeIdx = L1.taps.indexOf(n1 as (typeof L1.taps)[number]);
  const selectedY = tapY(activeIdx >= 0 ? activeIdx : 2);

  const fluxColor = saturated ? PAL.alert : nominalFlux ? PAL.nominal : PAL.flux;
  const fluxText = saturated ? "SATURADO" : nominalFlux ? "Φ nominal" : "Φ bajo";
  const fluxBg = saturated ? PAL.alertTint : nominalFlux ? PAL.nominalTint : PAL.fluxTint;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: primario con cinco tomas, secundario de 23 espiras y voltímetro"
    >
      {/* Etiqueta de red */}
      <rect x={10} y={12} width={88} height={22} rx={11} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={54} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Red 6,3 kV
      </text>

      {/* Cable superior común hacia la primera espira del primario */}
      <polyline points="26,112 26,46 164,46" fill="none" stroke={PAL.primary} strokeWidth={2} strokeLinejoin="round" />
      {/* Cable inferior de alimentación hacia el raíl selector y toma activa */}
      <polyline
        points={`26,138 26,202 44,202 44,${selectedY} 54,${selectedY}`}
        fill="none"
        stroke={PAL.primary}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <AcSource cx={26} cy={125} r={13} color={PAL.primary} />

      {/* Cinco tomas seleccionables del primario */}
      {L1.taps.map((n, k) => {
        const y = tapY(k);
        const on = n1 === n;
        return (
          <g
            key={n}
            role="button"
            tabIndex={0}
            aria-label={`toma de ${n} espiras`}
            aria-pressed={on}
            data-notebook-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={() => onPick(n)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPick(n);
              }
            }}
          >
            <rect x={44} y={y - 11} width={120} height={22} fill="transparent" />
            <line
              x1={116}
              y1={y}
              x2={164}
              y2={y}
              stroke={on ? PAL.primary : "#cbd5e1"}
              strokeWidth={on ? 2.2 : 1.1}
            />
            <rect
              x={54}
              y={y - 10}
              width={64}
              height={20}
              rx={6}
              fill={on ? PAL.primary : "#ffffff"}
              stroke={on ? PAL.primaryDark : "#cbd5e1"}
              strokeWidth={on ? 1.4 : 1}
            />
            <text
              x={86}
              y={y + 4}
              textAnchor="middle"
              fontSize={11}
              fontWeight={on ? 700 : 500}
              fill={on ? "#ffffff" : PAL.muted}
            >
              {`${n} esp.`}
            </text>
            <circle
              cx={126}
              cy={y}
              r={4}
              fill={on ? PAL.primary : "#ffffff"}
              stroke={on ? PAL.primaryDark : "#94a3b8"}
              strokeWidth={1.4}
            />
          </g>
        );
      })}

      {/* Espiras traseras */}
      <HelicalCoilBack
        {...pCoil}
        darkColor={PAL.primaryDark}
        activeTurns={ACTIVE_TURNS[n1] ?? 7}
      />
      <HelicalCoilBack {...sCoil} darkColor={PAL.secondaryDark} />

      {/* Núcleo laminado */}
      <LaminatedCore {...core} idPrefix={idPrefix} />

      {/* Flujo reactivo en el núcleo */}
      <ClosedFluxLoops
        {...core}
        color={saturated ? PAL.alert : nominalFlux ? PAL.nominal : PAL.fluxBright}
        emphasis={saturated}
      />
      <g pointerEvents="none">
        <rect
          x={210}
          y={109}
          width={78}
          height={28}
          rx={8}
          fill={fluxBg}
          stroke={fluxColor}
          strokeOpacity={0.45}
          strokeWidth={1}
        />
        <text x={249} y={127} textAnchor="middle" fontSize={11} fontWeight={700} fill={fluxColor}>
          {hsub(fluxText)}
        </text>
      </g>

      {/* Espiras frontales */}
      <HelicalCoilFront
        {...pCoil}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        activeTurns={ACTIVE_TURNS[n1] ?? 7}
        idPrefix={`${idPrefix}-tp`}
      />
      <HelicalCoilFront
        {...sCoil}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-ts`}
      />

      <text x={315} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        N<tspan baselineShift="sub" fontSize="0.72em">2</tspan> = 23 esp.
      </text>

      {/* Salida del secundario y voltímetro */}
      <g stroke={PAL.secondary} strokeWidth={2} fill="none" strokeLinejoin="round">
        <polyline points="334,92 414,92 414,109" />
        <polyline points="334,156 414,156 414,139" />
      </g>
      <Terminal cx={366} cy={92} color={PAL.secondary} />
      <Terminal cx={366} cy={156} color={PAL.secondary} />
      <Voltmeter cx={414} cy={124} r={15} color={u2Ok ? PAL.nominal : PAL.secondary} />

      {/* Tarjeta de lectura U₂ */}
      <rect
        x={354}
        y={168}
        width={116}
        height={44}
        rx={8}
        fill={u2Ok ? PAL.nominalTint : PAL.secondaryTint}
        stroke={u2Ok ? PAL.nominal : PAL.secondary}
        strokeOpacity={0.45}
        strokeWidth={1.1}
      />
      <text x={412} y={183} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        Secundario
      </text>
      <text
        x={412}
        y={202}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={700}
        fill={u2Ok ? PAL.nominal : PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`U₂ ${plainRelation(u2, 1)} V`)}
      </text>

      {/* Tarjeta de telemetría inferior */}
      <rect x={10} y={236} width={460} height={74} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <GaugeBar
        x={132}
        y={252}
        w={186}
        value={ratio}
        max={1.25}
        nominalAt={1}
        color={saturated ? PAL.alert : solved ? PAL.nominal : PAL.primary}
        label="Flujo Φ"
        text={`${es(ratio * 100, 1)} % nominal`}
      />
      <GaugeBar
        x={132}
        y={282}
        w={186}
        value={i0}
        max={3.2}
        nominalAt={1}
        color={saturated ? PAL.alert : solved ? PAL.nominal : PAL.flux}
        label="Corriente vacío I₀"
        text={`× ${es(i0, 2)} I₀n`}
      />
    </svg>
  );
}
