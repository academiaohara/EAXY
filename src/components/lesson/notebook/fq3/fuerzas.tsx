import { C } from "../kit";
import { Dibujo, type Figura } from "./instrumentos";

export function Pesa(props: Figura) {
  return <Dibujo {...props}>
    <circle cx="32" cy="14" r="11" fill="#edb855" />
    <circle cx="32" cy="14" r="5" fill="#fffdf8" />
    <path d="M17 22H47L59 55Q59 60 54 60H10Q5 60 5 55Z" fill="#efb44b" />
    <path d="M42 24L52 57H43L36 24Z" fill="#ce842c" stroke="none" />
    <path d="M21 29L15 48" stroke="#ffe2a4" strokeWidth="5" />
  </Dibujo>;
}

function Equipo({x,y,w,h=w/2,children}: Figura & {children: React.ReactNode}) {
  return <svg x={x-w/2} y={y-h/2} width={w} height={h} viewBox="0 0 120 54" pointerEvents="none"
    aria-hidden="true" fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
    {children}
  </svg>;
}

export function RaquetaNieve(props: Figura) {
  return <Equipo {...props}>
    <path d="M5 42Q22 34 44 34H97Q108 34 116 21Q116 43 94 44H5Z" fill="#ffb751" />
    <path d="M38 5H65L70 20L88 26Q93 27 91 33H37Z" fill="#447999" />
    <path d="M39 12H66M40 23L66 13L75 32M37 33H93" stroke="#193956" strokeWidth={4} />
    <path d="M48 17L61 29M60 17L48 29" stroke="#ecf7ff" />
  </Equipo>;
}

export function Trineo(props: Figura) {
  return <Equipo {...props}>
    <path d="M16 33V47M81 33V47M16 47L81 33M81 47L16 33" strokeWidth={4} />
    <path d="M3 48H98Q116 48 116 29" stroke="#265b7f" strokeWidth={5} />
    <rect x={6} y={26} width={94} height={8} rx={3} fill="#d89152" />
    <rect x={21} y={4} width={51} height={22} rx={4} fill="#ffb855" />
    <path d="M31 4V26M61 4V26" stroke="#a75433" strokeWidth={5} />
    <path d="M99 30L116 23" />
  </Equipo>;
}

export function Patinador({x,y,color,flip}: {x:number;y:number;color:string;flip:boolean}) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}
    fill="none" stroke={C.ink} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} pointerEvents="none">
    <path d="M-7 6L-19 25L-29 44M-2 6L17 24L10 44" strokeWidth={12} stroke="#354d69" />
    {[-29,10].map(dx => <g key={dx} transform={`translate(${dx} 43)`}>
      <path d="M-6 -4H5L14 3V7H-6Z" fill="#fffdf6" />
      <circle cx="-2" cy="11" r="3" fill="#869eb2" /><circle cx="10" cy="11" r="3" fill="#869eb2" />
    </g>)}
    <path d="M-15 7L-3 -38Q3 -50 20 -39L6 10Z" fill={color} />
    <path d="M8 -42L12 -53L21 -49L18 -38" fill="#df9767" />
    <path d="M10 -58Q9 -74 26 -68L32 -55L29 -54Q28 -39 13 -48Z" fill="#f3b881" />
    <circle cx="25" cy="-57" r="1" fill={C.ink} />
    <path d="M6 -57Q4 -76 19 -76Q32 -76 34 -63L16 -61L14 -55Z" fill={color} />
    <path d="M12 -34L34 -24L61 -32" strokeWidth="13" />
    <path d="M12 -34L34 -24L61 -32" stroke={color} strokeWidth="10" />
    <path d="M60 -37L65 -37L67 -44Q71 -46 70 -39V-29L61 -27Z" fill="#f3b881" />
  </g>;
}
