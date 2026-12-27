/** Química; Tema 2: figuras de los ejercicios. `beat` = pasos ya dados. */
import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { Dipolo, Molecula3D } from "../../uni-qui/geometria";
import { Corchete, Lewis, type AtomoL, type EnlaceL } from "../../uni-qui/lewis";
import { TablaP } from "../../uni-qui/periodica";

type P = { beat: number };
type Mol = { atomos: AtomoL[]; enlaces: EnlaceL[] };
const F3 = [90, 180, 270];
const D3 = [90, 0, 270];
const UNO: EnlaceL[] = [[0, 1, 1], [0, 2, 1], [0, 3, 1]];

const hidruro = (x: number, y: number, centro: string): Mol => ({
  atomos: [{ s: centro, x, y, pares: [90] }, { s: "H", x: x - 52, y }, { s: "H", x: x + 52, y }, { s: "H", x, y: y + 52 }],
  enlaces: UNO,
});
const sf4 = (x: number, y: number): Mol => ({
  atomos: [
    { s: "S", x, y, pares: [180] },
    { s: "F", x, y: y - 74, pares: [180, 90, 0] },
    { s: "F", x, y: y + 74, pares: [180, 270, 0] },
    { s: "F", x: x + 68, y: y - 38, pares: D3 },
    { s: "F", x: x + 68, y: y + 38, pares: D3 },
  ],
  enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
});
/** Átomo central con `ang.length` flúor alrededor, cada uno con sus tres pares. */
const fluoruro = (x: number, y: number, centro: string, d: number, ang: readonly number[]): Mol => ({
  atomos: [{ s: centro, x, y }, ...ang.map((a) => ({ s: "F", x: Math.round(x + d * Math.cos((a * Math.PI) / 180)), y: Math.round(y - d * Math.sin((a * Math.PI) / 180)), pares: [(a + 270) % 360, a, (a + 90) % 360] }))],
  enlaces: ang.map((_, k): EnlaceL => [0, k + 1, 1]),
});
const ion = (x: number, y: number, a: string, b: string) => (
  <g>
    <T x={x - 42} y={y + 9} size={26} bold>{a}</T>
    <T x={x - 16} y={y - 16} size={20} bold color={CAL.bad}>+</T>
    <Lewis atomos={[{ s: b, x: x + 40, y, pares: [0, 90, 180, 270] }]} enlaces={[]} />
    <Corchete x={x + 6} y={y - 40} w={68} h={80} carga="−" />
  </g>
);

export function FigTabla({ beat }: P) {
  return (
    <Lienzo label="Posición de C, Si, Ca y Sr en la tabla periódica">
      <TablaP x={34} y={40} marca={{ C: CAL.f, Si: CAL.f, Ca: CAL.f, Sr: CAL.f }} />
      {beat >= 2 && <T x={240} y={262} size={19} bold>{"ionización: Sr < Ca < Si < C"}</T>}
      {beat >= 4 && <T x={240} y={296} size={19} bold color={CAL.p}>{"radio: C < Si < Ca < Sr"}</T>}
    </Lienzo>
  );
}

const IONES = [["Na⁺", 17], ["K⁺", 23], ["Cl⁻", 30], ["S²⁻", 33], ["Se²⁻", 39]] as const;
export function FigIones({ beat }: P) {
  return (
    <Lienzo label="Posición de Na, S, Cl, K y Se en la tabla y tamaño relativo de sus iones">
      <TablaP x={34} y={24} marca={{ Na: CAL.f, K: CAL.f, Cl: CAL.f, S: CAL.f, Se: CAL.f }} />
      {beat >= 4 &&
        IONES.map(([s, r], i) => (
          <g key={s}>
            <circle cx={60 + i * 90} cy={256} r={r * 0.8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
            <T x={60 + i * 90} y={306} size={18} bold>{s}</T>
          </g>
        ))}
    </Lienzo>
  );
}

export function FigPH3SF6({ beat }: P) {
  return (
    <Lienzo label="PH3, SF6 y KBr">
      {beat === 0 && <T x={240} y={165} size={28} bold>PH₃; SF₆; KBr</T>}
      {beat >= 1 && beat < 5 && <Lewis {...hidruro(68, 110, "P")} />}
      {beat >= 5 && <Molecula3D x={76} y={125} centro="P" atomos={["H", "H", "H"]} pares={1} r={56} />}
      {beat >= 1 && <T x={82} y={260} size={20} bold>{beat >= 6 ? "PH₃: polar" : beat >= 5 ? "PH₃: piramidal" : "PH₃: 8 e"}</T>}
      {beat >= 2 && beat < 5 && <Lewis {...fluoruro(236, 130, "S", 60, [90, 30, 330, 270, 210, 150])} />}
      {beat >= 5 && <Molecula3D x={236} y={130} centro="S" atomos={["F", "F", "F", "F", "F", "F"]} pares={0} r={62} />}
      {beat >= 2 && <T x={232} y={292} size={20} bold>{beat >= 6 ? "SF₆: apolar" : beat >= 5 ? "SF₆: octaédrica" : "SF₆: 48 e"}</T>}
      {beat >= 3 && ion(378, 120, "K", "Br")}
      {beat >= 3 && <T x={390} y={260} size={20} bold>KBr: iónico</T>}
    </Lienzo>
  );
}

export function FigNH3SF4({ beat }: P) {
  return (
    <Lienzo label="NH3, SF4 y KCl">
      {beat === 0 && <T x={240} y={165} size={28} bold>NH₃; SF₄; KCl</T>}
      {beat >= 1 && beat < 5 && <Lewis {...hidruro(82, 110, "N")} />}
      {beat >= 5 && <Molecula3D x={82} y={125} centro="N" atomos={["H", "H", "H"]} pares={1} r={66} />}
      {beat >= 1 && <T x={82} y={270} size={19} bold>{beat >= 5 ? "NH₃: piramidal" : "NH₃"}</T>}
      {beat >= 2 && beat < 6 && <Lewis {...sf4(222, 128)} />}
      {beat >= 6 && <Molecula3D x={240} y={125} centro="S" atomos={["F", "F", "F", "F"]} pares={1} r={76} />}
      {beat >= 2 && <T x={240} y={270} size={19} bold>{beat >= 6 ? "SF₄: balancín" : "SF₄"}</T>}
      {beat >= 3 && ion(378, 120, "K", "Cl")}
      {beat >= 3 && <T x={390} y={270} size={19} bold>KCl: iónico</T>}
    </Lienzo>
  );
}

export function FigCuatro({ beat }: P) {
  return (
    <Lienzo label="Estructuras de Lewis de Br2, PH3, HF y CF4">
      {beat === 0 && <T x={240} y={165} size={28} bold>Br₂; PH₃; HF; CF₄</T>}
      {beat >= 1 && <Lewis atomos={[{ s: "Br", x: 80, y: 62, pares: F3 }, { s: "Br", x: 150, y: 62, pares: D3 }]} enlaces={[[0, 1, 1]]} />}
      {beat >= 1 && <T x={115} y={128} size={19} bold>Br₂: lineal</T>}
      {beat >= 2 && <Lewis {...hidruro(355, 52, "P")} />}
      {beat >= 2 && <T x={355} y={148} size={19} bold>PH₃: piramidal</T>}
      {beat >= 3 && <Lewis atomos={[{ s: "H", x: 80, y: 222 }, { s: "F", x: 145, y: 222, pares: D3 }]} enlaces={[[0, 1, 1]]} />}
      {beat >= 3 && <T x={115} y={300} size={19} bold>HF: lineal</T>}
      {beat >= 4 && <Lewis {...fluoruro(355, 224, "C", 48, [90, 0, 270, 180])} />}
      {beat >= 4 && <T x={355} y={308} size={19} bold>CF₄: tetraédrica</T>}
    </Lienzo>
  );
}

export function FigNOCl({ beat }: P) {
  return (
    <Lienzo label="Estructura de Lewis y forma del NOCl">
      {beat === 0 && <T x={240} y={165} size={28} bold>NOCl (N central)</T>}
      {beat >= 2 && beat < 4 && (
        <Lewis atomos={[{ s: "O", x: 160, y: 180, pares: [150, 270] }, { s: "N", x: 240, y: 120, pares: [90] }, { s: "Cl", x: 320, y: 180, pares: [30, 270, 330] }]} enlaces={[[0, 1, 2], [1, 2, 1]]} />
      )}
      {beat >= 4 && <Molecula3D x={240} y={120} centro="N" atomos={["O", "Cl"]} pares={1} r={95} dobles={[0]} />}
      {beat >= 2 && <T x={240} y={262} size={20} bold>{beat >= 4 ? "angular; menor de 120°" : "cargas formales: 0, 0, 0"}</T>}
      {beat >= 5 && <T x={240} y={296} size={20} bold color={CAL.bad}>polar</T>}
    </Lienzo>
  );
}

export function FigSulfato({ beat }: P) {
  return (
    <Lienzo label="Sulfato, dióxido de azufre y agua">
      {beat === 0 && <T x={240} y={165} size={28} bold>SO₄²⁻; SO₂; H₂O</T>}
      {beat >= 1 && beat < 3 && (
        <g>
          <Lewis
            atomos={[
              { s: "S", x: 112, y: 140 },
              { s: "O", x: 112, y: 72, pares: [180, 0] },
              { s: "O", x: 112, y: 208, pares: [180, 0] },
              { s: "O", x: 50, y: 140, pares: [90, 180, 270], q: "−" },
              { s: "O", x: 174, y: 140, pares: [90, 0, 270], q: "−" },
            ]}
            enlaces={[[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]]}
          />
          <Corchete x={22} y={44} w={182} h={196} carga="2−" />
        </g>
      )}
      {beat >= 4 && beat < 5 && <Lewis atomos={[{ s: "O", x: 264, y: 170, pares: [130, 270] }, { s: "S", x: 318, y: 125, pares: [90] }, { s: "O", x: 372, y: 170, pares: [50, 270] }]} enlaces={[[0, 1, 2], [1, 2, 2]]} />}
      {beat >= 6 && beat < 7 && <Lewis atomos={[{ s: "O", x: 430, y: 130, pares: [125, 55] }, { s: "H", x: 404, y: 178 }, { s: "H", x: 456, y: 178 }]} enlaces={[[0, 1, 1], [0, 2, 1]]} />}
      {beat >= 3 && <Molecula3D x={112} y={140} centro="S" atomos={["O", "O", "O", "O"]} pares={0} r={72} dobles={[0, 1]} />}
      {beat >= 5 && <Molecula3D x={285} y={125} centro="S" atomos={["O", "O"]} pares={1} r={66} dobles={[0, 1]} />}
      {beat >= 7 && <Molecula3D x={412} y={125} centro="O" atomos={["H", "H"]} pares={2} r={60} />}
      {beat >= 1 && <T x={112} y={274} size={19} bold>{beat >= 3 ? "tetraédrico" : "32 e"}</T>}
      {beat >= 4 && <T x={beat >= 5 ? 285 : 318} y={274} size={19} bold>{beat >= 5 ? "angular" : "18 e"}</T>}
      {beat >= 6 && <T x={beat >= 7 ? 412 : 430} y={274} size={19} bold>{beat >= 7 ? "angular" : "8 e"}</T>}
    </Lienzo>
  );
}

export function FigSF4({ beat }: P) {
  return (
    <Lienzo label="Estructura de Lewis y forma del SF4">
      {beat === 0 && <T x={240} y={165} size={28} bold>SF₄</T>}
      {beat >= 3 && <Lewis {...sf4(100, 150)} />}
      {beat >= 3 && <T x={135} y={292} size={20} bold>Lewis: 34 e</T>}
      {beat >= 4 && <Molecula3D x={335} y={150} centro="S" atomos={["F", "F", "F", "F"]} pares={1} r={92} />}
      {beat >= 4 && <T x={335} y={292} size={20} bold color={CAL.p}>balancín</T>}
    </Lienzo>
  );
}

export function FigNH2Cl({ beat }: P) {
  return (
    <Lienzo label="Lewis y geometría del compuesto">
      {beat === 0 && <T x={240} y={150} size={24} bold>27,22 % N; 3,92 % H; resto Cl</T>}
      {beat === 0 && <T x={240} y={190} size={24} bold>M = 51,58 g/mol</T>}
      {beat >= 1 && beat < 4 && <T x={240} y={165} size={24} bold>N, H y Cl</T>}
      {beat >= 4 && (
        <Lewis atomos={[{ s: "N", x: 100, y: 130, pares: [90] }, { s: "H", x: 46, y: 130 }, { s: "H", x: 100, y: 184 }, { s: "Cl", x: 168, y: 130, pares: D3 }]} enlaces={UNO} />
      )}
      {beat >= 4 && <T x={105} y={262} size={20} bold>NH₂Cl: 14 e</T>}
      {beat >= 6 && <Molecula3D x={330} y={135} centro="N" atomos={["H", "H", "Cl"]} pares={1} r={90} />}
      {beat >= 6 && <T x={335} y={262} size={20} bold color={CAL.p}>pirámide trigonal</T>}
      {beat >= 7 && <Dipolo x1={446} y1={170} x2={446} y2={84} />}
      {beat >= 7 && <T x={335} y={296} size={20} bold color={CAL.bad}>polar; μ distinto de 0</T>}
    </Lienzo>
  );
}
