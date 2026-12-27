import { C } from "../kit";
import { Dibujo, type Figura } from "./instrumentos";

export function Vagoneta({x,y,angle=0,color=C.secant}: {x:number;y:number;angle?:number;color?:string}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`} pointerEvents="none"
    stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round">
    <path d="M-19 -22H19L15 -7H-15Z" fill={color} />
    <path d="M-16 -19H16" stroke="white" opacity={0.65} />
    <path d="M-7 -16V-10M0 -16V-10M7 -16V-10" strokeOpacity={0.45} />
    {[-11,11].map(cx=><circle key={cx} cx={cx} cy={-4} r={3.5} fill="#b6cbd9" />)}
  </g>;
}

export function CubitoHielo(props: Figura) {
  return <Dibujo {...props}>
    <path d="M5 18L41 6L58 17L22 30Z" fill="#e1faff" />
    <path d="M5 18L22 30V59L5 46Z" fill="#74c0eb" />
    <path d="M22 30L58 17V46L22 59Z" fill="#a2e3f7" />
    <path d="M28 34L43 29M28 40L35 38M10 28V37" fill="none" stroke="white" strokeWidth="3" />
  </Dibujo>;
}

export function TazaCafe(props: Figura) {
  return <Dibujo {...props}>
    <path d="M46 26Q62 20 60 34T44 46" fill="none" strokeWidth="5" />
    <path d="M6 22L10 50Q26 64 44 50L48 22Z" fill="#f79564" />
    <ellipse cx="27" cy="22" rx="21" ry="6" fill="#814c38" />
    <path d="M14 33L16 45" stroke="#ffd3ad" strokeWidth="4" />
    <path d="M20 14Q23 11 20 8T21 2M32 13Q36 9 32 6T32 1" stroke="#628da5" fill="none" />
  </Dibujo>;
}

export function Casa(props: Figura) {
  return <Dibujo {...props}>
    <path d="M9 29L32 10L55 29V57H9Z" fill="#ffe5ae" />
    <path d="M43 18V7H51V25M3 28L32 4L61 28L56 33L32 13L8 33Z" fill="#e7805f" />
    <path d="M17 57V34H30V57" fill="#ae7350" />
    <path d="M37 33H49V46H37Z" fill="#a4d8ee" />
    <path d="M43 33V46M37 39H49M5 57H59" />
  </Dibujo>;
}
