/** Química; Tema 3: dibujos de los ejercicios resueltos. */
import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { DiagramaPT, PT, type Marca } from "../../uni-qui/diagrama-pt";
import { Celda, Hidruros } from "../../uni-qui/tema3-piezas";

type Barra = { n: string; v: number; t: string; color: string };

function Barras({ label, titulo, barras, max }: { label: string; titulo: string; barras: readonly Barra[]; max: number }) {
  const paso = 440 / barras.length;
  return (
    <Lienzo label={label}>
      <T x={240} y={32} size={18} bold>{titulo}</T>
      <path d="M20 262 H460" stroke={CAL.axis} strokeWidth={2} />
      {barras.map((b, k) => {
        const h = Math.max(4, Math.round((b.v / max) * 180));
        const x = 20 + paso * k + paso / 2;
        return (
          <g key={b.n}>
            <rect x={x - 30} y={262 - h} width={60} height={h} fill={b.color} />
            <T x={x} y={254 - h} size={17} bold>{b.t}</T>
            <T x={x} y={290} size={18} bold>{b.n}</T>
          </g>
        );
      })}
    </Lienzo>
  );
}

const Halogenos: ExerciseFigure = () => (
  <Barras label="Puntos de ebullición en kelvin de Cl₂, I₂, CH₄ y H₂O" titulo="ebullición a 1 atm (K)" max={457}
    barras={[
      { n: "Cl₂", v: 239, t: "239", color: CAL.g },
      { n: "I₂", v: 457, t: "457", color: CAL.g },
      { n: "CH₄", v: 111, t: "111", color: CAL.f },
      { n: "H₂O", v: 373, t: "373", color: CAL.f },
    ]} />
);

const Volatiles: ExerciseFigure = () => (
  <Barras label="Presión de vapor a 20 grados del éter, el etanol y el agua" titulo="presión de vapor a 20 °C (mmHg)" max={442}
    barras={[
      { n: "éter", v: 442, t: "442", color: CAL.g },
      { n: "etanol", v: 44, t: "44", color: CAL.p },
      { n: "agua", v: 17.5, t: "17,5", color: CAL.f },
    ]} />
);

const Grupo16: ExerciseFigure = () => <Hidruros beat={0} conH2 />;

const Celdas: ExerciseFigure = ({ beat }) => (
  <Lienzo label="Celdas cúbicas simple, centrada en el cuerpo y centrada en las caras">
    <Celda x={30} y={108} s={80} tipo="simple" nombre="simple" />
    <Celda x={184} y={108} s={80} tipo="cuerpo" nombre="en el cuerpo" />
    <Celda x={340} y={108} s={80} tipo="caras" nombre="en las caras" />
    {beat >= 1 && <T x={86} y={270} size={20} bold color={CAL.f}>1</T>}
    {beat >= 2 && <T x={240} y={270} size={20} bold color={CAL.bad}>2</T>}
    {beat >= 3 && <T x={396} y={270} size={20} bold color={CAL.g}>4</T>}
  </Lienzo>
);

const HIDRACINA: readonly Marca[] = [
  { en: PT.triple, t: "2 °C", p: "3,4 mmHg" },
  { en: PT.ebullicion, t: "113,5 °C", p: "1 atm", nombre: "E" },
  { en: PT.critico, t: "380 °C", p: "145 atm", nombre: "C", dy: 22 },
];

const DibujarHidracina: ExerciseFigure = ({ beat }) => (
  <Lienzo label="Diagrama de fases de la hidracina construido paso a paso">
    <DiagramaPT curvas={beat >= 5 ? 3 : beat >= 4 ? 2 : beat >= 3 ? 1 : 0} zonas={beat >= 6} supercritico={beat >= 6}
      marcas={beat >= 2 ? HIDRACINA : beat >= 1 ? HIDRACINA.slice(0, 1) : []} />
  </Lienzo>
);

const LeerHidracina: ExerciseFigure = ({ beat }) => (
  <Lienzo label="Recorridos sobre el diagrama de la hidracina desde el punto A">
    <DiagramaPT zonas={false} marcas={[
      { en: PT.critico, t: "380 °C", p: "145 atm" },
      { en: PT.triple, t: "2 °C", p: "3,4 mmHg" },
      ...(beat >= 1 ? [{ en: [160, 105] as const, t: "−70 °C", bajo: true, nombre: "A", dy: -8, color: CAL.p }] : []),
      ...(beat >= 4 ? [{ en: [245, 90] as const, nombre: "B", dy: 6, color: CAL.ok }] : []),
    ]} />
    <T x={118} y={130} size={18} bold color={CAL.muted}>sólido</T>
    <T x={264} y={146} size={18} bold color={CAL.muted}>líquido</T>
    <T x={350} y={246} size={18} bold color={CAL.muted}>gas</T>
    {beat >= 2 && <FlechaPx x1={169} y1={105} x2={420} y2={105} color={CAL.g} width={4} />}
    {beat >= 3 && <FlechaPx x1={160} y1={114} x2={160} y2={272} color={CAL.ok} width={4} />}
    {beat >= 5 && <path d="M190 222 Q315 190 400 70" fill="none" stroke={CAL.p} strokeWidth={6} strokeDasharray="10 6" />}
  </Lienzo>
);

const DibujarCO2: ExerciseFigure = ({ beat }) => {
  const todas: Marca[] = [
    { en: PT.triple, t: "−56,7 °C", p: "5,11 atm", bajo: true },
    { en: PT.sublimacion, t: "−78,5", p: "1 atm" },
    { en: PT.critico, t: "31 °C", p: "72,9 atm" },
  ];
  return (
    <Lienzo label="Diagrama de fases del dióxido de carbono construido paso a paso">
      <DiagramaPT curvas={beat >= 4 ? 3 : beat >= 3 ? 1 : 0} zonas={beat >= 5} supercritico={beat >= 5}
        marcas={[...(beat >= 1 ? todas.slice(0, beat >= 2 ? 3 : 1) : []), ...(beat >= 4 ? [{ en: [388, 86] as const, color: CAL.bad }] : [])]} />
      {beat >= 6 && <FlechaPx x1={96} y1={248} x2={420} y2={248} color={CAL.g} width={4} />}
    </Lienzo>
  );
};

const Agua: ExerciseFigure = ({ beat }) => (
  <Lienzo label="Diagrama de fases del agua y dos cambios a temperatura constante">
    <DiagramaPT agua curvas={beat >= 2 ? 3 : 0} zonas={beat >= 2}
      marcas={beat >= 1 ? [
        { en: PT.triple, t: "0,01 °C", p: "4,6 mmHg" },
        { en: PT.ebullicion, t: "100 °C", p: "1 atm" },
        { en: PT.critico, t: "374 °C", p: "218 atm" },
      ] : []} />
    {beat >= 3 && <FlechaPx x1={170} y1={168} x2={170} y2={48} color={CAL.g} width={4} />}
    {beat >= 4 && <FlechaPx x1={250} y1={168} x2={250} y2={262} color={CAL.ok} width={4} />}
  </Lienzo>
);

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Halógenos, agua y metano": Halogenos,
  "El agua y los hidruros de su grupo": Grupo16,
  "Átomos de tres celdas cúbicas": Celdas,
  "Éter, etanol y agua": Volatiles,
  "Diagrama de la hidracina": DibujarHidracina,
  "Recorridos por el diagrama": LeerHidracina,
  "Diagrama del dióxido de carbono": DibujarCO2,
  "El hielo bajo presión": Agua,
};
