/** Dibujos que usan varias lecciones y ejercicios del Tema 6. */
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";

/** Matriz de correlaciones con una casilla o una fila resaltadas. */
export function MatrizR({ nombres, m, fila, marca, y = 50 }: { nombres: readonly string[]; m: readonly (readonly number[])[]; fila?: number; marca?: readonly [number, number]; y?: number }) {
  const w = 82;
  const x = 60;
  const txt = (v: number) => (v === 1 ? "1" : String(v).replace(".", ",").replace("-", "−"));
  return (
    <g>
      {nombres.map((n, j) => <T key={n} x={x + 40 + w * j + w / 2} y={y - 10} size={16} bold>{n}</T>)}
      {m.map((f, i) => (
        <g key={i}>
          <T x={x + 32} y={y + 40 * i + 26} size={16} bold anchor="end">{nombres[i]}</T>
          {f.map((v, j) => {
            const on = marca && marca[0] === i && marca[1] === j;
            const enFila = fila === i && i !== j;
            return (
              <g key={j}>
                <rect x={x + 40 + w * j} y={y + 40 * i} width={w} height={40} fill={on ? CAL.okTint : enFila ? CAL.gTint : i === j ? CAL.card : "#fff"} stroke={CAL.cardBorder} />
                <T x={x + 40 + w * j + w / 2} y={y + 40 * i + 26} size={16} bold={on} color={on ? CAL.ok : i === j ? CAL.muted : CAL.ink}>{txt(v)}</T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** El p-valor frente a α = 0,05 en una escala de 0 a 1 (con el primer tramo ampliado). */
export function PvsAlfa({ p, texto, y = 150, decide }: { p: number; texto: string; y?: number; decide?: string }) {
  const corte = 150;
  const X = (v: number) => q(v <= 0.05 ? 30 + (v / 0.05) * (corte - 30) : corte + ((v - 0.05) / 0.95) * (450 - corte));
  const rechaza = p < 0.05;
  return (
    <g>
      <rect x={30} y={y} width={corte - 30} height={28} fill={CAL.badTint} stroke={CAL.bad} />
      <rect x={corte} y={y} width={450 - corte} height={28} fill={CAL.okTint} stroke={CAL.ok} />
      <T x={90} y={y + 19} size={15} bold color={CAL.bad}>se rechaza</T>
      <T x={300} y={y + 19} size={15} bold color={CAL.ok}>no se rechaza H₀</T>
      <T x={30} y={y + 48} size={15}>0</T>
      <T x={corte} y={y + 48} size={15} bold>α = 0,05</T>
      <T x={450} y={y + 48} size={15}>1</T>
      <path d={`M ${X(p)} ${y - 4} l -8 -14 h 16 z`} fill={CAL.p} />
      <T x={Math.min(390, Math.max(100, X(p)))} y={y - 26} size={18} bold color={CAL.p}>{texto}</T>
      {decide && <T x={240} y={y + 90} size={18} bold color={rechaza ? CAL.bad : CAL.ok}>{decide}</T>}
    </g>
  );
}
