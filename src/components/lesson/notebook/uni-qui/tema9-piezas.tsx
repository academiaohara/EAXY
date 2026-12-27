/** Química; Tema 9: dibujos que usan varias lecciones y ejercicios (cuba electrolítica y tubería protegida). */
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/** Cuba de 480 × 320: fuente arriba, ánodo a la izquierda (+) y cátodo a la derecha (−). */
export function Cuba({ disolucion, anodo, catodo, beat }: { disolucion: string; anodo: string; catodo: string; beat: number }) {
  return (
    <g>
      <rect x={82} y={152} width={316} height={108} fill={CAL.fTint} />
      <path d="M 80 124 V 262 H 400 V 124" fill="none" stroke={CAL.ink} strokeWidth={2.2} />
      {[130, 334].map((x) => (
        <rect key={x} x={x} y={96} width={16} height={134} fill="#94a3b8" stroke={CAL.ink} strokeWidth={1.6} />
      ))}
      <path d="M 138 96 V 46 H 214 M 266 46 H 342 V 96" fill="none" stroke={CAL.ink} strokeWidth={2.2} />
      <rect x={214} y={24} width={52} height={44} rx={5} fill={CAL.card} stroke={CAL.ink} strokeWidth={2} />
      <T x={227} y={53} size={21} bold>+</T>
      <T x={253} y={53} size={21} bold>−</T>
      <T x={240} y={88} size={15} color={CAL.muted}>fuente</T>
      <T x={240} y={200} size={17}>{disolucion}</T>
      {beat >= 1 && (
        <g>
          <T x={104} y={38} size={18} bold color={CAL.p}>e⁻ ↑</T>
          <T x={376} y={38} size={18} bold color={CAL.p}>e⁻ ↓</T>
          <T x={138} y={285} size={17} bold color={CAL.bad}>ánodo (+); se oxida</T>
          <T x={342} y={285} size={17} bold color={CAL.f}>cátodo (−); se reduce</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <T x={138} y={309} size={17}>{anodo}</T>
          <T x={342} y={309} size={17}>{catodo}</T>
          {[[112, 178], [118, 205], [108, 234]].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r={6} fill="none" stroke={CAL.bad} strokeWidth={1.8} />
          ))}
          {catodo.startsWith("sale") && [[368, 178], [362, 205], [372, 234]].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r={6} fill="none" stroke={CAL.f} strokeWidth={1.8} />
          ))}
          {catodo.startsWith("se deposita") && <rect x={350} y={160} width={7} height={70} rx={2} fill="#d97706" stroke={CAL.ink} strokeWidth={1.2} />}
        </g>
      )}
    </g>
  );
}

/** Tubería de hierro enterrada con un bloque de otro metal unido por un cable. */
export function Tuberia({ metal, color, protege, beat = 1 }: { metal: string; color: string; protege: boolean; beat?: number }) {
  return (
    <g>
      <rect x={16} y={90} width={448} height={212} fill={CAL.gTint} />
      <path d="M 16 90 H 464" stroke={CAL.g} strokeWidth={3} />
      <T x={24} y={80} size={15} color={CAL.muted} anchor="start">suelo húmedo</T>
      <rect x={40} y={208} width={260} height={46} rx={8} fill="#64748b" stroke={CAL.ink} strokeWidth={2} />
      <T x={170} y={238} size={18} bold color="#fff">tubería de Fe</T>
      <path d="M 250 208 V 60 H 390 V 144" fill="none" stroke={CAL.ink} strokeWidth={2.2} />
      <rect x={356} y={144} width={68} height={104} rx={8} fill={color} stroke={CAL.ink} strokeWidth={2} />
      <T x={390} y={202} size={22} bold>{metal}</T>
      {beat >= 1 && (
        <g>
          <T x={320} y={50} size={18} bold color={CAL.p}>{protege ? "← e⁻" : "e⁻ →"}</T>
          <T x={390} y={276} size={16} bold color={protege ? CAL.bad : CAL.f}>{protege ? "ánodo; se gasta" : "cátodo"}</T>
          <T x={170} y={282} size={16} bold color={protege ? CAL.f : CAL.bad}>{protege ? "cátodo; a salvo" : "ánodo; se corroe"}</T>
        </g>
      )}
    </g>
  );
}
