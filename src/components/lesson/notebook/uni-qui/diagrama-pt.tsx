/**
 * Diagrama de fases p-T: esquema sin escala en el marco 480 x 320. Es un <g> para meter en un Lienzo.
 * Curva sólido-gas hasta el punto triple, sólido-líquido casi vertical y líquido-gas hasta el punto crítico.
 */
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

export const PT = {
  triple: [190, 222],
  critico: [400, 70],
  /** Ebullición y fusión normales cuando 1 atm queda por encima del punto triple. */
  ebullicion: [305, 168],
  fusion: [200, 168],
  fusionAgua: [180, 168],
  /** Sublimación normal cuando 1 atm queda por debajo del punto triple. */
  sublimacion: [156, 248],
} as const;

export type Marca = { en: readonly [number, number]; t?: string; p?: string; nombre?: string; dy?: number; bajo?: boolean; color?: string };

export type DiagramaProps = {
  /** Pendiente negativa de la curva de fusión (agua). */
  agua?: boolean;
  /** 0 = solo ejes; 1 sólido-gas; 2 + sólido-líquido; 3 + líquido-gas. */
  curvas?: number;
  zonas?: boolean;
  supercritico?: boolean;
  /** Puntos con sus líneas de guía y sus valores en los ejes. */
  marcas?: readonly Marca[];
};

export function DiagramaPT({ agua = false, curvas = 3, zonas = true, supercritico = false, marcas = [] }: DiagramaProps) {
  const fin = agua ? 153 : 227;
  return (
    <g>
      <path d="M78 16 V276 H470" fill="none" stroke={CAL.axis} strokeWidth={2} />
      <path d="M73 24 L78 14 L83 24 Z M462 271 L472 276 L462 281 Z" fill={CAL.axis} />
      <T x={94} y={24} size={18} bold anchor="start">p</T>
      <T x={468} y={300} size={18} bold anchor="end">T</T>
      {marcas.map((m, k) => (
        <g key={k}>
          {m.t && <path d={`M${m.en[0]} ${m.en[1]} V276`} stroke={CAL.muted} strokeWidth={1.2} strokeDasharray="4 4" />}
          {m.p && <path d={`M78 ${m.en[1]} H${m.en[0]}`} stroke={CAL.muted} strokeWidth={1.2} strokeDasharray="4 4" />}
          {m.t && <T x={m.en[0]} y={m.bajo ? 312 : 294} size={15}>{m.t}</T>}
          {m.p && <T x={75} y={m.en[1] + 5} size={14} anchor="end">{m.p}</T>}
        </g>
      ))}
      {curvas >= 1 && <path d="M84 272 Q150 262 190 222" fill="none" stroke={CAL.p} strokeWidth={3} />}
      {curvas >= 2 && <path d={`M190 222 L${fin} 30`} fill="none" stroke={CAL.f} strokeWidth={3} />}
      {curvas >= 3 && <path d="M190 222 Q315 190 400 70" fill="none" stroke={CAL.bad} strokeWidth={3} />}
      {supercritico && (
        <g>
          <path d="M400 70 V24 M400 70 H466" stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="6 5" />
          <T x={434} y={40} size={13} color={CAL.muted}>fluido</T>
          <T x={434} y={57} size={13} color={CAL.muted}>supercrítico</T>
        </g>
      )}
      {zonas && (
        <g>
          <T x={122} y={130} size={18} bold color={CAL.muted}>sólido</T>
          <T x={272} y={96} size={18} bold color={CAL.muted}>líquido</T>
          <T x={350} y={246} size={18} bold color={CAL.muted}>gas</T>
        </g>
      )}
      {marcas.map((m, k) => (
        <g key={k}>
          <circle cx={m.en[0]} cy={m.en[1]} r={6} fill={m.color ?? CAL.ink} stroke="#fff" strokeWidth={1.5} />
          {m.nombre && <T x={m.en[0] + 11} y={m.en[1] + (m.dy ?? 18)} size={16} bold anchor="start" color={m.color ?? CAL.ink}>{m.nombre}</T>}
        </g>
      ))}
    </g>
  );
}
