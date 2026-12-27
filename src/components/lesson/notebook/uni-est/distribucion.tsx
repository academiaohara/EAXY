"use client";

import type { ReactNode } from "react";
import { Agarre } from "../interactivos/Agarre";
import { CAL, n, q, rel } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Segmento, type Ejes, type Marca } from "../uni-calc/grafica";
import { probabilidad, type Continua, type Zona } from "./distribuciones";

/**
 * Curva de densidad con el área sombreada. Con `onZona`, los límites se arrastran sobre la curva: de `paso` en `paso` se lee la
 * probabilidad y, con `pasoArea`, el límite salta para dejar áreas redondas (0,01; 0,02…) y se lee el valor.
 */

const tope = (d: Continua, lo: number, hi: number) => {
  // Si la densidad se dispara en el borde (Weibull con k < 1), se recorta la vista en vez de aplastar la curva.
  const alturas = Array.from({ length: 201 }, (_, i) => d.f(lo + ((hi - lo) * i) / 200)).filter(Number.isFinite);
  const max = Math.max(...alturas);
  return d.f(lo) === Infinity ? Math.min(max, 3 * d.f(lo + (hi - lo) * 0.08)) : max;
};

export function textoZona(d: Continua, z: Zona, variable = "X", decimales = 4): string {
  const p = rel(probabilidad(d, z), decimales);
  const v = (x: number) => n(x, 3);
  if (z.tipo === "izquierda") return `P(${variable} ≤ ${v(z.x)}) ${p}`;
  if (z.tipo === "derecha") return `P(${variable} > ${v(z.x)}) ${p}`;
  if (z.tipo === "centro") return `P(${v(z.a)} ≤ ${variable} ≤ ${v(z.b)}) ${p}`;
  return `las dos colas ${p}`;
}

function Limite({ e, dist, x, label, color, paso, pasoArea, min, max, onChange }: {
  e: Ejes; dist: Continua; x: number; label: string; color: string; paso: number; pasoArea?: number; min: number; max: number; onChange: (x: number) => void;
}) {
  const ajustar = (v: number) => {
    if (pasoArea) {
      const p = Math.min(1 - pasoArea, Math.max(pasoArea, Math.round(dist.F(v) / pasoArea) * pasoArea));
      return Number(dist.inv(p).toFixed(6));
    }
    return Number(Math.min(max, Math.max(min, Math.round(v / paso) * paso)).toFixed(6));
  };
  const mover = (v: number) => {
    const s = ajustar(v);
    if (s !== x) onChange(s);
  };
  return (
    <Agarre
      x={q(e.X(x))}
      y={q(e.Y(Math.min(dist.f(x), e.vista.yMax)))}
      label={`${label}: ${n(x, 3)}`}
      onMove={(px) => mover(e.unX(px))}
      onStep={(dir) => mover(pasoArea ? dist.inv(Math.min(1 - pasoArea, Math.max(pasoArea, dist.F(x) + dir * pasoArea))) : x + dir * paso)}
    >
      <circle r={9} fill={color} stroke="#fffef7" strokeWidth={2.5} />
    </Agarre>
  );
}

export function CurvaDist({
  label, dist, zona, variable = "X", lectura = true, texto, onZona, paso = 0.1, pasoArea, simetrica = false, nombreLimite = "Límite", color = CAL.f,
  xLabel, desde, hasta, xMarcas, children, overlay,
}: {
  label: string;
  dist: Continua;
  zona?: Zona;
  /** Letra de la variable en la lectura: X, Z, T… */
  variable?: string;
  /** Escribe la probabilidad arriba a la derecha. */
  lectura?: boolean;
  /** Rótulo propio en vez de la lectura. */
  texto?: string;
  onZona?: (z: Zona) => void;
  paso?: number;
  pasoArea?: number;
  /** En «centro» y «colas», mover un límite mueve el otro a la misma distancia de la mediana. */
  simetrica?: boolean;
  /** Principio del `aria-label` de cada límite. */
  nombreLimite?: string;
  color?: string;
  xLabel?: string;
  desde?: number;
  hasta?: number;
  xMarcas?: Marca[];
  children?: (e: Ejes) => ReactNode;
  overlay?: (e: Ejes) => ReactNode;
}) {
  const lo = desde ?? dist.rango[0];
  const hi = hasta ?? dist.rango[1];
  const yMax = q(tope(dist, lo, hi) * 1.28 * 1e6) / 1e6;
  const marcas = xMarcas ?? dist.marcas?.filter((v) => v !== 0).map((v) => ({ v, label: n(v, 3) }));
  const limites = !zona ? [] : "x" in zona ? [zona.x] : [zona.a, zona.b];
  const tramos: [number, number][] = !zona
    ? []
    : zona.tipo === "izquierda"
      ? [[lo, zona.x]]
      : zona.tipo === "derecha"
        ? [[zona.x, hi]]
        : zona.tipo === "centro"
          ? [[zona.a, zona.b]]
          : [[lo, zona.a], [zona.b, hi]];
  const cambiar = (k: number, x: number) => {
    if (!zona || !onZona) return;
    if ("x" in zona) return onZona({ ...zona, x });
    if (!simetrica) return onZona(k === 0 ? { ...zona, a: Math.min(x, zona.b) } : { ...zona, b: Math.max(x, zona.a) });
    const centro = dist.inv(0.5);
    const d = Math.abs(x - centro);
    onZona({ ...zona, a: Number((centro - d).toFixed(6)), b: Number((centro + d).toFixed(6)) });
  };
  const rotulo = texto ?? (zona && lectura ? textoZona(dist, zona, variable) : undefined);
  return (
    <Grafica
      label={label}
      interactive={Boolean(onZona)}
      vista={{ xMin: lo, xMax: hi, yMin: 0, yMax }}
      area={{ left: 24, right: 462, top: 18, bottom: 286 }}
      xLabel={xLabel ?? variable.toLowerCase()}
      yLabel={lo < 0 && hi > 0 ? "" : "f"}
      yMarcas={[]}
      xMarcas={marcas}
      sinCuadricula
      overlay={(e) => (
        <>
          {rotulo && (
            <text x={466} y={42} textAnchor="end" fontSize={20} fontWeight={700} fill={color} paintOrder="stroke" stroke="#fffef7" strokeWidth={4}>
              {rotulo}
            </text>
          )}
          {overlay?.(e)}
          {onZona && limites.map((x, k) => (
            <Limite key={k} e={e} dist={dist} x={x} color={CAL.p} paso={paso} pasoArea={pasoArea} min={lo} max={hi}
              label={limites.length === 1 ? nombreLimite : `${nombreLimite} ${k === 0 ? "izquierdo" : "derecho"}`} onChange={(v) => cambiar(k, v)} />
          ))}
        </>
      )}
    >
      {(e) => (
        <>
          {tramos.filter(([a, b]) => b > a).map(([a, b], k) => <AreaEntre key={k} e={e} f={dist.f} a={Math.max(a, lo)} b={Math.min(b, hi)} color={color} opacity={0.26} />)}
          {limites.map((x, k) => <Segmento key={k} e={e} a={[x, 0]} b={[x, Math.max(Math.min(dist.f(x), yMax), yMax * 0.2)]} dashed color={onZona ? CAL.p : color} />)}
          <Curva e={e} f={dist.f} color={color} width={3} />
          {children?.(e)}
        </>
      )}
    </Grafica>
  );
}

/** Dibujo de ejercicio que va cambiando de zona: se muestra la última cuyo paso ya ha llegado. */
export function zonasPorPaso(props: Omit<Parameters<typeof CurvaDist>[0], "zona" | "texto">, zonas: readonly { desde: number; zona?: Zona; texto?: string }[]) {
  return function ZonasFigure({ beat }: { beat: number }) {
    const actual = [...zonas].reverse().find((z) => beat >= z.desde);
    return <CurvaDist {...props} zona={actual?.zona} texto={actual?.texto} />;
  };
}

