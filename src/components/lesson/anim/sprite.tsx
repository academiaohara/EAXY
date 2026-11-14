"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Resultado de la carga de cada PNG (compartido por todas las copias del mismo dibujo). */
const cargados = new Map<string, boolean>();

/** `true` cuando el PNG existe y ya está cargado; mientras tanto (o si falta), `false`. */
export function useSprite(src: string): boolean {
  const [ok, setOk] = useState(() => cargados.get(src) === true);
  useEffect(() => {
    if (cargados.has(src)) return;
    let vivo = true;
    const img = new Image();
    img.onload = () => {
      cargados.set(src, true);
      if (vivo) setOk(true);
    };
    img.onerror = () => {
      cargados.set(src, false);
    };
    img.src = src;
    return () => {
      vivo = false;
    };
  }, [src]);
  return ok;
}

type SpriteProps = {
  /** Ruta pública del PNG, p. ej. `/lesson/anim/divisibilidad-grupos/porcion-pizza.png`. */
  src: string;
  /** Centro del dibujo en unidades del lienzo. */
  x: number;
  y: number;
  /** Tamaño en unidades del lienzo (el PNG se ajusta dentro sin deformarse). */
  w: number;
  h?: number;
  /** Lo que se dibuja mientras el PNG no exista: la forma vectorial de siempre. */
  fallback: ReactNode;
};

/**
 * Dibujo PNG dentro de una animación. Si el archivo todavía no está en `public/`, se pinta `fallback`, así que una escena puede
 * pedir sus PNG (docs/animaciones-png/) antes de que existan sin romperse.
 */
export function Sprite({ src, x, y, w, h = w, fallback }: SpriteProps) {
  const ok = useSprite(src);
  if (!ok) return <>{fallback}</>;
  return <image href={src} x={x - w / 2} y={y - h / 2} width={w} height={h} preserveAspectRatio="xMidYMid meet" data-sprite={src} />;
}
