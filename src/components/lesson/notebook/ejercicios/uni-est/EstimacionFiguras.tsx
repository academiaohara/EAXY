"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { Tx } from "../../uni-alg/hojas";
import { Hoja } from "../../uni-alg/matriz";
import { CAL } from "../../uni-calc/dibujo";
import { CurvaDist } from "../../uni-est/distribucion";
import { normal, tStudent, type Continua } from "../../uni-est/distribuciones";
import { Barra, Caja, escalaX } from "../../uni-est/tema4-piezas";

/** Estadística; Tema 4: figuras de los ejercicios. Cada una cambia a partir de un paso. */

type Fase = { desde: number; dibujo: () => React.ReactNode };
const fases = (lista: Fase[]): ExerciseFigure =>
  function FasesFigure({ beat }: { beat: number }) {
    return <>{[...lista].reverse().find((f) => beat >= f.desde)!.dibujo()}</>;
  };

function Datos({ titulo, lineas }: { titulo: string; lineas: readonly string[] }) {
  return (
    <Hoja label={`Datos: ${titulo}; ${lineas.join("; ")}`}>
      <rect x={50} y={36} width={380} height={66 + lineas.length * 40} rx={10} fill="#fffef7" stroke={CAL.f} strokeWidth={2.2} />
      <Tx x={240} y={72} size={21} bold anchor="middle" color={CAL.f}>{titulo}</Tx>
      {lineas.map((l, i) => <Tx key={l} x={240} y={116 + i * 40} size={20} anchor="middle" color={CAL.ink}>{l}</Tx>)}
    </Hoja>
  );
}

function Cajas({ cajas, pie }: { cajas: readonly { t: string; s: string; ok?: boolean }[]; pie?: string }) {
  return (
    <Hoja label={cajas.map((c) => `${c.t}: ${c.s}`).join("; ")}>
      {cajas.map((c, i) => (
        <Caja key={c.t} x={cajas.length === 1 ? 120 : 24 + i * 228} y={100} w={cajas.length === 1 ? 240 : 204} h={96} titulo={c.t} sub={c.s}
          color={c.ok === undefined ? CAL.f : c.ok ? CAL.ok : CAL.bad} fill={c.ok === undefined ? CAL.fTint : c.ok ? CAL.okTint : CAL.badTint} />
      ))}
      {pie && <Tx x={240} y={252} size={20} bold anchor="middle" color={CAL.ink}>{pie}</Tx>}
    </Hoja>
  );
}

function Critico({ dist, c, rotulo, letra = "Z", texto }: { dist: Continua; c: number; rotulo: string; letra?: string; texto: string }) {
  return (
    <CurvaDist label={`Zona central entre menos ${rotulo} y ${rotulo}`} dist={dist} variable={letra} zona={{ tipo: "centro", a: -c, b: c }} texto={texto}
      xMarcas={[{ v: -c, label: `−${rotulo}` }, { v: c, label: rotulo }]} />
  );
}

type Tramo = { nombre: string; lo: number; hi: number; izq: string; der: string };
function Intervalos({ min, max, tramos }: { min: number; max: number; tramos: readonly Tramo[] }) {
  const X = escalaX(min, max, 70, 410);
  return (
    <Hoja label={tramos.map((t) => `${t.nombre}: de ${t.izq} a ${t.der}`).join("; ")}>
      {tramos.map((t, i) => {
        const y = tramos.length === 1 ? 160 : 100 + i * 130;
        return (
          <g key={t.nombre}>
            <Barra X={X} y={y} lo={t.lo} hi={t.hi} izq={t.izq} der={t.der} color={i === 0 ? CAL.f : CAL.g} />
            <Tx x={240} y={y - 30} size={20} bold anchor="middle" color={i === 0 ? CAL.f : CAL.g}>{t.nombre}</Tx>
          </g>
        );
      })}
    </Hoja>
  );
}

const Z = normal();

export const FIG_CALORIAS = fases([
  { desde: 0, dibujo: () => <Datos titulo="dos muestras" lineas={["ciudad A; n = 5000", "ciudad B; n = 10 000"]} /> },
  { desde: 1, dibujo: () => <Cajas cajas={[{ t: "ciudad A", s: "estimación 2500,6" }]} /> },
  { desde: 2, dibujo: () => <Cajas cajas={[{ t: "ciudad A", s: "estimación 2500,6" }, { t: "ciudad B", s: "estimación 2505,1" }]} /> },
  { desde: 3, dibujo: () => <Cajas cajas={[{ t: "ciudad A", s: "estimación 2500,6" }, { t: "ciudad B", s: "estimación 2505,1" }]} pie="son medias de muestras, no de las ciudades" /> },
]);

export const FIG_PARTIDOS = fases([
  { desde: 0, dibujo: () => <Datos titulo="muestra" lineas={["700 personas", "497 siguen los partidos"]} /> },
  { desde: 1, dibujo: () => <Cajas cajas={[{ t: "71 %", s: "de la muestra" }]} /> },
  { desde: 2, dibujo: () => <Cajas cajas={[{ t: "71 %", s: "de la muestra" }]} pie="estimación del porcentaje de la población" /> },
]);

export const FIG_PAQUETES = fases([
  { desde: 0, dibujo: () => <Datos titulo="paquetes" lineas={["σ = 4 g; n = 16", "P(Z ≤ 0,5) = 0,6915", "P(Z ≤ 2) = 0,9772"]} /> },
  { desde: 1, dibujo: () => <Cajas cajas={[{ t: "un paquete", s: "desviación 4 g" }, { t: "media de 16", s: "desviación 1 g" }]} /> },
  { desde: 2, dibujo: () => <Critico dist={Z} c={2} rotulo="2" texto="a menos de 2 g de μ" /> },
]);

export const FIG_OCHENTA = fases([
  { desde: 0, dibujo: () => <Datos titulo="ciudad A" lineas={["n = 5000; media 2500,6", "σ = 200 conocida", "P(Z < 0,8416) = 0,8", "P(Z < 1,2816) = 0,9"]} /> },
  { desde: 1, dibujo: () => <Critico dist={Z} c={1.2816} rotulo="1,2816" texto="80 % en el centro" /> },
  { desde: 3, dibujo: () => <Intervalos min={2496} max={2505} tramos={[{ nombre: "IC al 80 %", lo: 2496.975, hi: 2504.225, izq: "2496,975", der: "2504,225" }]} /> },
]);

const I36 = { nombre: "n = 36", lo: 115.7, hi: 124.3, izq: "115,7", der: "124,3" };
export const FIG_NOVENTAYNUEVE = fases([
  { desde: 0, dibujo: () => <Datos titulo="consumo" lineas={["σ = 10; media 120; n = 36", "P(Z < 2,33) = 0,99", "P(Z < 2,58) = 0,995"]} /> },
  { desde: 1, dibujo: () => <Critico dist={Z} c={2.58} rotulo="2,58" texto="99 % en el centro" /> },
  { desde: 3, dibujo: () => <Intervalos min={115} max={125} tramos={[I36]} /> },
  { desde: 5, dibujo: () => <Intervalos min={115} max={125} tramos={[I36, { nombre: "n = 100", lo: 117.42, hi: 122.58, izq: "117,42", der: "122,58" }]} /> },
]);

export const FIG_PILOTO = fases([
  { desde: 0, dibujo: () => <Datos titulo="velocidad punta (km/h)" lineas={["300; 297; 306; 305; 301; 303", "P(t_5 < 1,4759) = 0,9", "P(t_5 < 2,015) = 0,95", "P(t_6 < 1,9432) = 0,95"]} /> },
  { desde: 3, dibujo: () => <Critico dist={tStudent(5)} c={2.015} rotulo="2,015" letra="T" texto="t con 5 g. l.; 90 %" /> },
  { desde: 5, dibujo: () => <Intervalos min={298} max={306} tramos={[{ nombre: "IC al 90 %", lo: 299.247, hi: 304.753, izq: "299,247", der: "304,753" }]} /> },
]);

export const FIG_ENERGIA = fases([
  { desde: 0, dibujo: () => <Datos titulo="consumo (MWh)" lineas={["n = 22; media 743,2007", "S = 0,991454", "P(t_21 < 1,7207) = 0,95", "P(t_22 < 1,7171) = 0,95"]} /> },
  { desde: 3, dibujo: () => <Critico dist={tStudent(21)} c={1.7207} rotulo="1,7207" letra="T" texto="t con 21 g. l.; 90 %" /> },
  { desde: 4, dibujo: () => <Intervalos min={742.6} max={743.8} tramos={[{ nombre: "IC al 90 %", lo: 742.837, hi: 743.5644, izq: "742,8370", der: "743,5644" }]} /> },
]);

export const FIG_AFICIONADOS = fases([
  { desde: 0, dibujo: () => <Datos titulo="gasto diario (€)" lineas={["121 aficionados; media 400", "S = 55", "P(t_120 < 1,6577) = 0,95", "P(t_120 < 1,9799) = 0,975"]} /> },
  { desde: 2, dibujo: () => <Critico dist={tStudent(120)} c={1.9799} rotulo="1,9799" letra="T" texto="t con 120 g. l.; 95 %" /> },
  { desde: 4, dibujo: () => <Intervalos min={385} max={415} tramos={[{ nombre: "IC al 95 %", lo: 390.1, hi: 409.9, izq: "390,10", der: "409,90" }]} /> },
]);

export const FIG_CORTES = fases([
  { desde: 0, dibujo: () => <Datos titulo="fallos revisados" lineas={["200 fallos", "154 con corte total", "confianza 95 %; z = 1,96"]} /> },
  { desde: 3, dibujo: () => <Intervalos min={0.68} max={0.86} tramos={[{ nombre: "IC al 95 %", lo: 0.7117, hi: 0.8283, izq: "0,7117", der: "0,8283" }]} /> },
  { desde: 4, dibujo: () => <Cajas cajas={[{ t: "error 0,0583", s: "más que 0,04", ok: false }]} pie="200 fallos no bastan" /> },
]);

export const FIG_CUANTOS = fases([
  { desde: 0, dibujo: () => <Datos titulo="error menor que 0,04" lineas={["confianza 95 %; z = 1,96", "muestra previa: 154 de 200"]} /> },
  { desde: 2, dibujo: () => <Cajas cajas={[{ t: "n = 426", s: "con p = 0,77" }]} /> },
  { desde: 4, dibujo: () => <Cajas cajas={[{ t: "n = 426", s: "con p = 0,77" }, { t: "n = 601", s: "sea cual sea p", ok: true }]} /> },
]);

export const FIG_VELOCIDAD = fases([
  { desde: 0, dibujo: () => <Datos titulo="media de velocidad" lineas={["σ = 4 km/h", "error de 2 km/h", "confianza 95 %", "P(Z < 1,96) = 0,975"]} /> },
  { desde: 1, dibujo: () => <Critico dist={Z} c={1.96} rotulo="1,96" texto="95 % en el centro" /> },
  { desde: 3, dibujo: () => <Cajas cajas={[{ t: "n = 15", s: "error > 2", ok: false }, { t: "n = 16", s: "error ≤ 2", ok: true }]} pie="el cálculo da 15,37" /> },
]);

export const FIG_TELEVISION = fases([
  { desde: 0, dibujo: () => <Datos titulo="audiencia" lineas={["error máximo 3 %", "confianza 98 %", "P(Z < 2,3263) = 0,99"]} /> },
  { desde: 1, dibujo: () => <Critico dist={Z} c={2.3263} rotulo="2,3263" texto="98 % en el centro" /> },
  { desde: 4, dibujo: () => <Cajas cajas={[{ t: "n = 1504", s: "personas", ok: true }]} pie="el cálculo da 1503,24" /> },
]);
