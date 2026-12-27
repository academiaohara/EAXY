/**
 * Ondas y Electromagnetismo: espiras, varillas, hilos y bobinas en un campo magnético.
 * Todo se dibuja en píxeles dentro de un <Lienzo> (viewBox 480 × 320).
 * Colores fijos de la asignatura en `EM`.
 */

import { IecResistor } from "../uni-me/tema1-primitivas";
import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "../uni-myt/dibujo";

export const EM = { B: CAL.f, I: CAL.bad, F: CAL.ok, E: CAL.g, v: CAL.p, cobre: "#e0a15a", carril: "#aab6c6" } as const;

export type Sentido = "horaria" | "antihoraria";
export type Normal = "entrante" | "saliente";

/** Conductor macizo: borde oscuro, color y brillo. */
export function Conductor({ d, w = 7, color = EM.cobre }: { d: string; w?: number; color?: string }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={CAL.ink} strokeWidth={w + 2.6} />
      <path d={d} stroke={color} strokeWidth={w} />
      <path d={d} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={w / 3.5} />
    </g>
  );
}

/** Punta de corriente sobre un conductor; `ang` en grados (0 = hacia la derecha, 90 = hacia abajo). */
export function Punta({ x, y, ang, color = EM.I, s = 1 }: { x: number; y: number; ang: number; color?: string; s?: number }) {
  return <path d="M11,0 L-8,-10 L-4,0 L-8,10 Z" transform={`translate(${q(x)} ${q(y)}) rotate(${ang}) scale(${s})`} fill={color} stroke="#ffffff" strokeWidth={1.2} />;
}

/** Campo uniforme perpendicular al papel: cruces (entrante) o puntos (saliente) en un rectángulo. */
export function Campo({ x, y, w, h, sentido, paso = 36, region = false, color = EM.B }: { x: number; y: number; w: number; h: number; sentido: Normal; paso?: number; region?: boolean; color?: string }) {
  const cols = Math.max(1, Math.floor(w / paso));
  const filas = Math.max(1, Math.floor(h / paso));
  const marcas = [];
  for (let i = 0; i < cols; i += 1)
    for (let j = 0; j < filas; j += 1) {
      const cx = q(x + ((i + 0.5) * w) / cols);
      const cy = q(y + ((j + 0.5) * h) / filas);
      marcas.push(
        <g key={`${i}-${j}`} stroke={color} strokeWidth={1.5} fill="none" opacity={0.75}>
          <circle cx={cx} cy={cy} r={5.5} />
          {sentido === "entrante" ? <path d={`M${q(cx - 3.2)},${q(cy - 3.2)} l6.4,6.4 M${q(cx + 3.2)},${q(cy - 3.2)} l-6.4,6.4`} /> : <circle cx={cx} cy={cy} r={1.8} fill={color} />}
        </g>,
      );
    }
  return (
    <g pointerEvents="none">
      {region && <rect x={x} y={y} width={w} height={h} fill={CAL.fTint} stroke={color} strokeDasharray="6 5" strokeWidth={1.4} />}
      {marcas}
    </g>
  );
}

/** Espira rectangular; `corriente` dibuja las puntas en los cuatro lados. */
export function EspiraRect({ x, y, w, h, corriente, color = EM.cobre, relleno = "none" }: { x: number; y: number; w: number; h: number; corriente?: Sentido | null; color?: string; relleno?: string }) {
  const giro = corriente === "antihoraria" ? 180 : 0;
  return (
    <g>
      {relleno !== "none" && <rect x={x} y={y} width={w} height={h} fill={relleno} />}
      <Conductor d={`M${q(x)},${q(y)} h${q(w)} v${q(h)} h${q(-w)} Z`} color={color} />
      {corriente && (
        <>
          <Punta x={x + w / 2} y={y} ang={giro} />
          <Punta x={x + w} y={y + h / 2} ang={90 + giro} />
          <Punta x={x + w / 2} y={y + h} ang={180 + giro} />
          <Punta x={x} y={y + h / 2} ang={270 + giro} />
        </>
      )}
    </g>
  );
}

/** Espira circular vista de frente. */
export function EspiraCircular({ cx, cy, r, corriente, relleno = "none" }: { cx: number; cy: number; r: number; corriente?: Sentido | null; relleno?: string }) {
  const giro = corriente === "antihoraria" ? 180 : 0;
  return (
    <g>
      {relleno !== "none" && <circle cx={cx} cy={cy} r={r} fill={relleno} />}
      <Conductor d={`M${q(cx - r)},${q(cy)} a${q(r)},${q(r)} 0 1 0 ${q(2 * r)},0 a${q(r)},${q(r)} 0 1 0 ${q(-2 * r)},0`} />
      {corriente && (
        <>
          <Punta x={cx} y={cy - r} ang={giro} />
          <Punta x={cx} y={cy + r} ang={180 + giro} />
        </>
      )}
    </g>
  );
}

/** Raíles con resistencia a la izquierda y varilla en `xv`. */
export function Railes({ x0, x1, y0, y1, xv, corriente, resistencia = true, relleno = "none" }: { x0: number; x1: number; y0: number; y1: number; xv: number; corriente?: Sentido | null; resistencia?: boolean; relleno?: string }) {
  const giro = corriente === "antihoraria" ? 180 : 0;
  const ym = (y0 + y1) / 2;
  return (
    <g>
      {relleno !== "none" && <rect x={x0} y={y0} width={q(Math.max(0, xv - x0))} height={y1 - y0} fill={relleno} />}
      <Conductor d={`M${x1},${y0} H${x0} V${y1} H${x1}`} color={EM.carril} />
      {resistencia && <IecResistor cx={x0} cy={ym} color={CAL.ink} vertical length={46} thickness={16} />}
      {resistencia && <T x={x0 - 18} y={ym + 6} size={19} bold anchor="end">R</T>}
      <Conductor d={`M${q(xv)},${y0 - 14} V${y1 + 14}`} w={10} />
      {corriente && (
        <>
          <Punta x={(x0 + xv) / 2} y={y0} ang={giro} />
          <Punta x={xv} y={ym} ang={90 + giro} />
          <Punta x={(x0 + xv) / 2} y={y1} ang={180 + giro} />
        </>
      )}
    </g>
  );
}

/** Hilo recto muy largo; la punta marca el sentido de la corriente (de (x1,y1) a (x2,y2)). */
export function Hilo({ x1, y1, x2, y2, label, lx, ly, en = 0.5 }: { x1: number; y1: number; x2: number; y2: number; label?: string; lx?: number; ly?: number; en?: number }) {
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g>
      <Conductor d={`M${x1},${y1} L${x2},${y2}`} w={9} />
      <Punta x={x1 + (x2 - x1) * en} y={y1 + (y2 - y1) * en} ang={q(ang)} s={1.25} />
      {label && <T x={lx ?? x1 + 18} y={ly ?? y1 + 22} size={20} bold color={EM.I}>{label}</T>}
    </g>
  );
}

/** Flecha con rótulo: fuerza, velocidad o campo. */
export function Vec({ x1, y1, x2, y2, color = EM.F, label, lx, ly, width = 4 }: { x1: number; y1: number; x2: number; y2: number; color?: string; label?: string; lx?: number; ly?: number; width?: number }) {
  return (
    <g>
      <FlechaPx x1={x1} y1={y1} x2={x2} y2={y2} color={color} width={width} />
      {label && <T x={lx ?? x2 + 14} y={ly ?? y2 + 6} size={19} bold color={color}>{label}</T>}
    </g>
  );
}

/** Franjas paralelas a un hilo vertical: más intensas cuanto más cerca (B ∝ 1/r). */
export function Franjas({ x, y, w, h, n = 8, xHilo, marcada }: { x: number; y: number; w: number; h: number; n?: number; xHilo: number; marcada?: number }) {
  const dw = w / n;
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, k) => {
        const r = x + (k + 0.5) * dw - xHilo;
        const op = Math.min(0.75, Math.max(0.08, 55 / r));
        return <rect key={k} x={q(x + k * dw)} y={y} width={q(dw)} height={h} fill={k === marcada ? CAL.g : EM.B} fillOpacity={k === marcada ? 0.8 : q(op)} stroke="#ffffff" strokeWidth={1} />;
      })}
    </g>
  );
}

/** Solenoide visto de lado, con su eje en `y`. */
export function Solenoide({ x, y, w, r, vueltas = 12, color = EM.cobre }: { x: number; y: number; w: number; r: number; vueltas?: number; color?: string }) {
  const p = w / vueltas;
  return (
    <g>
      <rect x={x} y={y - r} width={w} height={2 * r} fill="#eef2f7" stroke={CAL.muted} strokeWidth={1.2} />
      {Array.from({ length: vueltas }, (_, k) => (
        <Conductor key={k} d={`M${q(x + k * p + p * 0.3)},${q(y - r)} C${q(x + k * p + p * 1.1)},${q(y - r / 2)} ${q(x + k * p + p * 1.1)},${q(y + r / 2)} ${q(x + k * p + p * 0.7)},${q(y + r)}`} w={4.5} color={color} />
      ))}
    </g>
  );
}

/** Bobina de pocas espiras que abraza al solenoide (anillos en perspectiva). */
export function Anillos({ x, y, r, n = 3, sep = 11, color = "#7fb2e5" }: { x: number; y: number; r: number; n?: number; sep?: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <Conductor key={k} d={`M${q(x + k * sep)},${q(y - r)} a12,${q(r)} 0 1 1 -0.1,0`} w={4.5} color={color} />
      ))}
    </g>
  );
}

/**
 * Vista 3D fija del momento sobre una espira: B hacia la derecha, eje de giro vertical.
 * `ang` = ángulo (grados) entre m y B. Fuerzas en los lados verticales y m según el sentido de I.
 */
export function Momento3D({ ang, fuerzas = true, momento = true, cx = 230, cy = 165 }: { ang: number; fuerzas?: boolean; momento?: boolean; cx?: number; cy?: number }) {
  const a = (ang * Math.PI) / 180;
  const P = (x: number, y: number, z: number): [number, number] => [q(cx + x - 0.55 * z), q(cy - y + 0.4 * z)];
  const [wx, wz] = [-Math.sin(a) * 90, Math.cos(a) * 90];
  const c = [P(0, 80, 0), P(wx, 80, wz), P(wx, -80, wz), P(-wx, -80, -wz), P(-wx, 80, -wz)];
  const d = `M${c[0]} L${c[1]} L${c[2]} L${c[3]} L${c[4]} Z`;
  const mid = (p: [number, number], r: [number, number]) => [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2] as const;
  const dir = (p: [number, number], r: [number, number]) => q((Math.atan2(r[1] - p[1], r[0] - p[0]) * 180) / Math.PI);
  const lado = (s: 1 | -1) => {
    const o = P(s * wx, 0, s * wz);
    const f = P(s * wx, 0, s * wz + s * 85);
    return <Vec x1={o[0]} y1={o[1]} x2={f[0]} y2={f[1]} label="F" />;
  };
  const m = P(Math.cos(a) * 115, 0, Math.sin(a) * 115);
  return (
    <g>
      {[-105, 105].map((y) => (
        <Vec key={y} x1={60} y1={cy - y} x2={400} y2={cy - y} color={EM.B} width={2.6} label="B" />
      ))}
      <line x1={cx} y1={cy - 130} x2={cx} y2={cy + 130} stroke={CAL.muted} strokeDasharray="7 6" strokeWidth={1.6} />
      <path d={d} fill={CAL.gTint} fillOpacity={0.6} />
      <Conductor d={d} />
      <Punta x={mid(c[1]!, c[2]!)[0]} y={mid(c[1]!, c[2]!)[1]} ang={dir(c[1]!, c[2]!)} />
      <Punta x={mid(c[3]!, c[4]!)[0]} y={mid(c[3]!, c[4]!)[1]} ang={dir(c[3]!, c[4]!)} />
      {fuerzas && lado(1)}
      {fuerzas && lado(-1)}
      {momento && <Vec x1={cx} y1={cy} x2={m[0]} y2={m[1]} color={EM.I} label="m" />}
    </g>
  );
}
