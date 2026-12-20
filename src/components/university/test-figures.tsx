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

/** Nombre con subíndice (I₀, R_Fe, X_μ) en letra de la pizarra. */
function Label({ x, y, main, sub, className, anchor = "start" }: { x: number; y: number; main: string; sub?: string; className?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={className}>
      {main}
      {sub && (
        <tspan dy={4} fontSize={13}>
          {sub}
        </tspan>
      )}
    </text>
  );
}

/** Resistencia: rectángulo a lo largo del cable, horizontal o vertical, centrado en (cx, cy). */
const resistor = (cx: number, cy: number, vertical = false) =>
  vertical ? `M${cx - 8},${cy - 22} H${cx + 8} V${cy + 22} H${cx - 8} Z` : `M${cx - 22},${cy - 8} H${cx + 22} V${cy + 8} H${cx - 22} Z`;

/** Bobina: cuatro bucles de 2·r, horizontal (de x a x + 8r) o vertical (de y a y + 8r). */
const coil = (x: number, y: number, vertical = false, r = 6) =>
  `M${x},${y}` + (vertical ? ` a${r},${r} 0 0 1 0,${2 * r}` : ` a${r},${r} 0 0 1 ${2 * r},0`).repeat(4);

/** Punta de flecha de una corriente sobre el cable, en (x, y), apuntando a la derecha, abajo o arriba. */
const currentHead = (x: number, y: number, dir: "right" | "down" | "up") =>
  dir === "right" ? `M${x - 9},${y - 6} L${x},${y} L${x - 9},${y + 6}` : dir === "down" ? `M${x - 6},${y - 9} L${x},${y} L${x + 6},${y - 9}` : `M${x - 6},${y + 9} L${x},${y} L${x + 6},${y + 9}`;

/** Fuente de tensión alterna: círculo con una onda dentro, centrado en (cx, cy). */
function Source({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={18} className="qz-fig-thin" />
      <path d={`M${cx - 10},${cy} Q${cx - 5},${cy - 10} ${cx},${cy} T${cx + 10},${cy}`} className="qz-fig-thin" />
    </>
  );
}

/**
 * Ensayo de vacío en el circuito equivalente: el secundario abierto no lleva corriente, así que toda la I₀ entra en
 * la rama de vacío y se reparte entre R_Fe (I_Fe, la del hierro) y X_μ (I_μ, la que crea el flujo).
 */
function NoLoadCircuit() {
  const top = 60;
  const bottom = 205;
  return (
    <svg viewBox="0 0 480 250" role="img" aria-label="Circuito equivalente en vacío: la corriente de vacío pasa por R1 y X1 y se reparte entre RFe, con IFe, y Xμ, con Iμ; el secundario está abierto y no lleva corriente">
      {/* Fuente y cables */}
      <Source cx={40} cy={132} />
      <Label x={14} y={137} main="U" sub="1" anchor="end" />
      <path d={`M40,114 V${top} H86 M130,${top} H146 M194,${top} H452`} className="qz-fig-thin" />
      <path d={`M40,150 V${bottom} H452`} className="qz-fig-thin" />
      {/* Primario: R1 y X1, casi sin caída porque la corriente es pequeña */}
      <path d={resistor(108, top)} className="qz-fig-thin qz-fig-ink" />
      <Label x={108} y={top - 16} main="R" sub="1" anchor="middle" className="qz-fig-ink" />
      <path d={coil(146, top)} className="qz-fig-thin qz-fig-ink" />
      <Label x={170} y={top - 16} main="X" sub="1" anchor="middle" className="qz-fig-ink" />
      {/* Rama de vacío: R_Fe y X_μ en paralelo */}
      <circle cx={232} cy={top} r={3.5} className="qz-fig-dot" />
      <circle cx={232} cy={bottom} r={3.5} className="qz-fig-dot" />
      <circle cx={312} cy={top} r={3.5} className="qz-fig-dot" />
      <circle cx={312} cy={bottom} r={3.5} className="qz-fig-dot" />
      <path d={`M232,${top} V110 M232,154 V${bottom}`} className="qz-fig-thin" />
      <path d={resistor(232, 132, true)} className="qz-fig-curve" />
      <Label x={246} y={137} main="R" sub="Fe" />
      <path d={`M312,${top} V108 M312,156 V${bottom}`} className="qz-fig-thin" />
      <path d={coil(312, 108, true)} className="qz-fig-curve" />
      <Label x={330} y={137} main="X" sub="μ" />
      {/* Secundario abierto */}
      <circle cx={456} cy={top} r={4} className="qz-fig-hollow" />
      <circle cx={456} cy={bottom} r={4} className="qz-fig-hollow" />
      <text x={452} y={124} textAnchor="end" className="qz-fig-ink">secundario</text>
      <text x={452} y={144} textAnchor="end" className="qz-fig-ink">abierto: sin</text>
      <text x={452} y={164} textAnchor="end" className="qz-fig-ink">corriente</text>
      {/* Corrientes */}
      <path d={currentHead(66, top, "right")} className="qz-fig-curve qz-fig-red" />
      <Label x={60} y={top + 26} main="I" sub="0" anchor="middle" className="qz-fig-red" />
      <path d={currentHead(232, 92, "down")} className="qz-fig-curve qz-fig-ok" />
      <Label x={222} y={96} main="I" sub="Fe" anchor="end" className="qz-fig-ok" />
      <path d={currentHead(312, 92, "down")} className="qz-fig-curve qz-fig-note" />
      <Label x={302} y={96} main="I" sub="μ" anchor="end" className="qz-fig-note" />
      <text x={272} y={238} textAnchor="middle" className="qz-fig-red">la corriente de vacío se reparte entre las dos ramas</text>
    </svg>
  );
}

/** Fasores del ensayo de vacío: I₀ va φ₀ por detrás de U₁; su parte en fase es I_Fe y la perpendicular, I_μ. */
function NoLoadPhasors() {
  const O = { x: 70, y: 60 };
  // En un transformador real φ₀ ronda los 80°; se abre a 60° para que el triángulo de corrientes se vea.
  const phi = (60 * Math.PI) / 180;
  const len = 165;
  const I = { x: O.x + len * Math.cos(phi), y: O.y + len * Math.sin(phi) };
  const arrow = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const h = (s: number) => `${(b.x - 11 * Math.cos(ang + s)).toFixed(1)},${(b.y - 11 * Math.sin(ang + s)).toFixed(1)}`;
    return `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} M${h(0.45)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${h(-0.45)}`;
  };
  const fe = { x: I.x, y: O.y };
  return (
    <svg viewBox="0 25 480 205" role="img" aria-label="Fasores en vacío: la corriente de vacío va casi 90 grados por detrás de la tensión; su parte en fase es IFe y la perpendicular, Iμ">
      <path d={arrow(O, { x: 330, y: O.y })} className="qz-fig-curve" />
      <Label x={336} y={O.y + 5} main="U" sub="1" />
      <path d={arrow(O, I)} className="qz-fig-curve qz-fig-red" />
      <Label x={I.x - 12} y={I.y + 4} main="I" sub="0" anchor="end" className="qz-fig-red" />
      <path d={arrow({ x: O.x, y: O.y + 7 }, { x: fe.x, y: fe.y + 7 })} className="qz-fig-curve qz-fig-ok" />
      <Label x={(O.x + fe.x) / 2} y={O.y - 10} main="I" sub="Fe" anchor="middle" className="qz-fig-ok" />
      <path d={arrow(fe, I)} className="qz-fig-curve qz-fig-note" />
      <Label x={fe.x + 12} y={(fe.y + I.y) / 2 + 5} main="I" sub="μ" className="qz-fig-note" />
      <path d={`M${O.x + 40},${O.y} A40,40 0 0,1 ${(O.x + 40 * Math.cos(phi)).toFixed(1)},${(O.y + 40 * Math.sin(phi)).toFixed(1)}`} className="qz-fig-thin" />
      <Label x={O.x + 48} y={O.y + 34} main="φ" sub="0" />
      <path d={`M${fe.x - 12},${fe.y} V${fe.y + 12} H${fe.x}`} className="qz-fig-thin" />
      <text x={210} y={118} className="qz-fig-ok">en fase con la tensión:</text>
      <text x={210} y={138} className="qz-fig-ok">pérdidas en el hierro</text>
      <text x={210} y={172} className="qz-fig-note">90° por detrás de la tensión:</text>
      <text x={210} y={192} className="qz-fig-note">crea el flujo</text>
    </svg>
  );
}

/**
 * Ensayo de cortocircuito: con la tensión reducida, la rama de vacío casi no lleva corriente y la corriente nominal
 * solo pasa por R_cc y X_cc hasta el cortocircuito.
 */
function ShortCircuitCircuit() {
  const top = 60;
  const bottom = 195;
  return (
    <svg viewBox="0 0 480 250" role="img" aria-label="Circuito equivalente en cortocircuito: la corriente nominal pasa por Rcc y Xcc hasta el puente del secundario; la rama de vacío, con tensión reducida, casi no lleva corriente">
      <Source cx={40} cy={127} />
      <Label x={14} y={132} main="U" sub="cc" anchor="end" />
      <path d={`M40,109 V${top} H226 M270,${top} H296 M344,${top} H430 V${bottom} H40 V145`} className="qz-fig-thin" />
      {/* Rama de vacío: con tensión reducida, casi sin corriente */}
      <circle cx={112} cy={top} r={3.5} className="qz-fig-dot" />
      <circle cx={112} cy={bottom} r={3.5} className="qz-fig-dot" />
      <path d={`M112,${top} V105 M112,149 V${bottom}`} className="qz-fig-guide qz-fig-ink" />
      <path d={resistor(112, 127, true)} className="qz-fig-thin qz-fig-ink" />
      <path d={`M172,${top} V103 M172,151 V${bottom}`} className="qz-fig-guide qz-fig-ink" />
      <path d={coil(172, 103, true)} className="qz-fig-thin qz-fig-ink" />
      <text x={142} y={bottom + 22} textAnchor="middle" className="qz-fig-ink">rama de vacío:</text>
      <text x={142} y={bottom + 40} textAnchor="middle" className="qz-fig-ink">casi sin corriente</text>
      {/* R_cc y X_cc */}
      <path d={resistor(248, top)} className="qz-fig-curve" />
      <Label x={248} y={top - 16} main="R" sub="cc" anchor="middle" />
      <path d={coil(296, top)} className="qz-fig-curve" />
      <Label x={320} y={top - 16} main="X" sub="cc" anchor="middle" />
      {/* Cortocircuito en el secundario */}
      <path d={`M430,${top} V${bottom}`} className="qz-fig-curve qz-fig-red" />
      <text x={440} y={132} className="qz-fig-red">puente</text>
      {/* Corriente */}
      <path d={currentHead(206, top, "right")} className="qz-fig-curve qz-fig-red" />
      <path d={currentHead(390, top, "right")} className="qz-fig-curve qz-fig-red" />
      <Label x={262} y={top + 30} main="I" sub="1n" className="qz-fig-red" />
      <text x={284} y={top + 30} className="qz-fig-red">, la nominal</text>
    </svg>
  );
}

/** Texto con varios subíndices: cada pieza es [principal, subíndice]. */
function Subs({
  x,
  y,
  parts,
  className,
  anchor = "start",
  size,
}: {
  x: number;
  y: number;
  parts: [string, string?][];
  className?: string;
  anchor?: "start" | "middle" | "end";
  size?: number;
}) {
  const drop = size ? Math.round(size * 0.24) : 5;
  return (
    <text x={x} y={y} textAnchor={anchor} className={className} style={size ? { fontSize: size } : undefined}>
      {parts.map(([main, sub], k) => (
        <tspan key={k}>
          <tspan dy={k > 0 && parts[k - 1]![1] ? -drop : 0}>{main}</tspan>
          {sub && (
            <tspan dy={drop} fontSize={size ? Math.round(size * 0.7) : 12}>
              {sub}
            </tspan>
          )}
        </tspan>
      ))}
    </text>
  );
}

/**
 * Transformador en carga, reducido al secundario y sin rama de vacío: la tensión de vacío U₂₀ alimenta R_cc y X_cc en
 * serie con la carga. La corriente I₂ cae en las dos, y U₂₀ es U₂ más esas dos caídas.
 */
function LoadCircuit() {
  const top = 70;
  const bottom = 195;
  const load = 410;
  return (
    <svg viewBox="0 0 480 250" role="img" aria-label="Transformador en carga reducido al secundario: la tensión de vacío U20 alimenta Rcc y Xcc en serie con la carga; la corriente I2 cae en las dos y en la carga queda U2">
      <Source cx={40} cy={132} />
      <Label x={14} y={137} main="U" sub="20" anchor="end" />
      <path d={`M40,114 V${top} H148 M192,${top} H236 M284,${top} H${load} V122 M${load},142 V${bottom} H40 V150`} className="qz-fig-thin" />
      {/* R_cc y X_cc, con la tensión que cae en cada una */}
      <path d={resistor(170, top)} className="qz-fig-curve" />
      <Label x={170} y={top + 32} main="R" sub="cc" anchor="middle" />
      <path d={coil(236, top)} className="qz-fig-curve" />
      <Label x={260} y={top + 32} main="X" sub="cc" anchor="middle" />
      <Subs x={170} y={top - 18} parts={[["R", "cc"], [" · I", "2"]]} anchor="middle" className="qz-fig-ok" />
      <Subs x={260} y={top - 18} parts={[["X", "cc"], [" · I", "2"]]} anchor="middle" className="qz-fig-note" />
      {/* Carga capacitiva */}
      <path d={`M${load - 18},122 H${load + 18} M${load - 18},142 H${load + 18}`} className="qz-fig-curve qz-fig-ink" />
      <Label x={load + 26} y={137} main="U" sub="2" />
      <text x={load} y={bottom + 24} textAnchor="middle" className="qz-fig-ink">carga</text>
      {/* Corriente */}
      <path d={currentHead(110, top, "right")} className="qz-fig-curve qz-fig-red" />
      <Label x={104} y={top - 14} main="I" sub="2" anchor="middle" className="qz-fig-red" />
      <text x={225} y={150} textAnchor="middle" className="qz-fig-ink">la misma corriente pasa</text>
      <text x={225} y={170} textAnchor="middle" className="qz-fig-ink">por las tres</text>
    </svg>
  );
}

/**
 * Fasores con carga capacitiva: I₂ va por delante de U₂. La caída en R_cc va con I₂ y la de X_cc, 90° por delante de
 * I₂, apunta hacia atrás: la suma U₂₀ sale más corta que U₂.
 */
function FerrantiPhasors() {
  const O = { x: 40, y: 185 };
  const phi = (40 * Math.PI) / 180;
  const arrow = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const h = (s: number) => `${(b.x - 11 * Math.cos(ang + s)).toFixed(1)},${(b.y - 11 * Math.sin(ang + s)).toFixed(1)}`;
    return `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} M${h(0.45)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${h(-0.45)}`;
  };
  const A = { x: O.x + 320, y: O.y };
  const I = { x: O.x + 110 * Math.cos(phi), y: O.y - 110 * Math.sin(phi) };
  const B = { x: A.x + 40 * Math.cos(phi), y: A.y - 40 * Math.sin(phi) };
  const C = { x: B.x - 115 * Math.sin(phi), y: B.y - 115 * Math.cos(phi) };
  const r = Math.hypot(C.x - O.x, C.y - O.y);
  return (
    <svg viewBox="0 20 480 200" role="img" aria-label="Fasores con carga capacitiva: la corriente va por delante de U2; la caída en Xcc apunta hacia atrás y U20 sale más corta que U2">
      <path d={arrow(O, A)} className="qz-fig-curve" />
      <Label x={(O.x + A.x) / 2} y={O.y + 24} main="U" sub="2" anchor="middle" />
      <path d={arrow(O, I)} className="qz-fig-curve qz-fig-red" />
      <Label x={I.x - 6} y={I.y - 10} main="I" sub="2" anchor="middle" className="qz-fig-red" />
      <path d={`M${O.x + 46},${O.y} A46,46 0 0,0 ${(O.x + 46 * Math.cos(phi)).toFixed(1)},${(O.y - 46 * Math.sin(phi)).toFixed(1)}`} className="qz-fig-thin" />
      <text x={O.x + 54} y={O.y - 12}>φ</text>
      <path d={arrow(A, B)} className="qz-fig-curve qz-fig-ok" />
      <Subs x={B.x + 8} y={B.y + 22} parts={[["R", "cc"], [" · I", "2"]]} className="qz-fig-ok" />
      <path d={arrow(B, C)} className="qz-fig-curve qz-fig-note" />
      <Subs x={B.x - 20} y={(B.y + C.y) / 2 - 4} parts={[["X", "cc"], [" · I", "2"]]} className="qz-fig-note" />
      <path d={arrow(O, C)} className="qz-fig-curve qz-fig-ink" />
      <Label x={(O.x + C.x) / 2 - 10} y={(O.y + C.y) / 2 - 10} main="U" sub="20" anchor="end" className="qz-fig-ink" />
      {/* El arco lleva la longitud de U₂₀ sobre la de U₂: se queda antes de su punta */}
      <path d={`M${C.x.toFixed(1)},${C.y.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0,1 ${(O.x + r).toFixed(1)},${O.y}`} className="qz-fig-guide qz-fig-ink" />
      <circle cx={O.x + r} cy={O.y} r={3.5} className="qz-fig-dot" />
      <Subs x={330} y={212} parts={[["U", "20"], [" más corta que U", "2"]]} anchor="middle" className="qz-fig-red" />
    </svg>
  );
}

type Pt = { x: number; y: number };

/** Bobina entre dos puntos, con cable hasta cada extremo. */
function Winding({ from, to, className = "qz-fig-curve" }: { from: Pt; to: Pt; className?: string }) {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  const ang = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  const lead = (len - 48) / 2;
  return (
    <g transform={`translate(${from.x.toFixed(1)},${from.y.toFixed(1)}) rotate(${ang.toFixed(1)})`}>
      <path d={`M0,0 H${lead.toFixed(1)} M${(lead + 48).toFixed(1)},0 H${len.toFixed(1)}`} className="qz-fig-thin" />
      <path d={coil(lead, 0)} className={className} />
    </g>
  );
}

/** Punta de flecha de corriente en p, apuntando en la dirección de from → to. */
function Chevron({ at, from, to, className }: { at: Pt; from: Pt; to: Pt; className?: string }) {
  const ang = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  return <path d="M-9,-6 L0,0 L-9,6" transform={`translate(${at.x.toFixed(1)},${at.y.toFixed(1)}) rotate(${ang.toFixed(1)})`} className={className} />;
}

/** Vértices de un triángulo con la punta arriba, centrado en (cx, cy). */
const deltaPts = (cx: number, cy: number, r: number): [Pt, Pt, Pt] => [
  { x: cx, y: cy - r },
  { x: cx + r * Math.cos(Math.PI / 6), y: cy + r / 2 },
  { x: cx - r * Math.cos(Math.PI / 6), y: cy + r / 2 },
];

/** Terminal de línea: cable corto hacia fuera desde el centro, con su letra. */
function Terminal({ p, c, name, len = 26 }: { p: Pt; c: Pt; name: string; len?: number }) {
  const d = Math.hypot(p.x - c.x, p.y - c.y);
  const u = { x: (p.x - c.x) / d, y: (p.y - c.y) / d };
  const e = { x: p.x + len * u.x, y: p.y + len * u.y };
  return (
    <>
      <path d={`M${p.x.toFixed(1)},${p.y.toFixed(1)} L${e.x.toFixed(1)},${e.y.toFixed(1)}`} className="qz-fig-thin" />
      <circle cx={e.x} cy={e.y} r={4} className="qz-fig-hollow" />
      <text x={e.x + 14 * u.x} y={e.y + 14 * u.y + 5} textAnchor="middle" className="qz-fig-ink">
        {name}
      </text>
    </>
  );
}

/**
 * Estrella y triángulo en una fila, cada uno con lo que vale su bobina a su derecha. En estrella cada
 * bobina va de una fase al punto común (corriente de línea, tensión de línea entre √3); en triángulo va entre dos
 * fases (tensión de línea, corriente de línea entre √3).
 */
function StarDelta() {
  const names = ["a", "b", "c"];
  const N = { x: 80, y: 100 };
  const star = deltaPts(N.x, N.y, 55);
  const T = { x: 410, y: 105 };
  const tri = deltaPts(T.x, T.y, 60);
  const big = 22;
  return (
    <svg viewBox="0 -12 644 214" role="img" aria-label="Estrella: cada bobina va de una fase al punto común; lleva la corriente de línea y tiene la tensión de línea entre raíz de tres. Triángulo: cada bobina va entre dos fases; tiene la tensión de línea y lleva la corriente de línea entre raíz de tres">
      {/* Estrella */}
      {star.map((p, k) => (
        <g key={k}>
          <Winding from={N} to={p} />
          <Terminal p={p} c={N} name={names[k]!} />
        </g>
      ))}
      <circle cx={N.x} cy={N.y} r={4} className="qz-fig-dot" />
      <text x={N.x} y={N.y + 32} textAnchor="middle" className="qz-fig-ink">N</text>
      <path d={currentHead(N.x, 33, "down")} className="qz-fig-curve qz-fig-red" />
      <Label x={N.x + 10} y={31} main="I" sub="L" className="qz-fig-red" />
      <Label x={N.x + 16} y={78} main="U" sub="bob" className="qz-fig-note" />
      <path d="M10,166 H150 M19,160 L10,166 L19,172 M141,160 L150,166 L141,172" className="qz-fig-thin qz-fig-ok" />
      <Label x={80} y={188} main="U" sub="L" anchor="middle" className="qz-fig-ok" />
      <text x={186} y={44} style={{ fontSize: 20 }}>Estrella (Y)</text>
      <Subs x={186} y={92} parts={[["I", "bob"], [" = I", "L"]]} size={big} className="qz-fig-red" />
      <Fraction x={186} y={150} lhs={["U", "bob"]} num={["U", "L"]} className="qz-fig-note" />

      <path d="M312,0 V195" className="qz-fig-guide qz-fig-ink" />

      {/* Triángulo */}
      {tri.map((p, k) => (
        <g key={k}>
          <Winding from={p} to={tri[(k + 1) % 3]!} />
          <circle cx={p.x} cy={p.y} r={3.5} className="qz-fig-dot" />
          <Terminal p={p} c={T} name={names[k]!} />
        </g>
      ))}
      <path d={currentHead(T.x, 33, "down")} className="qz-fig-curve qz-fig-red" />
      <Label x={T.x + 10} y={31} main="I" sub="L" className="qz-fig-red" />
      <Label x={T.x} y={120} main="U" sub="bob" anchor="middle" className="qz-fig-note" />
      <path d="M335,172 H485 M344,166 L335,172 L344,178 M476,166 L485,172 L476,178" className="qz-fig-thin qz-fig-ok" />
      <Label x={410} y={194} main="U" sub="L" anchor="middle" className="qz-fig-ok" />
      <text x={516} y={44} style={{ fontSize: 20 }}>Triángulo (D)</text>
      <Subs x={516} y={92} parts={[["U", "bob"], [" = U", "L"]]} size={big} className="qz-fig-note" />
      <Fraction x={516} y={150} lhs={["I", "bob"]} num={["I", "L"]} className="qz-fig-red" />
    </svg>
  );
}

/** «X_a = Y_b / √3» a mano: y es la base del lado izquierdo; la raya de la fracción va a la altura del «=». */
function Fraction({ x, y, lhs, num, className }: { x: number; y: number; lhs: [string, string]; num: [string, string]; className?: string }) {
  const fx = x + 58;
  return (
    <>
      <Subs x={x} y={y} parts={[lhs, [" ="]]} size={22} className={className} />
      <Subs x={fx + 20} y={y - 20} parts={[num]} size={22} anchor="middle" className={className} />
      <path d={`M${fx},${y - 7} H${fx + 40}`} className={`qz-fig-thin ${className ?? ""}`} />
      <Root3 x={fx + 6} y={y + 20} className={className} />
    </>
  );
}

/** «√3» a mano en un dibujo: el gancho y la raya encima del 3, con la base del texto en y. */
function Root3({ x, y, className }: { x: number; y: number; className?: string }) {
  return (
    <>
      <path d={`M${x},${y - 8} l3,-2 l5,10 l6,-19 h17`} className={`qz-fig-thin ${className ?? ""}`} />
      <text x={x + 15} y={y} className={className} style={{ fontSize: 22 }}>
        3
      </text>
    </>
  );
}

/**
 * Corrientes en un vértice del triángulo: por la línea a entra I_L, sale I_ab por la bobina ab y entra I_ca por la
 * bobina ca. Primera ley de Kirchhoff: I_L = I_ab − I_ca.
 */
function DeltaNode() {
  const C = { x: 220, y: 140 };
  const [a, b, c] = deltaPts(C.x, C.y, 90);
  const mid = (p: Pt, q: Pt, t: number) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
  const lineTop = { x: a.x, y: a.y - 44 };
  return (
    <svg viewBox="0 0 480 245" role="img" aria-label="Vértice a del triángulo: entra la corriente de línea, sale la de la bobina ab y entra la de la bobina ca; la de línea es la diferencia de las dos">
      <Winding from={a} to={b} className="qz-fig-curve qz-fig-ok" />
      <Winding from={b} to={c} className="qz-fig-thin qz-fig-ink" />
      <Winding from={c} to={a} className="qz-fig-curve qz-fig-note" />
      <path d={`M${a.x},${a.y} V${lineTop.y}`} className="qz-fig-thin" />
      <circle cx={lineTop.x} cy={lineTop.y} r={4} className="qz-fig-hollow" />
      <text x={lineTop.x - 12} y={lineTop.y + 5} textAnchor="end" className="qz-fig-ink">a</text>
      <circle cx={a.x} cy={a.y} r={4.5} className="qz-fig-dot qz-fig-red" />
      {/* Corrientes en el vértice a */}
      <Chevron at={{ x: a.x, y: a.y - 18 }} from={lineTop} to={a} className="qz-fig-curve qz-fig-red" />
      <Label x={a.x + 12} y={a.y - 22} main="I" sub="L" className="qz-fig-red" />
      <Chevron at={mid(a, b, 0.2)} from={a} to={b} className="qz-fig-curve qz-fig-ok" />
      <Label x={mid(a, b, 0.2).x + 14} y={mid(a, b, 0.2).y} main="I" sub="ab" className="qz-fig-ok" />
      <Chevron at={mid(c, a, 0.82)} from={c} to={a} className="qz-fig-curve qz-fig-note" />
      <Label x={mid(c, a, 0.82).x - 14} y={mid(c, a, 0.82).y} main="I" sub="ca" anchor="end" className="qz-fig-note" />
      <text x={b.x + 6} y={b.y + 22} className="qz-fig-ink">b</text>
      <text x={c.x - 6} y={c.y + 22} textAnchor="end" className="qz-fig-ink">c</text>
      <text x={330} y={70} className="qz-fig-red">en el vértice a:</text>
      <Subs x={330} y={92} parts={[["lo que entra (I", "L"], [" + I", "ca"], [")", undefined]]} className="qz-fig-red" />
      <Subs x={330} y={114} parts={[["= lo que sale (I", "ab"], [")", undefined]]} className="qz-fig-red" />
    </svg>
  );
}

/**
 * Conexión Dyn: alta en triángulo (A, B, C, sin punto común) y baja en estrella con el neutro n sacado fuera. Entre dos
 * fases de baja hay 400 V y entre una fase y el neutro, 230 V.
 */
function DynNeutral() {
  const T = { x: 110, y: 105 };
  const tri = deltaPts(T.x, T.y, 60);
  const N = { x: 400, y: 100 };
  const star = deltaPts(N.x, N.y, 55);
  return (
    <svg viewBox="0 -12 644 245" role="img" aria-label="Conexión Dyn: la alta en triángulo no tiene punto común; la baja en estrella saca el neutro n, con 400 V entre fases y 230 V entre fase y neutro">
      {tri.map((p, k) => (
        <g key={k}>
          <Winding from={p} to={tri[(k + 1) % 3]!} />
          <circle cx={p.x} cy={p.y} r={3.5} className="qz-fig-dot" />
          <Terminal p={p} c={T} name={["A", "B", "C"][k]!} />
        </g>
      ))}
      <text x={T.x} y={222} textAnchor="middle" className="qz-fig-ink">alta en triángulo: sin neutro</text>

      <path d="M252,0 V225" className="qz-fig-guide qz-fig-ink" />

      {star.map((p, k) => (
        <g key={k}>
          <Winding from={N} to={p} />
          <Terminal p={p} c={N} name={["a", "b", "c"][k]!} />
        </g>
      ))}
      <path d={`M${N.x},${N.y} V176`} className="qz-fig-thin qz-fig-red" />
      <circle cx={N.x} cy={N.y} r={4.5} className="qz-fig-dot qz-fig-red" />
      <circle cx={N.x} cy={180} r={4} className="qz-fig-hollow qz-fig-red" />
      <text x={N.x} y={200} textAnchor="middle" className="qz-fig-red">n</text>
      <text x={N.x} y={222} textAnchor="middle" className="qz-fig-ink">baja en estrella: con neutro</text>

      <text x={490} y={70} className="qz-fig-ok">entre fases:</text>
      <text x={490} y={94} className="qz-fig-ok" style={{ fontSize: 22 }}>400 V</text>
      <text x={490} y={140} className="qz-fig-note">fase y neutro:</text>
      <text x={490} y={164} className="qz-fig-note" style={{ fontSize: 22 }}>230 V</text>
    </svg>
  );
}

/** Triángulo con los terceros armónicos dando vueltas por dentro: no salen a las líneas. */
function DeltaHarmonics() {
  const C = { x: 170, y: 128 };
  const tri = deltaPts(C.x, C.y, 82);
  const r = 26;
  const end = { x: C.x + r * Math.cos(-0.5), y: C.y + r * Math.sin(-0.5) };
  return (
    <svg viewBox="0 0 480 240" role="img" aria-label="Triángulo: la corriente de tercer armónico da vueltas por dentro de las tres bobinas y no sale a las líneas A, B y C">
      {tri.map((p, k) => (
        <g key={k}>
          <Winding from={p} to={tri[(k + 1) % 3]!} />
          <circle cx={p.x} cy={p.y} r={3.5} className="qz-fig-dot" />
          <Terminal p={p} c={C} name={["A", "B", "C"][k]!} />
        </g>
      ))}
      <path
        d={`M${(C.x + r * Math.cos(0.3)).toFixed(1)},${(C.y + r * Math.sin(0.3)).toFixed(1)} A${r},${r} 0 1,1 ${end.x.toFixed(1)},${end.y.toFixed(1)}`}
        className="qz-fig-curve qz-fig-red"
      />
      <Chevron at={end} from={{ x: end.x - 10, y: end.y - 8 }} to={end} className="qz-fig-curve qz-fig-red" />
      <text x={300} y={96} className="qz-fig-red">el tercer armónico</text>
      <text x={300} y={118} className="qz-fig-red">da vueltas por dentro</text>
      <text x={300} y={150} className="qz-fig-ink">no sale a las líneas:</text>
      <text x={300} y={172} className="qz-fig-ink">el flujo queda senoidal</text>
    </svg>
  );
}

/**
 * Núcleo de tres columnas con la bobina de alta y la de baja de cada fase en la misma columna. Una carga entre a y n
 * solo carga la bobina a; la compensa la bobina AB de su misma columna, que en alta toma corriente de las líneas A y B.
 */
function DynUnbalance() {
  const limbs = [110, 230, 350];
  const high = ["AB", "BC", "CA"];
  const low = ["a", "b", "c"];
  return (
    <svg viewBox="0 0 600 250" role="img" aria-label="Núcleo de tres columnas: una carga entre a y n carga la bobina a; la bobina AB de su misma columna la compensa y en alta la corriente va por las líneas A y B">
      <path d={`M${limbs[0]},40 H${limbs[2]} M${limbs[0]},196 H${limbs[2]}`} className="qz-fig-axis" />
      {limbs.map((x, k) => {
        const hot = k === 0;
        const cls = hot ? "qz-fig-curve qz-fig-red" : "qz-fig-thin qz-fig-ink";
        return (
          <g key={k}>
            <path d={`M${x},40 V196`} className="qz-fig-axis" />
            <path d={coil(x, 62, true)} className={cls} />
            <path d={coil(x, 124, true)} className={cls} />
            <text x={x - 10} y={92} textAnchor="end" className={hot ? "qz-fig-red" : "qz-fig-ink"}>{high[k]}</text>
            <text x={x - 10} y={154} textAnchor="end" className={hot ? "qz-fig-red" : "qz-fig-ink"}>{low[k]}</text>
          </g>
        );
      })}
      <text x={110} y={26} textAnchor="middle" className="qz-fig-note">alta</text>
      <path d="M126,30 Q132,44 122,60" className="qz-fig-thin qz-fig-note" />
      <text x={110} y={222} textAnchor="middle" className="qz-fig-note">baja</text>
      <path d="M126,210 Q134,196 122,174" className="qz-fig-thin qz-fig-note" />

      <text x={400} y={60} className="qz-fig-red">carga entre a y n:</text>
      <text x={400} y={86} className="qz-fig-ink">1. corriente en la bobina a</text>
      <text x={400} y={112} className="qz-fig-ink">2. la compensa la AB,</text>
      <text x={418} y={132} className="qz-fig-ink">en su misma columna</text>
      <text x={400} y={158} className="qz-fig-ink">3. en alta, la corriente</text>
      <text x={418} y={178} className="qz-fig-ink">va por las líneas A y B</text>
    </svg>
  );
}

/** Bobina enrollada en una columna del núcleo: `n` espiras (elipses) alrededor de la barra, de y hacia abajo. */
function Rings({ x, y, n, rx, className }: { x: number; y: number; n: number; rx: number; className?: string }) {
  const d = Array.from({ length: n }, (_, i) => {
    const yy = y + i * 8;
    return `M${x - rx},${yy} a${rx},4 0 1 0 ${2 * rx},0 a${rx},4 0 1 0 ${-2 * rx},0`;
  }).join(" ");
  return <path d={d} className={className} />;
}

/**
 * Zigzag en baja sobre el núcleo de tres columnas: cada fase es media bobina enrollada arriba en su columna y media
 * abajo en la siguiente, y las tres acaban en el neutro. La fase a va en rojo. Con `load`, además, la bobina de alta
 * enrollada en cada columna: con una carga entre a y n trabajan las dos columnas por las que pasa la fase a.
 */
function Zigzag({ load = false }: { load?: boolean }) {
  const limbs = [90, 200, 310];
  const rx = 14;
  const cx = limbs.map((x) => x + rx);
  const top = 58;
  const bottom = 124;
  const half = 32;
  const bus = 244;
  const names = ["a", "b", "c"];
  const inPhaseA = (k: number, part: "top" | "bottom") => (part === "top" ? k === 0 : k === 1);
  const wire = (red: boolean) => (red ? "qz-fig-curve qz-fig-red" : "qz-fig-thin qz-fig-ink");
  const ring = (red: boolean) => (red ? "qz-fig-thin qz-fig-red qz-fig-ring" : "qz-fig-thin qz-fig-ink");
  return (
    <svg
      viewBox="0 0 570 290"
      role="img"
      aria-label={
        load
          ? "Zigzag con una carga entre a y n: la corriente pasa por media bobina de la columna 1 y media de la columna 2, y en alta las bobinas de esas dos columnas la compensan"
          : "Zigzag: cada fase es media bobina enrollada en su columna y media en la siguiente; las tres acaban en el neutro n"
      }
    >
      {/* Núcleo de hierro: un marco con tres columnas (las barras verticales) y dos ventanas, sombreado. */}
      <path
        d={`M${limbs[0] - 8},28 H${limbs[2] + 8} V${bus - 4} H${limbs[0] - 8} Z ${[0, 1]
          .map((k) => `M${limbs[k]! + 8},44 H${limbs[k + 1]! - 8} V${bus - 20} H${limbs[k]! + 8} Z`)
          .join(" ")}`}
        className="qz-fig-core"
      />
      <text x={limbs[0] - 16} y={44} textAnchor="end" className="qz-fig-note">núcleo</text>
      {limbs.map((x, k) => (
        <g key={k}>
          <text x={x} y={bus + 30} textAnchor="middle" className="qz-fig-ink">
            columna {k + 1}
          </text>
          {load && (
            <>
              <Rings x={x} y={178} n={4} rx={20} className={ring(k < 2)} />
              <text x={x - 26} y={198} textAnchor="end" className={k < 2 ? "qz-fig-red" : "qz-fig-ink"}>
                alta
              </text>
            </>
          )}
        </g>
      ))}
      {cx.map((x, k) => {
        const next = cx[(k + 1) % 3]!;
        const red = k === 0;
        return (
          <g key={k}>
            {/* Borne de la fase y media bobina de arriba, enrollada en su columna */}
            <path d={`M${x},${top} V24`} className={wire(red)} />
            <circle cx={x} cy={20} r={4} className={`qz-fig-hollow ${red ? "qz-fig-red" : ""}`} />
            <text x={x + 12} y={22} className={red ? "qz-fig-red" : "qz-fig-ink"}>{names[k]}</text>
            <Rings x={limbs[k]!} y={top} n={5} rx={rx} className={ring(inPhaseA(k, "top"))} />
            {/* Cable hasta la media bobina de abajo de la columna siguiente */}
            <path d={`M${x},${top + half} L${next},${bottom}`} className={red ? "qz-fig-thin qz-fig-red" : "qz-fig-thin qz-fig-ink"} />
            <Rings x={limbs[k]!} y={bottom} n={5} rx={rx} className={ring(inPhaseA(k, "bottom"))} />
            <path d={`M${x},${bottom + half} V${bus}`} className={wire(inPhaseA(k, "bottom"))} />
          </g>
        );
      })}
      <path d={`M${cx[0]},${bus} H${cx[2]! + 36}`} className="qz-fig-thin qz-fig-ink" />
      <circle cx={cx[2]! + 40} cy={bus} r={4} className="qz-fig-hollow" />
      <text x={cx[2]! + 52} y={bus + 6} className="qz-fig-ink">n</text>

      {load ? (
        <>
          <text x={390} y={56} className="qz-fig-red">carga entre a y n:</text>
          <text x={390} y={84} className="qz-fig-ink">1. la corriente pasa por</text>
          <text x={406} y={104} className="qz-fig-ink">media bobina de la columna 1</text>
          <text x={406} y={124} className="qz-fig-ink">y media de la columna 2</text>
          <text x={390} y={152} className="qz-fig-ink">2. en alta, las bobinas de</text>
          <text x={406} y={172} className="qz-fig-ink">esas dos columnas la compensan</text>
        </>
      ) : (
        <>
          <text x={390} y={70} className="qz-fig-red">fase a:</text>
          <text x={390} y={96} className="qz-fig-ink">media bobina en la columna 1</text>
          <text x={390} y={120} className="qz-fig-ink">+ media en la columna 2</text>
          <text x={390} y={156} className="qz-fig-ink">las tres fases acaban</text>
          <text x={390} y={176} className="qz-fig-ink">en el neutro n</text>
        </>
      )}
    </svg>
  );
}

const FIGURES: Record<TestFigureId, () => ReactNode> = {
  zigzag: () => <Zigzag />,
  "zigzag-carga": () => <Zigzag load />,
  "dyn-neutro": DynNeutral,
  "triangulo-armonicos": DeltaHarmonics,
  "dyn-desequilibrio": DynUnbalance,
  "estrella-triangulo": StarDelta,
  "nudo-triangulo": DeltaNode,
  "circuito-carga": LoadCircuit,
  "fasorial-ferranti": FerrantiPhasors,
  "circuito-vacio": NoLoadCircuit,
  "fasorial-vacio": NoLoadPhasors,
  "circuito-cortocircuito": ShortCircuitCircuit,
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
