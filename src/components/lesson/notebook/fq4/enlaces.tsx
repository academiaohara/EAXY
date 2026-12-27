import { Control } from "./laboratorio";
import { hsub } from "../svg-sub";

const ink = "#213d54",
  teal = "#087569",
  red = "#bf442d",
  blue = "#2966ab";
function Ball({
  x,
  y,
  label,
  r = 14,
  color = "#dce8f1",
}: {
  x: number;
  y: number;
  label: string;
  r?: number;
  color?: string;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} stroke={ink} strokeWidth="1.5" />
      <text x={x} y={y + 4.5} fontSize={14} fontWeight={700} textAnchor="middle" fill={ink}>
        {label}
      </text>
    </g>
  );
}
export function Geometry({ beat }: { beat: number }) {
  return (
    <>
      {["CH₄", "NH₃", "H₂O"].map((formula, i) => {
        const n = 4 - i;
        return (
          <g
            key={formula}
            transform={`translate(${86 + 154 * i} 138)`}
            opacity={i === 0 || beat >= 1 ? 1 : 0.13}
            textAnchor="middle"
            fill={ink}
          >
            <rect x="-73" y="-122" width="146" height="239" rx="14" fill={["#edf6ff", "#e2f5ef", "#fff0e4"][i]} />
            <text y="-95" fontSize="19" fontWeight="700">
              {hsub(formula)}
            </text>
            {Array.from({ length: i }, (_, j) => {
              const x = i === 1 ? 0 : j ? 23 : -23;
              return (
                <g key={j} transform={`translate(${x} -47) rotate(${x})`}>
                  <ellipse rx="14" ry="23" fill="#ffdfaa" stroke={red} strokeDasharray="3 2" />
                  <circle cx="-4" r="2.6" />
                  <circle cx="4" r="2.6" />
                </g>
              );
            })}
            {i === 0 && (
              <>
                <path d="M0 0V-55" stroke={ink} strokeWidth="3" />
                <Ball x={0} y={-58} label="H" />
              </>
            )}
            <path d="M0 0L-47 35" stroke={ink} strokeWidth="3" />
            {i !== 2 ? (
              <>
                {Array.from({ length: 6 }, (_, j) => (
                  <path
                    key={j}
                    d={`M${18 + j * 5} ${13 + j * 3.6}l${j + 2} ${-j * 1.6 - 3}`}
                    stroke={ink}
                    strokeWidth={2}
                  />
                ))}
                <path d="M0 0L-9 58H9Z" fill={ink} />
                <Ball x={0} y={59} label="H" />
              </>
            ) : (
              <path d="M0 0L47 36" stroke={ink} strokeWidth="3" />
            )}
            <Ball x={-47} y={36} label="H" />
            <Ball x={47} y={36} label="H" />
            <Ball x={0} y={0} label={["C", "N", "O"][i]} r={19} color={["#a9bacc", "#8cbcf2", "#fc9981"][i]} />
            <text y="92" fontSize="15" fontWeight="700">
              {["Tetraédrica", "Piramidal", "Angular"][i]}
            </text>
            <text y="109" fontSize="12">
              {n} enlaces · {i === 1 ? "1 par libre" : i + " pares libres"}
            </text>
          </g>
        );
      })}
      <rect x="14" y="266" width="452" height="39" rx="10" fill="#faf6ec" />
      <text x="240" y="290" fontSize="13" fill={ink} fontWeight="600" textAnchor="middle">
        {beat >= 2 ? "CH₄ es apolar · NH₃ y H₂O son polares" : "Cuña sólida hacia delante · trazos hacia atrás"}
      </text>
    </>
  );
}

export function Lewis({ nitrogen = false }: { nitrogen?: boolean }) {
  const x = nitrogen ? 120 : 132,
    y = nitrogen ? 236 : 96;
  return (
    <g transform={`translate(${x} ${y})`}>
      {(nitrogen ? [-7, 0, 7] : [-4, 4]).map((d) => (
        <path key={d} d={`M-28 ${d}H28`} stroke={ink} strokeWidth="3" />
      ))}
      {[-1, 1].map((s) => (
        <g key={s}>
          <Ball x={s * 41} y={0} r={19} label={nitrogen ? "N" : "O"} color={nitrogen ? "#9ac7fc" : "#ff9b86"} />
          {(nitrogen ? [0] : [-1, 1]).map((a) => (
            <g key={a} transform={`translate(${s * 41} 0) rotate(${a * 50})`}>
              <circle cx={s * 27} cy="-4" r="2.6" fill={ink} />
              <circle cx={s * 27} cy="4" r="2.6" fill={ink} />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export function Interactions({ beat }: { beat: number }) {
  return (
    <>
      {["Dispersión de London", "Dipolo-dipolo", "Puente de hidrógeno"].map((name, i) => (
        <g key={name} transform={`translate(0 ${58 + i * 100})`} opacity={beat >= i ? 1 : 0.14} fill={ink}>
          <rect x="12" y="-45" width="456" height="90" rx="14" fill={["#eef3fb", "#fff2df", "#dcf3f0"][i]} />
          <text x="26" y="-15" fontSize="15" fontWeight="700">
            {name}
          </text>
          <text x="26" y="6" fontSize="13">
            {hsub(["CH₄ · −162 °C", "HCl · −85 °C", "H₂O · 100 °C"][i])}
          </text>
          <text x="26" y="26" fontSize="12">
            {["Dipolos instantáneos", "Dipolos permanentes", "Atracción entre H y O"][i]}
          </text>
          <path d="M308 0H366" stroke={teal} strokeWidth={i + 1.6} strokeDasharray="4 4" />
          {[0, 1].map((j) => (
            <g key={j} transform={`translate(${267 + j * 135} 0)`}>
              {i === 0 ? (
                <>
                  <ellipse rx="44" ry="24" fill="#bcd7f1" stroke={blue} />
                  <path d="M0-24a44 24 0 0 1 0 48Z" fill="#fcb49c" />
                  <text x="-28" y="5" fontSize="14">
                    δ−
                  </text>
                  <text x="10" y="5" fontSize="14">
                    δ+
                  </text>
                </>
              ) : (
                <>
                  <path d="M-19 0H18" stroke={ink} strokeWidth="3" />
                  {i === 2 && (
                    <>
                      <path d="M-19 0L-26 29" stroke={ink} strokeWidth="3" />
                      <Ball x={-26} y={29} r={11} label="H" />
                    </>
                  )}
                  <Ball x={-19} y={0} r={17} label={i === 1 ? "Cl" : "O"} color={i === 1 ? "#a8deb4" : "#ffa78d"} />
                  <Ball x={18} y={0} r={12} label="H" />
                  <text x="-26" y="-23" fontSize="13" fill={blue}>
                    δ−
                  </text>
                  <text x="10" y="-23" fontSize="13" fill={red}>
                    δ+
                  </text>
                </>
              )}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}
export function PhaseCell({ x, phase, name, color }: { x: number; phase: string; name: string; color: string }) {
  const gas = phase === "Gas",
    solid = phase === "Sólido";
  const pts = gas
    ? [
        [0, 14],
        [-33, 22],
        [34, 23],
        [-15, 45],
        [22, 52],
        [-38, 67],
        [4, 78],
        [39, 86],
        [-22, 95],
        [15, 108],
        [-36, 120],
        [39, 123],
      ]
    : solid
      ? Array.from({ length: 12 }, (_, i) => [-24 + 16 * (i % 4), 83 + 16 * Math.floor(i / 4)])
      : [
          [-37, 116],
          [-22, 119],
          [-8, 114],
          [6, 119],
          [21, 115],
          [36, 118],
          [-30, 103],
          [-15, 101],
          [0, 102],
          [15, 101],
          [30, 102],
          [4, 89],
        ];
  return (
    <g transform={`translate(${x} 74)`} textAnchor="middle">
      <text y="-13" fill={ink} fontSize="17" fontWeight="700">
        {hsub(name)}
      </text>
      <rect x="-52" width="104" height="136" rx="15" fill="#f6fbff" stroke={ink} strokeWidth="1.8" />
      <rect x="-54" y="-3" width="108" height="9" rx="4" fill={ink} />
      {!gas &&
        (solid ? (
          <rect x="-35" y="72" width="70" height="58" rx="6" fill="#dbedfb" stroke={blue} />
        ) : (
          <path d="M-51 88Q-25 79 0 87T51 88V119Q51 135 36 135H-36Q-51 135-51 119Z" fill={color} opacity=".22" />
        ))}
      {solid &&
        [0, 1, 2].map((j) => (
          <path key={j} d={`M-24 ${83 + j * 16}h48M${-24 + j * 16} 83v32M24 83v32`} stroke={blue} opacity=".6" />
        ))}
      {pts.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="6.5" fill={color} stroke="white" strokeWidth="1.1" />
      ))}
      <text y="159" fill={ink} fontWeight="700" fontSize="16">
        {phase}
      </text>
    </g>
  );
}

export const temperatures = [-180, -140, -100, -40, 20, 80, 120];
export function Chamber({ T, setT }: { T: number; setT: (n: number) => void }) {
  return (
    <>
      <text x="240" y="28" fill={ink} fontSize="18" fontWeight="700" textAnchor="middle">
        Cámara térmica · {String(T).replace("-", "−")} °C · 1 atm
      </text>
      {temperatures.map((t, i) => (
        <g key={t} transform={`translate(${48 + i * 64} 277)`}>
          <Control label={`Ensayar a ${t} °C`} act={() => setT(t)}>
            <rect
              x="-29"
              y="-22"
              width="58"
              height="44"
              rx="10"
              stroke={t === T ? ink : "#adc0cb"}
              strokeWidth={t === T ? 2 : 1}
              fill={t === T ? teal : t < 0 ? "#e1f1fc" : "#ffecdb"}
            />
            <text y="5" fontSize="14" fontWeight="700" fill={t === T ? "white" : ink} textAnchor="middle">
              {String(t).replace("-", "−")} °C
            </text>
          </Control>
        </g>
      ))}
    </>
  );
}

export function Copper({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 48} ${h / 40}) rotate(-28)`}>
      <path d="M-21 0H4" stroke={ink} strokeWidth="17" strokeLinecap="round" />
      <path d="M-21 0H4" stroke={blue} strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="4" rx="4" ry="8" fill="#ffdbad" stroke={ink} />
      {[-4, 0, 4].map((d) => (
        <path key={d} d={`M4 ${d}L22 ${d * 1.6}`} stroke="#bb561f" strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}
export function Hammer() {
  return (
    <g transform="translate(38 36) rotate(34)" stroke={ink} strokeWidth="1.6">
      <rect x="-3" y="-8" width="6" height="23" rx="2" fill="#e2a353" />
      <rect x="-13" y="-12" width="26" height="10" rx="2" fill="#8eaaba" />
    </g>
  );
}
export function Cup() {
  return (
    <g transform="translate(57 268)" stroke={ink} strokeWidth="2" fill="none">
      <path d="M9-4q17-3 10 5Q17 5 10 5M-20 11H19" />
      <path d="M-14-6H13Q12 11 1 11H-3Q-14 10-14-6Z" fill="#ffca68" />
      {[-7, 1, 8].map((x) => (
        <path key={x} d={`M${x}-10q-5-3 0-9`} stroke={teal} />
      ))}
    </g>
  );
}
