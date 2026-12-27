"use client";

import { Children, type ComponentProps, type ReactNode } from "react";
import { LETRA, TINTA } from "./linea";
import { delFondo, type Corte, type Modelo, type NombreVista } from "./pieza";
import { Vistas, type Capas } from "./vistas";
import { Pieza3D } from "./visor";

/** Figuras por pasos que se repiten en las lecciones de cortes: solo piden la pieza y el corte. */

type Props = ComponentProps<typeof Vistas>;

/** La pieza en 3D y su planta (o la vista `en`): paso 0, el plano A-A; paso 1, se retira la parte de delante; paso 2, se mira de frente. */
export function AbrirPieza({ modelo, corte, en = "planta", beat, az = 28, el = 28 }: { modelo: Modelo; corte: Corte; en?: NombreVista; beat: number; az?: number; el?: number }) {
  const frente = { alzado: [0, 0], perfil: [90, 0], planta: [0, 90], perfilDerecho: [-90, 0], posterior: [180, 0], inferior: [0, -90] }[corte.vista];
  return (
    <Dos reparto="3fr 2fr">
      <svg viewBox="0 0 480 300" role="img" className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}
        aria-label={["Pieza en 3D atravesada por el plano de corte", "Pieza en 3D sin la parte de delante", "La pieza cortada, vista de frente"][Math.min(2, beat)]}>
        <Pieza3D modelo={modelo} corte={corte} plano={beat === 0} abierto={beat >= 1} az={beat >= 2 ? frente[0]! : az} el={beat >= 2 ? frente[1]! : el} w={480} h={300} />
      </svg>
      <Vistas modelo={modelo} vistas={[en]} cortes={[corte]} label="Dónde se indica el plano de corte" w={480} h={210} />
    </Dos>
  );
}

/** La misma vista antes y después del corte. Pasos: 0 sin cortar; 1 ocultas a vistas; 2 rayado; 3 aristas del fondo en verde. */
export function AntesDespues({ modelo, corte, beat, alto = 178 }: { modelo: Modelo; corte: Corte; beat: number; alto?: number }) {
  const fondo = delFondo(modelo, corte);
  const comun = { modelo, vistas: [corte.vista], w: 480, h: alto, margen: [60, 30] as const };
  return (
    <Dos>
      <Vistas {...comun} label="Antes: la vista sin cortar">{() => <Etiqueta>Antes</Etiqueta>}</Vistas>
      <Vistas {...comun} label="Después: la vista cortada" cortes={beat >= 1 ? [corte] : []} capas={{ rayado: beat >= 2, corte: false }}
        resaltar={(t) => (beat >= 3 && fondo(t) ? TINTA.fondo : undefined)}>{() => <Etiqueta>Después</Etiqueta>}</Vistas>
    </Dos>
  );
}
const Etiqueta = ({ children }: { children: ReactNode }) => <text x={14} y={24} fontSize={16} style={LETRA} fontWeight={700} fill="#64748b">{children}</text>;

/** Un paso de «Cómo se dibuja»: qué capas se ven y qué se resalta. */
export type PasoDibujo = {
  capas?: Partial<Capas>;
  /** `fondo`: aristas del fondo en verde. `sinFondo`: el fallo de olvidarlas (en rojo). `ocultas`: el fallo de dejar ocultas (en rojo). */
  marca?: "fondo" | "sinFondo" | "ocultas";
  /** `false`: todavía sin el nombre A-A sobre el corte. */
  titulo?: boolean;
};
export function PasosCorte({ pasos, beat, cortes, ...p }: Omit<Props, "cortes"> & { pasos: readonly PasoDibujo[]; beat: number; cortes: readonly Corte[] }) {
  const paso = pasos[Math.min(beat, pasos.length - 1)]!;
  const fondos = cortes.map((c) => ({ v: c.vista, f: delFondo(p.modelo, c) }));
  return (
    <Vistas {...p} cortes={cortes} capas={paso.capas} titulo={paso.titulo} ocultas={paso.marca === "ocultas" ? true : undefined}
      resaltar={(t, v) => {
        const f = fondos.find((x) => x.v === v);
        if (!f) return undefined;
        if (paso.marca === "ocultas") return t.tipo === "oculta" ? TINTA.sobra : undefined;
        return paso.marca && f.f(t) ? (paso.marca === "fondo" ? TINTA.fondo : TINTA.sobra) : undefined;
      }} />
  );
}

/** Dos dibujos, uno sobre otro, que se reparten la altura de la hoja. */
export function Dos({ children, fila = false, reparto = "1fr 1fr" }: { children: ReactNode; fila?: boolean; /** Pesos: «3fr 2fr». */ reparto?: string }) {
  const pesos = reparto.replace(/([\d.]+fr)/g, "minmax(0,$1)");
  return (
    <div style={{ display: "grid", [fila ? "gridTemplateColumns" : "gridTemplateRows"]: pesos, [fila ? "gridTemplateRows" : "gridTemplateColumns"]: "minmax(0,1fr)", gap: "0.7em", flex: 1, minHeight: 0, minWidth: 0 }}>
      {Children.map(children, (c) => <div style={{ display: "flex", flexDirection: "column", minHeight: 0, minWidth: 0 }}>{c}</div>)}
    </div>
  );
}
