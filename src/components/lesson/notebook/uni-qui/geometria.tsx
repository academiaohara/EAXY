/** Química; geometría molecular (RPECV): enlaces en el plano, cuñas, trazos y pares libres. */
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

type Vista = "plano" | "cuna" | "trazos";
type Forma = { nombre: string; enlaces: [number, Vista][]; pares: number[] };

/** Clave `enlazados-paresLibres`. Ángulos con 0 a la derecha y 90 arriba. */
export const FORMAS: Record<string, Forma> = {
  "1-0": { nombre: "lineal", enlaces: [[0, "plano"]], pares: [] },
  "2-0": { nombre: "lineal", enlaces: [[180, "plano"], [0, "plano"]], pares: [] },
  "3-0": { nombre: "trigonal plana", enlaces: [[90, "plano"], [210, "plano"], [330, "plano"]], pares: [] },
  "2-1": { nombre: "angular", enlaces: [[212, "plano"], [328, "plano"]], pares: [90] },
  "4-0": { nombre: "tetraédrica", enlaces: [[90, "plano"], [200, "plano"], [295, "cuna"], [340, "trazos"]], pares: [] },
  "3-1": { nombre: "pirámide trigonal", enlaces: [[205, "plano"], [280, "cuna"], [335, "trazos"]], pares: [90] },
  "2-2": { nombre: "angular", enlaces: [[218, "plano"], [322, "plano"]], pares: [130, 50] },
  "5-0": { nombre: "bipirámide trigonal", enlaces: [[90, "plano"], [270, "plano"], [180, "plano"], [28, "trazos"], [332, "cuna"]], pares: [] },
  "4-1": { nombre: "balancín", enlaces: [[90, "plano"], [270, "plano"], [28, "trazos"], [332, "cuna"]], pares: [180] },
  "3-2": { nombre: "forma de T", enlaces: [[90, "plano"], [270, "plano"], [0, "plano"]], pares: [145, 215] },
  "2-3": { nombre: "lineal", enlaces: [[90, "plano"], [270, "plano"]], pares: [180, 40, 320] },
  "6-0": { nombre: "octaédrica", enlaces: [[90, "plano"], [270, "plano"], [152, "trazos"], [28, "trazos"], [208, "cuna"], [332, "cuna"]], pares: [] },
};
export const forma = (b: number, l: number) => FORMAS[`${b}-${l}`] ?? null;

export function Molecula3D({ x, y, centro, atomos, pares, r = 70, verPares = true, dobles = [] }: { x: number; y: number; centro: string; atomos: string[]; pares: number; r?: number; verPares?: boolean; dobles?: number[] }) {
  const f = forma(atomos.length, pares);
  if (!f) return null;
  const punto = (ang: number, d: number) => [q(x + d * Math.cos((ang * Math.PI) / 180)), q(y - d * Math.sin((ang * Math.PI) / 180))] as const;
  return (
    <g>
      {f.enlaces.map(([ang, vista], i) => {
        const [x1, y1] = punto(ang, 17);
        const [x2, y2] = punto(ang, r - 15);
        const nx = Math.cos(((ang + 90) * Math.PI) / 180);
        const ny = -Math.sin(((ang + 90) * Math.PI) / 180);
        const [tx, ty] = punto(ang, r);
        return (
          <g key={ang}>
            {vista === "plano" &&
              (dobles.includes(i) ? [-4, 4] : [0]).map((o) => <line key={o} x1={q(x1 + nx * o)} y1={q(y1 + ny * o)} x2={q(x2 + nx * o)} y2={q(y2 + ny * o)} stroke={CAL.ink} strokeWidth={2.6} />)}
            {vista === "cuna" && <path d={`M ${x1} ${y1} L ${q(x2 + nx * 7)} ${q(y2 + ny * 7)} L ${q(x2 - nx * 7)} ${q(y2 - ny * 7)} Z`} fill={CAL.ink} />}
            {vista === "trazos" &&
              [0.1, 0.33, 0.56, 0.79, 1].map((t) => (
                <line key={t} x1={q(x1 + (x2 - x1) * t + nx * 7 * t)} y1={q(y1 + (y2 - y1) * t + ny * 7 * t)} x2={q(x1 + (x2 - x1) * t - nx * 7 * t)} y2={q(y1 + (y2 - y1) * t - ny * 7 * t)} stroke={CAL.ink} strokeWidth={2} />
              ))}
            <T x={tx} y={ty + 7} size={21} bold>{atomos[i]!}</T>
          </g>
        );
      })}
      {verPares &&
        f.pares.map((ang) => {
          const [cx, cy] = punto(ang, 33);
          const [ax, ay] = punto(ang + 90, 5);
          return (
            <g key={ang}>
              <ellipse cx={cx} cy={cy} rx={17} ry={10} transform={`rotate(${-ang} ${cx} ${cy})`} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.6} />
              <circle cx={q(cx + ax - x)} cy={q(cy + ay - y)} r={2.8} fill={CAL.p} />
              <circle cx={q(cx - ax + x)} cy={q(cy - ay + y)} r={2.8} fill={CAL.p} />
            </g>
          );
        })}
      <T x={x} y={y + 8} size={24} bold>{centro}</T>
    </g>
  );
}

/** Momento dipolar: flecha de δ+ a δ−, con una cruz en la cola. */
export function Dipolo({ x1, y1, x2, y2, color = CAL.bad }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  return (
    <g stroke={color} strokeWidth={3} fill="none">
      <path d={`M ${x1} ${y1} L ${x2} ${y2} M ${q(x1 + ux * 8 - uy * 7)} ${q(y1 + uy * 8 + ux * 7)} L ${q(x1 + ux * 8 + uy * 7)} ${q(y1 + uy * 8 - ux * 7)}`} />
      <path d={`M ${q(x2 - ux * 11 - uy * 6)} ${q(y2 - uy * 11 + ux * 6)} L ${x2} ${y2} L ${q(x2 - ux * 11 + uy * 6)} ${q(y2 - uy * 11 - ux * 6)}`} />
    </g>
  );
}
