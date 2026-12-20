import { C } from "../kit";
import { Dibujo, Pieza, type Figura } from "./instrumentos";

export function PilaPetaca(props: Figura) {
  return <Dibujo {...props}>
    <path d="M15 20V4H23V20M42 20V11H50V20" fill="#efb34d" />
    <rect x={9} y={17} width={46} height={44} rx={4} fill="#345677" />
    <path d="M10 26H54V45H10Z" fill="#f3b551" />
    <path d="M15 35H25M20 30V40M40 35H49" strokeWidth={3} />
  </Dibujo>;
}

export function BombillaLed(props: Figura) {
  return <Dibujo {...props}>
    <path d="M22 44Q21 39 15 32C2 14 19 3 32 3S62 14 49 32Q43 39 42 44Z" fill="#ffeb9a" />
    <path d="M15 32H49L42 46H22Z" fill="#fffdf3" />
    <path d="M23 46H41V57L36 62H28L23 57Z" fill="#a5bbd0" />
    <path d="M24 52L40 50M24 57L40 55" />
    <path d="M18 22Q18 14 27 11" fill="none" stroke="white" strokeWidth={4} />
  </Dibujo>;
}

export function Hucha(props: Figura) {
  return <Dibujo {...props}>
    <circle cx={29} cy={10} r={8} fill="#ffc956" />
    <path d="M9 33Q17 14 42 24L52 17L51 31L61 35V46L51 48L48 60H40L38 54H25L22 60H14L13 51Q5 43 9 33Z" fill="#f4a19a" />
    <path d="M20 28H34M8 36Q-1 35 5 29M55 38V42" fill="none" />
    <circle cx={45} cy={34} r={2} fill={C.ink} />
  </Dibujo>;
}

const bands = ["#88432b","#c03336","#ef8128","#f4cd3b","#21875b","#2458ae"];

export function bandas(ohms:number) {
  return [bands[ohms/10-1],"#161d25","#161d25","#be902f"];
}

export function Bandeja({value, choose}: {value:number; choose:(ohms:number)=>void}) {
  return <g>
    {bands.map((_,i)=>{
      const ohms = (i+1)*10;
      const selected = ohms===value;
      return <Pieza key={ohms} label={`Colocar resistencia de ${ohms} Ω`} pressed={selected} onPress={()=>choose(ohms)}>
        <g transform={`translate(${12+i*77} 264)`}>
          <rect width={71} height={52} rx={9} fill={selected ? "#e1edff" : "#fcfaf4"}
            stroke={selected ? C.curve : "#becbd6"} strokeWidth={selected ? 2 : 1} />
          <path d="M4 17H67" stroke="#64788b" strokeWidth={2} />
          <rect x={13} y={9} width={45} height={16} rx={6} fill="#f7dcac" stroke={C.ink} />
          {bandas(ohms).map((fill,k)=>
            <rect key={k} x={[20,28,36,48][k]} y={10} width={4} height={14} fill={fill} />)}
          <text x={35} y={43} textAnchor="middle" fill={C.ink} fontWeight={700} fontSize={15}>{ohms} Ω</text>
        </g>
      </Pieza>;
    })}
  </g>;
}
