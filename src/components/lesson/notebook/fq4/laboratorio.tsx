import type { ReactNode } from "react";
const ink = "#213d54",
  blue = "#317cb6",
  green = "#097569",
  gold = "#ffc55d",
  red = "#c54836";

type Props = { x: number; y: number; w: number; h: number; rotate?: number };
function Icon({ x, y, w, h, rotate = 0, children }: Props & { children: ReactNode }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${w / 48} ${h / 48})`}
      stroke={ink}
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
      pointerEvents="none"
    >
      {children}
    </g>
  );
}
export function Weight(p: Props) {
  return (
    <Icon {...p}>
      <circle cy="-13" r="8" fill="#cf9540" />
      <circle cy="-13" r="4" fill="white" />
      <path d="M-12-8H12L21 20H-21Z" fill={gold} />
      <path d="M-10-4L-15 14" stroke="#fff0b0" strokeWidth="4" />
      <path d="M-20 16H20M8-7L14 15" stroke="#b87725" />
    </Icon>
  );
}
export function Watch(p: Props) {
  return (
    <Icon {...p}>
      <path d="M0-12V-22M-4-22H4M12-10L17-16" strokeWidth="4" />
      <circle cy="3" r="19" fill="#8cbcd7" />
      <circle cy="3" r="15" fill="white" />
      <path d="M0-11V3L9-6" fill="#ffe1ce" stroke={red} strokeWidth="2" />
      <circle cy="3" r="2" fill={ink} />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} transform={`rotate(${a} 0 3)`} d="M-14 3h3" />
      ))}
    </Icon>
  );
}
export function Compass(p: Props) {
  return (
    <Icon {...p}>
      <circle r="21" fill="#d9ecf4" />
      <circle r="17" fill="white" />
      <path d="M0-17V-13M0 17V13M17 0H13M-17 0H-13" />
      <path d="M-4-4L11-11 4 4Z" fill={red} />
      <path d="M-4-4L-11 11 4 4Z" fill={ink} />
    </Icon>
  );
}
export function Car(p: Props) {
  return (
    <Icon {...p}>
      <path d="M-22 11V-3L-16-5-10-18H5L13-5 22-1V11Z" fill={blue} />
      <path d="M-13-5L-9-15H-4V-5ZM-1-15H4L10-5H-1Z" fill="#e1f4ff" />
      <path d="M17 3H21" stroke={gold} strokeWidth="4" />
      {[-13, 13].map((x) => (
        <ellipse key={x} cx={x} cy="11" rx="4" ry="7" strokeWidth="3" fill="white" />
      ))}
    </Icon>
  );
}
export function Ruler(p: Props) {
  return (
    <Icon {...p}>
      <g transform="rotate(-37)">
        <rect x="-21" y="-10" width="42" height="21" rx="2" fill={gold} />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${i * 3.6 - 18} -10v${i % 5 ? 6 : 11}`} />
        ))}
      </g>
    </Icon>
  );
}
export function Spring(p: Props) {
  return (
    <Icon {...p}>
      <path d="M-20-22H20M0-22v4L-12-15 12-11-12-7 12-3-12 1 0 4V9" strokeWidth="2.2" />
      <path d="M-10 9H10L14 22H-14Z" fill={gold} />
    </Icon>
  );
}
export function Scales(p: Props) {
  return (
    <Icon {...p}>
      <path d="M-12 19H12M0 18V-17M-16-13H16" strokeWidth="3" />
      <circle cy="-13" r="3" fill={gold} />
      {[-15, 15].map((x) => (
        <g key={x} transform={`translate(${x} -13)`}>
          <path d="M-8 17L0 0 8 17" />
          <path d="M-9 17H9Q0 30-9 17" fill={gold} />
        </g>
      ))}
    </Icon>
  );
}
export function Magnet(p: Props) {
  return (
    <Icon {...p}>
      <path d="M-19-19H-7V2a7 7 0 0 0 14 0V-19H19V2a19 19 0 0 1-38 0Z" fill={red} />
      <path d="M-19-19H-7V-7H-19ZM7-19H19V-7H7Z" fill="#d3e2ea" />
    </Icon>
  );
}
export function Atom(p: Props) {
  return (
    <Icon {...p}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <ellipse rx="21" ry="8" stroke={blue} />
          <circle cx="21" r="2.5" fill={blue} />
        </g>
      ))}
      <circle r="5" fill={red} />
    </Icon>
  );
}
export function Lobes(p: Props) {
  return (
    <Icon {...p}>
      <circle cx="-13" r="9" fill="#70c8bb" />
      {[0, 180].map((a) => (
        <path key={a} transform={`rotate(${a} 12 0)`} d="M12 0C-2-26 26-26 12 0" fill={a ? gold : "#87baef"} />
      ))}
    </Icon>
  );
}
export function Balloon(p: Props) {
  return (
    <Icon {...p}>
      <path d="M0 6Q9 12 0 22" />
      <ellipse cy="-7" rx="15" ry="16" fill="#aa94dc" />
      <path d="M-9-9Q-9-16-3-16" stroke="white" strokeWidth="3" />
    </Icon>
  );
}
export function Salt(p: Props) {
  return (
    <Icon {...p}>
      {[-10, 9].map((x) => (
        <g key={x} transform={`translate(${x} ${x / 2})`}>
          <path d="M-11-6L0-12 11-6V7L0 13-11 7Z" fill="#d4e8f4" />
          <path d="M-11-6L0 0 11-6M0 0V13" />
        </g>
      ))}
    </Icon>
  );
}

export function Control({
  label,
  act,
  disabled,
  children,
}: {
  label: string;
  act: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <g
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      style={{ cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1 }}
      onClick={disabled ? undefined : act}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          e.stopPropagation();
          act();
        }
      }}
    >
      {children}
    </g>
  );
}

export function Balance({
  adj2,
  loaded,
  update,
}: {
  adj2: number;
  loaded: boolean;
  update: (adj2: number, loaded: boolean) => void;
}) {
  const format = (v: number) => v.toFixed(1).replace(".", ",").replace("-", "−");
  const offset = 2 + adj2 / 2;
  return (
    <g fill={ink} textAnchor="middle" fontSize="15" fontWeight="600">
      <path d="M16 254H464" stroke="#90a5b1" strokeWidth="2" />
      <rect x="73" y="221" width="214" height="32" rx="6" fill={ink} />
      <path d="M168 101H192V146H168Z" fill="#90a5b1" stroke={ink} />
      <path d="M70 101H290L276 117H84Z" fill="#cedde4" stroke={ink} strokeWidth="2" />
      <path d="M68 137H292L315 242H45Z" fill="#dce8ee" stroke={ink} strokeWidth="2" />
      <rect x="79" y="153" width="132" height="66" rx="7" fill="#173c45" />
      <text x="145" y="177" fill="#bdeee3" fontSize="12">
        {loaded ? "CON PATRÓN" : "EN VACÍO"}
      </text>
      <text x="145" y="205" fontFamily="monospace" fontSize="24" fill="#f3ffda">
        {format((loaded ? 50 : 0) + offset)} g
      </text>
      <text x="254" y="159" fontSize="12">
        CERO
      </text>
      <circle cx="254" cy="193" r="26" fill={ink} />
      <path
        d="M254 173V185"
        transform={`rotate(${adj2 * 16} 254 193)`}
        stroke={gold}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {[-1, 1].map((d) => (
        <Control
          key={d}
          label={d < 0 ? "Bajar el cero medio gramo" : "Subir el cero medio gramo"}
          act={() => update(adj2 + d, loaded)}
          disabled={adj2 * d >= 8}
        >
          <rect x={254 + d * 21 - 19} y="172" width="38" height="43" rx="8" fill="transparent" />
          <text x={254 + d * 19} y="200" fontSize="20" fill="white" stroke={ink} strokeWidth="2" paintOrder="stroke">
            {d < 0 ? "−" : "+"}
          </text>
        </Control>
      ))}
      <text x="180" y="286" fontSize="17">
        Ajuste del cero · {adj2 > 0 ? "+" : ""}
        {format(adj2 / 2)} g
      </text>
      <rect x="333" y="35" width="127" height="115" rx="14" fill="#e2f4ee" />
      <text x="396" y="63">
        Referencia
      </text>
      <text x="396" y="99" fontSize="23" fill={green}>
        {loaded ? "50,0" : "0,0"} g
      </text>
      <text x="396" y="130" fontSize="13">
        Error · {format(Math.abs(offset))} g
      </text>
      <rect x={loaded ? 126 : 351} y={loaded ? 9 : 163} width="100" height="92" rx="9" fill="transparent" style={{ cursor: "pointer" }} onClick={() => update(adj2, !loaded)} />
      <Weight x={loaded ? 180 : 397} y={loaded ? 62 : 213} w={84} h={92} />
      <Control label={loaded ? "Retirar pesa patrón" : "Colocar pesa patrón"} act={() => update(adj2, !loaded)}>
        <rect x="330" y="265" width="134" height="34" rx="10" fill={green} />
        <text x="397" y="287" fill="white">
          {loaded ? "Retirar pesa" : "Colocar pesa"}
        </text>
      </Control>
    </g>
  );
}
