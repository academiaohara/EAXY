import { C } from "../kit";
import { Dibujo, type Figura } from "./instrumentos";

export function TrenPerfil({ x, y, w, h = w/2 }: Figura) {
  return <svg x={x-w/2} y={y-h/2} width={w} height={h} viewBox="0 0 120 48" pointerEvents="none" aria-hidden="true"
    stroke={C.ink} strokeWidth={2} strokeLinejoin="round">
    <path d="M1 43H119M52 27H65M71 10L78 3H63" fill="none" />
    {[14,44,74,100].map(cx => <circle key={cx} cx={cx} cy={37} r={5} fill="#60788c" />)}
    <rect x={3} y={10} width={52} height={26} rx={5} fill="#dbeaf3" />
    <path d="M61 36V10H91Q100 10 114 26Q124 36 109 36Z" fill="#dbeaf3" />
    <path d="M4 29H54M62 29H115" stroke="#e66d3f" strokeWidth={5} />
    {[9,24,39,66,81].map(x => <rect key={x} x={x} y={15} width={10} height={8} rx={2} fill="#457494" strokeWidth={1} />)}
    <path d="M96 14L101 23H111L103 15Z" fill="#284763" />
  </svg>;
}

export function CajaTaller(props: Figura) {
  return <Dibujo {...props}>
    <path d="M4 17L46 8L60 16L18 26Z" fill="#fbe0ad" />
    <path d="M4 17L18 26V58L4 48Z" fill="#b88049" />
    <path d="M18 26L60 16V49L18 58Z" fill="#edb86f" />
    <path d="M26 30L53 44M26 50L53 25" stroke="#99643e" strokeWidth={4} />
  </Dibujo>;
}

export function Dinamometro(props: Figura) {
  return <Dibujo {...props}>
    <circle cx={32} cy={6} r={4} fill="none" />
    <rect x={21} y={10} width={22} height={41} rx={4} fill="#d8effa" />
    <path d="M32 10L26 14L38 19L26 24L38 29L32 32V55Q23 64 36 61L38 58" fill="none" />
    <path d="M23 33H41" stroke="#db5436" strokeWidth={4} />
    <path d="M23 39H28M23 45H28" />
  </Dibujo>;
}

export function Piedra(props: Figura) {
  return <Dibujo {...props}>
    <path d="M3 42L11 21L31 7L52 15L61 40L42 56L17 54Z" fill="#9aabbb" strokeWidth={3} />
    <path d="M11 21L33 27L52 15M33 27L42 56" fill="none" />
    <path d="M12 21L31 9L50 15L33 25Z" fill="#ccd8df" stroke="none" />
  </Dibujo>;
}

// Las coordenadas temporales de los controles hacen que el tiempo sea lineal.
// Las ordenadas producen u² al acelerar y 2u − u² al frenar.
const begin = (el: SVGElement | null) => { (el as SVGAnimateElement | null)?.beginElement?.(); };
export function Trayecto({ from, to, seconds, reaction }: {
  from: number; to: number; seconds: number; reaction?: { x: number; seconds: number };
}) {
  const positions = reaction ? [from, reaction.x, to] : [from, to];
  return <animateTransform ref={begin} attributeName="transform" type="translate"
    values={positions.map(x => x+" 0").join(";")} begin="indefinite" dur={seconds+"s"} fill="freeze"
    calcMode="spline" keyTimes={reaction ? `0;${reaction.seconds/seconds};1` : "0;1"}
    keySplines={reaction ? "0 0 1 1;0.333333 0.666667 0.666667 1" : "0.333333 0 0.666667 0.333333"} />;
}
