"use client";

import { CAL, q } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Capas, polar } from "../../uni-oye/capas";
import { EM, EspiraCircular, Hilo, Solenoide } from "../../uni-oye/espira";
import { Arco, Fl, Guia, Marca, Punto, Tramo } from "../../uni-oye/tema5-piezas";

type P = { beat: number };

function Ejes({ x, y, h = "x", v = "y" }: { x: number; y: number; h?: string; v?: string }) {
  return (
    <g>
      <Fl x={x} y={y} dx={44} dy={0} color={CAL.muted} width={2} label={h} lx={x + 56} />
      <Fl x={x} y={y} dx={0} dy={-44} color={CAL.muted} width={2} label={v} lx={x} ly={y - 52} />
    </g>
  );
}

export function DosHilos({ beat }: P) {
  const O: [number, number] = [160, 280];
  const A: [number, number] = [160, 80];
  const B: [number, number] = [310, 80];
  return (
    <Lienzo label="Dos hilos entrantes y el origen">
      <Guia a={O} b={A} texto="0,4 m" dx={-36} />
      <Guia a={A} b={B} texto="0,3 m" dy={-20} />
      <Guia a={O} b={B} texto="0,5 m" dx={34} dy={14} />
      <Marca x={A[0]} y={A[1]} sale={false} r={15} />
      <Marca x={B[0]} y={B[1]} sale={false} r={15} />
      <T x={A[0] - 62} y={A[1] + 6} size={17} bold>I_1 = 4 A</T>
      <T x={B[0] + 64} y={B[1] + 6} size={17} bold>I_2 = 5 A</T>
      <Punto x={O[0]} y={O[1]} texto="O" dx={0} dy={26} />
      {beat >= 1 && <Fl x={O[0]} y={O[1]} dx={-80} dy={0} label="B_1" lx={104} ly={304} />}
      {beat >= 2 && <Fl x={O[0]} y={O[1]} dx={-64} dy={-48} label="B_2" lx={80} ly={222} />}
      {beat >= 3 && <Fl x={O[0]} y={O[1]} dx={-144} dy={-48} color={CAL.p} label="B" lx={20} ly={212} />}
      <Ejes x={390} y={280} />
    </Lienzo>
  );
}

export function Cuadrado({ beat }: P) {
  const O: [number, number] = [220, 160];
  const s = 110;
  const v = [
    { n: "A", x: O[0] - s, y: O[1] - s, sale: true },
    { n: "B", x: O[0] - s, y: O[1] + s, sale: true },
    { n: "C", x: O[0] + s, y: O[1] + s, sale: false },
    { n: "D", x: O[0] + s, y: O[1] - s, sale: false },
  ];
  // Direcciones de cada campo en O (pantalla).
  const b = [[1, -1], [-1, -1], [1, -1], [-1, -1]] as const;
  return (
    <Lienzo label="Cuatro hilos en los vértices de un cuadrado">
      <rect x={O[0] - s} y={O[1] - s} width={2 * s} height={2 * s} fill="none" stroke={CAL.muted} strokeDasharray="6 5" />
      {v.map((p) => (
        <g key={p.n}>
          <Marca x={p.x} y={p.y} sale={p.sale} r={15} />
          <T x={p.x + (p.x < O[0] ? -28 : 28)} y={p.y + 6} size={19} bold>{p.n}</T>
        </g>
      ))}
      <T x={O[0]} y={O[1] + s + 22} size={17} color={CAL.muted}>a</T>
      <Punto x={O[0]} y={O[1]} texto="O" dx={0} dy={26} />
      {beat >= 1 && v.map((p, i) => (i < 2 || beat >= 2 ? <Fl key={p.n} x={O[0] + (i > 1 ? 7 : 0)} y={O[1]} dx={b[i]![0] * 48} dy={b[i]![1] * 48} width={3} /> : null))}
      {beat >= 1 && beat < 3 && <T x={O[0]} y={88} size={17} bold color={EM.B}>{beat === 1 ? "B_A y B_B" : "B_C y B_D repiten"}</T>}
      {beat >= 3 && <Fl x={O[0]} y={O[1]} dx={0} dy={-100} color={CAL.p} label="B" />}
      <T x={420} y={130} size={17} bold>A, B: salen</T>
      <T x={420} y={160} size={17} bold>C, D: entran</T>
      <Ejes x={392} y={270} />
    </Lienzo>
  );
}

export function TresD({ beat }: P) {
  return (
    <Lienzo label="Los dos hilos vistos en sus planos">
      <T x={118} y={26} size={17} bold>plano xz (hilo 1)</T>
      <T x={360} y={26} size={17} bold>plano xy (hilo 2)</T>
      <line x1={240} y1={40} x2={240} y2={300} stroke={CAL.cardBorder} strokeWidth={2} />
      <Punto x={70} y={240} texto="O" dx={-4} dy={26} />
      <Fl x={70} y={240} dx={150} dy={0} color={CAL.muted} width={2} label="x" />
      <Fl x={70} y={240} dx={0} dy={-180} color={CAL.muted} width={2} label="z" lx={70} ly={50} />
      <Guia a={[70, 144]} b={[198, 144]} texto="4 m" />
      <Guia a={[198, 144]} b={[198, 240]} texto="3 m" dx={26} />
      <Marca x={198} y={144} sale={false} r={14} />
      <T x={198} y={118} size={17} bold>5 A</T>
      <Punto x={330} y={240} texto="O" dx={-4} dy={26} />
      <Fl x={330} y={240} dx={120} dy={0} color={CAL.muted} width={2} label="x" />
      <Fl x={330} y={240} dx={0} dy={-180} color={CAL.muted} width={2} label="y" lx={330} ly={50} />
      <Guia a={[330, 120]} b={[390, 120]} texto="1 m" />
      <Guia a={[390, 120]} b={[390, 240]} texto="2 m" dx={26} />
      <Marca x={390} y={120} sale={false} r={14} />
      <T x={426} y={126} size={17} bold>2 A</T>
      {beat >= 1 && <Fl x={70} y={240} dx={-36} dy={-48} label="B_1" lx={28} ly={178} />}
      {beat >= 2 && <Fl x={330} y={240} dx={-64} dy={-32} label="B_2" lx={266} ly={190} />}
      {beat >= 3 && <T x={240} y={300} size={17} bold color={CAL.p}>B = B_1 + B_2</T>}
      {beat >= 4 && <Fl x={330} y={240} dx={56} dy={0} color={CAL.p} width={5} label="v" ly={266} />}
    </Lienzo>
  );
}

export function Sector({ beat }: P) {
  const o: [number, number] = [120, 260];
  const r = 230;
  const fin = polar(o[0], o[1], r, 45);
  return (
    <Lienzo label="Espira en forma de sector circular">
      <Tramo a={o} b={[o[0] + r, o[1]]} />
      <Arco cx={o[0]} cy={o[1]} r={r} a0={0} a1={45} />
      <Tramo a={fin} b={o} />
      <Punto x={o[0]} y={o[1]} texto="O" dx={-18} dy={8} />
      <T x={o[0] + 66} y={o[1] - 18} size={19} bold>π/4</T>
      <T x={o[0] + 150} y={o[1] + 25} size={19} bold>R</T>
      <T x={370} y={140} size={19} bold color={EM.I}>I</T>
      {beat >= 1 && <T x={226} y={311} size={17} color={CAL.muted} bold>los dos radios no aportan</T>}
      {beat >= 2 && <Marca x={o[0] - 52} y={o[1] - 40} sale r={13} color={EM.B} />}
      {beat >= 2 && <T x={o[0] - 52} y={o[1] - 64} size={18} bold color={EM.B}>B sale</T>}
    </Lienzo>
  );
}

export function Semicirculos({ beat }: P) {
  const o: [number, number] = [220, 220];
  return (
    <Lienzo label="Dos semicircunferencias en el mismo lado">
      <Arco cx={o[0]} cy={o[1]} r={170} a0={180} a1={0} />
      <Tramo a={[390, 220]} b={[305, 220]} />
      <Arco cx={o[0]} cy={o[1]} r={85} a0={0} a1={180} />
      <Tramo a={[135, 220]} b={[50, 220]} />
      <Punto x={o[0]} y={o[1]} texto="O" dx={0} dy={26} />
      <Guia a={o} b={polar(o[0], o[1], 85, 60)} texto="R_1" dx={-16} />
      <Guia a={o} b={polar(o[0], o[1], 170, 30)} texto="R_2" dx={26} dy={10} />
      {beat >= 1 && <Marca x={120} y={274} sale r={12} color={EM.B} />}
      {beat >= 1 && <T x={180} y={280} size={17} bold color={EM.B}>B_1 sale</T>}
      {beat >= 2 && <Marca x={270} y={274} sale={false} r={12} color={EM.B} />}
      {beat >= 2 && <T x={334} y={280} size={17} bold color={EM.B}>B_2 entra</T>}
    </Lienzo>
  );
}

export function CuatroArcos({ beat }: P) {
  const o: [number, number] = [220, 190];
  const R = 80;
  return (
    <Lienzo label="Tres cuadrantes de radio R y uno de radio 2R">
      <Arco cx={o[0]} cy={o[1]} r={2 * R} a0={45} a1={135} />
      <Tramo a={polar(o[0], o[1], 2 * R, 135)} b={polar(o[0], o[1], R, 135)} />
      <Arco cx={o[0]} cy={o[1]} r={R} a0={135} a1={405} />
      <Tramo a={polar(o[0], o[1], R, 45)} b={polar(o[0], o[1], 2 * R, 45)} />
      <Punto x={o[0]} y={o[1]} texto="O" dx={0} dy={26} />
      <Guia a={o} b={polar(o[0], o[1], R, 210)} texto="R" dy={20} />
      <Guia a={o} b={polar(o[0], o[1], 2 * R, 100)} texto="2R" dx={18} />
      {beat >= 1 && <T x={412} y={90} size={17} bold>2R: un cuarto</T>}
      {beat >= 2 && <T x={402} y={200} size={17} bold>R: tres cuartos</T>}
      {beat >= 3 && <Marca x={384} y={262} sale r={12} color={EM.B} />}
      {beat >= 3 && <T x={432} y={268} size={17} bold color={EM.B}>sale</T>}
    </Lienzo>
  );
}

const COAX = [{ a: 1, tipo: "conductor" }, { de: 2, a: 3, tipo: "conductor" }] as const;
export function Coaxial({ beat }: P) {
  const r = beat === 0 ? null : ([1.5, 0.6, 2.5, 2.5, 3.5][beat - 1] ?? 3.5);
  return (
    <Lienzo label="Hilo macizo dentro de un cilindro hueco">
      <Capas cx={180} cy={160} escala={40} capas={COAX} radios={[{ r: 1, texto: "R", ang: 205 }, { r: 2, texto: "2R", ang: 155 }, { r: 3, texto: "3R", ang: 120 }]} gauss={r === null ? undefined : { r }} />
      <Marca x={180} y={160} sale r={11} />
      {[0, 90, 270, 45].map((a) => {
        const [x, y] = polar(180, 160, 100, a);
        return <Marca key={a} x={x} y={y} sale={false} r={10} />;
      })}
      <T x={396} y={90} size={17} bold color={EM.I}>hilo: I sale</T>
      <T x={396} y={120} size={17} bold color={EM.I}>hueco: I entra</T>
      {r !== null && <T x={396} y={230} size={17} bold color={CAL.p}>curva de radio r</T>}
    </Lienzo>
  );
}

export function HiloTubo({ beat }: P) {
  const u = 30;
  const O: [number, number] = [90, 215];
  const C: [number, number] = [90 + 6 * u, 215];
  const P: [number, number] = [C[0], 215 - 5 * u];
  const d = Math.hypot(6, 5);
  return (
    <Lienzo label="Hilo, tubo y punto P">
      <circle cx={C[0]} cy={C[1]} r={3 * u} fill="#cbd5e1" stroke={CAL.muted} strokeWidth={1.8} />
      <circle cx={C[0]} cy={C[1]} r={2 * u} fill="#fff" stroke={CAL.muted} strokeWidth={1.8} />
      <Punto x={C[0]} y={C[1]} />
      <Guia a={O} b={C} texto="6 cm" dx={-32} dy={-8} />
      <Guia a={C} b={P} texto="5 cm" dx={28} dy={-32} />
      <Marca x={O[0]} y={O[1]} sale r={11} />
      <T x={O[0]} y={O[1] + 34} size={17} bold>hilo: 4 A</T>
      {[45, 135, 225, 315].map((a) => {
        const [x, y] = polar(C[0], C[1], 2.5 * u, a);
        return <Marca key={a} x={x} y={y} sale r={9} />;
      })}
      <T x={404} y={276} size={17} bold>tubo: 4 A</T>
      <T x={400} y={302} size={16}>radios 2 y 3 cm</T>
      <Punto x={P[0]} y={P[1]} texto="P" dx={16} dy={-4} />
      {beat >= 1 && <Fl x={P[0]} y={P[1]} dx={-84} dy={0} label="B_t" lx={P[0] - 96} ly={P[1] + 24} />}
      {beat >= 2 && <Guia a={O} b={P} texto="√61 cm" dx={-40} />}
      {beat >= 3 && <Fl x={P[0]} y={P[1]} dx={q((-5 / d) * 56)} dy={q((-6 / d) * 56)} label="B_h" lx={P[0] - 62} ly={P[1] - 26} />}
      <Ejes x={400} y={120} />
    </Lienzo>
  );
}

export function Solenoide5({ beat }: P) {
  return (
    <Lienzo label="Solenoide sobre un tubo">
      <Solenoide x={60} y={150} w={360} r={48} vueltas={18} />
      <Fl x={160} y={150} dx={150} dy={0} width={4} label="B" />
      <Guia a={[60, 232]} b={[420, 232]} texto="ℓ = 120 cm" dy={24} />
      <Guia a={[440, 150]} b={[440, 102]} />
      <T x={440} y={90} size={16} bold>2,5 cm</T>
      <T x={240} y={74} size={18} bold>I = 1,0 A; B = 3,8 mT</T>
      {beat >= 3 && <T x={240} y={300} size={18} bold color={CAL.p}>cada espira gasta 2πr de hilo</T>}
    </Lienzo>
  );
}

export function Toroide5({ beat }: P) {
  const eje = 240;
  return (
    <Lienzo label="Corte del toroide por un plano que contiene al eje">
      <line x1={eje} y1={40} x2={eje} y2={270} stroke={CAL.muted} strokeDasharray="8 6" strokeWidth={1.8} />
      <T x={eje} y={292} size={16} color={CAL.muted}>eje</T>
      {([[-1, true], [1, false]] as const).map(([s, sale]) => {
        const x0 = s < 0 ? eje - 180 : eje + 70;
        return (
          <g key={s}>
            <rect x={x0} y={100} width={110} height={120} fill={CAL.fTint} stroke={CAL.ink} strokeWidth={3} />
            {beat >= 1 && [130, 190].map((y) => <Marca key={y} x={x0 + 55} y={y} sale={sale} r={10} color={EM.B} />)}
          </g>
        );
      })}
      <Guia a={[eje, 70]} b={[eje + 70, 70]} texto="a" />
      <Guia a={[eje, 44]} b={[eje + 180, 44]} texto="b" />
      <T x={eje + 200} y={166} size={19} bold>c</T>
      {beat >= 2 && <T x={118} y={76} size={17} bold>fuera y en el hueco: B = 0</T>}
      {beat >= 3 && <rect x={eje + 110} y={100} width={14} height={120} fill={CAL.gTint} stroke={CAL.g} strokeWidth={2} />}
      {beat >= 3 && <T x={eje + 117} y={248} size={17} bold color={CAL.g}>c·dr</T>}
    </Lienzo>
  );
}

export function Triangulo({ beat }: P) {
  const L = 160;
  const T3: [number, number] = [220, 100];
  const I: [number, number] = [220 - L / 2, q(100 + L * 0.866)];
  const D: [number, number] = [220 + L / 2, I[1]];
  return (
    <Lienzo label="Tres hilos en un triángulo equilátero">
      <path d={`M${T3} L${I} L${D} Z`} fill="none" stroke={CAL.muted} strokeDasharray="6 5" />
      <Marca x={T3[0]} y={T3[1]} sale r={15} />
      <Marca x={I[0]} y={I[1]} sale={false} r={15} />
      <Marca x={D[0]} y={D[1]} sale={false} r={15} />
      <T x={220} y={I[1] + 26} size={17}>10 cm</T>
      <T x={I[0] - 30} y={I[1] + 6} size={19} bold>2</T>
      <T x={D[0] + 30} y={D[1] + 6} size={19} bold>3</T>
      <T x={T3[0] - 30} y={T3[1] + 6} size={19} bold>1</T>
      <T x={400} y={190} size={17} bold>15 A cada uno</T>
      {beat >= 1 && beat < 3 && <Fl x={T3[0]} y={T3[1] - 14} dx={30} dy={-52} color={EM.F} width={3} label="F_12" lx={284} />}
      {beat >= 1 && beat < 3 && <Fl x={T3[0]} y={T3[1] - 14} dx={-30} dy={-52} color={EM.F} width={3} label="F_13" lx={156} />}
      {beat >= 2 && <Fl x={T3[0]} y={T3[1] - 14} dx={0} dy={-76} color={CAL.p} label="F" lx={240} ly={28} />}
      {beat >= 3 && <Fl x={T3[0] + 16} y={T3[1]} dx={90} dy={0} label="B" />}
      <Ejes x={390} y={290} />
    </Lienzo>
  );
}

export function EspiraHilo({ beat }: P) {
  const c: [number, number] = [160, 165];
  const R = 110;
  return (
    <Lienzo label="Espira circular y cable recto">
      <EspiraCircular cx={c[0]} cy={c[1]} r={R} corriente="antihoraria" />
      <Hilo x1={c[0] + 1.5 * R} y1={300} x2={c[0] + 1.5 * R} y2={30} label="I_2" lx={c[0] + 1.5 * R + 30} ly={70} en={0.75} />
      <Punto x={c[0]} y={c[1]} texto="O" dx={-16} dy={-8} />
      <T x={50} y={70} size={19} bold color={EM.I}>I_1</T>
      <Guia a={c} b={polar(c[0], c[1], R, 225)} texto="R" dx={-14} />
      <Guia a={c} b={[c[0] + 1.5 * R, c[1]]} texto="3R/2" dx={-28} dy={24} />
      {beat >= 3 && beat <= 4 && <line x1={c[0]} y1={c[1] - 30} x2={c[0]} y2={c[1] + 30} stroke={CAL.p} strokeWidth={6} />}
      {beat >= 3 && beat <= 4 && <Fl x={c[0]} y={c[1]} dx={62} dy={0} color={CAL.p} width={3} label="m" ly={c[1] - 6} />}
      {beat >= 4 && beat <= 4 && <Fl x={c[0]} y={c[1] + 30} dx={0} dy={50} color={EM.F} width={3} label="M" />}
      {beat >= 5 && <circle cx={c[0]} cy={c[1]} r={30} fill="none" stroke={CAL.p} strokeWidth={4} />}
      {beat >= 1 && <Marca x={396} y={150} sale r={12} color={EM.B} />}
      {beat >= 1 && <T x={396} y={186} size={17} bold color={EM.B}>{beat >= 2 ? "B_1 y B_2 salen" : "B_1 sale"}</T>}
      <Ejes x={376} y={286} />
    </Lienzo>
  );
}
