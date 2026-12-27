"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { CotaPx } from "../../uni-myt/energia";
import { Bloque, Cuerda, FZ, Fuerza, Linea, Muelle, PuntoPx, Rampa, Superficie, enRampa, type Pt } from "../../uni-myt/escenas";
import { Apoyo, BarraSolida, CentroMasas, Disco, Giro, RELLENO } from "../../uni-myt/solido";

/** Figuras de los ejercicios del Tema 4 de Mecánica y Termodinámica (sólido rígido). */

const RAD = Math.PI / 180;
const PIEZA = { fill: RELLENO, stroke: CAL.f, strokeWidth: 2, strokeLinejoin: "round" } as const;
/** Punto a distancia `r` de `c` con el ángulo en grados desde la horizontal, antihorario. */
const en = (c: Pt, r: number, g: number): [number, number] => [c[0] + r * Math.cos(g * RAD), c[1] - r * Math.sin(g * RAD)];

// ── Centro de masas y Guldin ──────────────────────────────────────────────

export function PlacaEleFig() {
  return (
    <Lienzo label="Placa en L formada por un rectángulo de 6 por 2 y otro de 2 por 4 encima de su extremo izquierdo">
      <path d="M120,50 H200 V190 H360 V260 H120 Z" {...PIEZA} />
      <Linea a={[120, 190]} b={[200, 190]} />
      <CotaPx a={[120, 276]} b={[360, 276]} label="6 cm" />
      <CotaPx a={[380, 190]} b={[380, 260]} label="2 cm" off={[58, 0]} />
      <CotaPx a={[104, 50]} b={[104, 190]} label="4 cm" off={[-10, 0]} />
      <T x={160} y={40} size={17} bold color={CAL.muted}>2 cm</T>
      <T x={260} y={232} size={19} bold>1</T>
      <T x={160} y={126} size={19} bold>2</T>
    </Lienzo>
  );
}

export function DiscoHuecoFig() {
  return (
    <Lienzo label="Disco de radio R con un agujero de radio R medios centrado a R medios del centro">
      <path d="M110,160 a130,130 0 1 0 260,0 a130,130 0 1 0 -260,0 M240,160 a65,65 0 1 1 130,0 a65,65 0 1 1 -130,0" fillRule="evenodd" {...PIEZA} />
      <PuntoPx p={[240, 160]} />
      <PuntoPx p={[305, 160]} />
      <Linea a={[240, 160]} b={en([240, 160], 130, 130)} />
      <T x={174} y={124} size={19} bold>R</T>
      <CotaPx a={[240, 160]} b={[305, 160]} label="R/2" />
    </Lienzo>
  );
}

export function SemicirculoFig() {
  return (
    <Lienzo label="Placa semicircular y el eje de giro, que es su diámetro">
      <path d="M180,40 A120,120 0 0 1 180,280 Z" {...PIEZA} />
      <line x1={180} y1={14} x2={180} y2={308} stroke={CAL.bad} strokeWidth={1.8} strokeDasharray="12 4 3 4" />
      <Giro c={[180, 24]} r={20} desde={200} hasta={-20} color={CAL.bad} width={2} />
      <Linea a={[180, 160]} b={en([180, 160], 120, 45)} />
      <T x={262} y={122} size={18} bold>30 cm</T>
      <CentroMasas p={[231, 160]} color={CAL.g} />
      <CotaPx a={[180, 182]} b={[231, 182]} label="y_C" />
    </Lienzo>
  );
}

// ── Cantidad de movimiento ────────────────────────────────────────────────

const Persona = ({ x, y, color = CAL.ink }: { x: number; y: number; color?: string }) => (
  <g stroke={color} strokeWidth={3.4} strokeLinecap="round" fill="none">
    <circle cx={x} cy={y - 62} r={9} fill="#ffffff" strokeWidth={2.2} />
    <path d={`M${x},${y - 53} V${y - 24} M${x},${y - 24} L${x - 9},${y} M${x},${y - 24} L${x + 9},${y} M${x - 11},${y - 34} L${x},${y - 46} L${x + 11},${y - 34}`} />
  </g>
);

export function BarcaFig() {
  return (
    <Lienzo label="Persona en un extremo de una barca que camina hacia el otro">
      <path d="M30,226 q15,-10 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#38bdf8" strokeWidth={2} />
      <path d="M70,180 H410 L376,244 H104 Z" {...PIEZA} />
      <Persona x={110} y={180} />
      <FlechaPx x1={140} y1={146} x2={330} y2={146} color={CAL.p} />
      <T x={235} y={134} size={18} bold color={CAL.p}>3 m</T>
      <T x={110} y={98} size={18} bold>60 kg</T>
      <T x={240} y={222} size={18} bold>120 kg</T>
    </Lienzo>
  );
}

export function CruceFig() {
  return (
    <Lienzo label="Un coche hacia el este y otro hacia el norte se encuentran en un cruce">
      <path d="M20,118 H210 V20 M290,20 V118 H460 M460,198 H290 V306 M210,306 V198 H20" fill="none" stroke={CAL.muted} strokeWidth={1.6} />
      <rect x={60} y={140} width={64} height={36} rx={6} {...PIEZA} />
      <Fuerza p={[124, 158]} v={[62, 0]} color={CAL.p} label="15 m/s" off={[-14, -14]} />
      <T x={92} y={216} size={18} bold>1200 kg</T>
      <rect x={232} y={236} width={36} height={58} rx={6} {...PIEZA} />
      <Fuerza p={[250, 236]} v={[0, -62]} color={CAL.p} label="20 m/s" off={[74, 60]} />
      <T x={340} y={274} size={18} bold>800 kg</T>
      <Fuerza p={[250, 158]} v={[72, -64]} color={CAL.g} label="v" off={[14, 0]} />
    </Lienzo>
  );
}

// ── Equilibrio ────────────────────────────────────────────────────────────

export function VigaApoyosFig() {
  return (
    <Lienzo label="Viga de 4 metros apoyada en sus extremos con una persona a un metro del izquierdo">
      <BarraSolida a={[60, 180]} b={[420, 180]} g={14} />
      <Apoyo p={[68, 187]} />
      <Apoyo p={[412, 187]} />
      <Persona x={154} y={173} />
      <T x={154} y={92} size={18} bold>60 kg</T>
      <T x={300} y={166} size={18} bold>20 kg</T>
      <T x={68} y={236} size={19} bold>A</T>
      <T x={412} y={236} size={19} bold>B</T>
      <CotaPx a={[68, 250]} b={[154, 250]} label="1 m" />
      <CotaPx a={[154, 250]} b={[412, 250]} label="3 m" />
    </Lienzo>
  );
}

function BarraInclinada({ children, label }: { children: ReactNode; label: string }) {
  return (
    <Lienzo label={label}>
      <Superficie x1={40} y1={270} x2={440} y2={270} />
      {children}
    </Lienzo>
  );
}

export function BarraHiloFig() {
  const A: Pt = [90, 266];
  const B = en(A, 240, 30);
  return (
    <BarraInclinada label="Barra apoyada en el suelo a 30 grados y sujeta por un hilo a 30 grados de la vertical">
      <BarraSolida a={A} b={B} g={10} />
      <Cuerda d={`M${q(B[0])},${q(B[1])} L${q(B[0] + 58)},${q(B[1] - 100)}`} />
      <Superficie x1={300} y1={B[1] - 100} x2={430} y2={B[1] - 100} lado={-1} />
      <Linea a={B} b={[B[0], B[1] - 90]} />
      <T x={B[0] + 17} y={B[1] - 56} size={17} bold>30°</T>
      <T x={152} y={258} size={17} bold>30°</T>
      <T x={74} y={252} size={19} bold>A</T>
      <T x={B[0] + 18} y={B[1] + 18} size={19} bold>B</T>
    </BarraInclinada>
  );
}

export function BarraArticuladaFig() {
  return (
    <Lienzo label="Barra horizontal articulada en O y sujeta por un cable vertical en B">
      <Superficie x1={350} y1={50} x2={450} y2={50} lado={-1} />
      <Cuerda d="M400,50 V160" />
      <BarraSolida a={[80, 166]} b={[404, 166]} g={12} />
      <Apoyo p={[161, 172]} h={34} />
      <PuntoPx p={[161, 166]} r={5} />
      <Fuerza p={[242, 166]} v={[0, 74]} color={FZ.P} label="P" off={[16, 0]} />
      <T x={78} y={150} size={19} bold>A</T>
      <T x={161} y={150} size={19} bold>O</T>
      <T x={420} y={156} size={19} bold>B</T>
      <CotaPx a={[80, 226]} b={[161, 226]} label="x" />
      <CotaPx a={[80, 272]} b={[404, 272]} label="L" />
    </Lienzo>
  );
}

export function VigaMovilFig() {
  return (
    <Lienzo label="Viga con un apoyo fijo a la izquierda, otro móvil y un objeto en el extremo derecho">
      <BarraSolida a={[60, 160]} b={[420, 160]} g={14} />
      <Apoyo p={[66, 167]} />
      <Apoyo p={[300, 167]} color={CAL.p} />
      <Bloque p={[402, 153]} w={36} h={34} label="m" />
      <T x={220} y={144} size={19} bold>2m</T>
      <CotaPx a={[60, 220]} b={[300, 220]} label="x" />
      <CotaPx a={[60, 264]} b={[420, 264]} label="L" />
    </Lienzo>
  );
}

export function BarraEsquinaFig() {
  const O: Pt = [120, 256];
  const c = en(O, 75, 45);
  return (
    <Lienzo label="Barra a 45 grados con el extremo inferior en una pared y apoyada en la esquina de un bloque">
      <Superficie x1={114} y1={30} x2={114} y2={292} lado={1} />
      <Superficie x1={114} y1={292} x2={440} y2={292} />
      <rect x={c[0] + 3} y={c[1] + 5} width={210} height={292 - c[1] - 5} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={1.8} />
      <BarraSolida a={O} b={en(O, 300, 45)} g={9} />
      <Linea a={O} b={[164, 256]} />
      <Linea a={[c[0], c[1] - 8]} b={[c[0], 84]} />
      <CotaPx a={[114, 92]} b={[c[0], 92]} label="d" off={[0, -30]} />
      <T x={154} y={250} size={16} bold>45°</T>
    </Lienzo>
  );
}

export function EscaleraFig() {
  return (
    <Lienzo label="Escalera apoyada en una pared lisa y en un suelo rugoso">
      <Superficie x1={60} y1={276} x2={380} y2={276} />
      <Superficie x1={350} y1={30} x2={350} y2={276} lado={-1} />
      <BarraSolida a={[170, 272]} b={[345, 64]} g={9} />
      <T x={208} y={262} size={19} bold>θ</T>
      <T x={150} y={264} size={19} bold>A</T>
      <T x={100} y={264} size={19} bold color={CAL.bad}>μ</T>
      <T x={238} y={158} size={19} bold>L</T>
    </Lienzo>
  );
}

export function TablonFig() {
  const A: Pt = [130, 264];
  const B = en(A, 200, 30);
  const G = en(A, 100, 30);
  return (
    <Lienzo label="Tablón apoyado en el suelo junto a una pared, con un cable de su extremo a la pared; el triángulo es equilátero">
      <Superficie x1={124} y1={24} x2={124} y2={270} lado={1} />
      <Superficie x1={124} y1={270} x2={430} y2={270} />
      <Cuerda d={`M124,64 L${q(B[0])},${q(B[1])}`} />
      <BarraSolida a={A} b={B} g={10} />
      <Cuerda d={`M${q(G[0])},${q(G[1])} V238`} />
      <Bloque p={[G[0], 262]} w={26} h={24} color={CAL.g} />
      <T x={G[0] + 38} y={256} size={17} bold color={CAL.g}>20 N</T>
      <T x={142} y={56} size={19} bold>C</T>
      <T x={96} y={274} size={19} bold>A</T>
      <T x={B[0] + 18} y={B[1] + 6} size={19} bold>B</T>
      <T x={262} y={216} size={18} bold color={CAL.muted} anchor="start">2 m; 20 kg</T>
    </Lienzo>
  );
}

export function LamparaFig() {
  return (
    <Lienzo label="Barra horizontal articulada en la pared, sujeta por un cable inclinado, con una lámpara en el extremo">
      <Superficie x1={90} y1={30} x2={90} y2={280} lado={1} />
      <Cuerda d="M90,56 L370,180" />
      <BarraSolida a={[96, 184]} b={[374, 184]} g={11} />
      <PuntoPx p={[96, 184]} r={6} />
      <Cuerda d="M370,190 V226" />
      <path d="M352,250 L388,250 L378,226 L362,226 Z" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={408} y={250} size={19} bold>M</T>
      <T x={230} y={212} size={19} bold>m, L</T>
      <T x={312} y={174} size={19} bold>θ</T>
    </Lienzo>
  );
}

export function EsferaCuerdaFig() {
  const f = enRampa([50, 280], 25);
  const c = f(220, 60);
  return (
    <Lienzo label="Esfera en un plano inclinado sujeta por una cuerda horizontal atada a su punto más alto">
      <Rampa o={[50, 280]} L={410} ang={25} label="α" />
      <Disco c={c} r={60} />
      <Cuerda d={`M${q(c[0])},${q(c[1] - 60)} H436`} />
      <Superficie x1={436} y1={30} x2={436} y2={100} lado={-1} />
      <T x={c[0] - 20} y={c[1] + 22} size={19} bold>M</T>
    </Lienzo>
  );
}

// ── Vuelco y posición de la normal ────────────────────────────────────────

export function ArmarioFig() {
  return (
    <Lienzo label="Armario empujado en horizontal a metro y medio de altura">
      <Superficie x1={60} y1={276} x2={430} y2={276} />
      <Bloque p={[260, 276]} w={78} h={240} />
      <CentroMasas p={[260, 156]} />
      <Fuerza p={[130, 81]} v={[88, 0]} color={FZ.T} label="F" off={[-50, -12]} />
      <Linea a={[104, 81]} b={[130, 81]} />
      <CotaPx a={[112, 81]} b={[112, 276]} label="1,5 m" off={[-14, 0]} />
      <T x={260} y={26} size={18} bold color={CAL.muted}>0,6 m</T>
      <T x={346} y={160} size={18} bold>80 kg</T>
      <T x={370} y={262} size={18} bold color={CAL.bad}>μ = 0,3</T>
    </Lienzo>
  );
}

export function PrismaticoFig() {
  return (
    <Lienzo label="Bloque de 1 por 2 metros sobre dos apoyos lisos, empujado con 400 newtons a metro y medio">
      <Superficie x1={60} y1={284} x2={430} y2={284} />
      <Bloque p={[250, 268]} w={116} h={232} />
      <Apoyo p={[200, 268]} h={16} />
      <Apoyo p={[300, 268]} h={16} />
      <Fuerza p={[104, 94]} v={[86, 0]} color={FZ.T} label="400 N" off={[-46, -12]} />
      <Linea a={[90, 94]} b={[104, 94]} />
      <CotaPx a={[100, 94]} b={[100, 268]} label="1,5 m" off={[-14, 0]} />
      <CotaPx a={[352, 36]} b={[352, 268]} label="2 m" off={[52, 0]} />
      <T x={250} y={26} size={18} bold color={CAL.muted}>1 m</T>
      <T x={184} y={258} size={19} bold anchor="end">A</T>
      <T x={316} y={258} size={19} bold anchor="start">B</T>
      <CentroMasas p={[250, 152]} />
      <T x={250} y={186} size={17} bold>1000 N</T>
    </Lienzo>
  );
}

function EnPlano({ w, h, label, children, s = 230, ang = 30 }: { w: number; h: number; label: string; s?: number; ang?: number; children?: (f: ReturnType<typeof enRampa>, s: number) => ReactNode }) {
  const f = enRampa([50, 284], ang);
  return (
    <Lienzo label={label}>
      <Rampa o={[50, 284]} L={420} ang={ang} label={`${ang}°`} />
      <Bloque p={f(s)} w={w} h={h} ang={ang} />
      <CentroMasas p={f(s, h / 2)} />
      {children?.(f, s)}
    </Lienzo>
  );
}

export function PrismaPlanoFig() {
  return (
    <EnPlano w={78} h={120} label="Prisma de un metro de alto que desliza por un plano rugoso de 30 grados">
      {(f, s) => {
        const [a, b] = [f(s - 62, 40), f(s - 132, 40)];
        const t = f(s + 64, 60);
        return (
          <>
            <FlechaPx x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} color={CAL.p} />
            <T x={t[0]} y={t[1]} size={18} bold color={CAL.muted}>1 m</T>
            <T x={356} y={266} size={18} bold color={CAL.bad}>μ = 0,3</T>
          </>
        );
      }}
    </EnPlano>
  );
}

export function CuboRampaFig() {
  return (
    <EnPlano w={96} h={96} label="Cubo de 0,2 metros de lado en un plano rugoso de 30 grados">
      {(f, s) => {
        const t = f(s + 78, 48);
        return (
          <>
            <T x={t[0]} y={t[1]} size={18} bold color={CAL.muted}>0,2 m</T>
            <T x={356} y={266} size={18} bold color={CAL.bad}>μ = 0,2</T>
          </>
        );
      }}
    </EnPlano>
  );
}

export function CuboTiradoFig() {
  return (
    <EnPlano w={104} h={104} s={210} label="Cubo en un plano de 30 grados del que se tira hacia arriba por su cara superior">
      {(f, s) => {
        const p = f(s + 52, 104);
        const v = enRampa([0, 0], 30)(84);
        const t = f(s - 92, 60);
        return (
          <>
            <Fuerza p={p} v={v} color={FZ.T} label="F" off={[14, 4]} />
            <T x={t[0]} y={t[1]} size={18} bold color={CAL.muted}>40 cm</T>
            <T x={356} y={266} size={18} bold color={CAL.bad}>μ_e = 0,5</T>
          </>
        );
      }}
    </EnPlano>
  );
}

export function PatitasFig() {
  const f = enRampa([50, 284], 30);
  const [s, a, b] = [170, 56, 97];
  const xy = (p: Pt) => `${q(p[0])},${q(p[1])}`;
  const c = f(s, b);
  return (
    <Lienzo label="Bloque apoyado en un plano de 30 grados con dos patas pequeñas">
      <Rampa o={[50, 284]} L={420} ang={30} label="30°" />
      <path d={`M${xy(f(s - 74, 22))} L${xy(f(s + 74, 22))} L${xy(f(s + 74, 172))} L${xy(f(s - 74, 172))} Z`} {...PIEZA} />
      {[-a, a].map((k) => <path key={k} d={`M${xy(f(s + k - 9, 22))} L${xy(f(s + k, 1))} L${xy(f(s + k + 9, 22))} Z`} fill={CAL.axis} />)}
      <Linea a={c} b={f(s, 0)} />
      <CentroMasas p={c} />
      <T x={f(s - 14, 62)[0]} y={f(s - 14, 62)[1]} size={19} bold>b</T>
      <CotaPx a={f(s, 36)} b={f(s + a, 36)} label="" />
      <T x={f(s + a / 2, 50)[0]} y={f(s + a / 2, 50)[1] + 4} size={19} bold>a</T>
    </Lienzo>
  );
}

export function PrismaSueloFig() {
  return (
    <Lienzo label="Prisma de altura h empujado en horizontal a media altura por un suelo rugoso">
      <Superficie x1={60} y1={260} x2={430} y2={260} />
      <Bloque p={[250, 260]} w={110} h={190} />
      <CentroMasas p={[250, 165]} />
      <Fuerza p={[104, 165]} v={[88, 0]} color={FZ.T} label="F" off={[-46, -12]} />
      <CotaPx a={[330, 70]} b={[330, 260]} label="h" off={[34, 0]} />
      <T x={100} y={246} size={19} bold color={CAL.bad}>μ</T>
    </Lienzo>
  );
}

export function SemiesferaFig() {
  const c: Pt = [220, 160];
  const [i, d] = [en(c, 110, 160), en(c, 110, -20)];
  const g = en(c, 41, 250);
  return (
    <Lienzo label="Semiesfera arrastrada por el suelo con la cara plana inclinada 20 grados">
      <Superficie x1={60} y1={270} x2={440} y2={270} />
      <path d={`M${q(d[0])},${q(d[1])} A110,110 0 0 1 ${q(i[0])},${q(i[1])} Z`} {...PIEZA} />
      <Linea a={c} b={[c[0], 270]} />
      <Linea a={c} b={[c[0] + 130, c[1]]} />
      <T x={c[0] + 76} y={c[1] + 20} size={17} bold>20°</T>
      <CentroMasas p={g} />
      <T x={g[0] - 20} y={g[1] + 8} size={19} bold>G</T>
      <Fuerza p={d} v={[90, 0]} color={FZ.T} label="F" off={[14, 6]} />
      <T x={c[0] + 14} y={236} size={19} bold color={CAL.muted}>R</T>
    </Lienzo>
  );
}

// ── Momento de inercia y rotación ─────────────────────────────────────────

export function PenduloRelojFig() {
  return (
    <Lienzo label="Péndulo formado por una barra de un metro y un disco de 10 centímetros de radio">
      <Superficie x1={180} y1={30} x2={300} y2={30} lado={-1} />
      <BarraSolida a={[240, 34]} b={[240, 230]} g={10} />
      <Disco c={[240, 256]} r={26} />
      <PuntoPx p={[240, 36]} r={6} color={CAL.bad} />
      <CotaPx a={[180, 34]} b={[180, 230]} label="1 m" off={[-8, 0]} />
      <T x={284} y={140} size={18} bold>3 kg</T>
      <T x={276} y={262} size={18} bold anchor="start">2 kg; R = 10 cm</T>
    </Lienzo>
  );
}

export function BarraSoltadaFig() {
  return (
    <Lienzo label="Barra horizontal que se suelta y gira alrededor de su extremo O hasta la vertical">
      <Superficie x1={110} y1={70} x2={150} y2={70} lado={-1} />
      <BarraSolida a={[130, 78]} b={[350, 78]} />
      <BarraSolida a={[130, 78]} b={[130, 298]} dashed color={CAL.muted} />
      <PuntoPx p={[130, 78]} r={6} />
      <Giro c={[130, 78]} r={150} desde={-8} hasta={-80} color={CAL.p} />
      <T x={108} y={92} size={19} bold>O</T>
      <T x={366} y={84} size={19} bold>A</T>
      <T x={250} y={62} size={18} bold>1,6 m; 15 kg</T>
    </Lienzo>
  );
}

export function DosHilosFig() {
  return (
    <Lienzo label="Varilla horizontal colgada de dos hilos, uno de ellos cortado">
      <Superficie x1={70} y1={40} x2={410} y2={40} lado={-1} />
      <Cuerda d="M110,40 V190" />
      <Cuerda d="M370,40 V100 M370,124 V190" />
      <T x={394} y={118} size={20} bold color={CAL.bad}>✂</T>
      <BarraSolida a={[106, 194]} b={[374, 194]} g={10} />
      <PuntoPx p={[110, 194]} r={5} />
      <T x={92} y={200} size={19} bold>O</T>
      <Fuerza p={[370, 200]} v={[0, 66]} color={CAL.g} label="a" off={[16, 0]} />
      <CotaPx a={[110, 140]} b={[370, 140]} label="L" />
    </Lienzo>
  );
}

export function DiscoOblicuaFig() {
  const c: Pt = [190, 160];
  const p: Pt = [310, 160];
  return (
    <Lienzo label="Disco visto desde arriba con una fuerza en el borde que forma 37 grados con el radio">
      <Disco c={c} r={120} />
      <Linea a={c} b={[410, 160]} />
      <T x={250} y={182} size={18} bold>0,9 m</T>
      <Fuerza p={p} v={[88, -66]} color={FZ.T} label="30 N" off={[22, -4]} />
      <T x={362} y={150} size={17} bold>37°</T>
      <Giro c={c} r={60} desde={60} hasta={150} color={CAL.p} />
    </Lienzo>
  );
}

// ── Poleas con masa ───────────────────────────────────────────────────────

type Carga = { label: string; y: number; w?: number; h?: number; color?: string };

function Colgados({ label, r = 56, izq, dcha, disco, suelo = false, children }: { label: string; r?: number; izq: Carga; dcha: Carga; disco?: string; suelo?: boolean; children?: ReactNode }) {
  const c: Pt = [220, 90];
  return (
    <Lienzo label={label}>
      <Superficie x1={150} y1={24} x2={290} y2={24} lado={-1} />
      <Linea a={[220, 24]} b={c} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d={`M${c[0] - r},${izq.y} V${c[1]} M${c[0] + r},${dcha.y} V${c[1]}`} />
      <Disco c={c} r={r} />
      {disco && <T x={c[0]} y={c[1] + 30} size={16} bold color={CAL.f}>{disco}</T>}
      {([[izq, -1], [dcha, 1]] as const).map(([b, k]) => <Bloque key={k} p={[c[0] + k * r, b.y + (b.h ?? 44)]} w={b.w ?? 60} h={b.h ?? 44} label={b.label} color={b.color} />)}
      {suelo && <Superficie x1={70} y1={290} x2={430} y2={290} />}
      {children}
    </Lienzo>
  );
}

export const AtwoodFig = () => (
  <Colgados label="Polea de 5 kg colgada del techo con bloques de 7,5 y 12,5 kg" r={60} disco="5 kg" izq={{ label: "7,5 kg", y: 206, w: 66, h: 42 }} dcha={{ label: "12,5 kg", y: 186, w: 78, h: 56, color: CAL.p }}>
    <Linea a={[220, 90]} b={en([220, 90], 60, 40)} />
    <T x={332} y={62} size={18} bold color={CAL.muted}>R = 0,3 m</T>
  </Colgados>
);

export const PoleaEnergiaFig = () => (
  <Colgados label="Polea con masa y dos bloques, el mayor a la derecha" disco="m_P" izq={{ label: "m", y: 200, w: 46, h: 38 }} dcha={{ label: "M", y: 170, w: 62, h: 52, color: CAL.p }}>
    <Fuerza p={[336, 172]} v={[0, 84]} color={CAL.g} label="h" off={[16, -36]} />
  </Colgados>
);

export const CubetaInerciaFig = () => (
  <Colgados label="Cubeta de 12 kg a 2 metros del suelo y contrapeso de 4 kg en el suelo" r={50} suelo izq={{ label: "4 kg", y: 252, w: 54, h: 38 }} dcha={{ label: "12 kg", y: 158, w: 66, h: 48, color: CAL.p }}>
    <Linea a={[304, 206]} b={[380, 206]} />
    <CotaPx a={[366, 206]} b={[366, 290]} label="2 m" off={[54, 0]} />
    <T x={330} y={62} size={18} bold color={CAL.muted}>R = 0,5 m</T>
  </Colgados>
);

export const SerieFig = () => (
  <Colgados label="Dos bloques colgados en serie a la izquierda y uno en el suelo a la derecha" r={50} disco="M" suelo izq={{ label: "m", y: 156, w: 48, h: 34 }} dcha={{ label: "M", y: 244, w: 62, h: 46, color: CAL.p }}>
    <Cuerda d="M170,190 V210" />
    <Bloque p={[170, 256]} w={62} h={46} label="M" color={CAL.p} />
  </Colgados>
);

export function RuedaPlanoFig() {
  const f = enRampa([50, 280], 20);
  const c = f(392, 40);
  const [a, b] = [f(222, 22), f(392, 22)];
  return (
    <Lienzo label="Bloque que baja por un plano liso de 20 grados y tira de una cuerda enrollada en una rueda">
      <Rampa o={[50, 280]} L={350} ang={20} label="20°" />
      <Linea a={f(350)} b={c} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d={`M${q(a[0])},${q(a[1])} L${q(b[0])},${q(b[1])}`} />
      <Disco c={[c[0], c[1]]} r={34} />
      <Bloque p={f(190)} w={64} h={44} ang={20} label="2 kg" />
      <T x={c[0] - 6} y={c[1] - 46} size={18} bold>0,20 m</T>
    </Lienzo>
  );
}

function Mesa({ label, a, b, polea, muelle, yb = 200, mu, children }: { label: string; a: string; b: string; polea?: string; muelle?: string; yb?: number; mu?: string; children?: ReactNode }) {
  return (
    <Lienzo label={label}>
      <Superficie x1={60} y1={150} x2={310} y2={150} />
      <line x1={310} y1={150} x2={310} y2={290} stroke={CAL.axis} strokeWidth={2} />
      <Linea a={[310, 150]} b={[336, 150]} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d={`M210,126 H336 M360,150 V${yb}`} />
      <Disco c={[336, 150]} r={24} />
      <Bloque p={[180, 150]} w={68} h={48} label={a} />
      <Bloque p={[360, yb + 46]} w={60} h={46} label={b} color={CAL.p} />
      {muelle && (
        <>
          <Superficie x1={60} y1={86} x2={60} y2={150} lado={1} />
          <Muelle a={[60, 126]} b={[146, 126]} vueltas={6} />
          <T x={104} y={102} size={18} bold>{muelle}</T>
        </>
      )}
      {mu && <T x={180} y={190} size={18} bold color={CAL.bad}>{mu}</T>}
      {polea && <T x={360} y={112} size={18} bold color={CAL.f}>{polea}</T>}
      {children}
    </Lienzo>
  );
}

export const MesaUnoFig = () => <Mesa label="Bloque de 4 kg en una mesa rugosa unido a otro de 1 kg que cuelga" a="4 kg" b="1 kg" mu="μ = 0,2" />;
export const MesaDosFig = () => <Mesa label="Bloque de 4 kg en una mesa unido a otro de 2 kg que cuelga, con polea de medio kilo" a="4 kg" b="2 kg" polea="0,5 kg" />;
export const MesaMuelleFig = () => <Mesa label="Bloque A unido a un muelle y, por una polea con inercia, a un bloque B que cuelga" a="A" b="B" muelle="k" mu="μ = 0,2" polea="R, I" />;
export const MesaAlturaFig = () => (
  <Mesa label="Bloque de 4 kg en una mesa lisa y otro de 2 kg que cuelga a 10 centímetros del suelo" a="4 kg" b="2 kg" polea="R = 0,20 m" yb={196}>
    <Superficie x1={312} y1={286} x2={450} y2={286} />
    <Linea a={[390, 242]} b={[414, 242]} />
    <CotaPx a={[404, 242]} b={[404, 286]} label="10 cm" off={[62, 0]} />
  </Mesa>
);

export function TornoFig() {
  return (
    <Lienzo label="Torno cilíndrico de 60 kg que sube una carga de 10 kg">
      <Cuerda d="M264,90 V210" />
      <Disco c={[200, 90]} r={64} />
      <Giro c={[200, 90]} r={40} desde={-60} hasta={150} color={CAL.p} />
      <T x={146} y={36} size={19} bold color={CAL.p}>M</T>
      <Apoyo p={[200, 94]} h={90} />
      <Superficie x1={130} y1={184} x2={250} y2={184} />
      <Bloque p={[264, 254]} w={64} h={44} label="10 kg" />
      <Fuerza p={[324, 250]} v={[0, -60]} color={CAL.g} label="a" off={[16, 10]} />
      <T x={348} y={72} size={18} bold>60 kg; Ø 40 cm</T>
    </Lienzo>
  );
}

export function PoleasSoldadasFig() {
  const c: Pt = [220, 112];
  return (
    <Lienzo label="Dos poleas soldadas de radios distintos con una masa colgada de cada una">
      <Cuerda d="M136,112 V210" />
      <Disco c={c} r={84} />
      <circle cx={220} cy={112} r={28} fill="#ffffff" stroke={CAL.f} strokeWidth={2} />
      <Cuerda d="M248,112 V226" />
      <PuntoPx p={c} r={4} />
      <Linea a={c} b={en(c, 84, 130)} />
      <T x={352} y={70} size={18} bold>R₁ = 1,2 m</T>
      <T x={352} y={98} size={18} bold>R₂ = 0,4 m</T>
      <T x={194} y={62} size={18} bold>R₁</T>
      <Bloque p={[136, 254]} w={52} h={44} label="m₁" />
      <Bloque p={[248, 286]} w={70} h={60} label="m₂" color={CAL.p} />
    </Lienzo>
  );
}

export function TamborFig() {
  return (
    <Lienzo label="Tambor que cae desenrollándose de una cuerda vertical">
      <Superficie x1={190} y1={30} x2={330} y2={30} lado={-1} />
      <Cuerda d="M280,30 V150" />
      <Disco c={[220, 150]} r={60} />
      <Linea a={[220, 150]} b={en([220, 150], 60, 130)} />
      <T x={214} y={122} size={19} bold>R</T>
      <Giro c={[220, 150]} r={34} desde={200} hasta={330} color={CAL.p} />
      <Fuerza p={[120, 130]} v={[0, 80]} color={CAL.g} label="a" off={[-16, -20]} />
      <CotaPx a={[340, 150]} b={[340, 286]} label="3 m" off={[52, 0]} />
    </Lienzo>
  );
}

export function ContrapesoFig() {
  const f = enRampa([40, 284], 37);
  const c = f(326, 4);
  const [a, b] = [f(190, 24), f(326, 24)];
  return (
    <Lienzo label="Bloque de 50 kg en un plano de 37 grados unido a un contrapeso por una polea">
      <Rampa o={[40, 284]} L={306} ang={37} label="37°" />
      <Cuerda d={`M${q(a[0])},${q(a[1])} L${q(b[0])},${q(b[1])} M${q(c[0] + 20)},${q(c[1])} V200`} />
      <Disco c={c} r={20} />
      <Bloque p={f(160)} w={72} h={48} ang={37} label="50 kg" />
      <Bloque p={[c[0] + 20, 244]} w={52} h={44} label="m" color={CAL.p} />
      <T x={400} y={76} size={18} bold color={CAL.f}>R, I</T>
    </Lienzo>
  );
}

// ── Energía de rotación ───────────────────────────────────────────────────

export function CarreraFig() {
  const f = enRampa([60, 280], 28);
  return (
    <Lienzo label="Cilindro y esfera que ruedan sin deslizar por una rampa de un metro de altura">
      <Rampa o={[60, 280]} L={390} ang={28} label="" />
      <Disco c={f(330, 26)} r={26} marca={60} />
      <Giro c={f(330, 26)} r={40} desde={90} hasta={170} color={CAL.p} />
      <CotaPx a={[422, 97]} b={[422, 280]} label="1 m" off={[52, 0]} />
    </Lienzo>
  );
}

export function ResorteTechoFig() {
  return (
    <Lienzo label="Bloque colgado de una cuerda que pasa por una polea del techo y se une a un muelle fijo al suelo">
      <Superficie x1={160} y1={24} x2={300} y2={24} lado={-1} />
      <Superficie x1={90} y1={286} x2={390} y2={286} />
      <Linea a={[230, 24]} b={[230, 74]} color={CAL.ink} dashed={false} width={4} />
      <Cuerda d="M184,170 V74 M276,160 V74" />
      <Disco c={[230, 74]} r={46} />
      <Muelle a={[184, 170]} b={[184, 286]} vueltas={8} />
      <T x={156} y={234} size={19} bold>k</T>
      <Bloque p={[276, 202]} w={58} h={42} label="2 kg" />
      <Bloque p={[276, 254]} w={58} h={42} dashed color={CAL.muted} />
      <CotaPx a={[330, 181]} b={[330, 233]} label="16 cm" off={[66, 0]} />
    </Lienzo>
  );
}
