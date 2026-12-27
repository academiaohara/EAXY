"use client";

import type { ReactNode } from "react";
import { CAL } from "../../uni-calc/dibujo";
import { Grafica, Rotulo, Segmento } from "../../uni-calc/grafica";
import { CA, Cuerpo, Hielo, Resistencia, Termometro, Vaso } from "../../uni-myt/calor";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { CotaPx } from "../../uni-myt/energia";
import { Linea } from "../../uni-myt/escenas";

/** Figuras de los ejercicios del Tema 5 de Mecánica y Termodinámica (termometría y calorimetría). */

// ── Dilatación ────────────────────────────────────────────────────────────

export function AnilloFig() {
  return (
    <Lienzo label="Anillo de acero de 59,94 milímetros de diámetro interior y eje de 60 milímetros">
      <path d="M40,150 a90,90 0 1 0 180,0 a90,90 0 1 0 -180,0 M72,150 a58,58 0 1 1 116,0 a58,58 0 1 1 -116,0" fill={CA.agua} fillRule="evenodd" stroke={CA.frio} strokeWidth={2} />
      <Linea a={[72, 150]} b={[188, 150]} />
      <T x={130} y={140} size={18} bold>59,94 mm</T>
      <T x={130} y={276} size={18} bold color={CA.frio}>anillo; 20 °C</T>
      <circle cx={350} cy={150} r={62} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2} />
      <Linea a={[288, 150]} b={[412, 150]} />
      <T x={350} y={140} size={18} bold>60,00 mm</T>
      <T x={350} y={276} size={18} bold color={CAL.muted}>eje</T>
    </Lienzo>
  );
}

export function PlacaFig() {
  return (
    <Lienzo label="Placa de 50 por 40 centímetros con un agujero de 5 centímetros de radio">
      <path d="M115,40 h250 v200 h-250 Z M215,140 a25,25 0 1 0 50,0 a25,25 0 1 0 -50,0" fill={CA.agua} fillRule="evenodd" stroke={CA.frio} strokeWidth={2} />
      <Linea a={[240, 140]} b={[258, 122]} dashed={false} color={CAL.ink} />
      <T x={290} y={118} size={18} bold>5 cm</T>
      <CotaPx a={[115, 262]} b={[365, 262]} label="50 cm" />
      <CotaPx a={[96, 40]} b={[96, 240]} label="40 cm" />
    </Lienzo>
  );
}

export function DepositoFig() {
  return (
    <Lienzo label="Depósito de acero lleno de gasolina hasta el borde, antes y después de calentarse">
      <Vaso x={50} y={90} w={140} h={150} nivel={1} color="#fde68a" />
      <T x={120} y={172} size={19} bold>50 L</T>
      <T x={120} y={276} size={18} bold color={CA.frio}>10 °C</T>
      <FlechaPx x1={212} y1={166} x2={262} y2={166} color={CA.cal} width={4} />
      <Vaso x={286} y={86} w={144} h={154} nivel={1} color="#fde68a" />
      <path d="M286,88 Q358,66 430,88 M434,92 q12,22 8,42 M282,92 q-12,22 -8,42" fill="none" stroke="#b45309" strokeWidth={3} strokeLinecap="round" />
      <T x={358} y={54} size={18} bold color="#b45309">ΔV</T>
      <T x={358} y={276} size={18} bold color={CA.cal}>35 °C</T>
    </Lienzo>
  );
}

export function CapilarFig() {
  return (
    <Lienzo label="Termómetro con un depósito de 200 milímetros cúbicos y un tubo de 0,05 milímetros de radio">
      <rect x={196} y={24} width={24} height={150} rx={10} fill="#ffffff" stroke={CAL.axis} strokeWidth={2} />
      <rect x={160} y={170} width={96} height={114} rx={22} fill={CA.caliente} stroke={CAL.axis} strokeWidth={2} />
      <rect x={203} y={110} width={10} height={66} fill={CA.cal} />
      <T x={208} y={222} size={18} bold color={CA.cal}>mercurio</T>
      <T x={208} y={246} size={18} bold color={CA.cal}>200 mm³</T>
      <Linea a={[214, 62]} b={[278, 62]} />
      <T x={284} y={68} size={18} bold anchor="start">r = 0,05 mm</T>
    </Lienzo>
  );
}

// ── Mezclas ───────────────────────────────────────────────────────────────

type Cae = { tipo: "hielo" | "metal" | "agua"; lineas: string[] };

/** Vaso aislado con agua y, a la derecha, lo que se introduce en él. */
function Mezcla({ label, vaso, dentro, cae, hieloDentro = false, vacio = false }: { label: string; vaso?: string; dentro: string[]; cae: Cae[]; hieloDentro?: boolean; vacio?: boolean }) {
  const paso = cae.length > 1 ? 112 : 0;
  const pieza = (c: Cae, x: number, y: number): ReactNode => {
    if (c.tipo === "hielo") return <Hielo p={[x, y]} s={50} />;
    if (c.tipo === "metal") return <Cuerpo x={x - 34} y={y - 24} w={68} h={48} fill={CA.caliente} color={CA.cal} />;
    return <Vaso x={x - 34} y={y - 34} w={68} h={62} nivel={0.7} color={CA.caliente} />;
  };
  return (
    <Lienzo label={label}>
      <Vaso x={56} y={110} w={176} h={150} nivel={vacio ? 0 : 0.7} doble />
      {hieloDentro && (vacio ? [[98, 236], [144, 236], [190, 236]] : [[88, 166], [200, 168]]).map(([x, y]) => <Hielo key={x} p={[x!, y!]} s={vacio ? 40 : 26} />)}
      {dentro.map((l, k) => (
        <T key={l} x={144} y={(vacio ? 166 : 210) + k * 26} size={18} bold color={vacio ? CA.hielo : CA.frio}>{l}</T>
      ))}
      {vaso && <T x={144} y={304} size={18} bold color={CAL.muted}>{vaso}</T>}
      <path d="M322,64 Q206,26 166,72" fill="none" stroke={CAL.p} strokeWidth={3} />
      <FlechaPx x1={167} y1={71} x2={149} y2={92} color={CAL.p} width={3} />
      {cae.map((c, k) => {
        const y = 78 + k * (paso + 26);
        return (
          <g key={k}>
            {pieza(c, 366, y)}
            {c.lineas.map((l, i) => (
              <T key={l} x={366} y={y + 50 + i * 24} size={18} bold color={c.tipo === "hielo" ? CA.hielo : CA.cal}>{l}</T>
            ))}
          </g>
        );
      })}
    </Lienzo>
  );
}

export const TresCuerposFig = () => <Mezcla label="Hierro a 150 grados y aluminio a 80 en agua a 20" dentro={["2 kg de agua", "20 °C"]} cae={[{ tipo: "metal", lineas: ["hierro; 0,5 kg", "150 °C"] }, { tipo: "metal", lineas: ["aluminio; 1 kg", "80 °C"] }]} />;
export const MetalCalorimetroFig = () => <Mezcla label="Metal a 95 grados en un calorímetro con agua a 18" vaso="A = 25 g" dentro={["200 g", "18 °C"]} cae={[{ tipo: "metal", lineas: ["300 g; 95 °C", "c = ?"] }]} />;
export const EquivalenteFig = () => <Mezcla label="Agua a 60 grados que se vierte en un calorímetro con agua a 15" vaso="A = ?" dentro={["200 g", "15 °C"]} cae={[{ tipo: "agua", lineas: ["150 g", "60 °C"] }]} />;
export const MonedasFig = () => <Mezcla label="Diez monedas a 200 grados en un calorímetro con agua a 0" vaso="A = ?" dentro={["100 g de agua", "0 °C"]} cae={[{ tipo: "metal", lineas: ["10 monedas", "200 °C"] }]} />;
export const HieloTodoFig = () => <Mezcla label="Hielo a 10 bajo cero en agua a 40 grados" dentro={["0,5 kg", "40 °C"]} cae={[{ tipo: "hielo", lineas: ["0,2 kg", "−10 °C"] }]} />;
export const CalorimetroAluminioFig = () => <Mezcla label="Hielo a 20 bajo cero en un vaso de aluminio con agua a 20 grados" vaso="vaso: 100 g; 20 °C" dentro={["200 g", "20 °C"]} cae={[{ tipo: "hielo", lineas: ["180 g", "−20 °C"] }]} />;
export const MetalHieloFig = () => <Mezcla label="Metal a 90 grados en un recipiente con hielo a 20 bajo cero" vacio hieloDentro dentro={["1 kg de hielo", "−20 °C"]} cae={[{ tipo: "metal", lineas: ["2 kg", "90 °C"] }]} />;
export const HieloMitadFig = () => <Mezcla label="Hielo a 0 grados en agua a 20" dentro={["0,30 kg", "20 °C"]} cae={[{ tipo: "hielo", lineas: ["m = ?", "0 °C"] }]} />;
export const HieloKcalFig = () => <Mezcla label="Hielo a 25 bajo cero en agua a 25 grados" dentro={["1 kg", "25 °C"]} cae={[{ tipo: "hielo", lineas: ["500 g", "−25 °C"] }]} />;
export const HieloEquivalenteFig = () => <Mezcla label="Hielo a 20 bajo cero en un calorímetro con agua a 10 grados" vaso="A = 43 g" dentro={["500 g", "10 °C"]} cae={[{ tipo: "hielo", lineas: ["200 g", "−20 °C"] }]} />;
export const HieloMinimoFig = () => <Mezcla label="Hielo a 20 bajo cero en agua a 20 grados" dentro={["150 g", "20 °C"]} cae={[{ tipo: "hielo", lineas: ["m = ?", "−20 °C"] }]} />;
export const IntervaloFig = () => <Mezcla label="Hielo a 10 bajo cero en agua a temperatura desconocida" dentro={["1 kg", "T = ?"]} cae={[{ tipo: "hielo", lineas: ["1 kg", "−10 °C"] }]} />;
export const CobreHierroFig = () => <Mezcla label="Hierro a 255 grados en un calorímetro de cobre con agua y hielo" vaso="cobre: 100 g" hieloDentro dentro={["160 g de agua", "18 g de hielo"]} cae={[{ tipo: "metal", lineas: ["0,750 kg", "255 °C"] }]} />;

// ── Cambios de fase ───────────────────────────────────────────────────────

export function CurvaVaporFig() {
  const P = [[0, -30], [1, 0], [3, 0], [5, 100], [9, 100]] as const;
  return (
    <Grafica label="Tramos del calentamiento, de hielo a 15 bajo cero hasta vapor a 100 grados" vista={{ xMin: -0.6, xMax: 10.4, yMin: -46, yMax: 140 }} xLabel="Q" yLabel="°C" xMarcas={[]} yMarcas={[{ v: 100, label: "100" }]}>
      {(e) => (
        <>
          {P.slice(1).map((p, k) => (
            <Segmento key={k} e={e} a={[P[k]![0], P[k]![1]]} b={[p[0], p[1]]} color={k % 2 ? CAL.bad : CAL.f} width={3.2} />
          ))}
          <Rotulo e={e} x={0.95} y={-26} size={18} bold color={CAL.f} anchor="start">Q₁</Rotulo>
          <Rotulo e={e} x={2} y={12} size={18} bold color={CAL.bad}>Q₂</Rotulo>
          <Rotulo e={e} x={4.3} y={42} size={18} bold color={CAL.f} anchor="start">Q₃</Rotulo>
          <Rotulo e={e} x={7} y={112} size={18} bold color={CAL.bad}>Q₄</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export function LeerGraficaFig() {
  return (
    <Grafica label="Temperatura de un sólido: sube de 20 a 80 grados en minuto y medio y se mantiene 5 minutos" vista={{ xMin: -0.7, xMax: 8.4, yMin: -10, yMax: 112 }} xLabel="min" yLabel="°C" xMarcas={[{ v: 1.5, label: "1,5" }, { v: 6.5, label: "6,5" }]} yMarcas={[{ v: 20, label: "20" }, { v: 80, label: "80" }]}>
      {(e) => (
        <>
          <Segmento e={e} a={[1.5, 80]} b={[1.5, 0]} color={CAL.muted} dashed width={1.4} />
          <Segmento e={e} a={[6.5, 80]} b={[6.5, 0]} color={CAL.muted} dashed width={1.4} />
          <Segmento e={e} a={[0, 20]} b={[1.5, 80]} color={CAL.f} width={3.2} />
          <Segmento e={e} a={[1.5, 80]} b={[6.5, 80]} color={CAL.bad} width={3.2} />
          <Segmento e={e} a={[6.5, 80]} b={[7.6, 104]} color={CAL.f} width={3.2} />
          <Rotulo e={e} x={4} y={86} size={18} bold color={CAL.bad}>se funde</Rotulo>
        </>
      )}
    </Grafica>
  );
}

export function ResistenciaDepositoFig() {
  return (
    <Lienzo label="Depósito cerrado con 50 litros de agua, una resistencia de 1 kilovatio y una válvula">
      <Vaso x={110} y={90} w={210} h={180} nivel={0.72} doble />
      <rect x={96} y={76} width={104} height={14} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
      <rect x={228} y={76} width={106} height={14} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
      <path d="M204,90 V52 M224,90 V52" stroke={CAL.axis} strokeWidth={2} />
      <FlechaPx x1={214} y1={72} x2={214} y2={26} color={CAL.muted} width={3} />
      <T x={236} y={46} size={18} bold color={CAL.muted} anchor="start">válvula</T>
      <T x={194} y={188} size={18} bold color={CA.frio}>50 L; 10 °C</T>
      <Resistencia x={130} y={230} w={130} top={60} />
      <T x={60} y={64} size={18} bold color={CA.cal}>1 kW</T>
    </Lienzo>
  );
}

export function ResistenciaHieloFig() {
  return (
    <Lienzo label="Dos kilos de hielo a 3 bajo cero calentados con una resistencia de 1 kilovatio">
      <Vaso x={110} y={90} w={210} h={180} nivel={0} doble />
      {[[142, 248], [190, 248], [238, 248], [286, 248], [142, 206], [288, 206]].map(([x, y], k) => <Hielo key={k} p={[x!, y!]} s={38} />)}
      <Resistencia x={170} y={204} w={90} top={56} />
      <T x={215} y={44} size={18} bold color={CA.cal}>1 kW</T>
      <T x={350} y={170} size={18} bold color={CA.hielo} anchor="start">2 kg</T>
      <T x={350} y={196} size={18} bold color={CA.hielo} anchor="start">−3 °C</T>
    </Lienzo>
  );
}

export function NitrogenoFig() {
  return (
    <Lienzo label="Bloque de cobre dentro de nitrógeno líquido que hierve a 77 kelvin">
      <Vaso x={100} y={100} w={210} h={170} nivel={0.72} color="#e0e7ff" doble />
      <Cuerpo x={160} y={200} w={90} h={56} fill="#fed7aa" color="#b45309">1 kg</Cuerpo>
      <T x={205} y={180} size={18} bold color={CAL.p}>N₂ líquido; 77 K</T>
      {[130, 205, 280].map((x) => (
        <FlechaPx key={x} x1={x} y1={128} x2={x} y2={66} color={CAL.muted} width={2.4} />
      ))}
      <T x={205} y={46} size={18} bold color={CAL.muted}>vapor</T>
      <Linea a={[250, 228]} b={[348, 228]} color="#b45309" />
      <T x={354} y={224} size={18} bold color="#b45309" anchor="start">cobre</T>
      <T x={354} y={248} size={18} bold color="#b45309" anchor="start">20 °C</T>
    </Lienzo>
  );
}

// ── Vapor ─────────────────────────────────────────────────────────────────

export function VaporHieloFig() {
  return (
    <Lienzo label="Vapor a 100 grados que entra en un recipiente con hielo a 0 grados">
      <Vaso x={140} y={120} w={180} h={150} nivel={0} doble />
      {[[176, 240], [230, 240], [284, 240], [178, 192], [284, 192]].map(([x, y], k) => <Hielo key={k} p={[x!, y!]} s={40} />)}
      <path d="M40,66 H230 V196" fill="none" stroke={CAL.axis} strokeWidth={12} strokeLinejoin="round" />
      <path d="M40,66 H230 V196" fill="none" stroke="#f1f5f9" strokeWidth={8} strokeLinejoin="round" />
      <FlechaPx x1={56} y1={66} x2={120} y2={66} color={CA.cal} width={3} />
      <T x={126} y={46} size={18} bold color={CA.cal}>50 g de vapor; 100 °C</T>
      <T x={350} y={200} size={18} bold color={CA.hielo} anchor="start">300 g</T>
      <T x={350} y={226} size={18} bold color={CA.hielo} anchor="start">0 °C</T>
    </Lienzo>
  );
}

export function SerpentinFig() {
  const tubo = "M30,140 H150 q18,0 18,14 q0,14 18,14 H270 q18,0 18,14 q0,14 -18,14 H190 q-18,0 -18,14 q0,14 18,14 H450";
  return (
    <Lienzo label="Serpentín con vapor de agua a 100 grados dentro de un depósito de agua">
      <Vaso x={110} y={80} w={230} h={190} nivel={0.82} />
      <path d={tubo} fill="none" stroke={CAL.axis} strokeWidth={13} strokeLinejoin="round" />
      <path d={tubo} fill="none" stroke="#f1f5f9" strokeWidth={9} strokeLinejoin="round" />
      <FlechaPx x1={40} y1={140} x2={90} y2={140} color={CA.cal} width={3} />
      <FlechaPx x1={366} y1={224} x2={430} y2={224} color={CA.frio} width={3} />
      <T x={56} y={100} size={18} bold color={CA.cal}>30 g</T>
      <T x={56} y={122} size={18} bold color={CA.cal}>100 °C</T>
      <T x={408} y={204} size={18} bold color={CA.frio}>25 °C</T>
      <T x={225} y={302} size={18} bold color={CAL.muted}>2,05 kg de agua; 16 °C</T>
    </Lienzo>
  );
}

export function AluminioVaporFig() {
  return (
    <Lienzo label="Recipiente de aluminio a 160 grados en el que se vierte agua a 20 grados">
      <rect x={90} y={120} width={190} height={140} rx={8} fill={CA.caliente} stroke={CA.cal} strokeWidth={2} />
      <path d="M106,119 V236 Q106,244 114,244 H256 Q264,244 264,236 V119 Z" fill="#ffffff" stroke={CA.cal} strokeWidth={1.6} />
      <rect x={107} y={196} width={156} height={47} fill={CA.agua} />
      <rect x={84} y={62} width={202} height={16} rx={5} fill={CA.caliente} stroke={CA.cal} strokeWidth={2} />
      <FlechaPx x1={185} y1={84} x2={185} y2={112} color={CAL.muted} width={3} />
      <T x={185} y={226} size={18} bold color={CA.frio}>0,15 kg; 20 °C</T>
      <T x={185} y={292} size={18} bold color={CA.cal}>aluminio; 1,3 kg</T>
      <Termometro x={352} y={70} h={150} nivel={0.86} r={11} />
      <T x={370} y={98} size={18} bold color={CA.cal} anchor="start">160 °C</T>
    </Lienzo>
  );
}
