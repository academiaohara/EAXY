"use client";

/** Conjuntos: globos de marca, lista de piezas, símbolos de elementos, ajuste y rugosidad, y la hoja de fichas. */
import { useState } from "react";
import { CAL } from "../uni-calc/dibujo";
import { useNotebookState } from "../state";
import type { UsoLamina } from "./lamina";
import { LETRA, Rotulo, TINTA, useRayado } from "./linea";
import type { Montaje } from "./montaje";
import type { NombreVista, V2 } from "./pieza";

export * from "./conjunto-datos";

export type Marca = { n: number | string; en: V2; u: number; lado: "arriba" | "abajo"; color?: string };

/** Globos de marca sobre una vista: punto dentro de la pieza, línea de referencia y número. */
export function Globos({ m, marcas, vista = "alzado" }: { m: Montaje; marcas: readonly Marca[]; vista?: NombreVista }) {
  const v = m.vistas[vista];
  if (!v) return null;
  return (
    <g>
      {marcas.map((g) => {
        const [x0, y0] = [v.X(g.en[0]), v.Y(g.en[1])];
        const x = v.X(g.u);
        const y = g.lado === "arriba" ? v.Y(v.v1) - 26 : v.Y(v.v0) + 26;
        const d = Math.hypot(x - x0, y - y0) || 1;
        const color = g.color ?? CAL.ink;
        return (
          <g key={g.n}>
            <line x1={Math.round(x0)} y1={Math.round(y0)} x2={Math.round(x - ((x - x0) / d) * 13)} y2={Math.round(y - ((y - y0) / d) * 13)} stroke={color} strokeWidth={1.2} />
            <circle cx={Math.round(x0)} cy={Math.round(y0)} r={2.6} fill={color} />
            <circle cx={Math.round(x)} cy={Math.round(y)} r={13} fill={TINTA.papel} stroke={color} strokeWidth={1.6} />
            <Rotulo x={Math.round(x)} y={Math.round(y) + 5} size={15} bold color={color}>{g.n}</Rotulo>
          </g>
        );
      })}
    </g>
  );
}

export function ListaPiezas({ filas, activa }: { filas: readonly (readonly [number, string, number, string])[]; activa?: number }) {
  const celda = { border: `1px solid ${CAL.cardBorder}`, padding: "0.15em 0.5em" } as const;
  return (
    <table style={{ ...LETRA, borderCollapse: "collapse", background: TINTA.papel, fontSize: "0.8em", width: "100%" }}>
      <thead>
        <tr>{["Marca", "Denominación", "Cantidad", "Material o norma"].map((h) => <th key={h} style={celda}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {filas.map(([m, nombre, n, mat]) => (
          <tr key={m} style={{ background: activa === m ? CAL.pTint : undefined }}>
            <td style={celda}>{m}</td><td style={celda}>{nombre}</td><td style={celda}>{n}</td><td style={celda}>{mat}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export type TipoElemento = "rodamiento" | "lengueta" | "anillo" | "arandela" | "reten" | "engrasador" | "tornillo" | "tuerca" | "pasador";

/** Cómo se ve cada elemento normalizado dentro de un conjunto, en un recuadro de 120 × 90. */
export function Elemento({ tipo, label }: { tipo: TipoElemento; label: string }) {
  const ray = useRayado();
  const p = { stroke: CAL.ink, strokeWidth: 2, strokeLinejoin: "round" as const };
  const eje = <line x1={6} y1={45} x2={114} y2={45} stroke={CAL.ink} strokeWidth={0.8} strokeDasharray="10 3 2 3" />;
  const hex = (x: number, w: number) => (
    <g {...p} fill="none"><rect x={x} y={23} width={w} height={44} /><path d={`M${x} 34 H${x + w} M${x} 56 H${x + w}`} /></g>
  );
  return (
    <svg viewBox="0 0 120 90" role="img" aria-label={label} style={{ width: "100%", height: "5.2em", background: TINTA.papel }}>
      {ray.defs}
      {tipo === "rodamiento" && (
        <g>
          {[8, 58].map((y) => (
            <g key={y}>
              <rect x={40} y={y} width={40} height={24} fill={ray.relleno(0)} {...p} />
              <circle cx={60} cy={y + 12} r={8} fill={TINTA.papel} {...p} />
            </g>
          ))}
          <path d="M40 32 V58 M80 32 V58" {...p} fill="none" />
          {eje}
        </g>
      )}
      {tipo === "lengueta" && (
        <g>
          <rect x={14} y={36} width={92} height={34} fill="none" {...p} />
          <path d="M34 36 V48 H86 V36" fill="none" {...p} />
          <rect x={34} y={28} width={52} height={20} fill={TINTA.papel} {...p} />
          <rect x={24} y={12} width={72} height={16} fill={ray.relleno(1)} {...p} />
        </g>
      )}
      {tipo === "anillo" && (
        <g>
          <path d="M10 30 H56 V36 H64 V30 H110 V60 H64 V54 H56 V60 H10 Z" fill="none" {...p} />
          <rect x={56} y={18} width={8} height={18} fill={CAL.ink} />
          <rect x={56} y={54} width={8} height={18} fill={CAL.ink} />
          {eje}
        </g>
      )}
      {tipo === "arandela" && (
        <g>
          <rect x={22} y={31} width={84} height={28} fill="none" {...p} />
          <rect x={50} y={14} width={10} height={62} fill={TINTA.papel} {...p} />
          {hex(60, 26)}
          {eje}
        </g>
      )}
      {tipo === "reten" && (
        <g>
          {[10, 58].map((y) => (
            <g key={y}>
              <rect x={42} y={y} width={36} height={22} fill={TINTA.papel} {...p} />
              <path d={`M42 ${y} L78 ${y + 22} M42 ${y + 22} L78 ${y}`} {...p} />
            </g>
          ))}
          {eje}
        </g>
      )}
      {tipo === "engrasador" && (
        <g {...p} fill={TINTA.papel}>
          <rect x={10} y={58} width={100} height={24} fill={ray.relleno(2)} />
          <rect x={51} y={58} width={18} height={24} />
          <rect x={46} y={40} width={28} height={18} />
          <path d="M52 40 L55 28 H65 L68 40 Z" />
          <circle cx={60} cy={20} r={9} />
        </g>
      )}
      {tipo === "tornillo" && (
        <g>
          {hex(16, 22)}
          <rect x={38} y={35} width={66} height={20} fill="none" {...p} />
          <path d="M70 35 V55 M70 38 H104 M70 52 H104" fill="none" stroke={CAL.ink} strokeWidth={0.9} />
          {eje}
        </g>
      )}
      {tipo === "tuerca" && (<g>{hex(44, 32)}{eje}</g>)}
      {tipo === "pasador" && (
        <g>
          <rect x={14} y={30} width={92} height={30} fill={ray.relleno(0)} {...p} />
          <rect x={50} y={10} width={16} height={70} rx={3} fill={TINTA.papel} {...p} />
          <line x1={58} y1={4} x2={58} y2={86} stroke={CAL.ink} strokeWidth={0.8} strokeDasharray="10 3 2 3" />
        </g>
      )}
    </svg>
  );
}

/** Signo de rugosidad con arranque de material, apoyado en (x, y). */
export function Rugosidad({ x, y, ra, color = CAL.ink }: { x: number; y: number; ra: string; color?: string }) {
  return (
    <g>
      <path d={`M${x - 7} ${y - 12} L${x} ${y} L${x + 14} ${y - 24} H${x + 62} M${x - 7} ${y - 12} H${x + 7}`} fill="none" stroke={color} strokeWidth={1.5} />
      <Rotulo x={x + 37} y={y - 9} size={14} color={color} fondo>{`Ra ${ra}`}</Rotulo>
    </g>
  );
}

export type Zona = { nombre: string; inf: number; sup: number };

/** Zonas de tolerancia de agujero y eje respecto a la línea cero (desviaciones en micras). */
export function Ajuste({ agujero, eje, titulo, label }: { agujero: Zona; eje: Zona; titulo: string; label: string }) {
  const Y = (um: number) => Math.round(165 - um * 2.2);
  const barra = (z: Zona, x: number, color: string, tint: string) => (
    <g>
      <rect x={x} y={Y(z.sup)} width={110} height={Math.max(3, Y(z.inf) - Y(z.sup))} fill={tint} stroke={color} strokeWidth={2} />
      {/* Entre la línea cero y una barra pegada a ella no cabe la cifra: sale a la derecha. */}
      <Rotulo x={z.sup < 0 && z.sup > -12 ? x + 118 : x + 55} y={z.sup < 0 && z.sup > -12 ? Y(z.sup) + 12 : Y(z.sup) - 7} anchor={z.sup < 0 && z.sup > -12 ? "start" : "middle"} size={15} color={color}>{`${z.sup > 0 ? "+" : ""}${z.sup} µm`.replace("-", "−")}</Rotulo>
      <Rotulo x={x + 55} y={Y(z.inf) + 17} size={15} color={color}>{`${z.inf > 0 ? "+" : ""}${z.inf} µm`.replace("-", "−")}</Rotulo>
      <Rotulo x={x + 55} y={305} size={17} bold color={color}>{z.nombre}</Rotulo>
    </g>
  );
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}>
      <Rotulo x={240} y={20} size={18} bold>{titulo}</Rotulo>
      <line x1={40} y1={Y(0)} x2={440} y2={Y(0)} stroke={CAL.ink} strokeWidth={1.2} strokeDasharray="10 4 2 4" />
      <Rotulo x={46} y={Y(0) - 8} size={14} anchor="start">línea cero</Rotulo>
      {barra(agujero, 130, CAL.f, CAL.fTint)}
      {barra(eje, 290, CAL.g, CAL.gTint)}
    </svg>
  );
}

export type Diana = { titulo: string; figura: React.ReactNode; buena: string; porque: string };

/** Hoja de fichas: se elige una ficha y se coloca en cada hueco. */
export function useFichas(id: string, d: { fichas: readonly string[]; dianas: readonly Diana[]; bien: string }): UsoLamina {
  type Estado = { v: string[]; checked: boolean };
  const vacio: Estado = { v: d.dianas.map(() => ""), checked: false };
  const [estado, setEstado] = useNotebookState<Estado>(id, vacio, (raw) => {
    const s = (raw ?? {}) as Partial<Estado>;
    return { v: d.dianas.map((_, k) => (d.fichas.includes(s.v?.[k] ?? "") ? s.v![k]! : "")), checked: s.checked === true };
  });
  const [ficha, setFicha] = useState(d.fichas[0]!);
  const mal = d.dianas.filter((x, k) => estado.v[k] !== x.buena);
  const puesta = mal.find((x) => estado.v[d.dianas.indexOf(x)] !== "");
  const result = !estado.checked ? null : mal.length === 0
    ? { ok: true, message: d.bien }
    : { ok: false, message: puesta ? `Quedan ${mal.length} sin acertar. ${puesta.porque}` : `Quedan ${mal.length} huecos sin ficha.` };
  const boton = (activo: boolean) => ({
    ...LETRA, border: `2px solid ${activo ? CAL.p : CAL.cardBorder}`, background: activo ? CAL.pTint : CAL.card,
    borderRadius: 10, padding: "0.2em 0.7em", cursor: "pointer", color: CAL.ink, fontSize: "0.82em",
  });
  return {
    result,
    onCheck: () => setEstado((s) => ({ ...s, checked: true })),
    onReset: () => setEstado(vacio),
    hoja: (
      <div data-notebook-interactive style={{ display: "flex", flexDirection: "column", gap: "0.6em" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4em" }}>
          {d.fichas.map((f) => (
            <button key={f} type="button" aria-label={`Ficha: ${f}`} aria-pressed={ficha === f} style={boton(ficha === f)} onClick={() => setFicha(f)}>{f}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.6em" }}>
          {d.dianas.map((x, k) => (
            <div key={x.titulo} style={{ border: `1px solid ${CAL.cardBorder}`, borderRadius: 12, padding: "0.4em", background: TINTA.papel, textAlign: "center" }}>
              <div style={{ ...LETRA, fontSize: "0.72em" }}>{x.titulo}</div>
              {x.figura}
              <button
                type="button" aria-label={`Hueco ${k + 1}: ${estado.v[k] || "vacío"}`} style={{ ...boton(Boolean(estado.v[k])), width: "100%" }}
                onClick={() => setEstado((s) => ({ v: s.v.map((v, i) => (i === k ? ficha : v)), checked: false }))}
              >
                {estado.v[k] || "Pon aquí la ficha"}
              </button>
            </div>
          ))}
        </div>
      </div>
    ),
  };
}
