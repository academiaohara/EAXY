"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { TINTA } from "./linea";
import { CAMARAS, abierta, camara, delante, limites, lineas3D, type Camara, type Corte, type Modelo, type V2, type V3 } from "./pieza";

/** La pieza en 3D, en SVG propio: las aristas y las caras salen del mismo cálculo que las vistas. */

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const COLORES = [[150, 172, 200], [214, 170, 112], [140, 184, 150], [196, 150, 176], [168, 168, 178], [120, 170, 190]] as const;
const CORTE = [244, 190, 120] as const;

/** Relleno de las caras por renglones: en cada uno, tramos del mismo tono. Devuelve un trazado por color. */
function caras3D(m: Modelo, cam: Camara, X: (u: number) => number, Y: (v: number) => number, k: number, c: V2, caja: readonly [number, number, number, number], paso: number): [string, string][] {
  const luz: V3 = [0, 1, 2].map((e) => -0.62 * cam.f[e]! + 0.66 * cam.up[e]! - 0.42 * cam.r[e]!) as unknown as V3;
  const tono = (u: number, v: number): string => {
    const x = delante(m, cam, u, v);
    if (!x) return "";
    const base = x.corte ? CORTE : COLORES[x.pz % COLORES.length]!;
    const l = Math.round((x.corte ? 0.95 : 0.62 + 0.5 * dot(x.n, luz)) * 16) / 16;
    return `rgb(${base.map((b) => Math.round(Math.max(0, Math.min(255, l <= 1 ? b * l : b + (255 - b) * (l - 1) * 1.6)))).join()})`;
  };
  const [u0, v0, u1, v1] = caja;
  const out = new Map<string, string>();
  const dx = (paso * 1.6) / k;
  for (let y = Y(v1) + paso / 2; y < Y(v0); y += paso) {
    const v = c[1] - (y - Y(c[1])) / k;
    let [ini, t] = [u0 - dx, ""];
    for (let u = u0; u <= u1 + dx; u += dx) {
      const s = tono(u, v);
      if (s === t) continue;
      let [a, b] = [u - dx, u];
      for (let e = 0; e < 5; e += 1) {
        const mm = (a + b) / 2;
        if (tono(mm, v) === t) a = mm;
        else b = mm;
      }
      const borde = (a + b) / 2;
      if (t) out.set(t, `${out.get(t) ?? ""}M${X(ini).toFixed(1)} ${y.toFixed(1)}H${(X(borde) + 0.5).toFixed(1)}`);
      [ini, t] = [borde, s];
    }
    if (t) out.set(t, `${out.get(t) ?? ""}M${X(ini).toFixed(1)} ${y.toFixed(1)}H${X(u1).toFixed(1)}`);
  }
  return [...out];
}

const nada = () => () => {};
export const POSICIONES = { Frente: [0, 0], Arriba: [0, 90], Izquierda: [90, 0], Isométrica: [45, 35] } as const;

/** Dibujo fijo de la pieza desde (az, el). `plano` enseña el plano de corte; `abierto` retira la parte de delante. */
export function Pieza3D({ modelo, corte, abierto = false, plano = false, az = 32, el = 26, w = 480, h = 320, fino = true, margen = 14 }: {
  modelo: Modelo; corte?: Corte; abierto?: boolean; plano?: boolean; az?: number; el?: number; w?: number; h?: number; fino?: boolean; margen?: number;
}) {
  // Los senos pueden cambiar en el último decimal entre servidor y navegador: se dibuja ya en el navegador.
  const listo = useSyncExternalStore(nada, () => true, () => false);
  const d = useMemo(() => {
    if (!listo) return null;
    const cam = camara(az, el);
    const [lo, hi] = limites(modelo);
    const centro: V3 = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    const c: V2 = [dot(centro, cam.r), dot(centro, cam.up)];
    // Escala fija al girar: la de la esfera que envuelve la pieza, corregida por su forma.
    const [lx, ly, lz] = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]];
    const suelo = Math.hypot(lx, ly);
    const k = Math.min((w - 2 * margen) / suelo, (h - 2 * margen) / Math.max(Math.hypot(suelo, lz) * 0.82, ly, lz));
    const X = (u: number) => w / 2 + (u - c[0]) * k;
    const Y = (v: number) => h / 2 - (v - c[1]) * k;
    const esquinas = [lo[0], hi[0]].flatMap((x) => [lo[1], hi[1]].flatMap((y) => [lo[2], hi[2]].map((z): V3 => [x, y, z])));
    const [us, vs] = [esquinas.map((p) => dot(p, cam.r)), esquinas.map((p) => dot(p, cam.up))];
    const m = abierto && corte ? abierta(modelo, corte) : modelo;
    const caras = caras3D(m, cam, X, Y, k, c, [Math.min(...us), Math.min(...vs), Math.max(...us), Math.max(...vs)], fino ? 2 : 4);
    const lineas = lineas3D(m, cam).map(({ geo }) => (geo.k === "seg" ? [geo.a, geo.b] : geo.k === "poli" ? geo.pts : []).map((p) => `${q(X(p[0]))} ${q(Y(p[1]))}`).join("L"));
    let hoja: string | null = null;
    if (plano && corte) {
      const cc = CAMARAS[corte.vista];
      const f = cc.f.findIndex((v) => Math.abs(v) > 0.5);
      const otros = [0, 1, 2].filter((e) => e !== f);
      const vuelo = 0.08 * Math.hypot(lx, ly, lz);
      hoja = [[0, 0], [1, 0], [1, 1], [0, 1]].map((s) => {
        const p: [number, number, number] = [0, 0, 0];
        p[f] = corte.zonas[0]!.en;
        otros.forEach((e, w2) => (p[e] = s[w2] ? hi[e]! + vuelo : lo[e]! - vuelo));
        return `${q(X(dot(p, cam.r)))},${q(Y(dot(p, cam.up)))}`;
      }).join(" ");
    }
    return { caras, lineas, hoja };
  }, [listo, modelo, corte, abierto, plano, az, el, w, h, fino, margen]);
  if (!d) return null;
  return (
    <g>
      {d.caras.map(([color, t]) => <path key={color} d={t} stroke={color} strokeWidth={(fino ? 2 : 4) + 0.7} fill="none" />)}
      {d.lineas.map((t, k) => <path key={k} d={`M${t}`} fill="none" stroke={TINTA.linea} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />)}
      {d.hoja && <polygon points={d.hoja} fill={TINTA.corte} fillOpacity={0.16} stroke={TINTA.corte} strokeWidth={1.6} />}
    </g>
  );
}

/** Pieza que se gira arrastrando (o con las flechas), con posiciones fijas y, si hay `corte`, un botón para abrirla. */
export function Visor({ modelo, corte, cortada = false, az = 32, el = 26, w = 480, h = 320, label = "Pieza en 3D" }: {
  modelo: Modelo; corte?: Corte; cortada?: boolean; az?: number; el?: number; w?: number; h?: number; label?: string;
}) {
  const [giro, setGiro] = useState({ az, el });
  const [abierto, setAbierto] = useState(cortada);
  const [arrastra, setArrastra] = useState(false);
  const origen = useRef({ x: 0, y: 0, az: 0, el: 0 });
  const pon = (a: number, e: number) => setGiro({ az: ((((a + 180) % 360) + 360) % 360) - 180, el: Math.max(-90, Math.min(90, e)) });
  return (
    <div data-notebook-interactive="true" style={{ display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }}>
      <svg viewBox={`0 0 ${w} ${h}`} className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14, touchAction: "none", cursor: arrastra ? "grabbing" : "grab", flex: 1, minHeight: 0 }}
        role="button" tabIndex={0} aria-label={`${label}: girada ${Math.round(giro.az)} grados y levantada ${Math.round(giro.el)}`}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          origen.current = { x: e.clientX, y: e.clientY, ...giro };
          setArrastra(true);
        }}
        onPointerMove={(e) => {
          if (!arrastra) return;
          const o = origen.current;
          pon(o.az + (e.clientX - o.x) * 0.5, o.el + (e.clientY - o.y) * 0.4);
        }}
        onPointerUp={() => setArrastra(false)}
        onPointerCancel={() => setArrastra(false)}
        onKeyDown={(e) => {
          const paso = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 15], ArrowDown: [0, -15] }[e.key];
          if (!paso) return;
          e.preventDefault();
          e.stopPropagation();
          pon(giro.az + paso[0]!, giro.el + paso[1]!);
        }}>
        <Pieza3D modelo={modelo} corte={corte} abierto={abierto} az={giro.az} el={giro.el} w={w} h={h} fino={!arrastra} />
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35em", justifyContent: "center", paddingTop: "0.3em" }}>
        {Object.entries(POSICIONES).map(([nombre, [a, e]]) => (
          <button key={nombre} type="button" aria-label={`Posición: ${nombre}`} onClick={() => pon(a, e)}
            style={{ border: `1px solid ${CAL.cardBorder}`, background: giro.az === a && giro.el === e ? CAL.pTint : undefined }}>{nombre}</button>
        ))}
        {corte && (
          <button type="button" aria-label="Ver la pieza cortada" aria-pressed={abierto} onClick={() => setAbierto(!abierto)}
            style={{ border: `1px solid ${TINTA.corte}`, color: abierto ? "#fff" : TINTA.corte, background: abierto ? TINTA.corte : undefined }}>
            {abierto ? "Entera" : "Cortada"}
          </button>
        )}
      </div>
    </div>
  );
}
