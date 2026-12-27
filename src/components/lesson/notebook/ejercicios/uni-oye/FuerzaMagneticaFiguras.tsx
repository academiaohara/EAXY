/** Figuras de los ejercicios del tema 4: beat 0 = datos; beat k = tras el paso k. */

import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Campo, Conductor, EM, Punta, Vec } from "../../uni-oye/espira";
import { Carga, Ejes, Perp, Traza, arco, proy, type P3 } from "../../uni-oye/tema4-piezas";

type Props = { beat: number };

export function CasosFigura({ beat }: Props) {
  const panel = (n: number, x: number, y: number) => (
    <g key={n}>
      <rect x={x} y={y} width={148} height={142} rx={8} fill={beat >= 5 && n === 3 ? CAL.okTint : "#ffffff"} stroke={CAL.cardBorder} />
      <T x={x + 16} y={y + 24} size={18} bold>{String(n)}</T>
    </g>
  );
  return (
    <Lienzo label="Cinco casos de una carga entrando en un campo magnético">
      {[panel(1, 8, 12), panel(2, 166, 12), panel(3, 324, 12), panel(4, 86, 166), panel(5, 244, 166)]}
      {/* 1: + hacia la derecha; B entrante */}
      <Carga x={46} y={90} />
      <Vec x1={60} y1={90} x2={125} y2={90} color={EM.v} label="v" lx={140} ly={96} />
      <Perp x={80} y={128} sentido="entrante" color={EM.B} label="B" />
      {/* 2: + hacia la izquierda; B arriba */}
      <Carga x={280} y={90} />
      <Vec x1={266} y1={90} x2={200} y2={90} color={EM.v} label="v" lx={188} ly={96} />
      <Vec x1={240} y1={145} x2={240} y2={105} color={EM.B} label="B" lx={260} ly={132} />
      {/* 3: − hacia la izquierda; B saliente */}
      <Carga x={438} y={90} signo={-1} />
      <Vec x1={424} y1={90} x2={358} y2={90} color={EM.v} label="v" lx={344} ly={96} />
      <Perp x={386} y={128} sentido="saliente" color={EM.B} label="B" />
      {beat >= 5 && <Vec x1={438} y1={104} x2={438} y2={148} label="F" lx={456} ly={140} />}
      {/* 4: − hacia arriba; B en diagonal */}
      <Carga x={130} y={274} signo={-1} />
      <Vec x1={130} y1={260} x2={130} y2={200} color={EM.v} label="v" lx={114} ly={214} />
      <Vec x1={160} y1={290} x2={205} y2={245} color={EM.B} label="B" lx={214} ly={240} />
      {/* 5: + hacia la izquierda; B a la derecha */}
      <Carga x={358} y={232} />
      <Vec x1={344} y1={232} x2={280} y2={232} color={EM.v} label="v" lx={266} ly={238} />
      <Vec x1={285} y1={278} x2={355} y2={278} color={EM.B} label="B" lx={372} ly={284} />
    </Lienzo>
  );
}

export function DosFigura({ beat }: Props) {
  return (
    <Lienzo label="Dos trayectorias que salen del mismo punto: una circunferencia grande hacia abajo y una pequeña hacia arriba">
      <Campo x={40} y={15} w={400} h={290} sentido="entrante" paso={56} />
      <Traza d={arco(240, 192, 92, 0, 360)} color={beat >= 3 ? EM.I : CAL.ink} />
      <Traza d={arco(240, 62, 38, 0, 360)} color={beat >= 4 ? EM.B : CAL.ink} />
      <Vec x1={385} y1={100} x2={255} y2={100} color={EM.v} label="v" lx={383} ly={92} />
      <circle cx={240} cy={100} r={6} fill={CAL.ink} />
      {beat >= 3 && (
        <>
          <Punta x={148} y={192} ang={90} />
          <T x={240} y={198} size={19} bold color={EM.I}>protón</T>
        </>
      )}
      {beat >= 4 && (
        <>
          <Punta x={202} y={62} ang={270} color={EM.B} />
          <T x={325} y={77} size={19} bold color={EM.B}>electrón</T>
        </>
      )}
    </Lienzo>
  );
}

export function SemiFigura({ beat }: Props) {
  return (
    <Lienzo label="Partícula negativa que entra por A, describe media circunferencia y sale por C">
      <Campo x={130} y={20} w={320} h={280} sentido="entrante" paso={54} />
      <Carga x={45} y={70} signo={-1} />
      <Vec x1={60} y1={70} x2={122} y2={70} color={EM.v} label="v₀" lx={100} ly={54} />
      <Traza d={`M122,70 H150 ${arco(150, 160, 90, 90, -90).replace("M", "L")} H60`} />
      <Punta x={60} y={250} ang={180} color={CAL.ink} />
      <T x={140} y={55} size={20} bold>A</T>
      <T x={140} y={282} size={20} bold>C</T>
      <line x1={104} y1={70} x2={104} y2={250} stroke={CAL.ink} strokeWidth={1.6} strokeDasharray="6 5" />
      <T x={88} y={168} size={20} bold>d</T>
      {beat >= 1 && <Vec x1={150} y1={72} x2={150} y2={135} label="F" lx={180} ly={117} />}
      {beat >= 2 && (
        <>
          <circle cx={150} cy={160} r={4} fill={CAL.ink} />
          <line x1={150} y1={160} x2={240} y2={160} stroke={CAL.ink} strokeWidth={1.6} />
          <T x={195} y={150} size={19} bold>R = d/2</T>
        </>
      )}
    </Lienzo>
  );
}

export function BarraFigura({ beat }: Props) {
  return (
    <Lienzo label="Barra vertical AB que se mueve hacia la derecha en un campo entrante">
      <Campo x={70} y={30} w={360} h={260} sentido="entrante" paso={52} />
      <rect x={180} y={50} width={30} height={220} rx={8} fill="#c8d1de" stroke={CAL.ink} strokeWidth={1.8} />
      <T x={195} y={38} size={20} bold>A</T>
      <T x={195} y={296} size={20} bold>B</T>
      <Vec x1={218} y1={100} x2={310} y2={100} color={EM.v} label="v" lx={318} ly={90} />
      <Carga x={195} y={170} signo={-1} />
      {beat >= 2 && <Vec x1={195} y1={186} x2={195} y2={252} label="F" lx={225} ly={240} />}
      {beat >= 4 && <Vec x1={130} y1={95} x2={130} y2={225} color={EM.E} label="E" lx={112} ly={192} />}
      <T x={360} y={305} size={17}>v = 20 m/s; B = 0,5 T</T>
    </Lienzo>
  );
}

export function IonesFigura({ beat }: Props) {
  return (
    <Lienzo label="Iones negativos que avanzan según x en un campo eléctrico dirigido hacia abajo">
      {[90, 240, 390].map((x) => (
        <Vec key={x} x1={x} y1={50} x2={x} y2={120} color={EM.E} label="E" lx={x + 18} ly={75} />
      ))}
      <Carga x={130} y={185} signo={-1} />
      <Vec x1={145} y1={185} x2={260} y2={185} color={EM.v} label="v" />
      <Traza d="M290,185 H450" dashed />
      {beat >= 2 && <Vec x1={60} y1={250} x2={60} y2={190} color={CAL.ink} label="v × B" lx={105} ly={256} />}
      {beat >= 4 && <Perp x={240} y={255} sentido="entrante" color={EM.B} label="B" />}
      <Ejes x={400} y={290} />
    </Lienzo>
  );
}

export function PlacasFigura({ beat }: Props) {
  return (
    <Lienzo label="Protón que avanza entre una placa a 200 voltios y otra a 0 voltios separadas 35 milímetros">
      {[60, 260].map((y) => (
        <rect key={y} x={60} y={y - 8} width={340} height={16} rx={3} fill="#c8d1de" stroke={CAL.ink} strokeWidth={1.6} />
      ))}
      <T x={230} y={40} size={19} bold color={EM.I}>200 V</T>
      <T x={230} y={292} size={19} bold color={EM.B}>0 V</T>
      <Carga x={90} y={160} />
      <Vec x1={105} y1={160} x2={210} y2={160} color={EM.v} label="v" />
      <line x1={432} y1={68} x2={432} y2={252} stroke={CAL.ink} strokeWidth={1.6} />
      <path d="M426,80 L432,68 L438,80 M426,240 L432,252 L438,240" fill="none" stroke={CAL.ink} strokeWidth={1.6} />
      <T x={438} y={165} size={16} anchor="start">35</T>
      <T x={438} y={185} size={16} anchor="start">mm</T>
      {beat >= 1 && <Vec x1={350} y1={80} x2={350} y2={235} color={EM.E} label="E" lx={372} ly={165} />}
      {beat >= 2 && <Perp x={270} y={210} sentido="entrante" color={EM.B} label="B" />}
    </Lienzo>
  );
}

export function ImanesFigura({ beat }: Props) {
  const iman = (x: number) => (
    <g key={x}>
      <rect x={x} y={130} width={65} height={60} fill="#cfe0f7" stroke={CAL.ink} strokeWidth={1.6} />
      <rect x={x + 65} y={130} width={65} height={60} fill="#f6cfcf" stroke={CAL.ink} strokeWidth={1.6} />
      <T x={x + 32} y={168} size={22} bold>S</T>
      <T x={x + 98} y={168} size={22} bold>N</T>
    </g>
  );
  return (
    <Lienzo label="Alambre con la corriente entrante entre el polo norte de un imán y el polo sur de otro">
      {[iman(20), iman(330)]}
      <Perp x={240} y={160} sentido="entrante" color={EM.I} />
      <T x={240} y={130} size={20} bold color={EM.I}>I</T>
      {beat >= 1 && [110, 215].map((y) => <Vec key={y} x1={165} y1={y} x2={315} y2={y} color={EM.B} label="B" lx={300} ly={y - 10} />)}
      {beat >= 3 && <Vec x1={240} y1={178} x2={240} y2={280} label="F" lx={264} ly={270} />}
    </Lienzo>
  );
}

export function CuboFigura({ beat }: Props) {
  const P = proy(195, 225, 100);
  const A: P3 = [1.5, 0, 0];
  const C: P3 = [1.5, 0, 1.5];
  const D: P3 = [0, 1.5, 1.5];
  const E: P3 = [1.5, 1.5, 0];
  const F: P3 = [0, 1.5, 0];
  const v: P3[] = [[0, 0, 0], [1.5, 0, 0], [1.5, 0, 1.5], [0, 0, 1.5], [0, 1.5, 0], [1.5, 1.5, 0], [1.5, 1.5, 1.5], [0, 1.5, 1.5]];
  const aristas = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const camino = [A, C, D, E, F].map(P);
  const rot = (p: P3, n: string, dx: number, dy: number) => <T key={n} x={P(p)[0] + dx} y={P(p)[1] + dy} size={19} bold>{n}</T>;
  return (
    <Lienzo label="Cubo con un cable que recorre los puntos A, C, D, E y F">
      {aristas.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={P(v[a!]!)[0]} y1={P(v[a!]!)[1]} x2={P(v[b!]!)[0]} y2={P(v[b!]!)[1]} stroke={CAL.axis} strokeWidth={1.4} />
      ))}
      <Conductor d={camino.map((p, k) => `${k ? "L" : "M"}${p[0]},${p[1]}`).join(" ")} w={5} />
      <Punta x={(camino[0]![0] + camino[1]![0]) / 2} y={(camino[0]![1] + camino[1]![1]) / 2} ang={144} s={0.9} />
      {[rot(A, "A", 16, 14), rot(C, "C", 12, 20), rot(D, "D", -16, 6), rot(E, "E", 16, -4), rot(F, "F", -14, -8)]}
      <Vec x1={405} y1={180} x2={405} y2={80} color={EM.B} label="B" lx={425} ly={100} />
      {beat >= 1 && <Traza d={`M${P(A)} L${P(F)}`} color={CAL.ink} dashed />}
      {beat >= 4 && <Perp x={405} y={245} sentido="entrante" color={EM.F} />}
      {beat >= 4 && <T x={405} y={285} size={18} bold color={EM.F}>F según −z</T>}
      <Ejes x={30} y={290} />
    </Lienzo>
  );
}

/** Componente de B en el plano yz, vista de perfil: z a la derecha, y arriba. */
function Perfil() {
  return (
    <g>
      <rect x={322} y={70} width={150} height={170} rx={8} fill="#ffffff" stroke={CAL.cardBorder} />
      <Traza d="M444,110 H336" dashed color={CAL.muted} />
      <T x={362} y={100} size={16}>−z</T>
      <Vec x1={444} y1={110} x2={375} y2={150} color={EM.B} label="B" lx={362} ly={172} />
      <Traza d={arco(444, 110, 42, 180, 210)} color={CAL.ink} w={1.6} />
      <T x={385} y={132} size={15}>30°</T>
      <T x={397} y={225} size={16}>plano yz</T>
    </g>
  );
}

export function TresCuartosFigura({ beat }: Props) {
  return (
    <Lienzo label="Espira de 270 grados en el plano xy, con corriente antihoraria, y el campo visto de perfil">
      <Conductor d={`M150,260 V160 H250 ${arco(150, 160, 100, 0, 270).replace("M", "L")}`} />
      <Punta x={205} y={160} ang={0} />
      <Punta x={150} y={60} ang={180} />
      <T x={150} y={288} size={19} bold>A</T>
      <T x={270} y={166} size={19} bold>C</T>
      <T x={134} y={152} size={19} bold>O</T>
      <T x={95} y={165} size={19} bold>R</T>
      <Perfil />
      {beat >= 2 && <Perp x={190} y={115} sentido="saliente" color={EM.I} label="m" />}
      {beat >= 4 && <Vec x1={190} y1={200} x2={285} y2={200} label="M" />}
      <Ejes x={25} y={300} />
    </Lienzo>
  );
}

export function CuadranteFigura({ beat }: Props) {
  return (
    <Lienzo label="Cuarto de circunferencia en el primer cuadrante con corriente antihoraria y campo según x">
      <Conductor d={`M110,260 H300 ${arco(110, 260, 190, 0, 90).replace("M", "L")} Z`} />
      <Punta x={205} y={260} ang={0} />
      <Punta x={244} y={126} ang={225} />
      <Punta x={110} y={165} ang={90} />
      <T x={92} y={282} size={19} bold>O</T>
      <T x={300} y={290} size={18}>R = 20 cm</T>
      {[60, 110].map((y) => <Vec key={y} x1={340} y1={y} x2={430} y2={y} color={EM.B} label="B" />)}
      {beat >= 1 && <Vec x1={300} y1={260} x2={116} y2={76} color={CAL.muted} width={2.4} label="L" lx={222} ly={210} />}
      {beat >= 2 && <Perp x={244} y={126} sentido="entrante" color={EM.F} label="F" />}
      {beat >= 3 && <Perp x={155} y={220} sentido="saliente" color={EM.I} label="m" />}
      {beat >= 4 && <Vec x1={390} y1={270} x2={390} y2={170} label="M" lx={412} ly={185} />}
    </Lienzo>
  );
}

export function EspiraBFigura({ beat }: Props) {
  const tono = (k: number) => (beat >= k ? CAL.ok : CAL.ink);
  return (
    <Lienzo label="Espira con dos radios, AO y OB, y un arco de 270 grados de B a A con corriente en sentido horario">
      <Conductor d={`M140,160 H240 V60 ${arco(240, 160, 100, 90, -180).replace("M", "L")}`} />
      <Punta x={195} y={160} ang={0} />
      <Punta x={240} y={105} ang={270} />
      <Punta x={340} y={160} ang={90} />
      <T x={118} y={166} size={20} bold color={tono(1)}>A</T>
      <T x={256} y={180} size={20} bold>O</T>
      <T x={240} y={42} size={20} bold color={tono(2)}>B</T>
      <T x={325} y={82} size={19} bold>R</T>
      <T x={425} y={150} size={18} bold color={EM.B}>campo</T>
      <T x={421} y={174} size={16} color={EM.B}>(Bx, By, Bz)</T>
      {beat >= 3 && <Vec x1={240} y1={60} x2={147} y2={154} color={CAL.muted} width={2.4} />}
      {beat >= 5 && <Perp x={270} y={205} sentido="entrante" color={EM.I} label="m" />}
      <Ejes x={30} y={290} />
    </Lienzo>
  );
}

export function BobinaFigura({ beat }: Props) {
  return (
    <Lienzo label="Bobina cuyo momento magnético forma 30 grados con el campo, en el plano xy">
      {[50, 270].map((y) => <Vec key={y} x1={70} y1={y} x2={380} y2={y} color={EM.B} label="B" />)}
      {[0, 6, 12].map((k) => (
        <ellipse key={k} cx={190 + k} cy={170 - k / 2} rx={22} ry={76} fill="none" stroke={EM.cobre} strokeWidth={5} transform={`rotate(-30 ${190 + k} ${170 - k / 2})`} />
      ))}
      <Traza d="M196,167 H330" dashed color={CAL.muted} />
      <Vec x1={196} y1={167} x2={318} y2={97} color={EM.I} label="m" />
      <Traza d={arco(196, 167, 70, 0, 30)} color={CAL.ink} w={1.6} />
      <T x={290} y={152} size={18}>30°</T>
      {beat >= 4 && <Perp x={410} y={160} sentido="entrante" color={EM.F} label="M" />}
      <Ejes x={30} y={300} />
    </Lienzo>
  );
}
