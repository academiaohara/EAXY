"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { AngleArc } from "../naturales-1eso/geo";
import { es, rad } from "./trig";

/** Origen y radio de la circunferencia goniométrica en el marco 480 × 320. */
export const O = { x: 70, y: 290 };
export const R = 250;
export const pt = (angle: number, r = R) => ({
  x: O.x + r * Math.cos(rad(angle)),
  y: O.y - r * Math.sin(rad(angle)),
});

/**
 * Primer cuadrante de la circunferencia de radio 1 con el punto P en `angle`.
 * Muestra el seno (vertical, verde), el coseno (horizontal, azul) y, si
 * `tangent`, la vertical x = 1 y el corte de la recta OP con ella.
 */
export function UnitCircle({
  angle,
  showSin = true,
  showCos = true,
  tangent = false,
  label = true,
  color = C.point,
  snap = 1,
  onChange,
}: {
  angle: number;
  showSin?: boolean;
  showCos?: boolean;
  tangent?: boolean;
  label?: boolean;
  color?: string;
  snap?: number;
  onChange?: (angle: number) => void;
}) {
  const P = pt(angle);
  const tanY = O.y - R * Math.tan(rad(angle));
  return (
    <g>
      <g pointerEvents="none">
        {/* Ejes con marcas cada 0,1 */}
        <line
          x1={O.x - 10}
          x2={O.x + R + 30}
          y1={O.y}
          y2={O.y}
          stroke={C.ink}
        />
        <line
          x1={O.x}
          x2={O.x}
          y1={O.y + 10}
          y2={O.y - R - 20}
          stroke={C.ink}
        />
        {Array.from({ length: 11 }, (_, k) => k / 10).map((v) => (
          <g key={v}>
            <line
              x1={O.x + v * R}
              x2={O.x + v * R}
              y1={O.y - 3}
              y2={O.y + 3}
              stroke={C.ink}
            />
            <line
              x1={O.x - 3}
              x2={O.x + 3}
              y1={O.y - v * R}
              y2={O.y - v * R}
              stroke={C.ink}
            />
            {Math.round(v * 10) % 2 === 0 && v > 0 && (
              <>
                <text
                  x={O.x + v * R}
                  y={O.y + 16}
                  textAnchor="middle"
                  fontSize={11}
                  fill={C.muted}
                >
                  {es(v)}
                </text>
                <text
                  x={O.x - 8}
                  y={O.y - v * R + 4}
                  textAnchor="end"
                  fontSize={11}
                  fill={C.muted}
                >
                  {es(v)}
                </text>
              </>
            )}
          </g>
        ))}
        <path
          d={`M${O.x + R},${O.y} A${R},${R} 0 0 0 ${O.x},${O.y - R}`}
          fill="none"
          stroke={C.muted}
          strokeWidth={1.6}
        />
        {tangent && (
          <>
            <line
              x1={O.x + R}
              x2={O.x + R}
              y1={O.y}
              y2={10}
              stroke={C.secant}
              strokeDasharray="5 4"
            />
            {Number.isFinite(tanY) && tanY > -1000 && (
              <>
                <line
                  x1={O.x}
                  y1={O.y}
                  x2={O.x + R}
                  y2={Math.max(tanY, -400)}
                  stroke={C.secant}
                  strokeWidth={1.4}
                />
                {tanY >= 10 && (
                  <line
                    x1={O.x + R}
                    x2={O.x + R}
                    y1={O.y}
                    y2={tanY}
                    stroke={C.secant}
                    strokeWidth={4}
                  />
                )}
                {tanY >= 10 && (
                  <circle cx={O.x + R} cy={tanY} r={5} fill={C.secant} />
                )}
                {tanY >= 10 && (
                  <text
                    x={O.x + R + 10}
                    y={tanY + 4}
                    fontSize={13}
                    fontWeight={700}
                    fill={C.secant}
                  >
                    tg α
                  </text>
                )}
              </>
            )}
          </>
        )}
        <line
          x1={O.x}
          y1={O.y}
          x2={P.x}
          y2={P.y}
          stroke={color}
          strokeWidth={2.4}
        />
        {showCos && (
          <line
            x1={O.x}
            x2={P.x}
            y1={O.y}
            y2={O.y}
            stroke={C.curve}
            strokeWidth={5}
            strokeOpacity={0.8}
          />
        )}
        {showSin && (
          <line
            x1={P.x}
            x2={P.x}
            y1={O.y}
            y2={P.y}
            stroke={C.tangent}
            strokeWidth={5}
            strokeOpacity={0.8}
          />
        )}
        <AngleArc x={O.x} y={O.y} from={0} to={angle} r={40} color={C.secant} />
        {label && (
          <>
            <text
              x={O.x + 48}
              y={O.y - 10}
              fontSize={14}
              fontWeight={700}
              fill={C.secant}
            >
              α
            </text>
            {showCos && (
              <text
                x={(O.x + P.x) / 2}
                y={O.y + 32}
                textAnchor="middle"
                fontSize={13}
                fontWeight={700}
                fill={C.curve}
              >
                cos α
              </text>
            )}
            {showSin && (
              <text
                x={P.x + 8}
                y={(O.y + P.y) / 2}
                fontSize={13}
                fontWeight={700}
                fill={C.tangent}
              >
                sen α
              </text>
            )}
            <text
              x={P.x + 10}
              y={P.y - 8}
              fontSize={14}
              fontWeight={700}
              fill={color}
            >
              P
            </text>
          </>
        )}
      </g>
      {onChange ? (
        <g
          onKeyDownCapture={(ev) => {
            // Con el teclado, cada flecha mueve P exactamente un paso por la circunferencia.
            const k =
              ev.key === "ArrowUp" || ev.key === "ArrowLeft"
                ? 1
                : ev.key === "ArrowDown" || ev.key === "ArrowRight"
                  ? -1
                  : 0;
            if (!k) return;
            ev.preventDefault();
            ev.stopPropagation();
            onChange(
              Math.max(
                snap,
                Math.min(90 - snap, angle + k * snap * (ev.shiftKey ? 10 : 1)),
              ),
            );
          }}
        >
          <DraggablePoint
            x={P.x}
            y={P.y}
            label="Punto P de la circunferencia"
            color={color}
            step={R * rad(snap)}
            onMove={(mx, my) => {
              const a = (Math.atan2(O.y - my, mx - O.x) * 180) / Math.PI;
              onChange(
                Math.max(
                  snap,
                  Math.min(90 - snap, Math.round(a / snap) * snap),
                ),
              );
            }}
          />
        </g>
      ) : (
        <circle cx={P.x} cy={P.y} r={5} fill={color} pointerEvents="none" />
      )}
    </g>
  );
}

/**
 * Asa que gira alrededor de `origin` a distancia `r`: se arrastra o, con las
 * flechas, cambia el ángulo de `snap` en `snap` grados (↑/← suben, ↓/→ bajan).
 */
export function AngleHandle({
  origin,
  r,
  angle,
  label,
  color = C.point,
  snap = 1,
  min = 1,
  max = 89,
  onChange,
}: {
  origin: { x: number; y: number };
  r: number;
  angle: number;
  label: string;
  color?: string;
  snap?: number;
  min?: number;
  max?: number;
  onChange: (angle: number) => void;
}) {
  const clamp = (a: number) => Math.max(min, Math.min(max, a));
  return (
    <g
      onKeyDownCapture={(ev) => {
        const k =
          ev.key === "ArrowUp" || ev.key === "ArrowLeft"
            ? 1
            : ev.key === "ArrowDown" || ev.key === "ArrowRight"
              ? -1
              : 0;
        if (!k) return;
        ev.preventDefault();
        ev.stopPropagation();
        onChange(clamp(angle + k * snap));
      }}
    >
      <DraggablePoint
        x={origin.x + r * Math.cos(rad(angle))}
        y={origin.y - r * Math.sin(rad(angle))}
        label={label}
        color={color}
        step={r * rad(snap)}
        onMove={(mx, my) => {
          const a = (Math.atan2(origin.y - my, mx - origin.x) * 180) / Math.PI;
          onChange(clamp(Math.round(a / snap) * snap));
        }}
      />
    </g>
  );
}

/**
 * Triángulo rectángulo con el ángulo recto en C (abajo a la derecha), α en A
 * (abajo a la izquierda). `b` = cateto contiguo y `a` = opuesto, en unidades;
 * `u` px por unidad.
 */
export function RightTri({
  b,
  a,
  u,
  x0 = 60,
  y0 = 280,
  labels,
  color = C.curve,
}: {
  b: number;
  a: number;
  u: number;
  x0?: number;
  y0?: number;
  labels?: { b?: string; a?: string; c?: string };
  color?: string;
}) {
  const Cx = x0 + b * u;
  const By = y0 - a * u;
  const ang = (Math.atan2(a, b) * 180) / Math.PI;
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x0},${y0} ${Cx},${y0} ${Cx},${By}`}
        fill={`${color}1c`}
        stroke={color}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <polyline
        points={`${Cx - 12},${y0} ${Cx - 12},${y0 - 12} ${Cx},${y0 - 12}`}
        fill="none"
        stroke={C.ink}
      />
      <AngleArc x={x0} y={y0} from={0} to={ang} r={36} color={C.secant} />
      <text
        x={x0 + 44}
        y={y0 - 8}
        fontSize={14}
        fontWeight={700}
        fill={C.secant}
      >
        α
      </text>
      {labels?.b && (
        <text
          x={(x0 + Cx) / 2}
          y={y0 + 20}
          textAnchor="middle"
          fontSize={14}
          fill={C.curve}
        >
          {labels.b}
        </text>
      )}
      {labels?.a && (
        <text x={Cx + 10} y={(y0 + By) / 2 + 5} fontSize={14} fill={C.tangent}>
          {labels.a}
        </text>
      )}
      {labels?.c && (
        <text
          x={(x0 + Cx) / 2 - 10}
          y={(y0 + By) / 2 - 8}
          textAnchor="end"
          fontSize={14}
          fill={C.point}
        >
          {labels.c}
        </text>
      )}
    </g>
  );
}
