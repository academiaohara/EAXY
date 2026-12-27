"use client";

/** Ondas y Electromagnetismo; Tema 6: figuras de los ejercicios (beat 0 = datos). */

import { CAL, q } from "../../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Segmento } from "../../uni-calc/grafica";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Anillos, Campo, Conductor, EM, EspiraCircular, EspiraRect, Franjas, Hilo, Punta, Railes, Solenoide, Vec } from "../../uni-oye/espira";

type P = { beat: number };

const Cota = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <path
    d={x1 === x2 ? `M${x1},${y1} V${y2} M${x1 - 6},${y1} h12 M${x1 - 6},${y2} h12` : `M${x1},${y1} H${x2} M${x1},${y1 - 6} v12 M${x2},${y1 - 6} v12`}
    stroke={CAL.ink}
    strokeWidth={1.5}
    fill="none"
  />
);

export function SolenoideFigura({ beat }: P) {
  return (
    <Lienzo label="Solenoide visto de frente dentro de una bobina rectangular">
      <EspiraRect x={90} y={85} w={300} h={150} />
      <circle cx={240} cy={160} r={38} fill={beat >= 2 ? CAL.gTint : CAL.fTint} stroke={EM.B} strokeWidth={beat >= 2 ? 3.5 : 2} />
      {beat >= 1 && <Campo x={210} y={130} w={60} h={60} sentido="entrante" paso={28} />}
      <T x={240} y={66} size={18} bold>bobina: 10 espiras de 20 cm × 10 cm</T>
      <T x={240} y={266} size={18} bold color={EM.B}>solenoide: diámetro 5 cm; 1200 m⁻¹; 2,5 A</T>
      {beat >= 3 && <T x={240} y={300} size={20} bold color={CAL.g}>Φ = 10 B S</T>}
    </Lienzo>
  );
}

const IMANES = [
  { x: 6, y: 6, abajo: true, arriba: "S", pie: "N", i: "horaria", ok: true },
  { x: 164, y: 6, abajo: false, arriba: "S", pie: "N", i: "antihoraria", ok: true },
  { x: 322, y: 6, abajo: false, arriba: "N", pie: "S", i: "antihoraria", ok: false },
  { x: 85, y: 164, abajo: true, arriba: "N", pie: "S", i: "antihoraria", ok: true },
  { x: 243, y: 164, abajo: true, arriba: "S", pie: "N", i: "antihoraria", ok: false },
];

export function ImanFigura({ beat }: P) {
  return (
    <Lienzo label="Cinco casos de un imán que cae junto a una espira">
      {IMANES.map((c, k) => {
        const visto = beat >= k + 2;
        const color = visto ? (c.ok ? CAL.ok : CAL.bad) : CAL.cardBorder;
        const ye = c.y + (c.abajo ? 40 : 92);
        const ym = c.y + (c.abajo ? 62 : 24);
        return (
          <g key={k}>
            <rect x={c.x} y={c.y} width={152} height={150} rx={10} fill={CAL.card} stroke={color} strokeWidth={visto ? 2.6 : 1.4} />
            <T x={c.x + 14} y={c.y + 22} size={18} bold>{k + 1}</T>
            <ellipse cx={c.x + 72} cy={ye} rx={48} ry={13} fill="none" stroke={CAL.ink} strokeWidth={6.6} />
            <ellipse cx={c.x + 72} cy={ye} rx={48} ry={13} fill="none" stroke={EM.cobre} strokeWidth={4} />
            {[c.arriba, c.pie].map((polo, j) => (
              <g key={polo}>
                <rect x={c.x + 60} y={ym + j * 22} width={24} height={22} fill={polo === "N" ? "#fca5a5" : "#dbe4f0"} stroke={CAL.ink} strokeWidth={1.4} />
                <T x={c.x + 72} y={ym + j * 22 + 17} size={16} bold>{polo}</T>
              </g>
            ))}
            <Vec x1={c.x + 134} y1={ym + 4} x2={c.x + 134} y2={ym + 40} color={EM.v} width={3} />
            <T x={c.x + 76} y={c.y + 138} size={17} bold color={EM.I}>{c.i}</T>
            {visto && <T x={c.x + 122} y={c.y + 22} size={16} bold color={color}>{c.ok ? "sí" : "no"}</T>}
          </g>
        );
      })}
    </Lienzo>
  );
}

const bt = (t: number) => (t < 1 ? 4 * t : t < 2 ? 4 : t < 3 ? 4 - 2 * (t - 2) : 2 - (t - 3));

export function GraficaBFigura({ beat }: P) {
  return (
    <Grafica label="Gráfica del campo en cuatro intervalos" vista={{ xMin: -0.4, xMax: 5.5, yMin: -0.6, yMax: 5.4 }} xLabel="t" yLabel="B" xMarcas={[1, 2, 3, 5].map((v) => ({ v, label: String(v) }))} yMarcas={[2, 4].map((v) => ({ v, label: String(v) }))}>
      {(e) => (
        <>
          {[[1, 4], [2, 4], [3, 2]].map(([x, y]) => (
            <Segmento key={x} e={e} a={[x!, 0]} b={[x!, y!]} color={CAL.muted} width={1.4} dashed />
          ))}
          <Curva e={e} f={bt} from={0} to={5} width={3.4} />
          {[[0.5, 0.7], [1.5, 0.7], [2.5, 0.7], [4, 0.45]].map(([x, y], k) => (
            <Rotulo key={k} e={e} x={x!} y={y!} size={19} bold color={CAL.p}>{k + 1}</Rotulo>
          ))}
          {beat >= 2 && (
            <>
              <Rotulo e={e} x={0.6} y={4.6} size={17} bold color={EM.I}>pend. 4</Rotulo>
              <Rotulo e={e} x={1.6} y={4.6} size={17} bold color={EM.I}>pend. 0</Rotulo>
            </>
          )}
          {beat >= 3 && (
            <>
              <Rotulo e={e} x={3} y={3.4} size={17} bold color={EM.I}>pend. 2</Rotulo>
              <Rotulo e={e} x={4.3} y={1.6} size={17} bold color={EM.I}>pend. 1</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const SEIS = [
  { n: "A", x: 6, y: 4, sale: true, k: 4, w: 48, h: 26, ex: 72, ey: 35, i: "antihoraria", puesto: "4º" },
  { n: "B", x: 164, y: 4, sale: true, k: 7, w: 26, h: 48, ex: 34, ey: 24, i: null, puesto: "0" },
  { n: "C", x: 322, y: 4, sale: true, k: 4, w: 26, h: 48, ex: 34, ey: -24, i: null, puesto: "0" },
  { n: "D", x: 6, y: 162, sale: false, k: 5, w: 48, h: 26, ex: -24, ey: 35, i: "antihoraria", puesto: "3º" },
  { n: "E", x: 164, y: 162, sale: false, k: 5, w: 26, h: 48, ex: 83, ey: 24, i: "horaria", puesto: "2º" },
  { n: "F", x: 322, y: 162, sale: true, k: 7, w: 26, h: 48, ex: 83, ey: 24, i: "antihoraria", puesto: "1º" },
] as const;

export function SeisFigura({ beat }: P) {
  return (
    <Lienzo label="Seis espiras en regiones de campo de distinta intensidad y sentido">
      {SEIS.map((c) => {
        const [rx, ry] = [c.x + 30, c.y + 48];
        const paso = 96 / c.k;
        return (
          <g key={c.n}>
            <rect x={c.x} y={c.y} width={152} height={154} rx={8} fill="none" stroke={CAL.cardBorder} />
            <rect x={rx} y={ry} width={96} height={96} fill={CAL.fTint} />
            {Array.from({ length: c.k * c.k }, (_, m) => {
              const cx = q(rx + ((m % c.k) + 0.5) * paso);
              const cy = q(ry + (Math.floor(m / c.k) + 0.5) * paso);
              return (
                <g key={m} stroke={EM.B} strokeWidth={1.2} fill="none">
                  <circle cx={cx} cy={cy} r={3.8} />
                  {c.sale ? <circle cx={cx} cy={cy} r={1.3} fill={EM.B} /> : <path d={`M${q(cx - 2.4)},${q(cy - 2.4)} l4.8,4.8 M${q(cx + 2.4)},${q(cy - 2.4)} l-4.8,4.8`} />}
                </g>
              );
            })}
            <EspiraRect x={rx + c.ex} y={ry + c.ey} w={c.w} h={c.h} />
            {beat >= 5 && c.i && (
              <>
                <Punta x={rx + c.ex + c.w / 2} y={ry + c.ey} ang={c.i === "horaria" ? 0 : 180} s={0.8} />
                <Punta x={rx + c.ex + c.w / 2} y={ry + c.ey + c.h} ang={c.i === "horaria" ? 180 : 0} s={0.8} />
              </>
            )}
            <Vec x1={rx + c.ex + c.w + 4} y1={ry + c.ey + c.h / 2} x2={rx + c.ex + c.w + 26} y2={ry + c.ey + c.h / 2} color={EM.v} width={2.6} />
            <T x={c.x + 8} y={c.y + 20} size={18} bold anchor="start">{c.n}</T>
            <T x={c.x + 146} y={c.y + 18} size={15} color={EM.B} anchor="end">{c.sale ? "saliente" : "entrante"}</T>
            {beat >= (c.puesto === "0" ? 2 : 4) && <T x={c.x + 6} y={c.y + 42} size={16} bold color={EM.I} anchor="start">{c.puesto === "0" ? "fem 0" : c.puesto}</T>}
          </g>
        );
      })}
    </Lienzo>
  );
}

export function VarillasVFigura({ beat }: P) {
  const [ox, oy, h] = [240, 270, 150];
  return (
    <Lienzo label="Dos barras en V y una varilla horizontal que sube">
      <Campo x={60} y={30} w={360} h={250} sentido="entrante" paso={52} />
      {beat >= 2 && <path d={`M${ox},${oy} L${ox - h},${oy - h} H${ox + h} Z`} fill={CAL.g} fillOpacity={0.25} />}
      <Conductor d={`M${ox - 190},${oy - 190} L${ox},${oy} L${ox + 190},${oy - 190}`} color={EM.carril} />
      <Conductor d={`M${ox - 185},${oy - h} H${ox + 185}`} w={9} />
      <Vec x1={ox} y1={oy - h} x2={ox} y2={oy - h - 55} color={EM.v} label="v" />
      <T x={ox - h - 6} y={oy - h - 14} size={20} bold>A</T>
      <T x={ox + h + 6} y={oy - h - 14} size={20} bold>B</T>
      <T x={ox} y={oy + 28} size={20} bold>O</T>
      <line x1={ox} y1={oy} x2={ox} y2={oy - h} stroke={CAL.ink} strokeDasharray="6 5" strokeWidth={1.5} />
      {beat >= 1 && <T x={ox + 30} y={oy - h / 2 - 10} size={19} bold>y = vt</T>}
      <path d={`M${ox + 38},${oy} A38,38 0 0 0 ${q(ox + 27)},${q(oy - 27)}`} fill="none" stroke={CAL.ink} strokeWidth={1.5} />
      <line x1={ox} y1={oy} x2={ox + 70} y2={oy} stroke={CAL.muted} strokeWidth={1.4} />
      <T x={ox + 62} y={oy - 10} size={17}>45°</T>
      {beat >= 5 && (
        <>
          <Punta x={ox} y={oy - h} ang={180} s={1.2} />
          <Punta x={ox - h / 2} y={oy - h / 2} ang={45} s={1.2} />
          <Punta x={ox + h / 2} y={oy - h / 2} ang={-45} s={1.2} />
        </>
      )}
    </Lienzo>
  );
}

export function RielFigura({ beat }: P) {
  return (
    <Lienzo label="Circuito con un riel móvil en un campo entrante que crece">
      <Campo x={70} y={45} w={370} h={210} sentido="entrante" paso={52} />
      <Railes x0={90} x1={440} y0={80} y1={220} xv={300} corriente={beat >= 4 ? "antihoraria" : null} />
      <Vec x1={308} y1={120} x2={380} y2={120} color={EM.v} label="v" />
      <Cota x1={90} y1={252} x2={300} y2={252} />
      <T x={195} y={278} size={19} bold>x = vt</T>
      <T x={318} y={196} size={20} bold>L</T>
      <T x={240} y={30} size={19} bold color={EM.B}>B(t) entrante</T>
      {beat >= 5 && <Vec x1={292} y1={175} x2={210} y2={175} label="F" lx={196} ly={181} />}
    </Lienzo>
  );
}

export function BucleFigura({ beat }: P) {
  const r = beat >= 1 ? 56 : 118;
  const cx = 240;
  const cy = 160;
  return (
    <Lienzo label="Bucle circular de hilo en un campo entrante, tirando de sus extremos">
      <Campo x={70} y={20} w={340} h={270} sentido="entrante" paso={48} />
      {beat >= 1 && <circle cx={cx} cy={cy} r={118} fill="none" stroke={CAL.muted} strokeDasharray="7 6" strokeWidth={2} />}
      <Conductor d={`M80,${cy + r} H400`} />
      <EspiraCircular cx={cx} cy={cy} r={r} corriente={beat >= 6 ? "horaria" : null} />
      <Vec x1={90} y1={cy + r} x2={30} y2={cy + r} color={EM.v} width={3.4} />
      <Vec x1={390} y1={cy + r} x2={450} y2={cy + r} color={EM.v} width={3.4} />
      <Vec x1={cx} y1={cy} x2={cx + r - 4} y2={cy} color={CAL.ink} width={2.2} />
      <rect x={cx - 4} y={cy - 32} width={r >= 100 ? 90 : 60} height={24} rx={4} fill="#ffffff" />
      <T x={cx} y={cy - 14} size={18} bold anchor="start">{beat >= 1 ? "12 cm" : "30 cm"}</T>
      <T x={430} y={24} size={18} bold color={EM.B}>0,50 T</T>
    </Lienzo>
  );
}

export function BarraHiloFigura({ beat }: P) {
  const yl = beat >= 4 ? 160 : 130;
  return (
    <Lienzo label="Barra y espira junto a un hilo horizontal con corriente hacia la derecha">
      <Hilo x1={20} y1={70} x2={460} y2={70} label="30 A" lx={420} ly={50} />
      <Conductor d="M95,130 V190" w={10} />
      <T x={76} y={138} size={19} bold>a</T>
      <T x={76} y={194} size={19} bold>b</T>
      <Vec x1={108} y1={160} x2={160} y2={160} color={EM.v} label="v" />
      <Cota x1={45} y1={72} x2={45} y2={130} />
      <T x={24} y={108} size={17}>2 cm</T>
      <T x={95} y={244} size={18} color={CAL.muted}>a) barra</T>
      {beat >= 2 && (
        <>
          <T x={120} y={130} size={24} bold color={EM.I}>+</T>
          <T x={120} y={204} size={24} bold color={EM.B}>−</T>
        </>
      )}
      <EspiraRect x={250} y={yl} w={140} h={60} />
      {beat >= 4 ? (
        <>
          <Vec x1={320} y1={224} x2={320} y2={262} color={EM.v} label="v" />
          <T x={444} y={122} size={18} bold>3 cm</T>
          <Cota x1={415} y1={72} x2={415} y2={160} />
        </>
      ) : (
        <Vec x1={398} y1={160} x2={440} y2={160} color={EM.v} label="v" />
      )}
      {beat >= 6 && <Vec x1={290} y1={yl} x2={290} y2={yl - 55} label="F" lx={274} ly={yl - 36} />}
      <T x={242} y={yl + 36} size={17} anchor="end">2 cm</T>
      <T x={320} y={yl + 36} size={18} bold>10 Ω</T>
      <T x={310} y={300} size={18} color={CAL.muted}>b), c) espira; ancho √(10π) cm</T>
    </Lienzo>
  );
}

export function EspiraAcercaFigura({ beat }: P) {
  return (
    <Lienzo label="Espira rectangular que se acerca a un hilo vertical con corriente hacia arriba">
      <Hilo x1={70} y1={300} x2={70} y2={20} label="I" lx={44} ly={50} />
      {beat >= 2 && <Franjas x={220} y={80} w={140} h={150} xHilo={70} n={7} />}
      <EspiraRect x={220} y={80} w={140} h={150} corriente={beat >= 4 ? "antihoraria" : null} />
      <Vec x1={214} y1={120} x2={140} y2={120} color={EM.v} label="v" lx={130} ly={126} />
      <Cota x1={70} y1={258} x2={220} y2={258} />
      <T x={145} y={284} size={19} bold>{beat >= 1 ? "d = l − vt" : "l (en t = 0)"}</T>
      <Cota x1={220} y1={258} x2={360} y2={258} />
      <T x={290} y={284} size={20} bold>a</T>
      <T x={382} y={160} size={20} bold>b</T>
      <T x={290} y={60} size={20} bold>R</T>
      {beat >= 5 && <Vec x1={370} y1={200} x2={455} y2={200} label="F" lx={420} ly={190} />}
    </Lienzo>
  );
}

export function DosHilosFigura({ beat }: P) {
  return (
    <Lienzo label="Espira rectangular entre un hilo vertical y un hilo horizontal">
      <Hilo x1={60} y1={310} x2={60} y2={16} en={0.2} label="I_1" lx={34} ly={120} />
      <Hilo x1={20} y1={50} x2={460} y2={50} en={0.85} label="I_2" lx={420} ly={32} />
      {beat >= 1 && <Campo x={170} y={120} w={170} h={120} sentido="entrante" paso={46} />}
      <EspiraRect x={170} y={120} w={170} h={120} corriente={beat >= 4 ? "horaria" : null} />
      <Cota x1={60} y1={268} x2={170} y2={268} />
      <T x={115} y={292} size={19} bold>a</T>
      <Cota x1={170} y1={268} x2={340} y2={268} />
      <T x={255} y={292} size={19} bold>b</T>
      <Cota x1={365} y1={50} x2={365} y2={120} />
      <T x={384} y={92} size={19} bold>d</T>
      <Cota x1={365} y1={120} x2={365} y2={240} />
      <T x={384} y={186} size={19} bold>c</T>
      {beat >= 5 && <Vec x1={170} y1={180} x2={100} y2={180} label="F_x" lx={108} ly={164} />}
      {beat >= 6 && <Vec x1={255} y1={120} x2={255} y2={68} label="F_y" lx={282} ly={92} />}
    </Lienzo>
  );
}

export function CampoYFigura({ beat }: P) {
  return (
    <Lienzo label="Espira en el plano xy con un campo saliente que crece con la altura">
      <Vec x1={110} y1={260} x2={450} y2={260} color={CAL.axis} width={1.8} label="x" />
      <Vec x1={110} y1={260} x2={110} y2={22} color={CAL.axis} width={1.8} label="y" lx={92} ly={30} />
      {[0, 1, 2, 3].flatMap((j) => Array.from({ length: 7 }, (_, i) => <circle key={`${i}-${j}`} cx={138 + i * 40} cy={236 - j * 46} r={1.6 + j * 1.5} fill={EM.B} opacity={0.7} />))}
      {beat >= 1 && beat < 4 && <rect x={110} y={140} width={240} height={22} fill={CAL.g} fillOpacity={0.55} />}
      <EspiraRect x={110} y={80} w={240} h={180} corriente={beat >= 3 ? "horaria" : null} />
      <T x={230} y={290} size={20} bold>b</T>
      <T x={88} y={176} size={20} bold>a</T>
      <T x={400} y={66} size={19} bold color={EM.B}>B = k y t²</T>
      {beat >= 4 && <Vec x1={230} y1={80} x2={230} y2={150} label="F" lx={250} ly={140} />}
      {beat >= 5 && (
        <>
          <Vec x1={110} y1={130} x2={166} y2={130} label="F_v" lx={186} ly={136} />
          <Vec x1={350} y1={130} x2={294} y2={130} label="F_v" lx={274} ly={136} />
        </>
      )}
    </Lienzo>
  );
}

export function BobinaFigura({ beat }: P) {
  return (
    <Lienzo label="Solenoide largo abrazado por una bobina coaxial">
      <Solenoide x={50} y={165} w={380} r={46} vueltas={19} />
      {beat >= 2 && <rect x={50} y={119} width={380} height={92} fill={CAL.g} fillOpacity={0.2} />}
      <Anillos x={214} y={165} r={90} n={4} />
      <T x={240} y={50} size={19} bold>bobina: N espiras; radio b</T>
      <T x={240} y={296} size={19} bold>solenoide: n espiras por metro; radio a</T>
      <T x={104} y={100} size={19} bold color={EM.I}>I(t)</T>
      {beat >= 5 && <T x={370} y={90} size={18} bold color={EM.I}>i al revés que I</T>}
    </Lienzo>
  );
}

export function ToroideFigura({ beat }: P) {
  const [cx, cy] = [170, 165];
  return (
    <Lienzo label="Toroide visto desde arriba con un hilo en su eje y su sección rectangular">
      <path d={`M${cx - 125},${cy} a125,125 0 1 0 250,0 a125,125 0 1 0 -250,0 M${cx - 65},${cy} a65,65 0 1 0 130,0 a65,65 0 1 0 -130,0`} fill="#eef2f7" fillRule="evenodd" stroke={CAL.ink} strokeWidth={1.8} />
      {Array.from({ length: 20 }, (_, k) => {
        const a = (k * Math.PI) / 10;
        return <Conductor key={k} d={`M${q(cx + 62 * Math.cos(a))},${q(cy + 62 * Math.sin(a))} L${q(cx + 128 * Math.cos(a))},${q(cy + 128 * Math.sin(a))}`} w={3.4} />;
      })}
      {beat >= 1 && <circle cx={cx} cy={cy} r={95} fill="none" stroke={EM.B} strokeWidth={3} strokeDasharray="9 6" />}
      <circle cx={cx} cy={cy} r={11} fill={EM.cobre} stroke={CAL.ink} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={3.5} fill={CAL.ink} />
      <T x={cx} y={cy - 22} size={19} bold color={EM.I}>I(t)</T>
      <T x={cx} y={24} size={18} bold>N vueltas</T>
      <T x={400} y={56} size={18} bold>sección</T>
      <rect x={370} y={100} width={66} height={110} fill={beat >= 2 ? CAL.gTint : "#eef2f7"} stroke={EM.cobre} strokeWidth={6} />
      <Cota x1={370} y1={232} x2={436} y2={232} />
      <T x={403} y={258} size={19} bold>b</T>
      <Cota x1={454} y1={100} x2={454} y2={210} />
      <T x={466} y={160} size={19} bold>c</T>
      <T x={403} y={290} size={17} color={CAL.muted}>radio interior a</T>
      {beat >= 2 && <T x={403} y={88} size={18} bold color={EM.B}>Φ por vuelta</T>}
    </Lienzo>
  );
}
