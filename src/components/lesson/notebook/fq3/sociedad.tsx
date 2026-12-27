import type { ReactNode } from "react";
import { num } from "../fq2/movimiento";

const navy = "#203e55",
  teal = "#08776d",
  pale = "#e3f4f1",
  rust = "#af442c";
type Control = { label: string; action: () => void; children: ReactNode; pressed?: boolean; disabled?: boolean };

function Hit({ label, action, children, pressed, disabled }: Control) {
  return (
    <g
      role="button"
      aria-label={label}
      aria-pressed={pressed}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      style={{ cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.48 : 1 }}
      onClick={disabled ? undefined : action}
      onKeyDown={(e) => {
        if (!disabled && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          e.stopPropagation();
          action();
        }
      }}
    >
      {children}
    </g>
  );
}

function Caption({
  x,
  y,
  children,
  size = 15,
  color = navy,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
}) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
      {children}
    </text>
  );
}

type Task = { value: number; change: (value: number) => void };

export function Samples({ value, change, colors, phOf }: Task & { colors: string[]; phOf: (k: number) => number }) {
  return (
    <g
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          e.stopPropagation();
          change(Math.min(5, Math.max(-3, value + (e.key === "ArrowLeft" ? 1 : -1))));
        }
      }}
    >
      <rect x="22" y="16" width="436" height="72" rx="14" fill="#eaf4fb" />
      <path
        d="M56 59a12 12 0 0 1 0-24 18 18 0 0 1 34 3 11 11 0 0 1 0 21Z"
        fill="white"
        stroke={navy}
        strokeWidth="1.6"
      />
      <path d="M61 65l-4 9m18-9-4 9m18-9-4 9" stroke="#2887b2" strokeWidth="3" strokeLinecap="round" />
      <Caption x={176} y={45}>
        Lluvia de referencia
      </Caption>
      <Caption x={176} y={70} size={20}>
        pH 5,6
      </Caption>
      <path d="M256 29v46" stroke="#9ebfcc" />
      <Caption x={355} y={45}>
        Muestra elegida
      </Caption>
      <Caption x={355} y={70} color={teal} size={20}>
        pH {num(phOf(value))}
      </Caption>
      <rect x="22" y="172" width="436" height="12" rx="4" fill="#93b3bd" />
      <rect x="22" y="238" width="436" height="10" rx="4" fill={navy} />
      {Array.from({ length: 9 }, (_, i) => {
        const k = 5 - i,
          active = value === k,
          ph = phOf(k);
        return (
          <g key={k} transform={`translate(${48 + i * 48} 0)`}>
            <Hit
              label={active ? `Muestra elegida de pH ${num(ph)}` : `Muestra de pH ${num(ph)}`}
              pressed={active}
              action={() => change(k)}
            >
              <rect
                x="-22"
                y="96"
                width="44"
                height="185"
                rx="10"
                fill={active ? pale : "transparent"}
                stroke={active ? teal : "none"}
                strokeWidth="2"
              />
              <path d="M-14 120v95a14 14 0 0 0 28 0v-95Z" fill="#f3f9ff" stroke={navy} strokeWidth="1.6" />
              <path d="M-11 156v59a11 11 0 0 0 22 0v-59Z" fill={colors[Math.floor(ph)]} />
              <rect x="-17" y="115" width="34" height="7" rx="3" fill="white" stroke={navy} />
              <path d="M-7 134v74" stroke="white" opacity=".7" strokeWidth="4" strokeLinecap="round" />
              <Caption x={0} y={269} size={17}>
                {num(ph)}
              </Caption>
              {active && <path d="M-6 103h12l-6 8Z" fill={teal} />}
            </Hit>
          </g>
        );
      })}
      <Caption x={240} y={304} size={14}>
        pH de las muestras con indicador
      </Caption>
    </g>
  );
}

export function Dispenser({ value, change }: Task) {
  return (
    <>
      <rect x="26" y="26" width="184" height="265" rx="18" fill="#eef5f8" />
      <Hit label="Dosificar 20 mL" disabled={value === 200} action={() => change(value + 20)}>
        <rect x="30" y="30" width="176" height="255" fill="transparent" />
        <path d="M96 99V55h106l19 12" stroke={navy} strokeWidth="13" fill="none" strokeLinejoin="round" />
        <rect x="61" y="39" width="71" height="23" rx="8" fill={teal} />
        <path
          d="M81 91h34v20q47 8 47 44v82q0 12-12 12H60q-12 0-12-12v-82q0-36 33-44Z"
          fill="#87d4c7"
          stroke={navy}
          strokeWidth="2"
        />
        <rect x="72" y="82" width="52" height="22" rx="4" fill={navy} />
        <rect x="54" y="148" width="102" height="78" rx="5" fill="#fffdf3" />
        <Caption x={105} y={174}>
          Concentrado
        </Caption>
        <Caption x={105} y={205} size={20} color={teal}>
          20 mL/L
        </Caption>
        <Caption x={118} y={275} color={teal} size={17}>
          Pulsar · 20 mL
        </Caption>
      </Hit>
      <path d="M221 78q-14 19 0 20 14-1 0-20" fill={teal} />
      <Caption x={344} y={48} size={21}>
        {value} mL
      </Caption>
      <Caption x={344} y={72}>
        para 5 L de agua
      </Caption>
      <path d="M239 104h146v128q0 8-8 8H269q-8 0-8-8V123Z" fill="#edf8fb" stroke={navy} strokeWidth="2" />
      <rect x="264" y={236 - value * 0.57} width="118" height={value * 0.57} fill="#69cdbc" rx="3" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} transform={`translate(385 ${236 - i * 11.4})`}>
          <path d={i % 2 ? "M-14 0H0" : "M-28 0H0"} stroke={navy} strokeWidth="1.5" />
          {i % 2 === 0 && (
            <Caption x={28} y={4} size={13}>
              {20 * i}
            </Caption>
          )}
        </g>
      ))}
      <Hit label="Retirar 20 mL" disabled={!value} action={() => change(value - 20)}>
        <rect x="253" y="256" width="163" height="35" rx="12" fill="#fbe8de" stroke={rust} />
        <Caption x={334} y={279} color={rust}>
          Retirar 20 mL
        </Caption>
      </Hit>
    </>
  );
}

export function Vehicle({ train = false }: { train?: boolean }) {
  return (
    <g stroke={navy} strokeWidth="1.8" strokeLinejoin="round">
      <path
        d={train ? "M-36 8V-14Q-36-18-32-18H11Q24-18 37 4V9H-36Z" : "M-34 9V-3L-23-6-12-18H11L23-6 34-1V9Z"}
        fill={train ? "#e1f3fa" : "#efac52"}
      />
      <path
        d={train ? "M-30-13h12v10h-12ZM-13-13h12v10h-12ZM6-13h10L26-3H6Z" : "M-18-6l8-9h7v9ZM2-15h8l8 9H2Z"}
        fill={navy}
      />
      {train && <path d="M-35 3H34" stroke={teal} strokeWidth="4" />}
      {[-21, 21].map((x) => (
        <circle key={x} cx={x} cy="10" r="5" fill="#cedce5" strokeWidth="3" />
      ))}
    </g>
  );
}

export function Railway({ value, change, car, train }: Task & { car: number; train: number }) {
  const stops = Array.from({ length: 13 }, (_, i) => [
    i < 5 ? 53 + i * 92 : i < 9 ? 421 - (i - 5) * 122 : 55 + (i - 9) * 122,
    i < 5 ? 42 : i < 9 ? 103 : 164,
  ]);
  const track = stops.map(([x, y]) => x + "," + y).join(" ");
  return (
    <>
      <rect x="12" y="5" width="456" height="194" rx="14" fill="#edf5e6" />
      <path d="M142 5Q272 69 218 109T309 199" fill="none" stroke="#bddfea" strokeWidth="23" />
      <polyline points={track} fill="none" stroke="#98abb4" strokeWidth="5" strokeLinejoin="round" />
      <polyline
        points={track
          .split(" ")
          .slice(0, 1 + value / 50)
          .join(" ")}
        fill="none"
        stroke={teal}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <Caption x={53} y={25} size={13}>
        Salida
      </Caption>
      <circle cx={53} cy={42} r="7" fill={navy} />
      {stops.slice(1).map(([x, y], i) => {
        const km = (i + 1) * 50,
          chosen = value === km;
        return (
          <g key={km} transform={`translate(${x} ${y})`}>
            <Hit label={`Destino a ${km} km`} pressed={chosen} action={() => change(km)}>
              <rect x="-35" y="-19" width="70" height="48" rx="9" fill="transparent" />
              <circle r={chosen ? 12 : 8} fill={chosen ? teal : "white"} stroke={navy} strokeWidth="2" />
              {chosen && <path d="M-6 0l4 4 8-9" fill="none" stroke="white" strokeWidth="2" />}
              <Caption x={km === 200 ? -30 : km === 400 ? 30 : 0} y={26} size={14}>
                {km} km
              </Caption>
            </Hit>
          </g>
        );
      })}
      <g transform="translate(59 234)">
        <Vehicle />
      </g>
      <g transform="translate(59 286)">
        <Vehicle train />
      </g>
      <Caption x={168} y={240} size={18}>
        {num(car)} kg
      </Caption>
      <Caption x={168} y={291} size={18}>
        {num(train)} kg
      </Caption>
      <rect x="244" y="212" width="218" height="92" rx="15" fill={pale} />
      <Caption x={353} y={239}>
        CO₂ evitado en {value} km
      </Caption>
      <Caption x={353} y={280} size={26} color={teal}>
        {num(car - train)} kg
      </Caption>
    </>
  );
}

function Molecule({ color }: { color: string }) {
  return (
    <g stroke="white" strokeWidth="1.2">
      {[-12, 0, 12].map((x) => (
        <circle key={x} cx={x} r={x ? 7 : 8} fill={x ? color : navy} />
      ))}
    </g>
  );
}

export function Air({
  value,
  mask,
  toggle,
  percent,
}: {
  value: number;
  mask: number;
  toggle: (i: number) => void;
  percent: string;
}) {
  return (
    <>
      <Caption x={240} y={28} size={16}>
        Cada grupo representa 20 ppm de CO₂
      </Caption>
      <rect x="15" y="46" width="450" height="196" rx="18" fill="#ecf4fa" stroke="#99b8cd" />
      <Caption x={111} y={69}>
        Referencia · 280 ppm
      </Caption>
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`translate(${54 + (i % 7) * 62} ${91 + Math.floor(i / 7) * 32})`}>
          <Molecule color="#4383ae" />
        </g>
      ))}
      <path d="M30 144H450" stroke="#99b8cd" strokeDasharray="5 4" />
      <Caption x={111} y={164} color={rust}>
        Aumento · {value - 280} ppm
      </Caption>
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`translate(${54 + (i % 7) * 62} ${186 + Math.floor(i / 7) * 34})`}>
          <Hit
            label={(mask & (1 << i)) !== 0 ? `Quitar grupo ${i + 1}` : `Añadir grupo ${i + 1}`}
            action={() => toggle(i)}
          >
            <rect
              x="-28"
              y="-15"
              width="56"
              height="30"
              rx="10"
              stroke={(mask & (1 << i)) !== 0 ? rust : "#7a96aa"}
              fill={(mask & (1 << i)) !== 0 ? "#fff0e8" : "white"}
            />
            {(mask & (1 << i)) !== 0 ? (
              <Molecule color="#d55c37" />
            ) : (
              <path d="M-7 0H7M0-7V7" stroke={navy} strokeWidth="2" />
            )}
          </Hit>
        </g>
      ))}
      <Caption x={128} y={285} size={21}>
        {value} ppm
      </Caption>
      <Caption x={340} y={285} size={19} color={rust}>
        Aumento {percent} %
      </Caption>
    </>
  );
}

export function Paper({
  mask,
  toggle,
  kg,
  pct,
}: {
  mask: number;
  toggle: (i: number) => void;
  kg: number;
  pct: number;
}) {
  return (
    <>
      <Caption x={152} y={33} size={17}>
        20 paquetes de 3,5 kg
      </Caption>
      {Array.from({ length: 20 }, (_, i) => {
        const selected = !!(mask & (1 << i));
        return (
          <g key={i} transform={`translate(${42 + (i % 5) * 56} ${82 + Math.floor(i / 5) * 56})`}>
            <Hit label={`Paquete ${i + 1}`} pressed={selected} action={() => toggle(i)}>
              <rect
                x="-25"
                y="-25"
                width="50"
                height="50"
                rx="8"
                fill={selected ? "#daebff" : "#f5f0e2"}
                stroke={selected ? "#2d65aa" : "#c1bba8"}
              />
              <path d="M-16-12h32v29h-32ZM-16-17h32v29h-32Z" fill="white" stroke={navy} />
              <path d="M-11-10h22m-22 6h22m-22 6h22" stroke="#8ba5b6" strokeWidth="2" />
              <path d="M0-17V17" stroke={selected ? "#2d65aa" : "#ba9154"} strokeWidth="5" />
              {selected && (
                <>
                  <circle cx="11" cy="10" r="11" fill="#24569a" />
                  <path d="M5 10l4 4 8-9" fill="none" stroke="white" strokeWidth="2.5" />
                </>
              )}
            </Hit>
          </g>
        );
      })}
      <Caption x={152} y={296}>
        Total · 70 kg
      </Caption>
      <g transform="translate(385 129)">
        <path d="M-56-43H56L46 58H-46Z" fill="#3676bb" stroke={navy} strokeWidth="2" />
        <rect x="-64" y="-57" width="128" height="17" rx="5" fill="#215397" />
        <rect x="-40" y="-52" width="80" height="6" rx="3" fill={navy} />
        <Caption x={0} y={1} size={19} color="white">
          Papel
        </Caption>
        <Caption x={0} y={29} size={17} color="white">
          {pct / 5} de 20
        </Caption>
        {[-35, 35].map((x) => (
          <circle key={x} cx={x} cy="62" r="9" fill={navy} />
        ))}
      </g>
      <Caption x={385} y={242} size={22}>
        {num(kg)} kg
      </Caption>
      <Caption x={385} y={282} size={25} color="#24569a">
        {pct} %
      </Caption>
    </>
  );
}

export function Valley({ late = false }: { late?: boolean }) {
  return (
    <g transform={`translate(${late ? 250 : 24} 26)`}>
      <rect width="206" height="222" rx="14" fill="#dbf2ff" stroke="#92bbce" />
      <Caption x={103} y={28} size={16}>
        {late ? "Tras el retroceso" : "Glaciar inicial"}
      </Caption>
      <circle cx="163" cy="65" r="18" fill="#ffcf70" />
      <path d="M1 137L51 75 78 100 110 52 147 106 174 85 205 125V202H1Z" fill="#748ca2" />
      <path d="M78 100L110 52 147 106 116 84 103 96 98 86Z" fill="white" />
      <path d="M110 52L147 106 174 85 122 163 100 105Z" fill="#546d85" />
      <path d="M1 117L84 173 205 116V205H1Z" fill="#709e87" />
      <path d="M1 154L98 186 205 146V217H1Z" fill="#478675" />
      <path d="M108 101Q81 122 107 151T65 202L153 218Q178 179 134 153L119 105Z" fill="#8ad4eb" />
      <path
        d={
          late
            ? "M88 94L112 78 132 107 119 133 92 126Z"
            : "M88 94L112 78 132 107 119 133Q175 167 140 195L62 188Q119 171 91 142L84 124Z"
        }
        fill="#faffff"
        stroke="#89cfe7"
        strokeWidth="2"
      />
      <path d="M93 107l13 8 14-9M101 118l11 6" fill="none" stroke="#a2ddee" strokeWidth="3" />
      <path d="M1 197Q47 185 102 201T205 190V218H1Z" fill="#479ec2" />
      <path d="M20 205H65M124 213H180" stroke="#bce9ff" strokeWidth="2" />
      {late && <path d="M50 187L162 197" stroke={rust} strokeWidth="3" strokeDasharray="5 4" />}
    </g>
  );
}

export function Material({ index }: { index: number }) {
  return (
    <g stroke={navy} strokeWidth="1.6" fill="none" strokeLinejoin="round">
      {index === 0 && (
        <>
          <rect x="-8" y="-12" width="16" height="24" rx="3" fill="#ffda77" />
          <path d="M-8-7H8M-8 7H8M-2-10h4" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M-11-9H5L11-3V12H-11Z" fill="#d0e9ff" />
          <path d="M5-9v6h6M-7 1H7M-7 5H3" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M-3-13H3v8l4 5v12H-7V0l4-5Z" fill="#8bcfa0" />
          <path d="M-7 2H7V8H-7Z" fill="white" />
        </>
      )}
      {index === 3 && (
        <>
          <path d="M-9 10Q-16-9 11-11Q13 13-9 10Z" fill="#b9d88a" />
          <path d="M-12 13L5-5" />
        </>
      )}
    </g>
  );
}

export function Reuse({ index }: { index: number }) {
  return (
    <g stroke={navy} strokeWidth="2" strokeLinejoin="round" fill="none">
      {index === 0 && (
        <>
          <path d="M-23-15H23L26 25H-26Z" fill="#ffe1a1" />
          <path d="M-10-12v-6a10 10 0 0 1 20 0v6" />
          <g transform="scale(1.35) translate(0 4)">
            <Material index={3} />
          </g>
        </>
      )}
      {index === 1 && (
        <>
          <path d="M-12 8L-19-27H-12L-4 7M5 6L11-26H18L12 8" fill="#f49b5b" />
          <rect x="-19" y="-6" width="38" height="34" rx="7" fill="#9adfd9" />
          <rect x="-21" y="-9" width="42" height="6" rx="2" fill={teal} />
        </>
      )}
      {index === 2 &&
        [0, 120, 240].map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M-19-4L-6-27H6L18-7 24-11 21 5 5 2 10-2 0-19-10-1Z"
            fill={teal}
            stroke="none"
          />
        ))}
    </g>
  );
}

export const countSelected = (mask: number) => mask.toString(2).split("1").length - 1;

// Los progresos antiguos guardan solo el total. Reconstruimos las primeras casillas.
export function restoreMask(mask: unknown, count: number, slots: number) {
  return typeof mask === "number" &&
    Number.isInteger(mask) &&
    mask >= 0 &&
    mask < 2 ** slots &&
    countSelected(mask) === count
    ? mask
    : 2 ** count - 1;
}

export function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={24} rx={22} ry={4} fill="#b5d4bd" />
      <path d="M-5 23V-1H5V23Z" fill="#946449" stroke={navy} />
      <path
        d="M-8 9C-29 10-28-14-15-16C-11-34 11-35 15-15C33-9 24 12 9 9Q0 15-8 9"
        fill="#73b577"
        stroke={navy}
        strokeWidth="1.5"
      />
      <path d="M0 17V-14M0 5L-11-6M0 1L11-9" stroke={navy} strokeWidth="2" />
    </g>
  );
}
