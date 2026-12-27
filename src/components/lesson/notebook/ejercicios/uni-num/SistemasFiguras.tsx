/** Métodos Numéricos; Tema 3: dibujos de los ejercicios. */
import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Horizontal, Punto, Rotulo } from "../../uni-calc/grafica";
import { LuPasos } from "../../uni-num/lu";
import { Intervalo, Mesa } from "../../uni-num/tema3-piezas";

/** `hasta[beat]` = operaciones de Gauss ya hechas tras cada paso. */
const gauss = (A: number[][], pivote: boolean, hasta: number[], label: string) =>
  function GaussFigure({ beat }: { beat: number }) {
    return <LuPasos label={label} A={A} pivote={pivote} hasta={hasta[Math.min(beat, hasta.length - 1)]!} />;
  };

const Lu = gauss([[1, -4, 2], [2, -1, -3], [4, -4, 8]], false, [0, 0, 2, 3, 3], "Gauss guardando multiplicadores");
const Palu = gauss([[7, 5, 1], [1, 3, 1], [0, 3, 6]], true, [0, 2, 3, 4, 4], "Gauss con pivote parcial");
const SinLuGauss = gauss([[-8, 1, 0], [16, -2, 1], [0, -1, 1]], true, [0, 0, 3, 5], "Pivote parcial en una matriz sin LU");

function SinLu({ beat }: { beat: number }) {
  if (beat <= 3) return <SinLuGauss beat={beat} />;
  return (
    <Mesa label="Los pivotes pasan de U a L" titulo="Unos en la diagonal de U*"
      piezas={[{ nombre: "L*", filas: [[16, 0, 0], [0, -1, 0], [-8, 0, "1/2"]], cw: 44 }, { nombre: "U*", filas: beat >= 5 ? [[1, "−1/8", "1/16"], [0, 1, -1], [0, 0, 1]] : [["?", "?", "?"], [0, "?", "?"], [0, 0, "?"]], cw: 52 }]}
      lineas={["L* · U* = P · A"]} />
  );
}

const ESCALADO = [
  [[2, 4, 6, 4, 0], [2, 2, 4, 2, 2], [1, 5, 8, -1, 1], [1, 5, 8, 4, 1]],
  [[2, 2, 4, 2, 2], [0, 2, 2, 2, -2], [0, 4, 6, -2, 0], [0, 4, 6, 3, 0]],
  [[2, 2, 4, 2, 2], [0, 2, 2, 2, -2], [0, 0, 2, -6, 4], [0, 0, 2, -1, 4]],
  [[2, 2, 4, 2, 2], [0, 2, 2, 2, -2], [0, 0, 2, -1, 4], [0, 0, 0, -5, 0]],
];
function Escalado({ beat }: { beat: number }) {
  const k = Math.min(beat, 3);
  return (
    <Mesa label="Matriz ampliada: la última columna es el término independiente" titulo={["Sistema de partida", "Columna 1 hecha", "Columna 2 hecha", "Triangular"][k]}
      piezas={[{ filas: ESCALADO[k]!, cw: 50, marca: (i, j) => (j === 4 ? CAL.gTint : k > 0 && i === k - 1 && j === k - 1 ? CAL.okTint : undefined) }]}
      lineas={beat >= 4 ? [["solución (0, −3, 2, 0)", CAL.ok]] : ["la columna teñida es b"]} />
  );
}

function Resolver({ beat }: { beat: number }) {
  return (
    <Mesa label="Sistema con sus factores L y U" titulo="PA = LU"
      piezas={[{ nombre: "L", filas: [[1, 0, 0], [0, 1, 0], ["−1/2", "1/2", 1]], cw: 46 }, { nombre: "U", filas: [[4, -2, 0], [0, 2, 8], [0, 0, -2]], cw: 38 }, { nombre: "b", filas: [[6], [-4], [-6]], cw: 40 }]}
      lineas={[...(beat >= 1 ? ["Pb = (6, −6, −4)"] : ["P cambia las filas 2 y 3"]), ...(beat >= 2 ? ["y = (6, −6, 2)"] : []), ...(beat >= 3 ? [["x = (2, 1, −1)", CAL.ok] as [string, string]] : [])]} />
  );
}

function ChoParametro({ beat }: { beat: number }) {
  if (beat < 5) return <Mesa label="Matriz con el parámetro a" titulo="A" piezas={[{ filas: [[1, "a", "a"], ["a", 1, "a"], ["a", "a", 1]], cw: 56 }]} lineas={beat >= 4 ? [["existe si −1/2 < a < 1", CAL.ok]] : []} />;
  return (
    <Mesa label="Factor de Cholesky para a igual a un medio" titulo="a = 1/2"
      piezas={[{ nombre: "L", filas: [[1, 0, 0], ["0,5", beat >= 6 ? "0,8660" : "?", 0], ["0,5", beat >= 6 ? "0,2887" : "?", beat >= 7 ? "0,8165" : "?"]], cw: 76 }]} />
  );
}

function Condicion({ beat }: { beat: number }) {
  return (
    <Mesa label="La matriz del sistema y lo que se sabe de ella" titulo="a = c = 1"
      piezas={[{ nombre: "A", filas: [[1, 1, 0], [1, 1, 1], [0, 1, 1]], cw: 40, marca: (i, j) => (beat >= 5 && i < 2 && j < 2 ? CAL.badTint : undefined) },
        ...(beat >= 2 ? [{ nombre: "A⁻¹", filas: [[0, 1, -1], [1, -1, 1], [-1, 1, 0]], cw: 40 }] : [])]}
      lineas={beat >= 5 ? [["Δ_2 = 0: no hay Cholesky", CAL.bad]] : beat >= 4 ? ["0,0011 ≤ error relativo ≤ 0,091"] : beat >= 3 ? [["cond_1 = 9", CAL.p]] : []} />
  );
}

function Residuo({ beat }: { beat: number }) {
  return <Intervalo label="Intervalo del error relativo" beat={beat >= 4 ? 1 : 0} bajo="0,0033" alto="0,27" centro="error relativo de la aproximación"
    lineas={["x̂ = (0,26; −0,31; 0,64)", ...(beat >= 1 ? ["residuo = (0,09; 0,03; 0,09)"] : []), ...(beat >= 3 ? ["cond = 9; residuo relativo = 0,03"] : [])]} />;
}

function ConvSpd({ beat }: { beat: number }) {
  if (beat < 3) return <Mesa label="Matriz simétrica y tridiagonal" titulo="A" piezas={[{ filas: [[2, "−1,5", 0], ["−1,5", 3, 1], [0, 1, 1]], cw: 62, marca: (i, j) => (beat >= 2 && Math.abs(i - j) <= 1 ? CAL.gTint : undefined) }]} lineas={beat >= 1 ? ["menores: 2; 3,75; 1,75"] : []} />;
  return <Mesa label="Matriz de Jacobi y vector c" titulo="Jacobi" piezas={[{ nombre: "B", filas: [[0, "3/4", 0], ["1/2", 0, "−1/3"], [0, -1, 0]], cw: 56 }, { nombre: "c", filas: [["1/2"], [0], ["−3/2"]], cw: 56 }]} lineas={beat >= 4 ? [["primera iteración = c", CAL.ok]] : []} />;
}

function Alfa({ beat }: { beat: number }) {
  if (beat < 3) return <Mesa label="Matriz con el parámetro alfa y su matriz de Jacobi" titulo={beat ? "A y B de Jacobi" : "A"}
    piezas={[{ nombre: "A", filas: [[-2, "−α", 0], ["α", 2, "−α"], [0, "−α", 2]], cw: 44 }, ...(beat >= 1 ? [{ nombre: "B", filas: [[0, "−α/2", 0], ["−α/2", 0, "α/2"], [0, "α/2", 0]], cw: 52 }] : [])]}
    lineas={beat >= 2 ? ["basta con que |α| sea menor que 1"] : []} />;
  return (
    <Grafica label="El radio espectral en función de alfa" vista={{ xMin: -2.4, xMax: 2.4, yMin: -0.25, yMax: 1.9 }} xLabel="α" yLabel="ρ" sinCuadricula
      xMarcas={[{ v: -1.4142, label: "−√2" }, { v: 1.4142, label: "√2" }]} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={1} />
          <Curva e={e} f={(x) => Math.abs(x) / Math.SQRT2} width={3} />
          {beat >= 4 && <><Punto e={e} x={-Math.SQRT2} y={1} hueco /><Punto e={e} x={Math.SQRT2} y={1} hueco /><Rotulo e={e} x={0} y={0.75} size={18} bold color={CAL.ok}>converge</Rotulo></>}
        </>
      )}
    </Grafica>
  );
}

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Una factorización sin cambios de filas": Lu,
  "PA = LU con pivote parcial": Palu,
  "Una matriz que no tiene LU": SinLu,
  "Gauss con pivote escalado": Escalado,
  "Resolver con los factores ya hechos": Resolver,
  "Cholesky con un parámetro": ChoParametro,
  "Inversa, condicionamiento y una aproximación": Condicion,
  "El residuo encierra el error": Residuo,
  "Convergencia sin diagonal dominante": ConvSpd,
  "Jacobi con un parámetro": Alfa,
};
