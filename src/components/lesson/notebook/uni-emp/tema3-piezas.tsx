"use client";

import { CAL, Flecha, Icono, T, pulsable, tinte, type TipoIcono } from "./dibujo";
import { BASE_5, CADENA_5, CASILLAS_4, FUERZAS_2 } from "./tema3";

/** Piezas de dibujo del Tema 3 de Empresa: el esquema de las cinco fuerzas, la matriz DAFO, la cadena y los tres ejes. */

/** Varias líneas centradas; `y` es la línea base de la primera. */
export function Lineas({ x, y, l, size = 16, color = CAL.ink, bold = false, anchor = "middle" }: { x: number; y: number; l: readonly string[]; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" }) {
  return (
    <g>
      {l.map((t, k) => <T key={k} x={x} y={y + k * size * 1.12} size={size} color={color} bold={bold} anchor={anchor}>{t}</T>)}
    </g>
  );
}

/** Tarjeta apaisada: icono a la izquierda, nombre y ejemplo. */
export function Fila({ x = 10, y, w = 460, h, t, n, sub, color = CAL.f, s = 0.85, size = 19, subSize = 17 }: { x?: number; y: number; w?: number; h: number; t: TipoIcono; n: string; sub: string; color?: string; s?: number; size?: number; subSize?: number }) {
  return (
    <g>
      <rect x={x + 3} y={y + 3} width={w} height={h} rx={8} fill="#dbe3ec" />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={tinte(color)} stroke={color} strokeWidth={1.6} />
      <Icono t={t} x={x + 38} y={y + h / 2} s={s} />
      <T x={x + 78} y={y + h / 2 - 3} size={size} bold anchor="start" color={color}>{n}</T>
      <T x={x + 78} y={y + h / 2 + subSize} size={subSize} anchor="start">{sub}</T>
    </g>
  );
}

/** Centro y ancho de cada fuerza, en el orden de `FUERZAS_2`. */
const SITIOS = [
  { x: 240, y: 6, w: 206 },
  { x: 72, y: 122, w: 132 },
  { x: 240, y: 122, w: 156 },
  { x: 408, y: 122, w: 132 },
  { x: 240, y: 238, w: 206 },
] as const;
const ALTO = 74;
const TONOS = [CAL.bad, CAL.p, CAL.f, CAL.p, CAL.bad] as const;

/** Las cinco fuerzas. `textos[k]` son las dos líneas de cada caja; con `onPress`, las cajas se pulsan. */
export function Fuerzas({ beat = 2, textos, ok = false, onPress }: { beat?: number; textos: readonly (readonly string[] | null)[]; ok?: boolean; onPress?: (k: number) => void }) {
  const visible = [1, 2, 0, 2, 1];
  return (
    <g>
      {beat >= 1 && <><Flecha x1={240} y1={84} x2={240} y2={118} color={CAL.bad} width={3} /><Flecha x1={240} y1={234} x2={240} y2={201} color={CAL.bad} width={3} /></>}
      {beat >= 2 && <><Flecha x1={139} y1={159} x2={160} y2={159} color={CAL.p} width={3} /><Flecha x1={341} y1={159} x2={320} y2={159} color={CAL.p} width={3} /></>}
      {SITIOS.map((s, k) => {
        if (beat < visible[k]!) return null;
        const l = textos[k];
        const c = ok ? CAL.ok : onPress ? CAL.p : TONOS[k]!;
        return (
          <g key={k} {...pulsable(`${FUERZAS_2[k]}: ${l ? l.join(" ") : "vacío"}`, onPress && (() => onPress(k)))}>
            <rect x={s.x - s.w / 2 + 3} y={s.y + 4} width={s.w} height={ALTO} rx={8} fill="#dbe3ec" />
            <rect x={s.x - s.w / 2} y={s.y} width={s.w} height={ALTO} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.7} strokeDasharray={l ? undefined : "6 5"} />
            <T x={s.x} y={s.y + 20} size={17} bold color={c}>{FUERZAS_2[k]}</T>
            {l ? <Lineas x={s.x} y={s.y + 41} l={l} size={16} /> : <T x={s.x} y={s.y + 54} size={24} bold color={c}>?</T>}
          </g>
        );
      })}
    </g>
  );
}

const TONO_4 = [CAL.bad, CAL.bad, CAL.ok, CAL.ok] as const;
/** Esquina de cada casilla de la matriz: D y A arriba; F y O debajo. */
export const casilla = (k: number, h: number, y0 = 0) => ({ x: k % 2 === 0 ? 8 : 244, y: y0 + (k < 2 ? 0 : h + 6), w: 228, h });

/** Una casilla de la matriz DAFO, con su nombre arriba. */
export function CasillaDafo({ k, h, y0, onPress, cuantas = 0 }: { k: number; h: number; y0?: number; onPress?: () => void; cuantas?: number }) {
  const { x, y, w } = casilla(k, h, y0);
  const c = TONO_4[k]!;
  return (
    <g {...pulsable(`Casilla ${CASILLAS_4[k]}: ${cuantas} de 2`, onPress)}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
      <T x={x + w / 2} y={y + 19} size={18} bold color={c}>{CASILLAS_4[k]}</T>
    </g>
  );
}

/** La cadena del algodón a la tienda, con la empresa marcada de la fase `ini` a la `fin`. */
export function CadenaRopa({ ini, fin, y = 96, compacta = false, ok = false, onPress }: { ini: number; fin: number; y?: number; /** Sin el rótulo «empresa»: ocupa menos alto. */ compacta?: boolean; ok?: boolean; onPress?: (k: number) => void }) {
  const c = ok ? CAL.ok : CAL.f;
  const x0 = (k: number) => 10 + k * 94;
  return (
    <g>
      <rect x={x0(ini) - 5} y={y - (compacta ? 10 : 36)} width={(fin - ini) * 94 + 94} height={compacta ? 114 : 142} rx={12} fill={tinte(c)} stroke={c} strokeWidth={2.2} />
      {!compacta && <T x={(x0(ini) + x0(fin) + 84) / 2} y={y - 15} size={18} bold color={c}>empresa</T>}
      {CADENA_5.map((f, k) => {
        const suya = k >= ini && k <= fin;
        return (
          <g key={f.n}>
            {k > 0 && <Flecha x1={x0(k) - 9} y1={y + 46} x2={x0(k) + 2} y2={y + 46} width={2} />}
            <g {...pulsable(`Fase ${f.n}: ${suya ? "de la empresa" : "de otra empresa"}`, onPress && k !== BASE_5 ? () => onPress(k) : undefined)}>
              <rect x={x0(k) + 3} y={y} width={78} height={94} rx={8} fill="#fff" stroke={suya ? c : onPress ? CAL.p : "#94a3b8"} strokeWidth={1.6} strokeDasharray={suya ? undefined : "6 5"} />
              <Icono t={f.t} x={x0(k) + 42} y={y + 38} s={0.98} />
              <T x={x0(k) + 42} y={y + 84} size={17} bold color={suya ? c : CAL.muted}>{f.n}</T>
            </g>
          </g>
        );
      })}
    </g>
  );
}

const O = [214, 186] as const;
const PUNTOS = {
  producto: [[214, 146], [214, 62]],
  vertical: [[284, 186], [404, 186]],
  paises: [[172, 218], [98, 275]],
} as const;
export const VALORES_6 = { producto: ["especialista", "diversificada"], vertical: ["corta", "larga"], paises: ["local", "global"] } as const;
export type Eje = keyof typeof PUNTOS;
const NOMBRE_EJE: Record<Eje, string> = { producto: "productos", vertical: "integración vertical", paises: "países" };

/** Los tres ejes de desarrollo. El triángulo une la posición de la empresa en cada uno. */
export function TresEjes({ pos, ok = false, rotulos = true, onPress }: { pos: Record<Eje, number>; ok?: boolean; rotulos?: boolean; onPress?: (e: Eje) => void }) {
  const c = ok ? CAL.ok : CAL.p;
  const ejes = Object.keys(PUNTOS) as Eje[];
  const tri = ejes.map((e) => PUNTOS[e][pos[e]]!.join(",")).join(" ");
  return (
    <g>
      <Flecha x1={O[0]} y1={O[1]} x2={214} y2={24} />
      <Flecha x1={O[0]} y1={O[1]} x2={466} y2={186} />
      <Flecha x1={O[0]} y1={O[1]} x2={60} y2={304} />
      <T x={228} y={34} size={18} bold anchor="start">{NOMBRE_EJE.producto}</T>
      <T x={56} y={284} size={18} bold anchor="end">{NOMBRE_EJE.paises}</T>
      <polygon points={tri} fill={tinte(c)} fillOpacity={0.75} stroke={c} strokeWidth={2} strokeLinejoin="round" />
      <T x={472} y={146} size={18} bold anchor="end">integración</T>
      <T x={472} y={166} size={18} bold anchor="end">vertical</T>
      {ejes.map((e) => (
        <g key={e} {...pulsable(`Eje de ${NOMBRE_EJE[e]}: ${VALORES_6[e][pos[e]]}`, onPress && (() => onPress(e)))}>
          {PUNTOS[e].map(([x, y], k) => {
            const activo = pos[e] === k;
            const [tx, ty, an] = e === "producto" ? (k ? [x - 14, y + 6, "end"] : [x + 14, y - 6, "start"]) : e === "vertical" ? (k ? [x, y + 28, "middle"] : [x + 6, y - 11, "start"]) : [x + 14, y + 16, "start"];
            return (
              <g key={k}>
                <circle cx={x} cy={y} r={18} fill="transparent" />
                <circle cx={x} cy={y} r={activo ? 8 : 6} fill={activo ? c : "#fff"} stroke={activo ? c : CAL.axis} strokeWidth={1.8} />
                {rotulos && <g stroke="#fff" strokeWidth={5} strokeLinejoin="round" paintOrder="stroke"><T x={tx as number} y={ty as number} size={17} bold={activo} color={activo ? c : CAL.muted} anchor={an as "start"}>{VALORES_6[e][k]}</T></g>}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}
