"use client";

import { useId, useRef, useState } from "react";
import { mat, qEq, q, qText, type Mat } from "../anim/matrices";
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
  applyRowOperation,
  bounded,
  checkMatrixChallenge,
  determinant2,
  INITIAL_GAUSS,
  INITIAL_MATRICES,
  matrixProduct2,
  validateMatricesState,
  type Matrix2,
  type RowOperation,
} from "./algebra";
import { decimalNumber } from "./format";

import { hsub } from "./svg-sub";
const BLUE = "#326baa";
const PURPLE = "#8852a1";
const GREEN = "#29816c";
const INK = "#304559";
const show = (n: number) => decimalNumber(n).plain;
const texNumber = (n: number) => decimalNumber(n).tex;
const relation = (n: number) =>
  Math.abs(n - Number(n.toFixed(2))) < 1e-9 ? "=" : String.raw`\approx`;

function MatrixCell({
  label,
  value,
  max,
  onChange,
  onFocus,
  highlight,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (n: number) => void;
  onFocus: () => void;
  highlight?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const commit = () => {
    if (draft === null) return;
    const next = draft.trim() === "" ? NaN : Number(draft.replace(",", "."));
    if (!Number.isFinite(next) || next < -max || next > max) {
      setInvalid(true);
      return;
    }
    onChange(Math.round(next * 100) / 100);
    setDraft(null);
    setInvalid(false);
  };
  return (
    <input
      inputMode="decimal"
      aria-label={label}
      aria-invalid={invalid || undefined}
      title={`Entre −${max} y ${max}; hasta dos decimales. Enter para aplicar; Esc para deshacer.`}
      value={draft ?? show(value).replace("−", "-")}
      onFocus={onFocus}
      onChange={(event) => {
        setDraft(event.target.value);
        setInvalid(false);
      }}
      onBlur={commit}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "Enter") {
          event.preventDefault();
          commit();
        }
        if (event.key === "Escape") {
          setDraft(null);
          setInvalid(false);
        }
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          onChange(
            bounded(
              value + (event.key === "ArrowUp" ? 0.25 : -0.25),
              value,
              -max,
              max,
            ),
          );
          setDraft(null);
          setInvalid(false);
        }
      }}
      style={{
        width: "3.7rem",
        padding: "5px 3px",
        textAlign: "center",
        border: `1px solid ${invalid ? "#b34e49" : "#b8c5d2"}`,
        borderRadius: 4,
        background: highlight ?? "#fffef9",
        color: INK,
        fontSize: "1rem",
      }}
    />
  );
}

function MatrixEditor({
  name,
  value,
  onChange,
  activeRow,
  activeColumn,
  onFocus,
  max = 5,
}: {
  name: string;
  value: Matrix2;
  onChange: (m: Matrix2) => void;
  activeRow?: number;
  activeColumn?: number;
  onFocus?: (row: number, column: number) => void;
  max?: number;
}) {
  return (
    <div
      data-notebook-interactive="true"
      aria-label={`Matriz ${name}`}
      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
    >
      <strong>{name} =</strong>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 6,
          padding: "5px 14px",
        }}
        className="nb-matrix"
      >
        {value.flatMap((row, i) =>
          row.map((entry, j) => (
            <MatrixCell
              key={`${i}-${j}`}
              label={`${name}, fila ${i + 1}, columna ${j + 1}`}
              value={entry}
              max={max}
              onFocus={() => onFocus?.(i, j)}
              onChange={(n) => {
                const next = value.map((r) => [...r]) as Matrix2;
                next[i][j] = n;
                onChange(next);
              }}
              highlight={
                activeRow === i
                  ? "#e0ebf8"
                  : activeColumn === j
                    ? "#efe2f6"
                    : undefined
              }
            />
          )),
        )}
      </div>
    </div>
  );
}

function Transformation({
  basis,
  onChange,
}: {
  basis: Matrix2;
  onChange: (matrix: Matrix2) => void;
}) {
  const gridClip = useId().replace(/:/g, "");
  const origin = { x: 240, y: 170 };
  const scale = 27;
  const x = (v: number) => origin.x + v * scale;
  const y = (v: number) => origin.y - v * scale;
  const first = [basis[0][0], basis[1][0]];
  const second = [basis[0][1], basis[1][1]];
  const mapped = (px: number, py: number) => ({
    x: x(basis[0][0] * px + basis[0][1] * py),
    y: y(basis[1][0] * px + basis[1][1] * py),
  });
  const move = (column: number, px: number, py: number) => {
    const next = basis.map((row) => [...row]) as Matrix2;
    next[0][column] =
      Math.round(bounded((px - origin.x) / scale, 0, -2.5, 2.5) * 4) / 4;
    next[1][column] =
      Math.round(bounded((origin.y - py) / scale, 0, -2.5, 2.5) * 4) / 4;
    onChange(next);
  };
  const points = [
    [0, 0],
    first,
    [first[0]! + second[0]!, first[1]! + second[1]!],
    second,
  ]
    .map(([px, py]) => `${x(px!)},${y(py!)}`)
    .join(" ");
  return (
    <svg
      className="nb-graph"
      viewBox="75 0 330 350"
      role="group"
      aria-label="Transformación lineal: arrastra la imagen u de la primera base y la imagen v de la segunda. Una unidad mide lo mismo en ambos ejes."
    >
      <defs>
        <clipPath id={gridClip}>
          <rect x={x(-5)} y={y(5)} width={10 * scale} height={10 * scale} />
        </clipPath>
      </defs>
      {Array.from({ length: 11 }, (_, i) => i - 5).map((n) => (
        <g key={n}>
          <line
            x1={x(n)}
            y1={y(-5)}
            x2={x(n)}
            y2={y(5)}
            stroke={n === 0 ? "#8293a0" : "#dbe4e8"}
            strokeWidth={n === 0 ? 1.4 : 0.7}
          />
          <line
            x1={x(-5)}
            y1={y(n)}
            x2={x(5)}
            y2={y(n)}
            stroke={n === 0 ? "#8293a0" : "#dbe4e8"}
            strokeWidth={n === 0 ? 1.4 : 0.7}
          />
          {n !== 0 && n % 2 === 0 && (
            <>
              <text
                x={x(n)}
                y={y(0) + 21}
                textAnchor="middle"
                fill="#627382"
                fontSize="18"
              >
                {n}
              </text>
              <text
                x={x(0) - 10}
                y={y(n) + 6}
                textAnchor="end"
                fill="#627382"
                fontSize="18"
              >
                {n}
              </text>
            </>
          )}
        </g>
      ))}
      <g
        clipPath={`url(#${gridClip})`}
        aria-label="Cuadrícula transformada por la matriz"
      >
        {Array.from({ length: 11 }, (_, i) => i - 5).flatMap((n) => {
          const verticalStart = mapped(n, -5),
            verticalEnd = mapped(n, 5);
          const horizontalStart = mapped(-5, n),
            horizontalEnd = mapped(5, n);
          return [
            <line
              key={`v${n}`}
              x1={verticalStart.x}
              y1={verticalStart.y}
              x2={verticalEnd.x}
              y2={verticalEnd.y}
              stroke="#8ca7bb"
              strokeOpacity=".55"
              strokeWidth=".9"
            />,
            <line
              key={`h${n}`}
              x1={horizontalStart.x}
              y1={horizontalStart.y}
              x2={horizontalEnd.x}
              y2={horizontalEnd.y}
              stroke="#8ca7bb"
              strokeOpacity=".55"
              strokeWidth=".9"
            />,
          ];
        })}
      </g>
      <rect
        x={x(0)}
        y={y(1)}
        width={scale}
        height={scale}
        fill="#8795a0"
        fillOpacity=".1"
        stroke="#7e8a95"
        strokeDasharray="4 3"
      />
      <polygon
        points={points}
        fill={determinant2(basis) < 0 ? PURPLE : GREEN}
        fillOpacity=".14"
        stroke={determinant2(basis) < 0 ? PURPLE : GREEN}
        strokeWidth="2"
      />
      <line
        x1={x(0)}
        y1={y(0)}
        x2={x(first[0]!)}
        y2={y(first[1]!)}
        stroke={BLUE}
        strokeWidth="3"
      />
      <line
        x1={x(0)}
        y1={y(0)}
        x2={x(second[0]!)}
        y2={y(second[1]!)}
        stroke={PURPLE}
        strokeWidth="3"
      />
      {/* Rótulos de la base bajo el eje y a la izquierda, junto al origen: lejos de los números. */}
      <text
        x={x(0.5)}
        y={y(0) + 20}
        textAnchor="middle"
        fill="#627382"
        fontSize="18"
      >
        {hsub("e₁")}
      </text>
      <text
        x={x(0) - 8}
        y={y(0.5) + 6}
        textAnchor="end"
        fill="#627382"
        fontSize="18"
      >
        {hsub("e₂")}
      </text>
      <DraggablePoint
        x={x(first[0]!)}
        y={y(first[1]!)}
        label="u: primera columna"
        color={BLUE}
        step={scale * 0.25}
        onMove={(px, py) => move(0, px, py)}
      />
      <DraggablePoint
        x={x(second[0]!)}
        y={y(second[1]!)}
        label="v: segunda columna"
        color={PURPLE}
        step={scale * 0.25}
        onMove={(px, py) => move(1, px, py)}
      />
      <text x="240" y="331" textAnchor="middle" fill={INK} fontSize="18">
        Cuadrado unidad → paralelogramo
      </text>
    </svg>
  );
}

function rowOperationDescription(op: RowOperation) {
  if (op.kind === "swap")
    return "F₁ ↔ F₂: cambiar el orden de dos ecuaciones conserva todas sus soluciones.";
  if (op.kind === "scale")
    return `F${op.target + 1} ← (${show(op.factor)}) · F${op.target + 1}: multiplicamos ambos miembros por un número distinto de cero.`;
  return `F${op.target + 1} ← F${op.target + 1} + (${show(op.factor)}) · F${op.source + 1}: sumamos una ecuación múltiplo de otra; la operación es reversible.`;
}

function GaussRows({ matrix, swap }: { matrix: Mat; swap: () => void }) {
  const drag = useRef<{ row: number; y: number } | null>(null);
  return (
    <div
      data-notebook-interactive="true"
      aria-label="Matriz ampliada del sistema"
      className="nb-matrix"
      style={{ padding: "3px 16px" }}
    >
      {matrix.map((row, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "80px repeat(3, 1fr)",
            alignItems: "center",
            minHeight: 58,
            borderBottom: i === 0 ? "1px dashed #b7c4cf" : undefined,
          }}
        >
          <button
            type="button"
            aria-label={`Arrastrar fila ${i + 1}; alternativa: botón Intercambiar filas`}
            style={{ cursor: "grab", touchAction: "none", padding: 5 }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { row: i, y: event.clientY };
            }}
            onPointerUp={(event) => {
              const start = drag.current;
              drag.current = null;
              if (
                start &&
                (start.row === 0
                  ? event.clientY - start.y > 28
                  : event.clientY - start.y < -28)
              )
                swap();
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
          >
            ↕ F{i + 1}
          </button>
          {row.map((entry, j) => (
            <span
              key={j}
              style={{
                textAlign: "center",
                padding: "9px 4px",
                borderLeft: j === 2 ? "1.5px solid #7f8d98" : undefined,
                color: j === 2 ? PURPLE : INK,
                fontSize: "1.15rem",
              }}
            >
              {qText(entry).replace("-", "−")}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function MatricesLesson() {
  const [state, setState] = useNotebookState(
    "matrices",
    INITIAL_MATRICES,
    validateMatricesState,
  );
  const product = matrixProduct2(state.a, state.b);
  const gauss = state.operations.reduce(
    (matrix, op) => applyRowOperation(matrix, op) ?? matrix,
    mat(INITIAL_GAUSS),
  );
  const solved = gauss.every((row, i) =>
    row.slice(0, 2).every((entry, j) => qEq(entry, q(i === j ? 1 : 0))),
  );
  const determinant = determinant2(state.basis);
  const practiceDet = determinant2(state.practiceBasis);
  const practice = checkMatrixChallenge(state.practiceBasis);
  const apply = (op: RowOperation) =>
    setState((s) => {
      const current = s.operations.reduce(
        (matrix, operation) => applyRowOperation(matrix, operation) ?? matrix,
        mat(INITIAL_GAUSS),
      );
      if (s.operations.length >= 40)
        return {
          ...s,
          gaussError: true,
          gaussMessage:
            "Se han guardado 40 operaciones. Deshaz alguna o reinicia el sistema para seguir explorando.",
        };
      if (!applyRowOperation(current, op))
        return {
          ...s,
          gaussError: true,
          gaussMessage:
            "Esa operación no se aplica: el factor debe ser distinto de cero al multiplicar; las filas deben ser distintas. Evita también fracciones excesivamente grandes.",
        };
      return {
        ...s,
        operations: [...s.operations, op],
        gaussError: false,
        gaussMessage: rowOperationDescription(op),
      };
    });
  const swap = () => apply({ kind: "swap", target: 0, source: 1 });
  return (
    <Notebook
      lessonId="matrices"
      title="Matrices: de la tabla al plano"
      level="Álgebra; Bachillerato"
      pages={[
        "Multiplicar fila por columna",
        "Leer un producto paso a paso",
        "Gauss: operaciones reversibles",
        "Transformar el plano",
        "Construye una transformación",
      ]}
      onReset={() => setState(INITIAL_MATRICES)}
    >
      {(page) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="01; Explora">
                Una entrada reúne una fila y una columna
              </PageHeading>
              <p className="nb-lead">
                En C = AB, la entrada cᵢⱼ combina la fila i de A con la columna
                j de B. Multiplicamos las parejas y sumamos.
              </p>
              <div className="nb-columns">
                <div>
                  <div className="nb-controls">
                    <MatrixEditor
                      name="A"
                      value={state.a}
                      activeRow={state.row}
                      onFocus={(row) => setState((s) => ({ ...s, row }))}
                      onChange={(a) => setState((s) => ({ ...s, a }))}
                    />
                    <MatrixEditor
                      name="B"
                      value={state.b}
                      activeColumn={state.column}
                      onFocus={(_, column) =>
                        setState((s) => ({ ...s, column }))
                      }
                      onChange={(b) => setState((s) => ({ ...s, b }))}
                    />
                  </div>
                  <p>
                    Edita cualquier entrada con hasta dos decimales. Pulsa una
                    entrada de C para seguir su fila azul y su columna violeta.
                  </p>
                  <Note tone="blue">
                    Cada producto usa una fila completa y una columna completa.
                    Las posiciones interiores deben corresponderse.
                  </Note>
                </div>
                <div>
                  <div className="nb-inline" data-notebook-interactive="true">
                    <strong>C =</strong>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 5rem)",
                        gap: 7,
                        padding: "8px 16px",
                      }}
                      className="nb-matrix"
                    >
                      {product.flatMap((row, i) =>
                        row.map((value, j) => (
                          <button
                            type="button"
                            key={`${i}-${j}`}
                            aria-label={`Seguir c${i + 1}${j + 1}, valor ${show(value)}`}
                            aria-pressed={state.row === i && state.column === j}
                            onClick={() =>
                              setState((s) => ({ ...s, row: i, column: j }))
                            }
                            style={{
                              padding: 10,
                              background:
                                state.row === i && state.column === j
                                  ? "#e8dcf2"
                                  : "#fffef9",
                              border: "1px solid #bdc4d0",
                              borderRadius: 5,
                            }}
                          >
                            {show(value)}
                          </button>
                        )),
                      )}
                    </div>
                  </div>
                  <Formula
                    tex={String.raw`\begin{aligned}c_{${state.row + 1}${state.column + 1}}&=(${texNumber(state.a[state.row]![0])})\cdot(${texNumber(state.b[0][state.column]!)})\\&\quad+(${texNumber(state.a[state.row]![1])})\cdot(${texNumber(state.b[1][state.column]!)})\\&${relation(product[state.row]![state.column]!)}${texNumber(product[state.row]![state.column]!)}\end{aligned}`}
                  />
                  <p className="nb-caption">
                    Fila {state.row + 1} de A · columna {state.column + 1} de B
                    → posición ({state.row + 1}, {state.column + 1}) de C.
                  </p>
                  <Formula
                    tex={String.raw`(AB)_{ij}=\sum_{k=1}^{2} a_{ik}b_{kj}`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="02; Ejemplo desarrollado">
                El orden forma parte de la operación
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Con estas dos matrices, calculamos la entrada de la primera
                    fila y segunda columna de AB. Al final comparamos AB con BA.
                  </p>
                  <div className="nb-inline">
                    <Formula
                      tex={String.raw`A=\begin{pmatrix}1&2\\0&1\end{pmatrix}`}
                    />
                    <Formula
                      tex={String.raw`B=\begin{pmatrix}2&0\\1&3\end{pmatrix}`}
                    />
                  </div>
                  <WorkedSteps
                    id="matrices-product-example"
                    steps={[
                      {
                        tex: String.raw`\begin{aligned}\text{fila 1 de A}&=(1,2)\\\text{columna 2 de B}&=\binom{0}{3}\end{aligned}`,
                        reason:
                          "El primer índice elige la fila de la primera matriz; el segundo, la columna de la segunda.",
                      },
                      {
                        tex: String.raw`c_{12}=1\cdot0+2\cdot3=6`,
                        reason:
                          "Emparejamos primera entrada con primera y segunda con segunda. Después sumamos los productos.",
                      },
                      {
                        tex: String.raw`AB=\begin{pmatrix}4&6\\1&3\end{pmatrix}`,
                        reason:
                          "Repetimos el mismo procedimiento en las otras tres posiciones.",
                      },
                      {
                        tex: String.raw`BA=\begin{pmatrix}2&4\\1&5\end{pmatrix}\ne AB`,
                        reason:
                          "Al invertir el orden cambian las filas y columnas que se combinan. El producto de matrices no es conmutativo en general.",
                      },
                    ]}
                  />
                </div>
                <div>
                  <Formula
                    tex={String.raw`\underbrace{(1,\;2)}_{\text{fila 1 de A}}\;\begin{pmatrix}0\\3\end{pmatrix}=6`}
                  />
                  <Note tone="purple">
                    Si A tiene m × n entradas y B tiene n × p, AB tiene m × p.
                    La dimensión n es la longitud compartida por cada fila y
                    columna.
                  </Note>
                  <p>
                    En la hoja anterior puedes cambiar las entradas y recorrer
                    las cuatro posiciones del producto.
                  </p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="03; Opera y razona">
                Gauss conserva las soluciones
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Usa <mark>operaciones reversibles</mark> hasta dejar la
                    identidad a la izquierda. Cada fila representa una ecuación
                    completa.
                  </p>
                  <Formula
                    tex={String.raw`\left\{\begin{aligned}2y&=4\\x+y&=3\end{aligned}\right.`}
                  />
                  <GaussRows matrix={gauss} swap={swap} />
                  <p className="nb-caption">
                    Arrastra el asa de una fila hacia la otra y suelta. La
                    columna tras la barra se transforma también.
                  </p>
                  <div className="nb-controls" data-notebook-interactive="true">
                    <button type="button" onClick={swap}>
                      Intercambiar filas F₁ ↔ F₂
                    </button>
                    <button
                      type="button"
                      disabled={!state.operations.length}
                      onClick={() =>
                        setState((s) => ({
                          ...s,
                          operations: s.operations.slice(0, -1),
                          gaussError: false,
                          gaussMessage:
                            "Se ha deshecho la última operación; recuperamos la ecuación equivalente anterior.",
                        }))
                      }
                    >
                      Deshacer
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setState((s) => ({
                          ...s,
                          operations: [],
                          gaussError: false,
                          gaussMessage: INITIAL_MATRICES.gaussMessage,
                        }))
                      }
                    >
                      Reiniciar sistema
                    </button>
                  </div>
                </div>
                <div>
                  <div className="nb-controls" data-notebook-interactive="true">
                    <label>
                      Fila que cambia{" "}
                      <select
                        aria-label="Fila que cambia"
                        value={state.target}
                        onChange={(event) =>
                          setState((s) => ({
                            ...s,
                            target: Number(event.target.value),
                          }))
                        }
                      >
                        <option value={0}>F₁</option>
                        <option value={1}>F₂</option>
                      </select>
                    </label>
                    <EditableNumber
                      label="Factor k"
                      min={-5}
                      max={5}
                      step={0.5}
                      value={state.factor}
                      onChange={(factor) =>
                        setState((s) =>
                          Math.abs(factor * 100 - Math.round(factor * 100)) >
                          1e-8
                            ? {
                                ...s,
                                gaussError: true,
                                gaussMessage:
                                  "Usa factores con hasta dos decimales. La operación y el factor anterior se conservan.",
                              }
                            : { ...s, factor, gaussError: false },
                        )
                      }
                    />
                  </div>
                  <div className="nb-controls" data-notebook-interactive="true">
                    <button
                      type="button"
                      onClick={() =>
                        apply({
                          kind: "scale",
                          target: state.target,
                          factor: state.factor,
                        })
                      }
                    >
                      F{state.target + 1} ← k · F{state.target + 1}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        apply({
                          kind: "add",
                          target: state.target,
                          source: 1 - state.target,
                          factor: state.factor,
                        })
                      }
                    >
                      F{state.target + 1} ← F{state.target + 1} + k · F
                      {2 - state.target}
                    </button>
                  </div>
                  <div className="nb-feedback" role="status">
                    <Note
                      tone={
                        state.gaussError ? "red" : solved ? "green" : "blue"
                      }
                    >
                      {solved && !state.gaussError
                        ? `La parte izquierda es la identidad: x = ${qText(gauss[0]![2]!)} e y = ${qText(gauss[1]![2]!)}. Las operaciones reversibles han conservado el sistema original.`
                        : state.gaussMessage}
                    </Note>
                  </div>
                  <WorkedSteps
                    id="matrices-gauss-example"
                    steps={[
                      {
                        tex: String.raw`F_1\leftrightarrow F_2`,
                        reason:
                          "Colocamos primero la ecuación que contiene x con coeficiente 1.",
                      },
                      {
                        tex: String.raw`F_2\leftarrow\frac12 F_2`,
                        reason:
                          "El coeficiente de y pasa de 2 a 1. También dividimos su término independiente por 2.",
                      },
                      {
                        tex: String.raw`F_1\leftarrow F_1-F_2`,
                        reason:
                          "Anulamos y en la primera fila: queda x = 1, mientras la segunda fila indica y = 2.",
                      },
                    ]}
                  />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="04; Del álgebra a la geometría">
                Las columnas dicen adónde va la base
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Una matriz queda determinada por las imágenes de los dos
                    vectores de la base.
                  </p>
                  <Formula
                    tex={String.raw`M\binom{x}{y}=x\underbrace{\binom{${texNumber(state.basis[0][0])}}{${texNumber(state.basis[1][0])}}}_{u}+y\underbrace{\binom{${texNumber(state.basis[0][1])}}{${texNumber(state.basis[1][1])}}}_{v}`}
                  />
                  <p>
                    Arrastra u y v: el cuadrado unidad se convierte en el
                    paralelogramo que generan. Las columnas se actualizan al
                    instante.
                  </p>
                  <div className="nb-inline">
                    <Formula
                      tex={String.raw`\det M${relation(determinant)}${texNumber(determinant)}`}
                    />
                    <Formula
                      tex={String.raw`\text{área}=|\det M|${relation(determinant)}${texNumber(Math.abs(determinant))}`}
                    />
                  </div>
                  <Note
                    tone={
                      Math.abs(determinant) <= 1e-10
                        ? "red"
                        : determinant < 0
                          ? "purple"
                          : "green"
                    }
                  >
                    {Math.abs(determinant) <= 1e-10
                      ? "Las columnas están alineadas: el paralelogramo se aplana y se pierde una dimensión."
                      : determinant < 0
                        ? "El determinante negativo invierte la orientación. El área es su valor absoluto."
                        : "El determinante positivo conserva la orientación y expresa cuánto se multiplican las áreas."}
                  </Note>
                </div>
                <div>
                  <Transformation
                    basis={state.basis}
                    onChange={(basis) => setState((s) => ({ ...s, basis }))}
                  />
                  <div className="nb-controls">
                    <MatrixEditor
                      name="M"
                      value={state.basis}
                      max={2.5}
                      onChange={(basis) => setState((s) => ({ ...s, basis }))}
                    />
                  </div>
                  <p className="nb-caption">
                    Azul: primera columna u. Violeta: segunda columna v.
                    Contorno gris: cuadrado unidad original.
                  </p>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="05; Construye y comprueba">
              Duplica el área e invierte la orientación
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye una transformación que duplique el área, invierta la
                  orientación y mantenga la primera base en el semieje x
                  positivo.
                </p>
                <p>
                  Hay varias soluciones. Mueve los dos extremos; observa cómo
                  cambian las columnas y el paralelogramo.
                </p>
                <Formula
                  tex={String.raw`\det R${relation(practiceDet)}${texNumber(practiceDet)}`}
                />
                <div className="nb-feedback" role="status">
                  <Note tone={practice.correct ? "green" : "blue"}>
                    {practice.reason}
                  </Note>
                </div>
                <p className="nb-caption">
                  Los extremos se mueven de 0,25 en 0,25. La matriz R se
                  escribe sola a partir de tu dibujo: sus columnas son u y v.
                </p>
              </div>
              <div>
                <Transformation
                  basis={state.practiceBasis}
                  onChange={(practiceBasis) =>
                    setState((s) => ({ ...s, practiceBasis }))
                  }
                />
                <Formula
                  tex={String.raw`R=\begin{pmatrix}${texNumber(state.practiceBasis[0][0])}&${texNumber(state.practiceBasis[0][1])}\\${texNumber(state.practiceBasis[1][0])}&${texNumber(state.practiceBasis[1][1])}\end{pmatrix}`}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
