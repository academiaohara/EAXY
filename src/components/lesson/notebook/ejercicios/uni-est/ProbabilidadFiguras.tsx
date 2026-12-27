"use client";

/** Estadística; Tema 2: dibujos de los ejercicios. */
import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { T } from "../../uni-inf/dibujo";
import { Grafo, TablaDoble, Venn, nodosArbol, type Nodo, type Rama, type Tono } from "../../uni-est/tema2-piezas";

const Transporte: ExerciseFigure = ({ beat }) => (
  <Venn
    label="Diagrama de Venn de quienes usan bicicleta y autobús"
    nombres={["Bici", "Bus"]}
    activas={beat === 1 ? ["a", "ab", "b"] : beat === 2 ? ["n"] : beat >= 3 ? ["a", "b"] : ["ab"]}
    textos={{ ab: "0,3", a: beat >= 3 ? "0,3" : undefined, b: beat >= 3 ? "0,2" : undefined, n: beat >= 2 ? "0,2" : undefined }}
    pie={beat === 0 ? "P(Bici) = 0,6; P(Bus) = 0,5" : beat === 1 ? "al menos uno: 0,8" : beat === 2 ? "ninguno: 0,2" : "exactamente uno: 0,3 + 0,2 = 0,5"}
  />
);

const Independientes: ExerciseFigure = ({ beat }) => (
  <Venn
    label="Diagrama de Venn de los sucesos A y B"
    activas={beat >= 3 ? ["n"] : ["ab"]}
    textos={{ ab: beat >= 1 ? "0,06" : "?", a: beat >= 1 ? "0,24" : undefined, b: beat >= 1 ? "0,14" : undefined, n: beat >= 3 ? "0,56" : undefined }}
    pie={beat >= 3 ? "ni A ni B: 0,56" : beat >= 2 ? "0,3 · 0,2 = 0,06: independientes" : "P(A) = 0,3; P(B) = 0,2; unión 0,44"}
  />
);

const Dado: ExerciseFigure = ({ beat }) => (
  <svg viewBox="0 0 480 320" role="img" aria-label="Las seis caras de un dado">
    {[1, 2, 3, 4, 5, 6].map((v) => {
      const par = v % 2 === 0;
      const sale = beat >= 1 && par;
      const fav = beat >= 2 && par && v > 3;
      const x = 30 + (v - 1) * 72;
      return (
        <g key={v} opacity={beat >= 1 && !par ? 0.3 : 1}>
          <rect x={x} y={120} width={60} height={60} rx={10} fill={fav ? CAL.pTint : sale ? CAL.fTint : CAL.card} stroke={fav ? CAL.p : sale ? CAL.f : CAL.ink} strokeWidth={2.4} />
          <T x={x + 30} y={160} size={28} bold>{String(v)}</T>
        </g>
      );
    })}
    <T x={240} y={232} size={19} bold>{beat >= 2 ? "2 de las 3 caras pares son mayores que 3" : beat >= 1 ? "solo quedan las caras pares" : "un dado de seis caras"}</T>
  </svg>
);

const Hogares: ExerciseFigure = ({ beat }) => {
  const v = [
    [beat >= 3 ? "0,198" : "?", beat >= 4 ? "0,242" : "?", beat >= 1 ? "0,44" : "?"],
    ["0,14", beat >= 5 ? "0,42" : "?", "0,56"],
    ["?", "?", "1"],
  ];
  const marcas: Record<string, Tono> = beat >= 5 ? { "1-1": "p", "1-2": "g" } : beat === 4 ? { "0-1": "p" } : beat === 3 ? { "0-0": "p" } : beat === 1 ? { "0-2": "p" } : {};
  return <TablaDoble label="Tabla de hogares según tengan televisor y tableta" filas={["Con tele (T)", "Sin tele"]} cols={["Tableta (B)", "Sin"]} valores={v} marcas={marcas} pie={beat >= 2 ? ["P(B | T) = 0,45"] : []} />;
};

const Control: ExerciseFigure = ({ beat }) => {
  const paso = beat >= 1;
  const nodos: Nodo[] = [
    { x: 40, y: 150, n: "Año", w: 60 },
    { x: 150, y: 70, n: "Emerg.", p: "0,1", padre: 0, w: 70, tono: paso ? "p" : undefined },
    { x: 150, y: 232, n: "Nada", p: "0,9", padre: 0, w: 70, fin: beat >= 3 ? "20 000 €" : undefined },
    { x: 280, y: 38, n: "Visto", p: "0,9", padre: 1, w: 66 },
    { x: 280, y: 116, n: "No visto", p: "0,1", padre: 1, w: 78, tono: paso ? "p" : undefined },
    { x: 410, y: 116, n: "Auto", p: "0,95", padre: 4, w: 66 },
    { x: 410, y: 194, n: "Falla", p: "0,05", padre: 4, w: 66, tono: paso ? "p" : undefined },
  ];
  return <Grafo label="Árbol del control de calidad: control visual y control automático" nodos={nodos}
    pie={beat >= 4 ? ["coste esperado: 20 149,5 €"] : beat >= 3 ? ["detectada: 21 000 €; no detectada: 120 000 €"] : beat >= 1 ? ["pasa los dos: 0,0005"] : []} />;
};

const Serie: ExerciseFigure = ({ beat }) => {
  const nodos: Nodo[] = [
    { x: 56, y: 140, n: "2 a 1", w: 66 },
    { x: 212, y: 66, n: "3 a 1", p: "0,5", padre: 0, w: 66, tono: beat >= 1 ? "ok" : undefined, fin: "ganas" },
    { x: 212, y: 210, n: "2 a 2", p: "0,5", padre: 0, w: 66, tono: beat >= 2 ? "ok" : undefined },
    { x: 370, y: 160, n: "3 a 2", p: "0,5", padre: 2, w: 66, tono: beat >= 2 ? "ok" : undefined, fin: "ganas" },
    { x: 370, y: 258, n: "2 a 3", p: "0,5", padre: 2, w: 66, fin: "pierdes" },
  ];
  return <Grafo label="Árbol de los partidos que faltan yendo 2 a 1" nodos={nodos} pie={beat >= 3 ? ["0,5 + 0,25 = 0,75"] : []} />;
};

const ESTUDIOS: Rama[] = [
  { n: "Ing.", p: "0,20", hijas: [{ n: "Acaba", p: "0,30", fin: "0,06" }, { n: "No", p: "0,70" }] },
  { n: "Cienc.", p: "0,45", hijas: [{ n: "Acaba", p: "0,40", fin: "0,18" }, { n: "No", p: "0,60" }] },
  { n: "Artes", p: "0,35", hijas: [{ n: "Acaba", p: "0,60", fin: "0,21" }, { n: "No", p: "0,40" }] },
];
const Estudios: ExerciseFigure = ({ beat }) => (
  <Grafo label="Árbol de ramas de estudio y finalización"
    nodos={nodosArbol(ESTUDIOS, beat >= 1 ? 3 : 2, beat >= 3 ? { "1-0": "p" } : beat >= 1 ? { "0-0": "g", "1-0": "g", "2-0": "g" } : {})} />
);

const NAVES: Rama[] = [
  { n: "Allí", p: "0,5", hijas: [{ n: "Alarma", p: "0,9", fin: "0,45" }, { n: "No", p: "0,1" }] },
  { n: "Fuera", p: "0,5", hijas: [{ n: "Alarma", p: "0,2", fin: "0,10" }, { n: "No", p: "0,8" }] },
];
const Nave: ExerciseFigure = ({ beat }) => (
  <Grafo label="Árbol: el técnico está o no en la nave 1 y salta o no la alarma"
    nodos={nodosArbol(NAVES, beat >= 1 ? 3 : 2, beat >= 3 ? { "0-0": "p" } : beat >= 1 ? { "0-0": "g", "1-0": "g" } : {})}
    pie={beat >= 2 ? ["P(alarma) = 0,45 + 0,10 = 0,55"] : []} />
);

const PIEZAS: Rama[] = [
  { n: "Defect.", p: "0,02", hijas: [{ n: "Avisa", p: "0,95", fin: "0,0190" }, { n: "No", p: "0,05" }] },
  { n: "Bien", p: "0,98", hijas: [{ n: "Avisa", p: "0,04", fin: "0,0392" }, { n: "No", p: "0,96" }] },
];
const Detector: ExerciseFigure = ({ beat }) => (
  <Grafo label="Árbol: pieza defectuosa o no y aviso del detector"
    nodos={nodosArbol(PIEZAS, beat >= 2 ? 3 : 2, beat >= 4 ? { "0-0": "p" } : beat >= 2 ? { "0-0": "g", "1-0": "g" } : {})}
    pie={beat >= 3 ? ["P(aviso) = 0,0582"] : []} />
);

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Bicicleta y autobús": Transporte,
  "Una tirada par": Dado,
  "Televisores y tabletas": Hogares,
  "Control de calidad en dos niveles": Control,
  "¿Son independientes?": Independientes,
  "Ganar la serie": Serie,
  "Quién termina los estudios": Estudios,
  "La alarma de la nave": Nave,
  "El detector de defectos": Detector,
};
