import { C } from "../kit";
import { Dibujo, type Figura } from "./instrumentos";

export function EmbudoFiltro(props: Figura) {
  return <Dibujo {...props}>
    <path d="M4 8H60L36 36V49H28V36Z" fill="#c6e8f4" />
    <path d="M10 8L32 32L54 8Z" fill="#fffdf3" />
    <path d="M18 16Q25 12 33 16T46 16L32 30Z" fill="#eab970" stroke="none" />
    <path d="M32 52Q23 62 32 62T32 52" fill="#58b9e8" stroke={C.curve} />
  </Dibujo>;
}

export function ImanHerradura(props: Figura) {
  return <Dibujo {...props}>
    <path d="M7 56V30a25 25 0 0 1 50 0V56H42V30a10 10 0 0 0-20 0V56Z" fill="#ec6851" />
    {[7,42].map(x => <rect key={x} x={x} y={43} width={15} height={13} fill="#b9d1df" />)}
    <path d="M13 29Q15 14 29 11" fill="none" stroke="#ffb394" strokeWidth={4} />
  </Dibujo>;
}

export function Bicicleta({x,y,w,h=w*0.75,rotate=0,opacity}: Figura & {rotate?: number}) {
  return <g transform={`rotate(${rotate} ${x} ${y})`} pointerEvents="none" opacity={opacity}>
    <svg x={x-w/2} y={y-h/2} width={w} height={h} viewBox="0 0 100 75" aria-hidden="true"
      stroke={C.ink} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[20,80].map(cx => <g key={cx}>
        <circle cx={cx} cy={55} r={17} fill="#f3faff" strokeWidth={4} />
        <path d={`M${cx} 40v30m-15-15h30m-25-10 20 20m-20 0 20-20`} stroke="#a4bdcf" strokeWidth={1.5} />
      </g>)}
      <path d="M43 32L20 55H51L43 32H70L51 55M80 55L67 24H76M36 31H45" stroke="#167f86" strokeWidth={4} />
      <path d="M43 29L34 44L49 55" stroke="#566f91" strokeWidth={6} />
      <path d="M42 29L58 41L52 58" strokeWidth={7} />
      <path d="M37 29Q39 15 56 10L63 19L47 33Z" fill="#ff9352" strokeWidth={2} />
      <path d="M57 16L62 25L74 24" stroke="#b86944" strokeWidth={5} />
      <circle cx={66} cy={11} r={8} fill="#eaa578" strokeWidth={2} />
      <path d="M57 11Q57 -3 73 4L77 9Z" fill="#478eda" strokeWidth={2} />
    </svg>
  </g>;
}
