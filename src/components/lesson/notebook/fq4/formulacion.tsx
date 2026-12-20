import type { ReactNode } from "react";
import { Control } from "./laboratorio";
import { benchStatus, formulaOf, ionLabel, IonFormula, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";

const ink = "#203e54",
  red = "#ab4428",
  blue = "#265fa3",
  green = "#097468",
  warm = "#ffebda",
  cool = "#e3f1ff";
function Label({
  x,
  y,
  children,
  color = ink,
  size = 15,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
}) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={size} fontWeight={700}>
      {children}
    </text>
  );
}
const sign = (n: number) => (n > 0 ? "+" + n : String(n).replace("-", "−"));

export function SulfurBalance({ value, update }: { value: number; update: (x: number) => void }) {
  const left = 2 + Math.max(0, value),
    right = 8 + Math.max(0, -value);
  const shift = Math.max(-29, Math.min(29, (left - right) * 7));
  return (
    <>
      <Label x={240} y={26} size={19}>
        {hsub("H₂SO₄")} · S = {sign(value)}
      </Label>
      <path d="M228 212L240 114 252 212Z" fill="#adc4cf" stroke={ink} strokeWidth="2" />
      <rect x={199} y={209} width={82} height={10} rx={4} fill={ink} />
      <path d={`M109 ${116 + shift}L371 ${116 - shift}`} stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <circle cx="240" cy="116" r="9" stroke={ink} strokeWidth="3" fill="#ffc34e" />
      {[left, right].map((n, i) => {
        const y = 116 + (i ? -shift : shift),
          color = i ? blue : red;
        return (
          <g key={i} transform={`translate(${i ? 371 : 109} ${y})`}>
            <path d="M-83 62L0 0 83 62" fill="none" stroke="#698a9b" strokeWidth="1.7" />
            <path d="M-89 62H89L72 74H-72Z" fill={color} stroke={ink} strokeWidth="1.3" />
            <Label x={0} y={-13} color={color} size={16}>
              {i ? "4 O · −8" : "2 H · +2"}
            </Label>
            {Array.from({ length: n }, (_, j) => {
              const sulfur = j >= (i ? 8 : 2);
              const x = ((j % 6) - (Math.min(6, n - 6 * Math.floor(j / 6)) - 1) / 2) * 24;
              return (
                <g key={j} transform={`translate(${x} ${49 - 23 * Math.floor(j / 6)})`}>
                  <rect
                    x="-11"
                    y="-11"
                    width="22"
                    height="22"
                    rx="6"
                    fill={sulfur ? "#ffd465" : i ? cool : warm}
                    stroke={sulfur ? "#936619" : color}
                  />
                  <Label x={0} y={5} color={sulfur ? ink : color}>
                    {i ? "−" : "+"}
                  </Label>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x="154" y="46" width="172" height="30" rx="10" fill={left === right ? "#d6f3e7" : "#edf3f7"} />
      <Label x={240} y={66} color={left === right ? green : ink}>
        Suma = {sign(left - right)}
      </Label>
      {[-2, -1, 0, 1, 2].map((step, i) => (
        <g key={step} transform={`translate(${72 + 84 * i} 261)`}>
          <Control
            label={step === 0 ? "Restablecer azufre" : "Ajustar azufre " + sign(step)}
            disabled={value + step > 8 || value + step < -4}
            act={() => update(step ? value + step : 0)}
          >
            <rect
              x="-37"
              y="-20"
              width="74"
              height="40"
              rx="10"
              fill={step ? "#ffedb3" : "#edf3f7"}
              stroke={step ? "#b18425" : "#8ca6b7"}
            />
            <Label x={0} y={6} size={step ? 19 : 14}>
              {step ? sign(step) : "Reiniciar"}
            </Label>
          </Control>
        </g>
      ))}
      <Label x={240} y={306} size={14}>
        2 · (+1) + ({sign(value)}) + 4 · (−2) = {sign(left - right)}
      </Label>
    </>
  );
}

function Piece({
  fixed,
  label,
  act,
  children,
}: {
  fixed: boolean;
  label: string;
  act: () => void;
  children: ReactNode;
}) {
  return fixed ? (
    <g>{children}</g>
  ) : (
    <Control label={label} act={act}>
      {children}
    </Control>
  );
}

type Mode = "oxide" | "hydride" | "salt" | "hydroxide";
type Props = { mode: Mode; cations: Ion[]; anions: Ion[]; value: Bench; onChange: (b: Bench) => void; done: boolean };

export function FormulaLab({ mode, cations, anions, value: b, onChange, done }: Props) {
  const c = cations[b.ci],
    a = anions[b.ai];
  const plus = b.nc * c.q,
    minus = -b.na * a.q;
  const status = benchStatus(c, a, b.nc, b.na);
  const palette = [...cations, ...anions];
  const pitch = 452 / palette.length;
  const slots = mode === "hydride";
  const blocks = mode === "salt";
  const clustered = mode === "hydroxide";
  const linkWidth = Math.min(35, 400 / Math.max(plus, minus));
  return (
    <>
      {palette.map((ion, i) => {
        const positive = ion.q > 0,
          index = positive ? i : i - cations.length;
        const active = index === (positive ? b.ci : b.ai);
        const full = active && (positive ? b.nc : b.na) === 4;
        const color = positive ? red : blue;
        return (
          <g key={ionLabel(ion)} transform={`translate(${14 + pitch * (i + 0.5)} 38)`}>
            <Control
              label={(active ? "Añadir " : "Elegir ") + ion.name}
              disabled={full}
              act={() =>
                onChange(
                  positive
                    ? { ...b, ci: index, nc: active ? b.nc + 1 : b.nc }
                    : { ...b, ai: index, na: active ? b.na + 1 : b.na },
                )
              }
            >
              <rect
                x={-pitch / 2 + 4}
                y="-30"
                width={pitch - 8}
                height="60"
                rx="12"
                fill={active ? (positive ? warm : cool) : "white"}
                stroke={color}
                strokeWidth={active ? 2 : 1}
              />
              <Label x={0} y={-4} size={18} color={color}>
                {hsub(ionLabel(ion))}
              </Label>
              <Label x={0} y={19} size={13}>
                {ion.name}
              </Label>
              {active && (
                <Label x={pitch / 2 - 18} y={-9} color={color} size={16}>
                  {full ? "4" : "+"}
                </Label>
              )}
            </Control>
          </g>
        );
      })}
      <rect x="14" y="80" width="452" height="158" rx="14" fill="#f3f7f8" stroke="#ccdae1" />
      {[c, a].map((ion, row) => {
        const n = row ? b.na : b.nc,
          q = Math.abs(ion.q),
          color = row ? blue : red;
        const cell = Math.min(96, 390 / Math.max(plus, minus));
        const width = blocks ? q * linkWidth : slots ? q * cell : clustered ? 100 : 94;
        const y = row ? 196 : 121;
        return (
          <g key={row}>
            {Array.from({ length: n }, (_, i) => {
              const x = slots
                ? 240 + (i + 0.5) * width - (Math.max(plus, minus) * cell) / 2
                : 240 + (i - (n - 1) / 2) * width;
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <Piece
                    fixed={n === 1}
                    label={`Retirar ${ion.name} ${i + 1}`}
                    act={() => {
                      if (n > 1) onChange(row ? { ...b, na: n - 1 } : { ...b, nc: n - 1 });
                    }}
                  >
                    <rect
                      x={-width / 2 + 2}
                      y="-32"
                      width={width - 4}
                      height="64"
                      rx={blocks ? 6 : 14}
                      fill={row ? cool : warm}
                      stroke={color}
                      strokeWidth="1.4"
                    />
                    {clustered && ion.sym === "OH" ? (
                      <>
                        <path d="M-18 7H14" stroke={ink} strokeWidth="3" />
                        {["O", "H"].map((el, j) => (
                          <g key={el}>
                            <circle
                              cx={j ? 15 : -15}
                              cy="7"
                              r={j ? 11 : 15}
                              fill={j ? "white" : "#ffad94"}
                              stroke={ink}
                            />
                            <Label x={j ? 15 : -15} y={12} size={14}>
                              {el}
                            </Label>
                          </g>
                        ))}
                      </>
                    ) : (
                      <Label x={0} y={row ? 13 : -2} color={color} size={blocks && q === 1 ? 10 : width < 55 ? 13 : 17}>
                        {hsub(ionLabel(ion))}
                      </Label>
                    )}
                    {Array.from({ length: q }, (_, k) => {
                      const dx = (k - (q - 1) / 2) * (blocks ? linkWidth : slots ? width / q : 21);
                      return (
                        <g key={k} transform={`translate(${dx} ${row ? -20 : 20})`}>
                          {slots ? (
                            <path d={row ? "M-10 6V-4L0-10 10-4V6Z" : "M-10-7V3L0 9 10 3V-7Z"} fill={color} />
                          ) : (
                            <circle r="9" fill={color} />
                          )}
                          <Label x={0} y={4} color="white" size={14}>
                            {row ? "−" : "+"}
                          </Label>
                        </g>
                      );
                    })}
                  </Piece>
                </g>
              );
            })}
          </g>
        );
      })}
      {slots &&
        Array.from({ length: Math.max(0, plus - minus) }, (_, j) => {
          const cell = Math.min(96, 390 / Math.max(plus, minus));
          return (
            <rect
              key={j}
              x={240 + (minus + j - plus / 2) * cell + 4}
              y={166}
              width={cell - 8}
              height={59}
              rx={10}
              stroke={blue}
              strokeDasharray="4 4"
              fill="none"
            />
          );
        })}
      {mode === "oxide" &&
        Array.from({ length: Math.min(plus, minus) }, (_, k) => {
          const point = (j: number, n: number, q: number) =>
            (Math.floor(j / q) - (n - 1) / 2) * 94 + ((j % q) - (q - 1) / 2) * 21 + 240;
          return (
            <path
              key={k}
              d={`M${point(k, b.nc, c.q)} 151L${point(k, b.na, -a.q)} 166`}
              stroke={green}
              strokeWidth="1.8"
              pointerEvents="none"
            />
          );
        })}
      <rect x="14" y="249" width="452" height="61" rx="13" fill={done ? "#daf4e7" : "#fff7e6"} />
      <Label x={124} y={288} size={24} color={done ? green : ink}>
        <IonFormula formula={formulaOf(c, a, b.nc, b.na)} />
      </Label>
      <path d="M226 260V299" stroke="#c3b79a" />
      <Label x={345} y={275} size={16}>
        +{plus} − {minus} = {sign(status.total)}
      </Label>
      <Label x={345} y={296} color={status.neutral ? green : ink} size={14}>
        {!status.neutral
          ? "Falta compensar"
          : !status.minimal
            ? "Simplifica la proporción"
            : "Proporción neutra mínima"}
      </Label>
    </>
  );
}

export function Acid({ show }: { show: boolean }) {
  return (
    <g>
      <Label x={240} y={30} size={19}>
        HCl · dos nombres según el medio
      </Label>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${124 + i * 232} 0)`} opacity={!i || show ? 1 : 0.13}>
          <rect x="-108" y="46" width="216" height="208" rx="14" fill={i ? "#e6f4f3" : "#edf4fb"} />
          <Label x={0} y={72} color={i ? green : blue}>
            {i ? "HCl (ac)" : "HCl (g)"}
          </Label>
          <path d="M-78 92V183Q-78 197-63 197H63Q78 197 78 183V92" stroke={ink} strokeWidth="2" fill="white" />
          {i ? (
            <>
              <path d="M-76 116Q-30 108 0 116T76 116V182Q76 195 63 195H-63Q-76 195-76 182Z" fill="#b9e6ef" />
              {[
                [-42, 135],
                [34, 168],
                [-39, 175],
                [45, 128],
              ].map(([x, y], j) => (
                <g key={j}>
                  <rect
                    x={x - 23}
                    y={y - 14}
                    width={46}
                    height={28}
                    rx={14}
                    fill={j < 2 ? warm : cool}
                    stroke={j < 2 ? red : blue}
                  />
                  <Label x={x} y={y + 5} size={14}>
                    {hsub(j < 2 ? "H₃O⁺" : "Cl⁻")}
                  </Label>
                </g>
              ))}
            </>
          ) : (
            <>
              <path d="M-78 92H78" stroke={ink} strokeWidth="2" />
              {[
                [-44, 121, 18],
                [31, 121, -25],
                [-37, 166, -35],
                [38, 164, 34],
              ].map(([x, y, r], j) => (
                <g key={j} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <circle cx="-11" r="9" stroke={ink} fill="white" />
                  <circle cx="10" r="14" stroke={ink} fill="#95d5a5" />
                  <Label x={-11} y={4} size={11}>
                    H
                  </Label>
                  <Label x={10} y={4} size={13}>
                    Cl
                  </Label>
                </g>
              ))}
            </>
          )}
          <Label x={0} y={222} size={16}>
            {i ? "Ácido clorhídrico" : "Cloruro de hidrógeno"}
          </Label>
          <Label x={0} y={243} size={13} color={i ? green : blue}>
            {i ? "Disolución acuosa" : "Gas puro"}
          </Label>
        </g>
      ))}
      {show && (
        <Label x={240} y={292} size={16}>
          {hsub("HCl + H₂O → H₃O⁺ + Cl⁻")}
        </Label>
      )}
    </g>
  );
}

export function Hydroxides({ show }: { show: boolean }) {
  return (
    <>
      <Label x={240} y={34} size={19}>
        {hsub("Cada grupo OH⁻ aporta una carga negativa")}
      </Label>
      {[1, 2].map((n) => (
        <g key={n} transform={`translate(${n === 1 ? 125 : 355} 0)`} opacity={n === 1 || show ? 1 : 0.12}>
          <rect x="-106" y="54" width="212" height="204" rx="14" fill="#f3f6f7" />
          <circle cy="94" r="27" fill={warm} stroke={red} />
          <Label x={0} y={100} size={17} color={red}>
            {n === 1 ? "Na⁺" : "Ca²⁺"}
          </Label>
          {Array.from({ length: n }, (_, i) => (
            <g key={i} transform={`translate(${(i - (n - 1) / 2) * 85} 156)`}>
              <rect x="-38" y="-25" width="76" height="50" rx="25" fill={cool} stroke={blue} />
              <Label x={0} y={7} size={21} color={blue}>
                OH⁻
              </Label>
            </g>
          ))}
          <Label x={0} y={218} size={25}>
            {hsub(n === 1 ? "NaOH" : "Ca(OH)₂")}
          </Label>
          <Label x={0} y={242} size={14}>
            {n === 1 ? "Un grupo" : "Dos grupos"}
          </Label>
        </g>
      ))}
      {show && (
        <Label x={240} y={292}>
          El subíndice 2 multiplica tanto al O como al H.
        </Label>
      )}
    </>
  );
}
