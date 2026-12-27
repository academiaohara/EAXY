/** Química: la pila completa (dos vasos, puente salino, voltímetro y electrodos), con el sentido de los electrones a elegir. */
import { CAL } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { T } from "../uni-myt/dibujo";

/** `metal` es el símbolo del electrodo; con `inerte`, se anota debajo. `especies` es lo que hay disuelto en ese vaso. */
export type Semicelda = { metal: string; inerte?: boolean; color?: string; especies: string };
/** 1: los electrones van de izquierda a derecha (ánodo a la izquierda); −1: al revés; 0: sin decidir. */
export type Flujo = 1 | -1 | 0;

const LADOS = [
  { x: 90, vaso: 30, texto: 121 },
  { x: 390, vaso: 268, texto: 359 },
] as const;

function Electrones({ x, dir }: { x: number; dir: 1 | -1 }) {
  return (
    <g>
      <path d={`M ${x - 12 * dir} 32 L ${x + 12 * dir} 40 L ${x - 12 * dir} 48 Z`} fill={CAL.p} />
      <T x={x} y={24} size={18} bold color={CAL.p}>e⁻</T>
    </g>
  );
}

/**
 * Dibujo de 480 × 320 para meter dentro de un `Lienzo`.
 * `aniones`: hacia qué lado van por el puente (1 = derecha, −1 = izquierda, 0 = sin decidir); si no se da, hacia el ánodo.
 * `onFlujo` y `onAniones` convierten el hilo y el puente en botones.
 */
export function PilaSvg({
  izq,
  der,
  flujo = 0,
  voltios,
  roles = true,
  iones = false,
  aniones,
  onFlujo,
  onAniones,
}: {
  izq: Semicelda;
  der: Semicelda;
  flujo?: Flujo;
  voltios?: string;
  roles?: boolean;
  iones?: boolean;
  aniones?: Flujo;
  onFlujo?: () => void;
  onAniones?: () => void;
}) {
  const ani: Flujo = aniones ?? (flujo === 0 ? 0 : flujo === 1 ? -1 : 1);
  const puente = "M 180 222 V 136 Q 180 112 206 112 H 274 Q 300 112 300 136 V 222";
  return (
    <g>
      {LADOS.map((l, k) => {
        const s = k === 0 ? izq : der;
        const anodo = flujo !== 0 && (flujo === 1) === (k === 0);
        return (
          <g key={k}>
            <rect x={l.vaso + 2} y={172} width={178} height={82} fill={CAL.fTint} />
            <path d={`M ${l.vaso} 160 V 256 H ${l.vaso + 182} V 160`} fill="none" stroke={CAL.ink} strokeWidth={2.2} />
            <rect x={l.x - 11} y={74} width={22} height={164} fill={s.color ?? "#cbd5e1"} stroke={CAL.ink} strokeWidth={1.8} />
            <T x={k === 0 ? l.x - 18 : l.x + 18} y={100} size={19} bold anchor={k === 0 ? "end" : "start"}>{s.metal}</T>
            {s.inerte && <T x={k === 0 ? l.x - 18 : l.x + 18} y={120} size={15} anchor={k === 0 ? "end" : "start"} color={CAL.muted}>inerte</T>}
            <T x={l.texto} y={285} size={17}>{s.especies}</T>
            {roles && flujo !== 0 && (
              <T x={l.texto} y={309} size={17} bold color={anodo ? CAL.bad : CAL.f}>{anodo ? "ánodo (−); se oxida" : "cátodo (+); se reduce"}</T>
            )}
          </g>
        );
      })}
      <path d={puente} fill="none" stroke={CAL.ink} strokeWidth={22} />
      <path d={puente} fill="none" stroke={CAL.gTint} strokeWidth={18} />
      <T x={240} y={96} size={15} color={CAL.muted}>puente salino</T>
      {iones && ani !== 0 && (
        <g>
          <T x={240} y={137} size={14} bold color={CAL.g}>{ani === 1 ? "aniones →" : "← aniones"}</T>
          <T x={240} y={153} size={14} color={CAL.muted}>{ani === 1 ? "← cationes" : "cationes →"}</T>
        </g>
      )}
      <path d="M 90 74 V 40 H 390 V 74" fill="none" stroke={CAL.ink} strokeWidth={2.2} />
      <circle cx={240} cy={40} r={31} fill={CAL.card} stroke={CAL.ink} strokeWidth={2.2} />
      <T x={240} y={voltios ? 46 : 47} size={voltios ? 13 : 22} bold>{voltios ?? "V"}</T>
      {flujo !== 0 && (
        <g>
          <Electrones x={150} dir={flujo} />
          <Electrones x={330} dir={flujo} />
        </g>
      )}
      {onFlujo && (
        <g {...pulsable(`Sentido de los electrones: ${flujo === 0 ? "sin elegir" : flujo === 1 ? "hacia la derecha" : "hacia la izquierda"}`, onFlujo)}>
          <rect x={98} y={12} width={104} height={50} rx={8} fill={CAL.p} fillOpacity={0.08} stroke={CAL.p} strokeDasharray="5 4" />
          {flujo === 0 && <T x={150} y={30} size={15} color={CAL.p}>electrones</T>}
        </g>
      )}
      {onAniones && (
        <g {...pulsable(`Aniones del puente: ${ani === 0 ? "sin elegir" : ani === 1 ? "hacia la derecha" : "hacia la izquierda"}`, onAniones)}>
          <rect x={192} y={124} width={96} height={46} rx={8} fill={CAL.p} fillOpacity={0.08} stroke={CAL.p} strokeDasharray="5 4" />
          {ani === 0 && <T x={240} y={152} size={15} color={CAL.p}>aniones</T>}
        </g>
      )}
    </g>
  );
}
