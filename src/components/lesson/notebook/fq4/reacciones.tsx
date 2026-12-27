import { useState, type ReactNode } from "react";
import { Control } from "./laboratorio";
import { num } from "../fq2/movimiento";
import { hsub } from "../svg-sub";

const ink = "#213e55",
  blue = "#23629e",
  green = "#087363",
  red = "#b44027",
  ice = "#e5f2fb",
  mint = "#e1f4ec";
function Text({
  x,
  y,
  children,
  size = 15,
  color = ink,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
}) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={size} fontWeight={700}>
      {children}
    </text>
  );
}

export function Sample({ x, y, kind }: { x: number; y: number; kind: "O2" | "H2O" | "H2" }) {
  const water = kind === "H2O",
    hydrogen = kind === "H2";
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.25">
      {water && <circle cy="-3" r="10" fill="#ee8263" />}
      {[-1, 1].map((d) => (
        <circle
          key={d}
          cx={d * (water ? 10 : hydrogen ? 6 : 8)}
          cy={water ? 5 : 0}
          r={water ? 6 : hydrogen ? 7 : 9}
          fill={water || hydrogen ? "white" : "#ee8263"}
        />
      ))}
    </g>
  );
}
export function MoleSamples({ show }: { show: boolean }) {
  return (
    <>
      <Text x={240} y={31} size={18}>
        Igual número de moléculas, distinta masa
      </Text>
      {["H₂O", "O₂"].map((formula, i) => (
        <g key={formula} transform={`translate(${124 + i * 232} 0)`} opacity={!i || show ? 1 : 0.15}>
          <rect x="-106" y="52" width="212" height="185" rx="14" fill={i ? "#fff0e4" : ice} />
          <Text x={0} y={80} size={18}>
            {hsub("1 mol de " + formula)}
          </Text>
          {Array.from({ length: 6 }, (_, j) => (
            <Sample key={j} x={-54 + (j % 3) * 54} y={116 + Math.floor(j / 3) * 40} kind={i ? "O2" : "H2O"} />
          ))}
          <path d="M-82 182H82" stroke="#7993a6" strokeWidth="4" strokeLinecap="round" />
          <rect x="-56" y="188" width="112" height="38" rx="6" fill={ink} />
          <Text x={0} y={214} size={21} color="white">
            {i ? 32 : 18} g
          </Text>
        </g>
      ))}
      <Text x={240} y={267} size={16}>
        1 mol ≈ 6,022 · 10²³ moléculas
      </Text>
      <Text x={240} y={294} size={13}>
        Cada dibujo representa la misma cantidad de moléculas.
      </Text>
    </>
  );
}

export function GasPump({ k, step, change }: { k: number; step: number; change: (n: number) => void }) {
  const r = 98 * Math.cbrt(k / 6);
  return (
    <>
      <Text x={240} y={25} size={17}>
        {hsub("O₂ · 0 °C · 1 atm")}
      </Text>
      <path d="M104 226V239Q104 256 120 256H277Q309 256 309 236" fill="none" stroke={ink} strokeWidth="6" />
      <Control label="Bombear oxígeno" act={() => change(k + 1)} disabled={k === 6}>
        <rect x="22" y="40" width="164" height="192" fill="transparent" />
        <path d="M104 63V130" stroke="#678397" strokeWidth="12" />
        <rect x="52" y="47" width="104" height="28" rx="12" fill={blue} />
        <path d="M98 56l6 8 6-8" fill="none" stroke="white" strokeWidth="3" />
        <rect x="64" y="101" width="80" height="124" rx="9" stroke={ink} strokeWidth="2" fill={ice} />
        <rect x="56" y="98" width="96" height="12" rx="5" fill={ink} />
        <rect x="53" y="218" width="102" height="12" rx="5" fill={ink} />
        <Sample x={104} y={139} kind="O2" />
        <Text x={104} y={179} size={20}>
          +{num(step)} L
        </Text>
        <Text x={104} y={204} size={14}>
          Bombear
        </Text>
      </Control>
      {k > 0 ? (
        <g transform={`translate(309 ${233 - r})`}>
          <ellipse rx={r * 0.88} ry={r} fill="#b9e8e4" stroke={green} strokeWidth="2.5" />
          <path
            d={`M${-0.62 * r} ${-0.22 * r}Q${-0.56 * r} ${-0.6 * r} ${-0.22 * r} ${-0.73 * r}`}
            stroke="white"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <Text x={0} y={2} size={22} color={green}>
            {num(step * k)} L
          </Text>
          <Text x={0} y={25}>
            {num(k / 4)} mol
          </Text>
        </g>
      ) : (
        <>
          <path d="M309 233Q220 201 262 181Q299 164 309 233" fill="#b9e8e4" stroke={green} strokeWidth="2" />
          <Text x={309} y={143} size={21}>
            0 L
          </Text>
        </>
      )}
      <path d="M309 229l-10 12h20Z" fill={green} />
      <Control label="Liberar una dosis" disabled={k === 0} act={() => change(k - 1)}>
        <rect x="182" y="269" width="254" height="39" rx="12" fill="#fbe8dd" stroke={red} />
        <path d="M202 281h26m-13 0v15m-9 0h18" stroke={red} strokeWidth="4" strokeLinecap="round" />
        <Text x={326} y={294} color={red}>
          Abrir válvula · −{num(step)} L
        </Text>
      </Control>
      <Text x={91} y={294} size={16}>
        {k * 8} g de oxígeno
      </Text>
    </>
  );
}

export function Magnesium({
  mass,
  oxide,
  moles,
  change,
}: {
  mass: number;
  oxide: number;
  moles: number;
  change: (n: number) => void;
}) {
  const n = mass / 12;
  return (
    <>
      <Text x={240} y={28} size={18}>
        {hsub("2 Mg + O₂ → 2 MgO")}
      </Text>
      <rect x="12" y="45" width="147" height="196" rx="14" fill={ice} />
      <Text x={85} y={72}>
        Piezas de Mg
      </Text>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(${53 + (i % 2) * 64} ${106 + Math.floor(i / 2) * 50})`}>
          {i < n ? (
            <rect x="-26" y="-19" width="52" height="38" rx="6" fill="none" stroke="#8da8bb" strokeDasharray="4 3" />
          ) : (
            <Control label={`Pesar pieza ${i + 1} de magnesio`} act={() => change(mass + 12)}>
              <path d="M-25-10L-17-18H26V10L18 18H-25Z" fill="#a2bccf" stroke={ink} />
              <path d="M-25-10H18L26-18M18-10V18" fill="none" stroke={ink} />
              <Text x={-3} y={8}>
                12 g
              </Text>
            </Control>
          )}
        </g>
      ))}
      <rect x="298" y="144" width="20" height="52" fill="#8397a7" />
      <path d="M200 170H416L430 235H186Z" stroke={ink} strokeWidth="2" fill="#cfdee7" />
      <rect x="226" y="181" width="164" height="42" rx="6" fill={ink} />
      <Text x={308} y={208} size={20} color="white">
        {mass} g · {num(moles)} mol
      </Text>
      <path d="M192 147H424L413 158H203Z" fill="#9baebb" stroke={ink} strokeWidth="2" />
      {Array.from({ length: n }, (_, i) => {
        const x = 308 + ((i % 3) - (Math.min(n, 3) - 1) / 2) * 67,
          y = 127 - 42 * Math.floor(i / 3);
        const block = (
          <>
            <rect x="-31" y="-19" width="62" height="38" rx="5" fill="#a8bfce" stroke={ink} strokeWidth="1.5" />
            <path d="M-28-14H28" stroke="white" strokeWidth="3" />
            <Text x={0} y={6}>
              12 g
            </Text>
          </>
        );
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {n === 1 ? (
              block
            ) : (
              <Control label={`Retirar pieza ${i + 1}`} act={() => change(mass - 12)}>
                {block}
              </Control>
            )}
          </g>
        );
      })}
      <rect x="12" y="254" width="456" height="55" rx="12" fill={mint} />
      <Text x={240} y={288} size={18} color={green}>
        {hsub(`${mass} g de Mg + ${oxide - mass} g de O₂ → ${oxide} g de MgO`)}
      </Text>
    </>
  );
}

export function Mixture({
  h,
  water,
  leftH2,
  leftO2,
  change,
}: {
  h: number;
  water: number;
  leftH2: number;
  leftO2: number;
  change: (n: number) => void;
}) {
  return (
    <>
      <Text x={240} y={26} size={17}>
        {hsub("2 H₂ + O₂ → 2 H₂O")}
      </Text>
      <Control label="Añadir un mol de hidrógeno" disabled={h === 8} act={() => change(h + 1)}>
        <rect x="14" y="46" width="115" height="101" rx="14" fill={ice} stroke={blue} />
        <g transform="translate(71 80) scale(1.6)">
          <Sample x={0} y={0} kind="H2" />
        </g>
        <Text x={71} y={125} color={blue}>
          {hsub("+1 mol H₂")}
        </Text>
      </Control>
      <Text x={72} y={187}>
        {hsub("3 mol O₂")}
      </Text>
      <Text x={72} y={244}>
        {hsub(water + " mol H₂O")}
      </Text>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${182 + 71 * (i % 4)} ${72 + 50 * Math.floor(i / 4)})`}>
          {i < h ? (
            <Control label={`Retirar hidrógeno ${i + 1}`} act={() => change(h - 1)}>
              <rect
                x="-32"
                y="-22"
                width="64"
                height="44"
                rx="9"
                stroke={i < water ? blue : red}
                fill={i < water ? ice : "#ffe8de"}
              />
              <Sample x={0} y={0} kind="H2" />
            </Control>
          ) : (
            <rect x="-32" y="-22" width="64" height="44" rx="9" fill="none" stroke="#90a5b6" strokeDasharray="4 4" />
          )}
        </g>
      ))}
      <Text x={294} y={46} size={13}>
        {hsub(h + " mol de H₂")}
      </Text>
      {[0, 1, 2].map((i) => {
        const used = Math.min(1, Math.max(0, water / 2 - i));
        return (
          <g key={i} transform={`translate(${193 + i * 95} 182)`}>
            <rect x="-42" y="-22" width="84" height="44" rx="9" fill="#ffe8de" />
            {used > 0 && <rect x="-42" y="-22" width={84 * used} height="44" rx="9" fill={mint} />}
            <Sample x={-18} y={0} kind="O2" />
            <Text x={18} y={5} size={13} color={used === 1 ? green : red}>
              {used * 100}%
            </Text>
          </g>
        );
      })}
      {Array.from({ length: water }, (_, i) => (
        <Sample key={i} x={168 + i * 49} y={239} kind="H2O" />
      ))}
      <rect x="14" y="265" width="452" height="43" rx="11" fill={leftH2 || leftO2 ? "#fff1dd" : mint} />
      <Text x={240} y={292} color={leftH2 || leftO2 ? red : green}>
        {hsub(
          leftH2
            ? `H₂ sobrante · ${leftH2} mol`
            : leftO2
              ? `O₂ sobrante · ${num(leftO2)} mol`
              : "Ambos reactivos se consumen por completo",
        )}
      </Text>
    </>
  );
}

export function FlameTriangle() {
  const [active, setActive] = useState([true, true, true]);
  const burning = active.every(Boolean);
  return (
    <>
      <path
        d="M240 48L78 214H402Z"
        fill={burning ? "#fff0d9" : "#f2f5f7"}
        stroke={burning ? "#ce652e" : "#99aab7"}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {burning ? (
        <g strokeLinejoin="round">
          <path
            d="M238 197C183 192 192 146 213 126Q211 148 224 151Q249 126 230 89Q268 106 265 145L275 130Q306 184 249 197Z"
            fill="#ee6830"
            stroke="#b53f26"
            strokeWidth="2"
          />
          <path d="M241 193Q210 184 235 156L239 168Q252 155 249 140Q278 184 241 193Z" fill="#ffda59" />
        </g>
      ) : (
        <>
          <path
            d="M225 172q-14-12 0-22t0-24m27 36q-12-10 0-21t0-23"
            fill="none"
            stroke="#8ba1b1"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <Text x={240} y={199}>
            Sin llama
          </Text>
        </>
      )}
      {["Calor", "Combustible", "Oxígeno"].map((name, i) => (
        <g key={name} transform={`translate(${[240, 88, 392][i]} ${i ? 222 : 44})`}>
          <Control
            label={(active[i] ? "Quitar " : "Reponer ") + name}
            act={() => setActive((a) => a.map((v, j) => (j === i ? !v : v)))}
          >
            <rect
              x="-74"
              y="-27"
              width="148"
              height="54"
              rx="14"
              fill={active[i] ? "#fffdf7" : "#e2e8ee"}
              stroke={active[i] ? ink : "#95a4b0"}
              strokeWidth="1.7"
            />
            <g transform="translate(-47 0)">
              {i === 0 ? (
                <path d="M1-18L-12 2H-2L-5 18 13-5H3L8-18Z" stroke="#a75413" fill="#ffce50" />
              ) : i === 1 ? (
                <g transform="rotate(-27)">
                  <rect x="-15" y="-9" width="31" height="18" rx="4" fill="#bb7743" stroke={ink} />
                  <ellipse cx="-12" rx="5" ry="9" fill="#ffdb9a" stroke={ink} />
                </g>
              ) : (
                <Sample x={0} y={0} kind="O2" />
              )}
            </g>
            <Text x={14} y={-2} size={14}>
              {name}
            </Text>
            <Text x={14} y={16} color={active[i] ? green : red} size={12}>
              {active[i] ? "Presente" : "Ausente"}
            </Text>
          </Control>
        </g>
      ))}
      <Text x={240} y={289} color={burning ? green : ink}>
        {burning
          ? "Se cumplen las tres condiciones"
          : "Falta " + ["calor", "combustible", "oxígeno"].filter((_, i) => !active[i]).join(", ")}
      </Text>
    </>
  );
}

export function WaterEquation({ show }: { show: boolean }) {
  return (
    <>
      <Text x={240} y={32} size={19}>
        {hsub("2 H₂ + O₂ → 2 H₂O")}
      </Text>
      {["H₂", "O₂", "H₂O"].map((f, i) => (
        <g key={f} transform={`translate(${85 + i * 155} 0)`}>
          <rect x="-65" y="55" width="130" height="169" rx="12" fill={[ice, "#ffecdf", mint][i]} />
          <Text x={0} y={85} size={17}>
            {hsub((i === 1 ? 1 : 2) + " mol " + f)}
          </Text>
          <g transform="translate(0 130) scale(1.55)">
            {i === 1 ? (
              <Sample x={0} y={0} kind="O2" />
            ) : (
              [-1, 1].map((d) => <Sample key={d} x={d * 19} y={0} kind={i ? "H2O" : "H2"} />)
            )}
          </g>
          {show && (
            <Text x={0} y={197} size={22} color={[blue, red, green][i]}>
              {[4, 32, 36][i]} g
            </Text>
          )}
        </g>
      ))}
      <Text x={162} y={143} size={21}>
        +
      </Text>
      <Text x={318} y={143} size={21}>
        →
      </Text>
      {show && (
        <>
          <Text x={240} y={262} size={20} color={green}>
            4 g + 32 g = 36 g
          </Text>
          <Text x={240} y={292}>
            Se conserva la masa total.
          </Text>
        </>
      )}
    </>
  );
}
