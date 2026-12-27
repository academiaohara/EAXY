"use client";

import type { KeyboardEvent } from "react";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";

/**
 * Banco de engranajes de Tecnología. Los ejes están a distancia fija, así que solo engranan
 * dos ruedas cuya suma de dientes valga `suma`: si suman menos quedan separadas y si suman más
 * chocan. El alumno coge ruedas de la bandeja y las pone en los puestos de cada eje; el tren
 * gira (o se atasca) al momento y las rpm de cada eje salen del dibujo.
 *
 * Puestos: cada etapa usa dos (conductora 2k y conducida 2k+1). En la segunda etapa, la
 * conductora (2) va en el mismo eje que la conducida de la primera (1).
 */

export const BANDEJA_ZS = [6, 8, 12, 16, 18, 24, 32, 36, 40, 42, 48] as const;

export type EstadoEtapa = "vacia" | "separadas" | "chocan" | "engrana";

export type Puestos = (number | null)[];

export function estadoEtapa(a: number | null, b: number | null, suma: number): EstadoEtapa {
  if (a === null || b === null) return "vacia";
  const s = a + b;
  if (s === suma) return "engrana";
  return s < suma ? "separadas" : "chocan";
}

export type AnalisisTren = {
  estados: EstadoEtapa[];
  /** rpm con signo de cada puesto: positivo = sentido del motor, negativo = contrario. */
  rpm: (number | null)[];
  /** rpm con signo del eje de salida, o `null` si el tren no llega a girar. */
  salida: number | null;
};

export function analizarTren(z: Puestos, etapas: number, suma: number, n0: number): AnalisisTren {
  const estados: EstadoEtapa[] = [];
  const rpm: (number | null)[] = z.map(() => null);
  let eje: number | null = n0;
  for (let k = 0; k < etapas; k += 1) {
    const i = 2 * k;
    const j = i + 1;
    const e = estadoEtapa(z[i] ?? null, z[j] ?? null, suma);
    estados.push(e);
    rpm[i] = z[i] === null || z[i] === undefined ? null : eje;
    const zi = z[i];
    const zj = z[j];
    if (e === "engrana" && eje !== null && zi != null && zj != null) {
      rpm[j] = -(eje * zi) / zj;
      eje = rpm[j];
    } else {
      rpm[j] = null;
      eje = null;
    }
  }
  return { estados, rpm, salida: eje };
}

/** Acción de pulsar un puesto: poner la rueda elegida, o quitar la que hay si no hay ninguna elegida. */
export function alPulsarPuesto(z: Puestos, fijo: readonly boolean[], sel: number | null, i: number): { z: Puestos; sel: number | null } {
  if (fijo[i]) return { z, sel };
  const siguiente = z.slice();
  if (sel !== null) {
    siguiente[i] = sel;
    return { z: siguiente, sel: null };
  }
  if (siguiente[i] === null) return { z, sel };
  siguiente[i] = null;
  return { z: siguiente, sel: null };
}

/** Explica con palabras lo que se ve en el dibujo. */
export function explicarTren(z: Puestos, etapas: number, suma: number, n0: number, meta: number | null): { ok: boolean; message: string } {
  const a = analizarTren(z, etapas, suma, n0);
  for (let k = 0; k < etapas; k += 1) {
    const e = a.estados[k];
    const nombre = etapas > 1 ? `En la etapa ${k + 1}, ` : "";
    if (e === "vacia") return { ok: false, message: `${nombre}falta una rueda en algún puesto. Pon una rueda de la bandeja.` };
    if (e === "separadas") return { ok: false, message: `${nombre}las ruedas de ${z[2 * k]} y ${z[2 * k + 1]} dientes quedan separadas: suman ${(z[2 * k] ?? 0) + (z[2 * k + 1] ?? 0)} y los ejes piden ${suma}. No se tocan y no se mueve nada.` };
    if (e === "chocan") return { ok: false, message: `${nombre}las ruedas de ${z[2 * k]} y ${z[2 * k + 1]} dientes chocan: suman ${(z[2 * k] ?? 0) + (z[2 * k + 1] ?? 0)} y los ejes piden ${suma}. Los dientes se pisan y el tren se atasca.` };
  }
  const n = a.salida;
  if (n === null) return { ok: false, message: "El tren no llega a girar." };
  const sentido = n * n0 > 0 ? "en el mismo sentido que el motor" : "en sentido contrario al motor";
  const mag = Math.abs(n);
  const txt = `${fmt(mag)} rpm, ${sentido}`;
  if (meta === null) return { ok: true, message: `Salida: ${txt}.` };
  if (Math.abs(n - meta) < 1e-6) return { ok: true, message: `Conseguido: la salida gira a ${txt}.` };
  return {
    ok: false,
    message: `Engrana todo, pero la salida gira a ${txt}, y hace falta ${fmt(Math.abs(meta))} rpm${meta * n0 > 0 ? " en el mismo sentido" : " en sentido contrario"}. ${mag > Math.abs(meta) ? "Va demasiado rápido: aumenta la reducción." : "Va demasiado despacio: reduce menos."}`,
  };
}

export const fmt = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");

/** Geometría común: módulo de dibujo, distancia entre ejes y centros de cada eje. */
export function geometria(etapas: number, suma: number) {
  const D = 72;
  const m = (2 * D) / suma;
  const ejes = etapas + 1;
  const x0 = (480 - D * (ejes - 1)) / 2;
  return { D, m, cy: 114, xs: Array.from({ length: ejes }, (_, s) => x0 + s * D) };
}

const ejeDe = (i: number) => (i === 0 ? 0 : Math.ceil(i / 2));
const LETRAS = ["A", "B", "C", "D"] as const;

const activar = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

function statusHeader(estados: EstadoEtapa[], etapas: 1 | 2): { text: string; ok: boolean; w: number } | null {
  if (etapas === 1) {
    const e = estados[0];
    if (!e || e === "vacia") return null;
    if (e === "engrana") return { text: "✓ Engrana", ok: true, w: 88 };
    if (e === "separadas") return { text: "✗ Separadas", ok: false, w: 96 };
    return { text: "✗ Chocan", ok: false, w: 84 };
  }
  if (estados.every((e) => e === "vacia")) return null;
  if (estados.every((e) => e === "engrana")) return { text: "✓ Tren engrana", ok: true, w: 112 };
  const idx = estados.findIndex((e) => e === "separadas" || e === "chocan");
  if (idx >= 0) {
    const e = estados[idx];
    return { text: `✗ E${idx + 1}: ${e === "separadas" ? "separadas" : "chocan"}`, ok: false, w: 116 };
  }
  return null;
}

export function TrenEngranajes({
  z,
  fijo,
  etapas,
  suma,
  n0,
  meta = null,
  sel,
  t,
  interactive = false,
  onPick,
  onSlot,
  bandeja = BANDEJA_ZS,
}: {
  z: Puestos;
  fijo: readonly boolean[];
  etapas: 1 | 2;
  suma: number;
  n0: number;
  meta?: number | null;
  sel: number | null;
  /** Reloj de la animación (segundos). */
  t: number;
  interactive?: boolean;
  onPick?: (zv: number | null) => void;
  onSlot?: (i: number) => void;
  bandeja?: readonly number[];
}) {
  const { m, cy, xs } = geometria(etapas, suma);
  const a = analizarTren(z, etapas, suma, n0);
  const angle0 = t * 2.4;

  const angulo = (i: number) => {
    const r = a.rpm[i];
    if (r === null || r === undefined) return 0;
    return (r / n0) * angle0;
  };
  const fase = (i: number) => (i % 2 === 1 && z[i] != null ? Math.PI - Math.PI / (z[i] as number) : 0);

  const rpmEje = (s: number) => (s === 0 ? a.rpm[0] ?? null : a.rpm[2 * s - 1] ?? null);

  const speedInfo = (s: number) => {
    const r = rpmEje(s);
    const esSalida = s === xs.length - 1;
    if (r === null) return { text: "parado", color: TPAL.muted, bg: "#f8fafc" };
    const text = `${fmt(Math.abs(r))} rpm ${r * n0 >= 0 ? "↻" : "↺"}`;
    if (esSalida && meta !== null) {
      const exact = Math.abs(r - meta) < 1e-6;
      return { text, color: exact ? TPAL.ok : TPAL.warn, bg: exact ? TPAL.okSoft : TPAL.warnSoft };
    }
    if (esSalida) return { text, color: TPAL.accent, bg: TPAL.accentSoft };
    return { text, color: TPAL.blueprint, bg: TPAL.blueprintSoft };
  };

  const headerPill = statusHeader(a.estados, etapas);

  // Tarjetas de eje (Banda 2: y = 194..234, altura 40 px)
  const cards =
    etapas === 1
      ? [
          { s: 0, x: 46, w: 164, slots: [0] },
          { s: 1, x: 270, w: 164, slots: [1] },
        ]
      : [
          { s: 0, x: 22, w: 138, slots: [0] },
          { s: 1, x: 171, w: 138, slots: [1, 2] },
          { s: 2, x: 320, w: 138, slots: [3] },
        ];

  // Bandeja de ruedas (Banda 3: y = 242..306, altura 64 px)
  const maxZ = Math.max(...bandeja, 1);
  const mIcon = 18 / maxZ;
  const trayStep = 432 / Math.max(1, bandeja.length);
  const itemW = Math.min(58, Math.floor(trayStep) - 6);

  return (
    <g>
      {/* Pastilla de estado en la esquina superior derecha del marco CAD */}
      {headerPill && (
        <g pointerEvents="none">
          <rect
            x={q(462 - headerPill.w)}
            y={15}
            width={headerPill.w}
            height={20}
            rx={5}
            fill={headerPill.ok ? TPAL.okSoft : TPAL.warnSoft}
            stroke={headerPill.ok ? TPAL.ok : TPAL.warn}
            strokeWidth={1.2}
          />
          <text
            x={q(462 - headerPill.w / 2)}
            y={28.5}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={700}
            fill={headerPill.ok ? TPAL.ok : TPAL.warn}
          >
            {headerPill.text}
          </text>
        </g>
      )}

      {/* Banda 1: ejes verticales de trazos y punto */}
      {xs.map((x, s) => (
        <g key={`eje-${s}`} pointerEvents="none">
          <line
            x1={q(x)}
            y1={42}
            x2={q(x)}
            y2={186}
            stroke={TPAL.steelStroke}
            strokeWidth={1}
            strokeDasharray="8 3 2 3"
            strokeOpacity={0.5}
          />
          <circle cx={q(x)} cy={cy} r={2.8} fill={TPAL.steelStroke} />
        </g>
      ))}

      {/* Engranajes de cada etapa (en 2 etapas, en el eje común la rueda grande va debajo de la pequeña) */}
      {(etapas === 2 && (z[2] ?? 0) > (z[1] ?? 0)
        ? [0, 2, 1, 3]
        : Array.from({ length: etapas * 2 }, (_, idx) => idx)
      ).map((i) => {
          const k = Math.floor(i / 2);
          const zi = z[i];
          const x = xs[ejeDe(i)]!;
          const color = k === 0 ? TPAL.blueprint : TPAL.accent;
          const marco = k === 0 ? 22 : 16;
          const vacio = zi === null || zi === undefined;
          const etiqueta = vacio ? `Puesto ${i + 1}, vacío` : `Puesto ${i + 1}, rueda de ${zi} dientes${fijo[i] ? ", fija" : ""}`;
          const gira = a.rpm[i] !== null && a.rpm[i] !== undefined;
          return (
            <g
              key={`puesto-${i}`}
              role={interactive && !fijo[i] ? "button" : undefined}
              tabIndex={interactive && !fijo[i] ? 0 : undefined}
              aria-label={interactive && !fijo[i] ? etiqueta : undefined}
              data-notebook-interactive={interactive && !fijo[i] ? "true" : undefined}
              style={interactive && !fijo[i] ? { cursor: "pointer" } : undefined}
              onClick={interactive && !fijo[i] ? (e) => { e.stopPropagation(); onSlot?.(i); } : undefined}
              onKeyDown={interactive && !fijo[i] ? activar(() => onSlot?.(i)) : undefined}
            >
              {vacio ? (
                <g>
                  <circle
                    cx={q(x)}
                    cy={cy}
                    r={marco}
                    fill={sel !== null && interactive ? TPAL.blueprintSoft : color}
                    fillOpacity={sel !== null && interactive ? 0.65 : 0.08}
                    stroke={color}
                    strokeWidth={sel !== null && interactive ? 2 : 1.4}
                    strokeDasharray="4 3"
                  />
                  {sel !== null && interactive && (
                    <text
                      x={q(x)}
                      y={cy + 3.5}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={800}
                      fill={color}
                      pointerEvents="none"
                    >
                      +
                    </text>
                  )}
                </g>
              ) : (
                <Gear cx={x} cy={cy} z={zi as number} m={m} color={color} phase={fase(i)} angle={gira ? angulo(i) : 0} />
              )}
            </g>
          );
      })}

      {/* Indicadores de contacto limpios sobre el punto real de engrane / holgura / interferencia */}
      {Array.from({ length: etapas }, (_, k) => k).map((k) => {
        const e = a.estados[k];
        const za = z[2 * k];
        const zb = z[2 * k + 1];
        if (!e || e === "vacia" || za == null || zb == null) return null;
        const ra = (za * m) / 2;
        const rb = (zb * m) / 2;
        const roA = ra + m * 0.75;
        const roB = rb + m * 0.75;
        const xAOuter = xs[k]! + roA;
        const xBOuter = xs[k + 1]! - roB;

        if (e === "engrana") {
          const xContact = xs[k]! + ra;
          return (
            <g key={`ct-${k}`} pointerEvents="none">
              <circle cx={q(xContact)} cy={cy} r={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
              <circle cx={q(xContact)} cy={cy} r={2.2} fill={TPAL.ok} />
            </g>
          );
        }

        if (e === "separadas") {
          const x1 = Math.min(xAOuter, xBOuter) + 1.5;
          const x2 = Math.max(xAOuter, xBOuter) - 1.5;
          const xm = (x1 + x2) / 2;
          return (
            <g key={`ct-${k}`} pointerEvents="none">
              {x2 - x1 > 5 && (
                <>
                  <line x1={q(x1)} y1={cy} x2={q(x2)} y2={cy} stroke={TPAL.warn} strokeWidth={2} />
                  <path d={`M${q(x1 + 3.5)},${cy - 3.5} L${q(x1)},${cy} L${q(x1 + 3.5)},${cy + 3.5}`} fill="none" stroke={TPAL.warn} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                  <path d={`M${q(x2 - 3.5)},${cy - 3.5} L${q(x2)},${cy} L${q(x2 - 3.5)},${cy + 3.5}`} fill="none" stroke={TPAL.warn} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
              <circle cx={q(xm)} cy={cy} r={2.5} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.2} />
            </g>
          );
        }

        // e === "chocan"
        const xm = (xAOuter + xBOuter) / 2;
        return (
          <g key={`ct-${k}`} pointerEvents="none">
            <circle cx={q(xm)} cy={cy} r={8.5} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
            <path
              d={`M${q(xm - 3.5)},${cy - 3.5} L${q(xm + 3.5)},${cy + 3.5} M${q(xm + 3.5)},${cy - 3.5} L${q(xm - 3.5)},${cy + 3.5}`}
              stroke={TPAL.warn}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Líneas guía finas desde cada eje hacia su tarjeta en Banda 2 */}
      {cards.map((c) => {
        const ax = xs[c.s]!;
        const cxCard = c.x + c.w / 2;
        return (
          <line
            key={`lead-${c.s}`}
            x1={q(ax)}
            y1={186}
            x2={q(cxCard)}
            y2={194}
            stroke={TPAL.steelStroke}
            strokeWidth={1}
            strokeOpacity={0.4}
            pointerEvents="none"
          />
        );
      })}

      {/* Banda 2: tarjetas unificadas de puesto + velocidad (sin solapes) */}
      {cards.map((c) => {
        const sp = speedInfo(c.s);
        const esSalida = c.s === cards.length - 1;
        const borderColor = esSalida && a.estados.every((e) => e === "engrana") && meta !== null && rpmEje(c.s) !== null && Math.abs((rpmEje(c.s) as number) - meta) < 1e-6
          ? TPAL.ok
          : c.s === 0
            ? TPAL.blueprint
            : esSalida
              ? TPAL.accent
              : TPAL.panelBorder;

        if (c.slots.length === 1) {
          const i = c.slots[0]!;
          const zi = z[i];
          const letra = LETRAS[i] ?? String(i + 1);
          const color = Math.floor(i / 2) === 0 ? TPAL.blueprint : TPAL.accent;
          const canEdit = interactive && !fijo[i];
          const resaltada = canEdit && sel !== null;
          return (
            <g
              key={`card-${c.s}`}
              role={canEdit ? "button" : undefined}
              tabIndex={canEdit ? 0 : undefined}
              aria-label={canEdit ? `Puesto ${letra}: ${zi == null ? "vacío" : `${zi} dientes`}` : undefined}
              data-notebook-interactive={canEdit ? "true" : undefined}
              style={canEdit ? { cursor: "pointer" } : undefined}
              onClick={canEdit ? (e) => { e.stopPropagation(); onSlot?.(i); } : undefined}
              onKeyDown={canEdit ? activar(() => onSlot?.(i)) : undefined}
            >
              <rect
                x={q(c.x)}
                y={194}
                width={c.w}
                height={40}
                rx={7}
                fill="#ffffff"
                stroke={resaltada ? color : borderColor}
                strokeWidth={resaltada ? 2.2 : 1.3}
                strokeDasharray={zi == null ? "4 2.5" : undefined}
              />
              <rect
                x={q(c.x + 1)}
                y={214}
                width={c.w - 2}
                height={19}
                rx={6}
                fill={sp.bg}
                pointerEvents="none"
              />
              <line x1={q(c.x + 6)} y1={214} x2={q(c.x + c.w - 6)} y2={214} stroke={TPAL.panelBorder} strokeWidth={0.8} pointerEvents="none" />
              <text
                x={q(c.x + c.w / 2)}
                y={208}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={700}
                fill={TPAL.ink}
                pointerEvents="none"
              >
                {zi == null ? `${letra}: —` : `${letra}: ${zi}${fijo[i] ? " ■" : ""}`}
              </text>
              <text
                x={q(c.x + c.w / 2)}
                y={227.5}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={700}
                fill={sp.color}
                pointerEvents="none"
              >
                {sp.text}
              </text>
            </g>
          );
        }

        // Tarjeta intermedia de 2 etapas (puestos B y C + rpm común del eje)
        return (
          <g key={`card-${c.s}`}>
            <rect x={q(c.x)} y={194} width={c.w} height={40} rx={7} fill="#ffffff" stroke={borderColor} strokeWidth={1.3} pointerEvents="none" />
            <rect x={q(c.x + 1)} y={216} width={c.w - 2} height={17} rx={6} fill={sp.bg} pointerEvents="none" />
            {c.slots.map((i, idx) => {
              const zi = z[i];
              const letra = LETRAS[i] ?? String(i + 1);
              const color = Math.floor(i / 2) === 0 ? TPAL.blueprint : TPAL.accent;
              const canEdit = interactive && !fijo[i];
              const subW = (c.w - 6) / 2;
              const subX = c.x + 2 + idx * (subW + 2);
              return (
                <g
                  key={`sub-${i}`}
                  role={canEdit ? "button" : undefined}
                  tabIndex={canEdit ? 0 : undefined}
                  aria-label={canEdit ? `Puesto ${letra}: ${zi == null ? "vacío" : `${zi} dientes`}` : undefined}
                  data-notebook-interactive={canEdit ? "true" : undefined}
                  style={canEdit ? { cursor: "pointer" } : undefined}
                  onClick={canEdit ? (e) => { e.stopPropagation(); onSlot?.(i); } : undefined}
                  onKeyDown={canEdit ? activar(() => onSlot?.(i)) : undefined}
                >
                  <rect
                    x={q(subX)}
                    y={196}
                    width={q(subW)}
                    height={19}
                    rx={4}
                    fill={zi == null ? "#ffffff" : color}
                    fillOpacity={zi == null ? 1 : 0.12}
                    stroke={color}
                    strokeWidth={canEdit && sel !== null ? 1.9 : 1}
                    strokeDasharray={zi == null ? "3 2" : undefined}
                  />
                  <text
                    x={q(subX + subW / 2)}
                    y={209}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontWeight={700}
                    fill={TPAL.ink}
                    pointerEvents="none"
                  >
                    {zi == null ? `${letra}: —` : `${letra}: ${zi}${fijo[i] ? " ■" : ""}`}
                  </text>
                </g>
              );
            })}
            <text
              x={q(c.x + c.w / 2)}
              y={228.5}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight={700}
              fill={sp.color}
              pointerEvents="none"
            >
              {sp.text}
            </text>
          </g>
        );
      })}

      {/* Símbolo compacto ✓ / ✗ centrado en el hueco de 60 px entre tarjetas (1 etapa) */}
      {etapas === 1 && a.estados[0] && a.estados[0] !== "vacia" && (
        <g pointerEvents="none">
          <circle
            cx={240}
            cy={214}
            r={11}
            fill={a.estados[0] === "engrana" ? TPAL.okSoft : TPAL.warnSoft}
            stroke={a.estados[0] === "engrana" ? TPAL.ok : TPAL.warn}
            strokeWidth={1.6}
          />
          <text
            x={240}
            y={218.5}
            textAnchor="middle"
            fontSize={13}
            fontWeight={800}
            fill={a.estados[0] === "engrana" ? TPAL.ok : TPAL.warn}
          >
            {a.estados[0] === "engrana" ? "✓" : "✗"}
          </text>
        </g>
      )}

      {/* Banda 3: Bandeja de ruedas */}
      <rect x={14} y={242} width={452} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <text x={24} y={254} fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
        BANDEJA DE RUEDAS
      </text>
      <text x={456} y={254} textAnchor="end" fontSize={8.5} fontWeight={600} fill={TPAL.muted} pointerEvents="none">
        {`ejes fijos: z + z = ${suma}`}
      </text>
      {bandeja.map((zv, k) => {
        const xc = 24 + trayStep * (k + 0.5);
        const elegida = sel === zv;
        return (
          <g
            key={`tray-${zv}`}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? `Rueda de ${zv} dientes` : undefined}
            aria-pressed={interactive ? elegida : undefined}
            data-notebook-interactive={interactive ? "true" : undefined}
            style={interactive ? { cursor: "pointer" } : undefined}
            onClick={interactive ? (e) => { e.stopPropagation(); onPick?.(elegida ? null : zv); } : undefined}
            onKeyDown={interactive ? activar(() => onPick?.(elegida ? null : zv)) : undefined}
          >
            <rect
              x={q(xc - itemW / 2)}
              y={259}
              width={itemW}
              height={43}
              rx={6}
              fill={elegida ? TPAL.blueprintSoft : "#f8fafc"}
              stroke={elegida ? TPAL.blueprint : TPAL.panelBorder}
              strokeWidth={elegida ? 1.8 : 0.8}
            />
            <Gear cx={xc} cy={274} z={zv} m={mIcon} color={elegida ? TPAL.blueprint : TPAL.steelStroke} spokes={false} />
            <text
              x={q(xc)}
              y={298}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight={700}
              fill={elegida ? TPAL.blueprintDark : TPAL.ink}
              pointerEvents="none"
            >
              {zv}
            </text>
          </g>
        );
      })}
    </g>
  );
}
