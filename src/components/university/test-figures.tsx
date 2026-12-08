import type { ReactNode } from "react";
import type { TestFigureId } from "@/content/university/tests/types";

/**
 * Dibujos de la explicación del test, a mano en la pizarra (tinta azul, rojo para lo que se pasa de la raya y letra
 * Caveat). Cada uno ilustra un paso concreto: `figure` en el paso de la pregunta.
 */

/** Curva de magnetización: corriente de vacío que hace falta para cada flujo, con el codo de saturación. */
const SAT = (() => {
  const current = (phi: number) => phi + 0.2 * phi ** 12;
  const x = (i: number) => 58 + i * 66;
  const y = (phi: number) => 222 - phi * 130;
  const curve = Array.from({ length: 66 }, (_, k) => {
    const phi = (k / 65) * 1.31;
    return `${k ? "L" : "M"}${x(current(phi)).toFixed(1)},${y(phi).toFixed(1)}`;
  }).join(" ");
  return { x, y, curve, nominal: { i: current(1), phi: 1 }, high: { i: current(1.25), phi: 1.25 } };
})();

function SaturationCurve() {
  const { x, y, curve, nominal: n, high: h } = SAT;
  return (
    <svg viewBox="0 0 480 260" role="img" aria-label="Curva de magnetización: con un 25 % más de flujo el punto pasa el codo y la corriente de vacío se multiplica">
      {/* Ejes */}
      <path d="M58,224 Q250,222.5 456,223.5 M450,218.5 L457,223.5 L450,228.5" className="qz-fig-axis" />
      <path d="M58.5,224 Q57.5,120 58,22 M53,29 L58,21 L63,29" className="qz-fig-axis" />
      <text x={452} y={214} textAnchor="end">corriente de vacío</text>
      <text x={66} y={24}>flujo</text>

      {/* Curva con el codo */}
      <path d={curve} className="qz-fig-curve" />
      <text x={x(1.75) + 10} y={y(1.08) + 24} className="qz-fig-note">codo</text>

      {/* Punto nominal */}
      <path d={`M58,${y(n.phi)} H${x(n.i)} V224`} className="qz-fig-guide" />
      <circle cx={x(n.i)} cy={y(n.phi)} r={5.5} className="qz-fig-dot" />
      <text x={50} y={y(n.phi) + 5} textAnchor="end">Φ</text>
      <text x={x(n.i)} y={242} textAnchor="middle">I₀</text>

      {/* Con un 25 % más de flujo */}
      <path d={`M58,${y(h.phi)} H${x(h.i)} V224`} className="qz-fig-guide qz-fig-red" />
      <circle cx={x(h.i)} cy={y(h.phi)} r={5.5} className="qz-fig-dot qz-fig-red" />
      <text x={50} y={y(h.phi) + 5} textAnchor="end" className="qz-fig-red">1,25 · Φ</text>
      <text x={x(h.i)} y={242} textAnchor="middle" className="qz-fig-red">varias veces I₀</text>

      {/* Lo que sube cada cosa */}
      <path d={`M70,${y(n.phi) - 3} Q74,${(y(n.phi) + y(h.phi)) / 2} 70,${y(h.phi) + 3}`} className="qz-fig-guide qz-fig-red" />
      <text x={80} y={(y(n.phi) + y(h.phi)) / 2 + 5} className="qz-fig-red">+25 %</text>
      <path d={`M${x(n.i) + 6},205 Q${(x(n.i) + x(h.i)) / 2},199 ${x(h.i) - 8},205 M${x(h.i) - 15},200 L${x(h.i) - 7},205 L${x(h.i) - 15},210`} className="qz-fig-guide qz-fig-red qz-fig-solid" />
      <text x={(x(n.i) + x(h.i)) / 2} y={195} textAnchor="middle" className="qz-fig-red">se dispara</text>
    </svg>
  );
}

/** Ejes a mano: horizontal en `y0` y vertical en `x0`, con su flecha y su nombre. */
function Axes({ x0, y0, x1, y1, xLabel, yLabel }: { x0: number; y0: number; x1: number; y1: number; xLabel: string; yLabel: string }) {
  return (
    <>
      <path d={`M${x0},${y0} Q${(x0 + x1) / 2},${y0 - 1.5} ${x1},${y0 - 0.5} M${x1 - 6},${y0 - 5.5} L${x1 + 1},${y0 - 0.5} L${x1 - 6},${y0 + 4.5}`} className="qz-fig-axis" />
      <path d={`M${x0 + 0.5},${y0} Q${x0 - 0.5},${(y0 + y1) / 2} ${x0},${y1} M${x0 - 5},${y1 + 7} L${x0},${y1 - 1} L${x0 + 5},${y1 + 7}`} className="qz-fig-axis" />
      <text x={x1} y={y0 + 20} textAnchor="end" className="qz-fig-ink">{xLabel}</text>
      <text x={x0 + 8} y={y1 + 2} className="qz-fig-ink">{yLabel}</text>
    </>
  );
}

const pathOf = (n: number, point: (k: number) => [number, number]) =>
  Array.from({ length: n + 1 }, (_, k) => {
    const [px, py] = point(k / n);
    return `${k ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ");

/** Flujo al conectar en el cero de tensión: el de régimen y el real, desplazado desde el remanente. */
function InrushFlux() {
  const x = (t: number) => 58 + (t / (6 * Math.PI)) * 395;
  const y = (v: number) => 152 - v * 45;
  const span = 6 * Math.PI;
  const steady = pathOf(180, (u) => [x(u * span), y(-Math.cos(u * span))]);
  const real = pathOf(180, (u) => [x(u * span), y(1.4 * Math.exp((-u * span) / 12) - Math.cos(u * span))]);
  const peak = 1.4 * Math.exp(-Math.PI / 12) + 1;
  return (
    <svg viewBox="0 0 480 230" role="img" aria-label="Flujo al conectar en el cero de tensión: parte del remanente, sube casi al doble del máximo de régimen y pasa el codo">
      <Axes x0={58} y0={152} x1={470} y1={22} xLabel="t" yLabel="flujo" />
      <path d={`M58,${y(1.15)} H458`} className="qz-fig-guide qz-fig-note" />
      <text x={458} y={y(1.15) - 6} textAnchor="end" className="qz-fig-note">codo</text>
      <path d={steady} className="qz-fig-thin" />
      <text x={x(4.2 * Math.PI)} y={y(-1) + 22} textAnchor="middle">régimen: entre −Φmáx y +Φmáx</text>
      <path d={real} className="qz-fig-curve qz-fig-red" />
      <circle cx={x(0)} cy={y(0.4)} r={4.5} className="qz-fig-dot qz-fig-red" />
      <text x={x(0) - 8} y={y(0.4) + 5} textAnchor="end" className="qz-fig-red">Φr</text>
      <circle cx={x(Math.PI)} cy={y(peak)} r={4.5} className="qz-fig-dot qz-fig-red" />
      <text x={x(Math.PI) + 10} y={y(peak) - 4} className="qz-fig-red">≈ Φr + 2 · Φmáx</text>
    </svg>
  );
}

/** Diagrama fasorial por fase de un generador de rotor cilíndrico con carga inductiva. */
function SyncPhasors() {
  const O = { x: 70, y: 200 };
  const U = { x: 320, y: 200 };
  const phi = (30 * Math.PI) / 180;
  const I = { x: O.x + 125 * Math.cos(phi), y: O.y + 125 * Math.sin(phi) };
  const E = { x: U.x + 140 * Math.sin(phi), y: U.y - 140 * Math.cos(phi) };
  const arrow = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const h = (s: number) => `${(b.x - 11 * Math.cos(ang + s)).toFixed(1)},${(b.y - 11 * Math.sin(ang + s)).toFixed(1)}`;
    return `M${a.x},${a.y} L${b.x.toFixed(1)},${b.y.toFixed(1)} M${h(0.45)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${h(-0.45)}`;
  };
  const delta = Math.atan2(O.y - E.y, E.x - O.x);
  return (
    <svg viewBox="0 55 480 225" role="img" aria-label="Diagrama fasorial: E0 es U más j·Xs·I, perpendicular a la corriente; entre E0 y U está el ángulo de carga δ">
      <path d={arrow(O, U)} className="qz-fig-curve" />
      <text x={U.x - 10} y={U.y + 22} textAnchor="end">U</text>
      <path d={arrow(O, I)} className="qz-fig-curve qz-fig-note" />
      <text x={I.x + 8} y={I.y + 6} className="qz-fig-note">I</text>
      <path d={arrow(U, E)} className="qz-fig-curve qz-fig-red" />
      <text x={(U.x + E.x) / 2 + 12} y={(U.y + E.y) / 2 + 10} className="qz-fig-red">j · Xs · I</text>
      <path d={arrow(O, E)} className="qz-fig-curve qz-fig-ok" />
      <text x={E.x - 6} y={E.y - 10} textAnchor="end" className="qz-fig-ok">E0</text>
      <path d={`M${O.x + 95},${O.y} A95,95 0 0,0 ${(O.x + 95 * Math.cos(delta)).toFixed(1)},${(O.y - 95 * Math.sin(delta)).toFixed(1)}`} className="qz-fig-thin" />
      <text x={O.x + 102} y={O.y - 14}>δ</text>
      <path d={`M${O.x + 55},${O.y} A55,55 0 0,1 ${(O.x + 55 * Math.cos(phi)).toFixed(1)},${(O.y + 55 * Math.sin(phi)).toFixed(1)}`} className="qz-fig-thin qz-fig-note" />
      <text x={O.x + 62} y={O.y + 22} className="qz-fig-note">φ</text>
    </svg>
  );
}

/** Potencia frente al ángulo de carga: zona estable hasta 90°. */
function PowerAngle() {
  const x = (d: number) => 60 + (d / 180) * 380;
  const y = (p: number) => 210 - p * 150;
  const curve = pathOf(90, (u) => [x(u * 180), y(Math.sin(u * Math.PI))]);
  const p = Math.sin((35 * Math.PI) / 180);
  return (
    <svg viewBox="0 0 480 245" role="img" aria-label="Curva P–δ: la potencia es máxima a 90°; a la izquierda el funcionamiento es estable y a la derecha no">
      <Axes x0={60} y0={210} x1={470} y1={30} xLabel="δ" yLabel="potencia" />
      <path d={`${pathOf(45, (u) => [x(u * 90), y(Math.sin((u * Math.PI) / 2))])} L${x(90)},${y(0)} Z`} className="qz-fig-zone-ok" />
      <path d={curve} className="qz-fig-curve" />
      <path d={`M${x(90)},${y(1)} V210 M60,${y(1)} H${x(90)}`} className="qz-fig-guide" />
      <text x={52} y={y(1) + 5} textAnchor="end">Pmáx</text>
      <text x={x(90)} y={228} textAnchor="middle">90°</text>
      <text x={x(180)} y={228} textAnchor="middle">180°</text>
      <path d={`M60,${y(p)} H${x(145) + 10}`} className="qz-fig-guide qz-fig-note" />
      <text x={x(165)} y={y(p) + 5} className="qz-fig-note">turbina</text>
      <circle cx={x(35)} cy={y(p)} r={5} className="qz-fig-dot qz-fig-ok" />
      <circle cx={x(145)} cy={y(p)} r={5} className="qz-fig-hollow qz-fig-red" />
      <text x={x(45)} y={y(0.2)} textAnchor="middle" className="qz-fig-ok">estable</text>
      <text x={x(135)} y={y(0.2)} textAnchor="middle" className="qz-fig-red">inestable</text>
    </svg>
  );
}

/** Par frente a velocidad de un motor de inducción, sin y con resistencia añadida en el rotor. */
function TorqueSlip() {
  const x = (n: number) => 60 + n * 360;
  const y = (m: number) => 210 - m * 140;
  const torque = (s: number, sm: number) => 2 / (s / sm + sm / s);
  const curve = (sm: number) => pathOf(160, (u) => {
    const s = 1 - u * 0.999;
    return [x(1 - s), y(torque(s, sm))];
  });
  return (
    <svg viewBox="0 0 480 245" role="img" aria-label="Curvas par-velocidad: con más resistencia en el rotor el par máximo se desplaza hacia el arranque">
      <Axes x0={60} y0={210} x1={470} y1={30} xLabel="n" yLabel="par" />
      <path d={`M60,${y(1)} H${x(1)}`} className="qz-fig-guide" />
      <text x={52} y={y(1) + 5} textAnchor="end">Mmáx</text>
      <path d={curve(0.18)} className="qz-fig-curve" />
      <text x={x(0.86)} y={y(1) - 10} textAnchor="middle">jaula</text>
      <path d={curve(0.75)} className="qz-fig-curve qz-fig-red" />
      <text x={x(0.3)} y={y(1) - 10} textAnchor="middle" className="qz-fig-red">con resistencia añadida</text>
      <circle cx={x(0)} cy={y(torque(1, 0.18))} r={4.5} className="qz-fig-dot" />
      <circle cx={x(0)} cy={y(torque(1, 0.75))} r={4.5} className="qz-fig-dot qz-fig-red" />
      <text x={66} y={228}>arranque</text>
      <text x={x(1)} y={228} textAnchor="middle">n1</text>
    </svg>
  );
}

/** Diagrama de capacidad de un generador síncrono: inducido, rotor, turbina y estabilidad. */
function CapabilityChart() {
  const k = 140;
  const C0 = { x: 250, y: 215 };
  const X = (q: number) => C0.x + q * k;
  const Y = (p: number) => C0.y - p * k;
  const rc = -0.625;
  const rr = Math.hypot(0.527 - rc, 0.85);
  const arc = (cx: number, r: number, a0: number, a1: number) =>
    pathOf(60, (u) => {
      const a = a0 + (a1 - a0) * u;
      return [X(cx + r * Math.cos(a)), Y(r * Math.sin(a))];
    });
  const aRated = Math.atan2(0.85, 0.527);
  const aTurb = Math.asin(0.95);
  const aRotor = Math.atan2(0.85, 0.527 - rc);
  return (
    <svg viewBox="0 15 480 235" role="img" aria-label="Diagrama de capacidad: el inducido limita con una circunferencia centrada en el origen, el rotor con otra centrada en reactiva negativa, además de la turbina y la estabilidad">
      <path d={`M40,${C0.y} H462 M456,${C0.y - 5} L463,${C0.y} L456,${C0.y + 5}`} className="qz-fig-axis" />
      <path d={`M${C0.x},${C0.y + 6} V30 M${C0.x - 5},${37} L${C0.x},${29} L${C0.x + 5},${37}`} className="qz-fig-axis" />
      <text x={462} y={C0.y + 22} textAnchor="end" className="qz-fig-ink">Q cedida</text>
      <text x={44} y={C0.y + 22} className="qz-fig-ink">Q absorbida</text>
      <text x={C0.x - 10} y={36} textAnchor="end" className="qz-fig-ink">P</text>
      <path d={arc(0, 1, 0, Math.PI)} className="qz-fig-guide" />
      <path d={arc(rc, rr, aRotor, aRotor + 0.3)} className="qz-fig-guide qz-fig-red" />
      <path d={arc(0, 1, aRated, aTurb)} className="qz-fig-curve" />
      <text x={X(0.5)} y={Y(1.02)}>inducido</text>
      <path d={arc(rc, rr, 0, aRotor)} className="qz-fig-curve qz-fig-red" />
      <text x={X(0.86)} y={Y(0.35)} className="qz-fig-red">rotor</text>
      <path d={`M${X(-0.28)},${Y(0.95)} H${X(0.312)}`} className="qz-fig-curve qz-fig-note" />
      <text x={X(-0.3)} y={Y(0.95) - 8} textAnchor="end" className="qz-fig-note">turbina</text>
      <path d={`M${X(-0.45)},${Y(0)} L${X(-0.28)},${Y(0.95)}`} className="qz-fig-curve qz-fig-ok" />
      <text x={X(-0.48)} y={Y(0.35)} textAnchor="end" className="qz-fig-ok">estabilidad</text>
      <circle cx={X(0.527)} cy={Y(0.85)} r={4.5} className="qz-fig-dot" />
      <text x={X(0.6)} y={Y(0.85) + 8}>nominal</text>
    </svg>
  );
}

/** Curvas en V de un motor síncrono: corriente frente a excitación, con el mínimo en factor de potencia 1. */
function VCurves() {
  const x = (e: number) => 60 + e * 140;
  const y = (i: number) => 212 - i * 105;
  const loads = [0.25, 0.65, 1];
  const center = (p: number) => 1 + 0.35 * p;
  // Cada V llega hasta la misma corriente por los dos lados.
  const curve = (p: number) => {
    const half = Math.sqrt(1.65 ** 2 - p ** 2) / 1.1;
    return pathOf(120, (u) => {
      const from = Math.max(0.12, center(p) - half);
      const e = from + u * (center(p) + half - from);
      return [x(e), y(Math.hypot(p, 1.1 * (e - center(p))))];
    });
  };
  return (
    <svg viewBox="0 0 480 250" role="img" aria-label="Curvas en V: para cada carga la corriente es mínima con factor de potencia unidad; a la izquierda absorbe reactiva y a la derecha la cede">
      <Axes x0={60} y0={212} x1={462} y1={22} xLabel="excitación" yLabel="corriente" />
      {loads.map((p) => (
        <path key={p} d={curve(p)} className="qz-fig-curve" />
      ))}
      <path d={`M${x(center(0.15))},${y(0.15)} L${x(center(1.05))},${y(1.05)}`} className="qz-fig-guide qz-fig-ok" />
      {loads.map((p) => (
        <circle key={p} cx={x(center(p))} cy={y(p)} r={4.5} className="qz-fig-dot qz-fig-ok" />
      ))}
      <text x={x(center(1)) + 10} y={y(1.06) - 4} className="qz-fig-ok">fp = 1</text>
      <text x={x(0.35)} y={y(0.1)} className="qz-fig-note">subexcitado</text>
      <text x={x(2.2)} y={y(0.1)} textAnchor="middle" className="qz-fig-red">sobreexcitado</text>
      <text x={x(2.75)} y={y(1.25)} textAnchor="end">más carga</text>
    </svg>
  );
}

/** Con U/f constante, las características par-velocidad son rectas paralelas que se desplazan con la frecuencia. */
function ParallelLines() {
  const x = (n: number) => 60 + (n / 1600) * 390;
  const y = (m: number) => 210 - m * 120;
  const syncs = [{ n1: 450, f: "15 Hz" }, { n1: 900, f: "30 Hz" }, { n1: 1500, f: "50 Hz" }];
  const slip = 150;
  return (
    <svg viewBox="0 0 480 245" role="img" aria-label="Rectas par-velocidad paralelas: a cada frecuencia, el mismo par pide el mismo retraso en r/min">
      <Axes x0={60} y0={210} x1={470} y1={30} xLabel="n" yLabel="par" />
      <path d={`M60,${y(1)} H452`} className="qz-fig-guide qz-fig-note" />
      <text x={52} y={y(1) + 5} textAnchor="end" className="qz-fig-note">M</text>
      {syncs.map(({ n1, f }) => (
        <g key={n1}>
          <path d={`M${x(n1)},${y(0)} L${x(n1 - 1.35 * slip)},${y(1.35)}`} className="qz-fig-curve" />
          <circle cx={x(n1 - slip)} cy={y(1)} r={4.5} className="qz-fig-dot qz-fig-red" />
          <path d={`M${x(n1 - slip)},${y(1) + 14} H${x(n1)}`} className="qz-fig-thin qz-fig-red" />
          <text x={x(n1 - slip / 2)} y={y(1) + 32} textAnchor="middle" className="qz-fig-red">Δn</text>
          <text x={x(n1)} y={228} textAnchor="middle">{f}</text>
        </g>
      ))}
    </svg>
  );
}

const FIGURES: Record<TestFigureId, () => ReactNode> = {
  "curva-saturacion": SaturationCurve,
  "flujo-conexion": InrushFlux,
  "fasorial-sincrona": SyncPhasors,
  "potencia-angulo": PowerAngle,
  "par-deslizamiento": TorqueSlip,
  "diagrama-capacidad": CapabilityChart,
  "curvas-v": VCurves,
  "rectas-paralelas": ParallelLines,
};

/** Dibujo de un paso de la explicación. */
export function TestFigure({ id }: { id: TestFigureId }) {
  const Figure = FIGURES[id];
  return (
    <figure className="qz-figure" data-testid="quiz-figure" data-figure={id}>
      <Figure />
    </figure>
  );
}
