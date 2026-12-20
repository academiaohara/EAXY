import type { Molecule } from "../interactivos/Moleculas";
import { Control } from "./laboratorio";
import { hsub } from "../svg-sub";

const ink = "#213e55",
  blue = "#265fa3",
  red = "#ad422c",
  teal = "#087366";
function Label({
  x,
  y,
  text,
  size = 15,
  color = ink,
}: {
  x: number;
  y: number;
  text: string;
  size?: number;
  color?: string;
}) {
  return (
    <text x={x} y={y} fill={color} fontSize={size} fontWeight={700} textAnchor="middle">
      {hsub(text)}
    </text>
  );
}

export function BuretteTap({ volume, change }: { volume: number; change: (n: number) => void }) {
  return (
    <>
      <Label x={240} y={28} text="Valoración · azul de bromotimol" size={18} />
      <Control label="Añadir 5 mL de NaOH" disabled={volume === 40} act={() => change(volume + 5)}>
        <rect x="216" y="175" width="207" height="38" rx="8" fill="transparent" />
        <path d="M239 198H315" stroke={teal} strokeWidth="8" strokeLinecap="round" />
        <circle cx="240" cy="198" r="8" fill="white" stroke={teal} strokeWidth="3" />
        <rect x="287" y="174" width="122" height="36" rx="12" fill={teal} />
        <Label x={348} y={197} text="+5 mL" color="white" size={18} />
      </Control>
      <Control label="Reiniciar valoración" disabled={!volume} act={() => change(0)}>
        <rect x="24" y="223" width="138" height="46" rx="12" fill="#e1eef7" stroke={blue} />
        <Label x={93} y={251} text="Nueva muestra" color={blue} />
      </Control>
      {["Ácida", "Neutra", "Básica"].map((name, i) => (
        <g key={name}>
          <circle cx={328} cy={81 + i * 29} r={9} fill={["#e8c437", "#4fae5c", "#3f6fd1"][i]} />
          <Label x={381} y={86 + i * 29} text={name} />
        </g>
      ))}
    </>
  );
}

export function Transfer({ n, change }: { n: number; change: (n: number) => void }) {
  return (
    <>
      <Label x={240} y={28} text="Zn → Zn²⁺ + 2 e⁻" size={20} />
      <rect x="14" y="47" width="452" height="194" rx="16" fill="#eff5f9" />
      <circle cx="93" cy="142" r="39" fill="#b3ccdc" stroke={ink} strokeWidth="2" />
      <Label x={93} y={149} text="Zn" size={25} />
      {[0, 1].map((j) => (
        <g key={j}>
          <path
            d={`M122 ${j ? 163 : 120}L214 ${j ? 202 : 85}`}
            stroke={j < n ? teal : "#94a7b3"}
            strokeDasharray={j < n ? "" : "4 4"}
            strokeWidth={2}
          />
          <circle cx={164} cy={j ? 181 : 104} r="14" fill={j < n ? teal : "#607783"} />
          <Label x={164} y={j ? 185 : 108} text="e⁻" color="white" />
        </g>
      ))}
      {[0, 1, 2, 3].map((j) => {
        const active = j < n,
          met = j < 2;
        const x = j < 2 ? 248 : 394,
          y = j % 2 ? 196 : 91;
        if (j > n) return null;
        return (
          <g key={j} transform={`translate(${x} ${y})`}>
            <Control
              label={active ? `Retirar ion plata ${j + 1}` : `Añadir ion plata ${j + 1}`}
              act={() => change(n + (active ? -1 : 1))}
            >
              <rect
                x="-53"
                y="-42"
                width="106"
                height="84"
                rx="14"
                fill={active ? (met ? "#daf2e7" : "#ffe6d7") : "white"}
                stroke={active ? (met ? teal : red) : "#809bab"}
                strokeDasharray={active ? "" : "5 4"}
              />
              <circle cy="-10" r="22" fill={active ? "#dce4ef" : "#f5f9ff"} stroke={ink} />
              <Label x={0} y={-4} text={active ? (met ? "Ag" : "Ag⁺") : "+"} size={19} />
              <Label
                x={0}
                y={32}
                size={13}
                text={active ? (met ? "Ag⁺ + e⁻" : "Sin electrón") : "Añadir Ag⁺"}
                color={active && !met ? red : ink}
              />
            </Control>
          </g>
        );
      })}
      <Label x={240} y={271} text={`Carga izquierda ${n ? "+" + n : "0"}   ·   Carga derecha +2`} size={16} />
      <Label
        x={240}
        y={299}
        text={
          n === 2
            ? "Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag"
            : n < 2
              ? `Electrones sin captar · ${2 - n}`
              : `Iones Ag⁺ en exceso · ${n - 2}`
        }
        color={n === 2 ? teal : red}
        size={17}
      />
    </>
  );
}

export function arrange(previous: Molecule, next: Molecule, kind: "ethene" | "ethanol") {
  if (next.atoms.length !== previous.atoms.length + 1) return next;
  const atom = next.atoms.find((a) => !previous.atoms.some((p) => p.id === a.id));
  if (!atom) return next;
  const spots: Record<string, number[][]> =
    kind === "ethene"
      ? {
          C: [
            [189, 115],
            [291, 115],
          ],
          H: [
            [109, 52],
            [109, 178],
            [371, 52],
            [371, 178],
          ],
          O: [
            [240, 45],
            [240, 185],
          ],
        }
      : {
          C: [
            [136, 111],
            [240, 111],
          ],
          O: [[344, 111]],
          H: [
            [57, 111],
            [136, 40],
            [136, 182],
            [240, 40],
            [240, 182],
            [407, 165],
          ],
        };
  const spot = spots[atom.el]?.find(([x, y]) => previous.atoms.every((a) => Math.hypot(a.x - x, a.y - y) > 49));
  if (!spot) return next;
  return { ...next, atoms: next.atoms.map((a) => (a.id === atom.id ? { ...a, x: spot[0], y: spot[1] } : a)) };
}

export function Bottle({ x, y, vinegar = false }: { x: number; y: number; vinegar?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${vinegar ? 1 : 0.52})`} stroke={ink} strokeWidth="2">
      <path
        d="M-10-32H10V-20Q26-14 26-3V40Q26 46 20 46H-20Q-26 46-26 40V-3Q-26-14-10-20Z"
        fill={vinegar ? "#e8b05e" : "#a1ceec"}
      />
      <rect x="-12" y="-43" width="24" height="13" rx="3" fill={vinegar ? red : blue} />
      <rect x="-23" y="1" width="46" height="33" rx="4" fill="white" stroke="none" />
      <g stroke="none">
        <Label x={0} y={22} text={vinegar ? "Vinagre" : "Lejía"} size={vinegar ? 12 : 17} />
      </g>
    </g>
  );
}
export function Lemon() {
  return (
    <g transform="translate(100 84)">
      <path d="M0-12Q4-27 21-24Q17-10 0-12" fill={teal} />
      <circle r="17" fill="#ffd048" stroke="#ab8726" strokeWidth="2" />
      {[0, 45, 90, 135].map((d) => (
        <path key={d} d="M-15 0H15" transform={`rotate(${d})`} stroke="#fff9cd" strokeWidth="2" />
      ))}
    </g>
  );
}
