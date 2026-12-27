"use client";

import { CAL, q } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { ArcoCargado, Carga, HiloCargado, PuntoCampo, Vector } from "../../uni-oye/campo";
import { Capas, OYE, Pastilla, polar } from "../../uni-oye/capas";

/** Figuras de los ejercicios del tema 1. beat 0 = datos; beat k = tras el paso k. */
type P = { beat: number };

/** Carga cuyo signo se pide: neutra hasta que un paso lo decide. */
const Incognita = ({ x, y, texto, dx = 0, dy = 0, r }: { x: number; y: number; texto: string; dx?: number; dy?: number; r: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={CAL.ink} strokeWidth={2} />
    <T x={x} y={y + 6} size={17} bold>?</T>
    <T x={x + dx} y={y + dy + 6} size={17} bold>{texto}</T>
  </g>
);

const cota = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />;

export function TerceraFig({ beat }: P) {
  return (
    <Lienzo label="Cargas en tres vértices de un cuadrado y campos en el origen">
      <line x1={60} y1={130} x2={420} y2={130} stroke={CAL.axis} />
      <line x1={240} y1={20} x2={240} y2={300} stroke={CAL.axis} />
      <Carga x={120} y={130} signo={-1} texto="−q" dy={-24} r={13} />
      <Carga x={240} y={250} signo={1} texto="+q" dx={-28} dy={0} r={13} />
      {beat >= 5 ? <Carga x={360} y={250} signo={-1} texto="Q" dx={28} dy={0} r={13} /> : <Incognita x={360} y={250} texto="Q" dx={28} r={13} />}
      <T x={120} y={160} size={16} color={CAL.muted}>(−d, 0)</T>
      <T x={240} y={290} size={16} color={CAL.muted}>(0, −d)</T>
      <T x={360} y={290} size={16} color={CAL.muted}>(d, −d)</T>
      {beat >= 1 && <Vector x={240} y={130} vx={-70} vy={0} color={OYE.menos} texto="E₁" dx={-4} dy={-10} />}
      {beat >= 2 && <Vector x={240} y={130} vx={0} vy={70} color={OYE.mas} texto="E₂" dx={18} dy={4} />}
      {beat >= 3 && <Vector x={240} y={130} vx={70} vy={-70} color={OYE.E} texto="E₃" dx={16} dy={8} />}
      <PuntoCampo x={240} y={130} nombre="O" dx={-14} dy={22} />
    </Lienzo>
  );
}

export function BaseFig({ beat }: P) {
  return (
    <Lienzo label="Triángulo equilátero con dos cargas negativas en la base y una carga en la altura">
      <path d="M 130 270 L 350 270 L 240 80 Z" fill="none" stroke={CAL.muted} strokeWidth={1.6} />
      {cota(240, 270, 240, 80)}
      <Carga x={130} y={270} signo={-1} texto="−q" dx={-30} dy={0} r={13} />
      <Carga x={350} y={270} signo={-1} texto="−q" dx={32} dy={0} r={13} />
      {beat >= 3 ? <Carga x={240} y={190} signo={1} texto="+Q" dx={30} dy={0} r={12} /> : <Incognita x={240} y={190} texto="carga" dx={40} r={12} />}
      <T x={170} y={172} size={18}>l</T>
      <T x={224} y={236} size={18}>d</T>
      <T x={240} y={296} size={18}>O</T>
      {beat >= 1 && beat < 2 && (
        <>
          <Vector x={240} y={80} vx={-30} vy={-52} color={OYE.menos} />
          <Vector x={240} y={80} vx={30} vy={-52} color={OYE.menos} />
        </>
      )}
      {beat >= 2 && <Vector x={240} y={80} vx={0} vy={-60} color={OYE.menos} texto="E base" dx={40} dy={-4} />}
      {beat >= 3 && <Vector x={240} y={80} vx={0} vy={60} color={OYE.mas} texto="E de Q" dx={40} dy={8} />}
      <PuntoCampo x={240} y={80} nombre="C" dx={-18} dy={4} />
    </Lienzo>
  );
}

export function EjeXFig({ beat }: P) {
  return (
    <Lienzo label="Dos cargas sobre el eje x y campos en el origen">
      <line x1={30} y1={160} x2={450} y2={160} stroke={CAL.axis} strokeWidth={1.4} />
      {beat >= 3 ? <Carga x={60} y={160} signo={-1} texto="q₂" dy={-28} r={13} /> : <Incognita x={60} y={160} texto="q₂" dy={-28} r={13} />}
      <Carga x={360} y={160} signo={-1} texto="q₁" dy={-28} r={13} />
      <T x={60} y={200} size={16} color={CAL.muted}>x = −1,20 m</T>
      <T x={360} y={200} size={16} color={CAL.muted}>x = 0,60 m</T>
      {beat >= 1 && <Vector x={260} y={116} vx={80} vy={0} color={OYE.menos} texto="E₁ = 100" dx={-30} dy={-12} />}
      {beat >= 2 && <Vector x={260} y={232} vx={-40} vy={0} color={OYE.menos} texto="E₂ = 50" dx={0} dy={28} />}
      <PuntoCampo x={260} y={160} nombre="O" dx={0} dy={28} />
    </Lienzo>
  );
}

export function SectorFig({ beat }: P) {
  const O = [240, 290] as const;
  const a1 = polar(O[0], O[1], 120, 135);
  const a2 = polar(O[0], O[1], 240, 135);
  const b1 = polar(O[0], O[1], 120, 45);
  const b2 = polar(O[0], O[1], 240, 45);
  return (
    <Lienzo label="Alambre formado por dos arcos de 90 grados y dos tramos radiales">
      <ArcoCargado cx={O[0]} cy={O[1]} r={120} desde={45} hasta={135} n={4} />
      <ArcoCargado cx={O[0]} cy={O[1]} r={240} desde={45} hasta={135} n={8} />
      <HiloCargado a={a1} b={a2} n={3} />
      <HiloCargado a={b1} b={b2} n={3} />
      {cota(O[0], O[1], a1[0], a1[1])}
      {cota(O[0], O[1], b1[0], b1[1])}
      <T x={188} y={266} size={18}>R</T>
      <T x={240} y={152} size={18} bold>{beat >= 1 ? "V₁" : ""}</T>
      <T x={240} y={32} size={18} bold>{beat >= 2 ? "V₂" : ""}</T>
      <T x={368} y={140} size={18} bold>{beat >= 3 ? "V₃" : ""}</T>
      <T x={112} y={140} size={18} bold>{beat >= 3 ? "V₃" : ""}</T>
      <T x={392} y={70} size={18}>2R</T>
      <PuntoCampo x={O[0]} y={O[1]} nombre="O" dx={0} dy={24} />
    </Lienzo>
  );
}

export function CuadranteFig({ beat }: P) {
  const O = [200, 220] as const;
  return (
    <Lienzo label="Cuarto de circunferencia cargado y campo en su centro">
      <line x1={60} y1={220} x2={420} y2={220} stroke={CAL.axis} />
      <line x1={200} y1={20} x2={200} y2={308} stroke={CAL.axis} />
      <ArcoCargado cx={O[0]} cy={O[1]} r={170} desde={0} hasta={90} n={6} />
      <T x={285} y={244} size={17}>R = 64 cm</T>
      <T x={366} y={84} size={18} bold color={OYE.mas}>+1,5 nC</T>
      {beat >= 2 && beat < 4 && <Vector x={200} y={220} vx={-70} vy={0} texto="E_x" dx={-18} dy={-8} />}
      {beat >= 4 && <Vector x={200} y={220} vx={-64} vy={-64} texto="E" dx={-16} dy={8} />}
      <PuntoCampo x={200} y={220} nombre="O" dx={14} dy={-10} />
    </Lienzo>
  );
}

export function HuecoFig({ beat }: P) {
  return (
    <Lienzo label="Esfera con hueco concéntrico y punto P en la parte cargada">
      <Capas cx={240} cy={160} escala={68} capas={[{ de: 1, a: 2, tipo: "aislante" }]} radios={[{ r: 1, texto: "R", ang: 210 }, { r: 2, texto: "2R", ang: 135 }]} gauss={beat >= 1 ? { r: 1.5 } : undefined} />
      <PuntoCampo x={342} y={160} dx={2} dy={24} />
      {beat >= 4 && <Vector x={342} y={160} vx={56} vy={0} texto="E" dx={14} dy={6} />}
    </Lienzo>
  );
}

export function CorazaFig({ beat }: P) {
  const e = 2;
  const punto = beat >= 5 ? 75 : beat >= 4 ? 50 : beat >= 3 ? 25 : 0;
  return (
    <Lienzo label="Esfera aislante rodeada por una capa conductora">
      <Capas cx={154} cy={160} escala={e} capas={[{ de: 45, a: 65, tipo: "conductor" }, { a: 15, tipo: "aislante" }]} gauss={punto ? { r: punto } : undefined} />
      <T x={312} y={70} size={17} anchor="start">esfera: 15 cm</T>
      <T x={312} y={96} size={17} anchor="start">capa: 45 a 65 cm</T>
      <T x={312} y={122} size={17} anchor="start">carga capa:</T>
      <T x={312} y={146} size={17} anchor="start">1,17 nC</T>
      {punto > 0 && <T x={312} y={220} size={20} bold color={CAL.p} anchor="start">{`r = ${punto} cm`}</T>}
    </Lienzo>
  );
}

export function BarraFig({ beat }: P) {
  const e = 14;
  const radio = beat >= 5 ? 0 : beat >= 4 ? 15 : beat >= 3 ? 8 : beat >= 2 ? 5 : 0;
  return (
    <Lienzo label="Corte de una barra cilíndrica cargada dentro de una corteza conductora">
      <circle cx={162} cy={160} r={10 * e} fill="none" stroke={OYE.metalBorde} strokeWidth={6} />
      <Capas cx={162} cy={160} escala={e} capas={[{ a: 6, tipo: "aislante" }]} gauss={radio ? { r: radio * (radio === 15 ? 0.75 : 1) } : undefined} />
      <T x={326} y={52} size={17} anchor="start">barra: 6 cm</T>
      <T x={326} y={78} size={17} anchor="start" color={OYE.mas}>Q₁ = +2 nC</T>
      <T x={326} y={116} size={17} anchor="start">corteza: 10 cm</T>
      <T x={326} y={142} size={17} anchor="start" color={OYE.menos}>Q₂ = −4 nC</T>
      <T x={326} y={180} size={17} anchor="start">largo: 200 m</T>
      {radio > 0 && <T x={326} y={236} size={20} bold color={CAL.p} anchor="start">{`r = ${radio} cm`}</T>}
      {beat >= 5 && <T x={326} y={236} size={17} bold anchor="start">cara int.: −2 nC</T>}
      {beat >= 5 && <T x={326} y={262} size={17} bold anchor="start">cara ext.: −2 nC</T>}
    </Lienzo>
  );
}

export function LaminaGruesaFig({ beat }: P) {
  return (
    <Lienzo label="Lámina gruesa de espesor e con los puntos O, B y A">
      <rect x={90} y={40} width={120} height={220} fill={OYE.aislante} />
      <line x1={90} y1={40} x2={90} y2={260} stroke={OYE.metalBorde} strokeWidth={2} />
      <line x1={210} y1={40} x2={210} y2={260} stroke={OYE.metalBorde} strokeWidth={2} />
      {cota(150, 40, 150, 260)}
      <line x1={40} y1={160} x2={440} y2={160} stroke={CAL.axis} />
      {beat >= 1 && beat < 2 && <rect x={60} y={90} width={270} height={44} fill="none" stroke={CAL.p} strokeWidth={2.4} strokeDasharray="7 5" />}
      {beat === 2 && <rect x={114} y={90} width={72} height={44} fill="none" stroke={CAL.p} strokeWidth={2.4} strokeDasharray="7 5" />}
      <PuntoCampo x={150} y={160} nombre="O" dx={-12} dy={22} />
      <PuntoCampo x={186} y={160} nombre="B" dx={4} dy={22} />
      <PuntoCampo x={330} y={160} nombre="A" dx={4} dy={22} />
      {beat >= 1 && <Vector x={330} y={160} vx={60} vy={0} texto="E_A" dx={20} dy={6} />}
      {beat >= 2 && <Vector x={186} y={198} vx={36} vy={0} texto="E_B" dx={20} dy={6} />}
      <T x={168} y={62} size={20} bold>ρ</T>
      <line x1={90} y1={278} x2={210} y2={278} stroke={CAL.ink} strokeWidth={1.5} />
      <T x={150} y={302} size={18}>e</T>
      <line x1={210} y1={278} x2={330} y2={278} stroke={CAL.ink} strokeWidth={1.5} />
      <T x={270} y={302} size={18}>e</T>
    </Lienzo>
  );
}

export function CilindroAbFig({ beat }: P) {
  return (
    <Lienzo label="Cilindro infinito cargado y dos puntos en la misma perpendicular">
      <rect x={50} y={30} width={80} height={260} fill={OYE.aislante} stroke={OYE.metalBorde} strokeWidth={2} />
      {cota(90, 20, 90, 300)}
      <line x1={90} y1={160} x2={440} y2={160} stroke={CAL.axis} strokeWidth={1.4} />
      <T x={90} y={60} size={20} bold>ρ</T>
      <line x1={90} y1={112} x2={130} y2={112} stroke={CAL.ink} strokeWidth={1.5} />
      <T x={110} y={104} size={17}>R</T>
      <PuntoCampo x={170} y={160} nombre="A" dx={0} dy={28} />
      <PuntoCampo x={290} y={160} nombre="B" dx={0} dy={28} />
      <T x={170} y={220} size={17} color={CAL.muted}>2R</T>
      <T x={290} y={220} size={17} color={CAL.muted}>5R</T>
      {beat >= 1 && <Vector x={170} y={126} vx={70} vy={0} texto="E" dx={14} dy={6} />}
      {beat >= 1 && <Vector x={290} y={126} vx={30} vy={0} />}
      {beat >= 2 && <line x1={170} y1={160} x2={290} y2={160} stroke={CAL.p} strokeWidth={5} />}
    </Lienzo>
  );
}

export function DosEsferasFig({ beat }: P) {
  const u = 48;
  const X = (x: number) => q(110 + x * u);
  const Y = (y: number) => q(206 - y * u);
  return (
    <Lienzo label="Dos esferas de densidades opuestas y los puntos A, B y C">
      <circle cx={X(0)} cy={Y(0)} r={2 * u} fill="#fecaca" fillOpacity={0.55} stroke={OYE.mas} strokeWidth={2} />
      <circle cx={X(4)} cy={Y(3)} r={u} fill="#bfdbfe" fillOpacity={0.7} stroke={OYE.menos} strokeWidth={2} />
      {cota(X(0), Y(0), X(4), Y(3))}
      {cota(X(0), Y(0), X(4), Y(0))}
      {cota(X(4), Y(0), X(4), Y(3))}
      <PuntoCampo x={X(0)} y={Y(0)} nombre="O" dx={-14} dy={22} />
      <PuntoCampo x={X(4)} y={Y(3)} nombre="O′" dx={20} dy={-6} />
      <PuntoCampo x={X(4)} y={Y(0)} nombre="A" dx={0} dy={26} />
      <PuntoCampo x={X(0.8)} y={Y(0.6)} nombre="B" dx={-12} dy={-8} />
      <PuntoCampo x={X(2.4)} y={Y(1.8)} nombre="C" dx={-12} dy={-8} />
      <T x={X(-0.9)} y={Y(0.6)} size={20} bold color={OYE.mas}>+ρ</T>
      <T x={X(3.55)} y={Y(3.2)} size={20} bold color={OYE.menos}>−ρ</T>
      {beat >= 1 && beat < 5 && <Vector x={X(4)} y={Y(0)} vx={72} vy={0} color={OYE.mas} texto="E₁" dx={10} dy={22} />}
      {beat >= 2 && beat < 5 && <Vector x={X(4)} y={Y(0)} vx={0} vy={34} color={OYE.menos} texto="E₂" dx={-18} dy={4} />}
      {beat >= 3 && beat < 5 && <Vector x={X(4)} y={Y(0)} vx={72} vy={34} texto="E_A" dx={20} dy={-2} />}
      {beat >= 5 && <Vector x={X(0.8)} y={Y(0.6)} vx={48} vy={36} texto={beat >= 6 ? "E_B" : ""} dx={16} dy={14} />}
    </Lienzo>
  );
}

export function HuecoCorazaFig({ beat }: P) {
  return (
    <Lienzo label="Esfera hueca cargada dentro de una carcasa conductora">
      <Capas cx={180} cy={160} escala={34}
        capas={[{ de: 3, a: 4, tipo: "conductor" }, { de: 1, a: 2, tipo: "aislante" }]}
        cargas={beat >= 4 ? [{ r: 3, signo: 1, lado: "fuera" }, { r: 4, signo: -1 }] : []}
        centro={beat >= 6 ? 1 : undefined}
        gauss={beat >= 1 && beat <= 3 ? { r: [0.6, 1.5, 2.5][beat - 1]! } : undefined} />
      {[{ r: 1, t: "R_0", y: 84 }, { r: 2, t: "R_1", y: 124 }, { r: 3, t: "R_2", y: 164 }, { r: 4, t: "R_3", y: 204 }].map((c) => {
        const [x, y] = polar(180, 160, c.r * 34, c.r % 2 ? 12 : -12);
        return (
          <g key={c.t}>
            <line x1={x} y1={y} x2={370} y2={c.y} stroke={CAL.muted} strokeWidth={1.2} />
            <circle cx={x} cy={y} r={3} fill={CAL.ink} />
            <T x={378} y={c.y + 6} size={18} anchor="start">{c.t}</T>
          </g>
        );
      })}
      <Pastilla x={180} y={212} texto="−ρ" color={OYE.menos} />
      {beat >= 1 && beat <= 3 && <T x={440} y={300} size={17} bold color={CAL.p} anchor="end">superficie de Gauss</T>}
      {beat >= 6 && <FlechaPx x1={420} y1={262} x2={198} y2={164} color={OYE.mas} width={2} />}
      {beat >= 6 && <T x={430} y={268} size={18} bold color={OYE.mas} anchor="start">+q</T>}
    </Lienzo>
  );
}
