"use client";

import { Notebook } from "./notebook";
import {
  DraggablePoint,
  EditableNumber,
  Formula,
  Note,
  PageHeading,
  WorkedSteps,
} from "./primitives";
import { useNotebookState } from "./state";
import {
  bounded,
  checkPythagorasChallenge,
  INITIAL_PYTHAGORAS,
  pythagoras,
  validatePythagorasState,
} from "./algebra";
import { decimalNumber, plainRelation, texRelation } from "./format";

import { hsub } from "./svg-sub";
const BLUE = "#326baa";
const GREEN = "#29816c";
const PURPLE = "#8852a1";
const INK = "#304559";
const show = (n: number) => decimalNumber(n).plain;

function TriangleDrawing({
  a,
  b,
  onChange,
  squares = true,
  rectangle = false,
  extent,
}: {
  a: number;
  b: number;
  onChange?: (a: number, b: number) => void;
  squares?: boolean;
  /** Dibuja con trazo discontinuo el rectángulo del que el triángulo es la mitad. */
  rectangle?: boolean;
  /** Escala fija (lado máximo visible). Sin ella, el dibujo se ajusta a a y b. */
  extent?: number;
}) {
  const shape = pythagoras(a, b);
  const xMin = squares ? -b : -1.6;
  const xMax = squares ? a + b : (extent ?? a) + 1.2;
  const yMin = squares ? -a : -1.2;
  const yMax = squares ? a + b : (extent ?? b) + 0.8;
  const scale = Math.min(390 / (xMax - xMin), 300 / (yMax - yMin));
  const x = (v: number) =>
    45 + (390 - (xMax - xMin) * scale) / 2 + (v - xMin) * scale;
  const y = (v: number) =>
    30 + (300 - (yMax - yMin) * scale) / 2 + (yMax - v) * scale;
  const points = (list: [number, number][]) =>
    list.map(([px, py]) => `${x(px)},${y(py)}`).join(" ");
  const snap = (n: number) => Math.round(bounded(n, 3, 0.5, 12) * 10) / 10;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 380"
      role="group"
      aria-label={`Triángulo rectángulo: catetos ${show(a)} y ${show(b)}, hipotenusa ${show(shape.c)}. ${onChange ? "Los extremos A y B se pueden arrastrar o mover con las flechas." : ""}`}
    >
      {squares && (
        <>
          <polygon
            points={points([
              [0, 0],
              [a, 0],
              [a, -a],
              [0, -a],
            ])}
            fill={BLUE}
            fillOpacity=".12"
            stroke={BLUE}
            strokeWidth="1.8"
          />
          <polygon
            points={points([
              [0, 0],
              [0, b],
              [-b, b],
              [-b, 0],
            ])}
            fill={GREEN}
            fillOpacity=".12"
            stroke={GREEN}
            strokeWidth="1.8"
          />
          <polygon
            points={points([
              [a, 0],
              [0, b],
              [b, a + b],
              [a + b, a],
            ])}
            fill={PURPLE}
            fillOpacity=".12"
            stroke={PURPLE}
            strokeWidth="1.8"
          />
          {a * scale > 30 && (
            <text
              x={x(a / 2)}
              y={y(-a / 2)}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={BLUE}
              fontSize="17"
            >
              {hsub("a²")}
            </text>
          )}
          {b * scale > 30 && (
            <text
              x={x(-b / 2)}
              y={y(b / 2)}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={GREEN}
              fontSize="17"
            >
              {hsub("b²")}
            </text>
          )}
          <text
            x={x((a + b) / 2)}
            y={y((a + b) / 2)}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={PURPLE}
            fontSize="17"
          >
            {hsub("c²")}
          </text>
          <text x="75" y="366" textAnchor="middle" fill={BLUE} fontSize="20">
            {hsub("a² ")}{plainRelation(shape.areaA)}
          </text>
          <text x="235" y="366" textAnchor="middle" fill={GREEN} fontSize="20">
            {hsub("b² ")}{plainRelation(shape.areaB)}
          </text>
          <text x="395" y="366" textAnchor="middle" fill={PURPLE} fontSize="20">
            {hsub("c² ")}{plainRelation(shape.areaC)}
          </text>
        </>
      )}
      {rectangle && (
        <path
          d={`M${x(a)},${y(0)} L${x(a)},${y(b)} L${x(0)},${y(b)}`}
          fill="none"
          stroke={INK}
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
      )}
      <polygon
        points={points([
          [0, 0],
          [a, 0],
          [0, b],
        ])}
        fill="#e3ac42"
        fillOpacity=".14"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d={`M${x(0)},${y(Math.min(a, b) * 0.14)} L${x(Math.min(a, b) * 0.14)},${y(Math.min(a, b) * 0.14)} L${x(Math.min(a, b) * 0.14)},${y(0)}`}
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
      />
      {/* Rótulos por fuera del triángulo: no pisan lados ni asas. */}
      <text
        x={x(a / 2)}
        y={y(0) + 26}
        textAnchor="middle"
        fill={BLUE}
        fontSize="19"
      >
        a {plainRelation(a)}
      </text>
      <text
        x={x(0) - 12}
        y={y(b / 2) + 6}
        textAnchor="end"
        fill={GREEN}
        fontSize="19"
      >
        b {plainRelation(b)}
      </text>
      {!squares && (
        <text
          x={x(a / 2) + (b / shape.c) * 22}
          y={y(b / 2) - (a / shape.c) * 22 + 6}
          fill={PURPLE}
          fontSize="19"
        >
          c {plainRelation(shape.c)}
        </text>
      )}
      {onChange && (
        <>
          <DraggablePoint
            x={x(a)}
            y={y(0)}
            label="A: cambia el cateto a"
            color={BLUE}
            step={scale * 0.1}
            onMove={(px) => onChange(snap((px - x(0)) / scale), b)}
          />
          <DraggablePoint
            x={x(0)}
            y={y(b)}
            label="B: cambia el cateto b"
            color={GREEN}
            step={scale * 0.1}
            onMove={(_, py) => onChange(a, snap((y(0) - py) / scale))}
          />
        </>
      )}
    </svg>
  );
}

/** Both dissections use exactly the same outer square and four congruent triangles. */
function AreaProof({ a, b }: { a: number; b: number }) {
  const side = a + b;
  const scale = 180 / side;
  const points = (vertices: number[][]) =>
    vertices.map(([x, y]) => `${x! * scale},${y! * scale}`).join(" ");
  const triangles = [
    [
      [0, 0],
      [a, 0],
      [0, b],
    ],
    [
      [a, 0],
      [side, 0],
      [side, a],
    ],
    [
      [side, a],
      [side, side],
      [b, side],
    ],
    [
      [0, b],
      [b, side],
      [0, side],
    ],
  ];
  const rearranged = [
    [
      [a, 0],
      [side, 0],
      [a, a],
    ],
    [
      [side, 0],
      [side, a],
      [a, a],
    ],
    [
      [0, a],
      [a, a],
      [0, side],
    ],
    [
      [a, a],
      [a, side],
      [0, side],
    ],
  ];
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 270"
      role="img"
      aria-label="Dos cuadrados de lado a más b contienen los mismos cuatro triángulos. En el primero queda un cuadrado de lado c; en el segundo quedan cuadrados de lados a y b."
    >
      {[0, 1].map((index) => (
        <g key={index} transform={`translate(${index === 0 ? 25 : 270},42)`}>
          <rect
            width="180"
            height="180"
            fill="none"
            stroke={INK}
            strokeWidth="2"
          />
          {index === 0 ? (
            <polygon
              points={points([
                [a, 0],
                [side, a],
                [b, side],
                [0, b],
              ])}
              fill={PURPLE}
              fillOpacity=".15"
              stroke={PURPLE}
            />
          ) : (
            <>
              <rect
                width={a * scale}
                height={a * scale}
                fill={BLUE}
                fillOpacity=".15"
                stroke={BLUE}
              />
              <rect
                x={a * scale}
                y={a * scale}
                width={b * scale}
                height={b * scale}
                fill={GREEN}
                fillOpacity=".15"
                stroke={GREEN}
              />
            </>
          )}
          {(index === 0 ? triangles : rearranged).map((triangle, i) => (
            <polygon
              key={i}
              points={points(triangle)}
              fill="#dfac4b"
              fillOpacity=".38"
              stroke="#a57828"
              strokeWidth="1.2"
            />
          ))}
          {index === 0 ? (
            <text x="90" y="98" fill={PURPLE} textAnchor="middle" fontSize="21">
              {hsub("c²")}
            </text>
          ) : (
            <>
              {a * scale > 26 && (
                <text
                  x={(a * scale) / 2}
                  y={(a * scale) / 2 + 6}
                  fill={BLUE}
                  textAnchor="middle"
                  fontSize="20"
                >
                  {hsub("a²")}
                </text>
              )}
              {b * scale > 26 && (
                <text
                  x={(a + b / 2) * scale}
                  y={(a + b / 2) * scale + 6}
                  fill={GREEN}
                  textAnchor="middle"
                  fontSize="20"
                >
                  {hsub("b²")}
                </text>
              )}
            </>
          )}
          <text x="90" y="-16" textAnchor="middle" fill={INK} fontSize="20">
            lado a + b
          </text>
          <text x="90" y="207" textAnchor="middle" fill={INK} fontSize="18">
            {hsub(index === 0 ? "Hueco: c²" : "Huecos: a² + b²")}
          </text>
        </g>
      ))}
      <text x="238" y="140" textAnchor="middle" fill={INK} fontSize="25">
        =
      </text>
    </svg>
  );
}

export function PythagorasLesson() {
  const [state, setState] = useNotebookState(
    "pythagoras",
    INITIAL_PYTHAGORAS,
    validatePythagorasState,
  );
  const shape = pythagoras(state.a, state.b);
  const challenge = pythagoras(state.challengeA, state.challengeB);
  const feedback = checkPythagorasChallenge(state.challengeA, state.challengeB);
  const setLegs = (a: number, b: number) => setState((s) => ({ ...s, a, b }));
  const setChallenge = (a: number, b: number) =>
    setState((s) => ({ ...s, challengeA: a, challengeB: b }));
  const controls = (
    a: number,
    b: number,
    update: (a: number, b: number) => void,
  ) => (
    <div className="nb-controls">
      <EditableNumber
        label="Cateto a"
        value={a}
        min={0.5}
        max={12}
        step={0.1}
        onChange={(n) => update(n, b)}
      />
      <EditableNumber
        label="Cateto b"
        value={b}
        min={0.5}
        max={12}
        step={0.1}
        onChange={(n) => update(a, n)}
      />
    </div>
  );
  return (
    <Notebook
      lessonId="pythagoras"
      title="El teorema de Pitágoras"
      level="Geometría; ESO"
      pages={[
        "Tres lados, tres áreas",
        "Por qué se conserva el área",
        "Un ejemplo, paso a paso",
        "Construye tu triángulo",
      ]}
      onReset={() => setState(INITIAL_PYTHAGORAS)}
    >
      {(page) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="01; Explora">
                Tres cuadrados, una igualdad
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    En un triángulo rectángulo, el cuadrado de la hipotenusa
                    tiene la <mark>misma área</mark> que los cuadrados de los
                    dos catetos juntos.
                  </p>
                  <Formula tex="a^2+b^2=c^2" />
                  <p>
                    Arrastra A en horizontal o B en vertical. El ángulo recto se
                    conserva: las longitudes cambian, pero la relación entre las
                    áreas permanece.
                  </p>
                  {controls(state.a, state.b, setLegs)}
                  <Formula
                    tex={String.raw`a^2+b^2=c^2${texRelation(shape.areaC)}`}
                  />
                  <Note tone="purple">
                    La hipotenusa c está enfrente del ángulo de 90°. Aquí mide{" "}
                    {decimalNumber(shape.c).exact ? "" : "aproximadamente "}
                    {show(shape.c)} unidades.
                  </Note>
                </div>
                <div>
                  <TriangleDrawing a={state.a} b={state.b} onChange={setLegs} />
                  <p className="nb-caption">
                    Los cuadrados tienen una escala común. Sus etiquetas
                    expresan áreas, en unidades cuadradas.
                  </p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="02; Demuestra">
                Quita lo mismo de dos áreas iguales
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Ambos cuadrados grandes tienen lado a + b. Contienen los
                    mismos cuatro triángulos, recolocados sin estirar ni
                    solapar.
                  </p>
                  <p>
                    En el primero, las hipotenusas delimitan un cuadrado de lado
                    c. Sus ángulos son rectos porque los ángulos agudos del
                    triángulo suman 90°.
                  </p>
                  <p>
                    En el segundo quedan cuadrados de lados a y b. Si a dos
                    áreas iguales se les quita la misma área amarilla, lo que
                    queda también es igual.
                  </p>
                  <Formula
                    tex={String.raw`\begin{aligned}(a+b)^2-4\cdot\frac{ab}{2}&=c^2\\a^2+2ab+b^2-2ab&=c^2\\a^2+b^2&=c^2\end{aligned}`}
                  />
                  <Note tone="green">
                    La construcción funciona con cualquier par de catetos
                    positivos.
                  </Note>
                </div>
                <div>
                  <AreaProof a={state.a} b={state.b} />
                  <p className="nb-caption">
                    Mismos cuatro triángulos; misma área exterior; misma área
                    restante.
                  </p>
                  <Formula
                    tex={String.raw`c^2=a^2+b^2${texRelation(shape.areaC)}`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="03; Ejemplo desarrollado">
                La diagonal de un rectángulo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Una pieza rectangular mide 6 por 8 unidades. Su diagonal
                    forma un triángulo rectángulo con esos dos lados.
                  </p>
                  <WorkedSteps
                    id="pythagoras-example"
                    steps={[
                      {
                        tex: "c^2=6^2+8^2",
                        reason:
                          "La diagonal es la hipotenusa; los lados perpendiculares son los catetos.",
                      },
                      {
                        tex: "c^2=36+64=100",
                        reason:
                          "Sumamos áreas de cuadrados, no longitudes de lados.",
                      },
                      {
                        tex: String.raw`c=\sqrt{100}=10`,
                        reason:
                          "Una longitud es positiva: tomamos la raíz positiva de 100.",
                      },
                      {
                        tex: "6^2+8^2=10^2",
                        reason:
                          "Comprobamos: 36 + 64 = 100. Las tres longitudes encajan.",
                      },
                    ]}
                  />
                  <Note tone="red">
                    6 + 8 mide el recorrido por los bordes. La diagonal es un
                    recorrido diferente y más corto.
                  </Note>
                </div>
                <div>
                  <TriangleDrawing a={6} b={8} squares={false} rectangle />
                  <p className="nb-caption">
                    El triángulo ocupa la mitad del rectángulo. La diagonal no
                    es un cateto.
                  </p>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="04; Construye y comprueba">
              Dos condiciones a la vez
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye un triángulo rectángulo de hipotenusa 13 y área 30
                  unidades cuadradas.
                </p>
                <p>
                  Arrastra los extremos A y B de los catetos sobre el dibujo.
                  Puedes intercambiar a y b: la construcción sigue siendo
                  válida.
                </p>
                <Formula
                  tex={String.raw`c${texRelation(challenge.c)}\qquad A=\frac{ab}{2}${texRelation((state.challengeA * state.challengeB) / 2)}`}
                />
                <div className="nb-feedback" role="status">
                  <Note tone={feedback.correct ? "green" : "blue"}>
                    {feedback.correct
                      ? "Construcción válida. "
                      : "Sigue ajustando. "}
                    {feedback.reason}
                  </Note>
                </div>
                <p className="nb-caption">
                  Se admite un margen de 0,04 u en la longitud y 0,1 u² en el
                  área por la precisión del arrastre.
                </p>
              </div>
              <div>
                <TriangleDrawing
                  a={state.challengeA}
                  b={state.challengeB}
                  onChange={setChallenge}
                  squares={false}
                  extent={13}
                />
                <p className="nb-caption">
                  El ángulo recto está fijado. Tú decides las dos longitudes.
                </p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
