"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, angleOf, Dot, polar } from "../naturales-1eso/geo";

const ABANICO_SRC = "/lesson/notebook/areas-3eso/abanico-sector.png";
const DISCO_SRC = "/lesson/notebook/areas-3eso/disco-corona.png";

function AbanicoFallback({ x, y, r = 42 }: { x: number; y: number; r?: number }) {
  const [x1, y1] = polar(x, y + r * 0.35, r, 32);
  const [x2, y2] = polar(x, y + r * 0.35, r, 148);
  const cy = y + r * 0.35;
  return (
    <g pointerEvents="none">
      <path
        d={`M${x},${cy} L${x1},${y1} A${r},${r} 0 0 0 ${x2},${y2} Z`}
        fill={`${C.secant}2a`}
        stroke={C.ink}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {[55, 78, 102, 125].map((deg) => {
        const [rx, ry] = polar(x, cy, r * 0.92, deg);
        return <line key={deg} x1={x} y1={cy} x2={rx} y2={ry} stroke={C.ink} strokeWidth={1.1} />;
      })}
    </g>
  );
}

function DiscoFallback({ x, y, r = 30 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={`${C.curve}26`} stroke={C.ink} strokeWidth={1.8} />
      <circle cx={x} cy={y} r={r * 0.36} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function sectorPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const [sx, sy] = polar(cx, cy, r, startDeg);
  const [ex, ey] = polar(cx, cy, r, endDeg);
  const sweep = (((endDeg - startDeg) % 360) + 360) % 360;
  const large = sweep > 180 ? 1 : 0;
  return `M${cx},${cy} L${sx},${sy} A${r},${r} 0 ${large} 0 ${ex},${ey} Z`;
}

function segmentPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const [sx, sy] = polar(cx, cy, r, startDeg);
  const [ex, ey] = polar(cx, cy, r, endDeg);
  const sweep = (((endDeg - startDeg) % 360) + 360) % 360;
  const large = sweep > 180 ? 1 : 0;
  return `M${sx},${sy} A${r},${r} 0 ${large} 0 ${ex},${ey} Z`;
}

type State = { r: number; angle: number; checked: boolean };
const INITIAL: State = { r: 4, angle: 120, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = Math.round(num(s.r, INITIAL.r, 2, 6));
  const rawAngle = Math.round(num(s.angle, INITIAL.angle, 30, 180) / 30) * 30;
  const angle = Math.max(30, Math.min(180, rawAngle));
  return { r, angle, checked: s.checked === true };
};

/**
 * Reto 3.º ESO: sector circular de área 9π cm² cuyo triángulo interior tenga área 18 cm²
 * (deja un segmento circular de 9π − 18 ≈ 10,27 cm²). Solución única: r = 6 cm, α = 90°.
 */
export function checkSegment3(r: number, angle: number) {
  const sectorCoeff = (r * r * angle) / 360;
  const triArea = 0.5 * r * r * Math.sin((angle * Math.PI) / 180);

  if (Math.abs(sectorCoeff - 9) > 1e-6) {
    return {
      ok: false,
      message: `Con r = ${es(r)} cm y α = ${es(angle)}°, el sector mide ${es(sectorCoeff, 2)}π cm² (debe medir 9π cm²).`,
    };
  }
  if (Math.abs(triArea - 18) > 1e-6) {
    return {
      ok: false,
      message: `El sector ya mide 9π cm², pero el triángulo interior mide ${es(triArea, 2)} cm² en lugar de 18 cm².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con r = 6 cm y α = 90°, el sector mide 9π cm², el triángulo mide 18 cm² y el segmento circular resulta 9π − 18 ≈ 10,27 cm².",
  };
}

const CX = 216;
const CY = 198;
const U = 24;

export default function T56AreasFigurasCurvas() {
  const [state, setState] = useNotebookState("n3e-56", INITIAL, validate);
  const result = state.checked ? checkSegment3(state.r, state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sector circular",
      beats: 3,
      tutor: {
        say: ["Un sector circular es una fracción α/360 del círculo completo."],
        doubts: [
          {
            id: "notables",
            label: "¿Qué fracciones salen más?",
            message: "90° es 1/4 del círculo; 180°, la mitad; 120°, un tercio; y 60°, un sexto.",
          },
        ],
      },
    },
    {
      title: "Corona circular",
      beats: 3,
      tutor: {
        say: ["El área de la corona es la resta del círculo exterior menos el interior: π(R² − r²)."],
        doubts: [
          {
            id: "error",
            label: "¿Por qué no es π(R − r)²?",
            message: "Porque (R − r)² = R² − 2Rr + r², que es mucho más pequeño que R² − r².",
          },
        ],
      },
    },
    {
      title: "Segmento circular",
      beats: 3,
      tutor: {
        say: ["Un segmento circular (α < 180°) es lo que queda al quitar al sector el triángulo formado por los dos radios y la cuerda."],
        doubts: [
          {
            id: "triangulo",
            label: "¿Cómo hallo el área del triángulo?",
            message: "Si α = 90°, es rectángulo de catetos r y r (área r²/2). Si α = 60°, es equilátero y sacas la altura con Pitágoras.",
          },
        ],
      },
    },
    {
      title: "Reto: sector y segmento circular",
      done: solved,
      tutor: {
        say: ["Ajusta el radio r y la amplitud α para que el sector mida 9π cm² y su triángulo interior 18 cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba el cuarto de círculo (α = 90°): el triángulo interior es rectángulo de área r² / 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-56"
      title="Áreas de figuras curvas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const deg = beat === 0 ? 60 : beat === 1 ? 90 : 120;
          const R = 94;
          return (
            <>
              <PageHeading eyebrow="Explicar · fracción del círculo">Sector circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>sector circular</strong> de radio r y ángulo α (en grados) ocupa la fracción α/360 del círculo:
                    </p>
                    <Formula tex="A = \pi r^2 \cdot \dfrac{\alpha}{360}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por ejemplo, 60° es 1/6 del círculo y 90° es 1/4.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para r = 6 cm y α = 120° (un tercio de círculo):</p>
                    <Formula tex="A = \pi \cdot 6^2 \cdot \dfrac{120}{360} = 12\pi \approx 37{,}70\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sector circular de 60, 90 y 120 grados">
                    <circle cx={175} cy={170} r={R} fill="none" stroke="#c8d6e8" strokeWidth={1.6} strokeDasharray="5 4" />
                    <path d={sectorPath(175, 170, R, 0, deg)} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2.4} />
                    <AngleArc x={175} y={170} from={0} to={deg} r={34} color={C.secant} label={`${deg}°`} />
                    <Dot x={175} y={170} color={C.ink} />
                    <text x={224} y={186} fontSize={14} fill={C.curve}>
                      r = 6 cm
                    </text>
                    <text x={175} y={292} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      fracción {deg}/360 = {beat === 0 ? "1/6" : beat === 1 ? "1/4" : "1/3"}
                    </text>
                    <Sketch
                      src={ABANICO_SRC}
                      x={386}
                      y={128}
                      w={90}
                      h={72}
                      fallback={<AbanicoFallback x={386} y={128} r={42} />}
                    />
                    <text x={386} y={184} textAnchor="middle" fontSize={12} fill={C.muted}>
                      abanico
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · resta de dos círculos">Corona circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>corona circular</strong> es la región entre dos circunferencias concéntricas de radios R &gt; r:
                    </p>
                    <Formula tex="A = \pi R^2 - \pi r^2 = \pi(R^2 - r^2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con R = 5 cm y r = 3 cm: A = π(25 − 9) = 16π ≈ 50,27 cm².</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: π(R² − r²) no es π(R − r)². Con R = 5 y r = 3, π(5 − 3)² = 4π, cuatro veces menos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corona circular entre radios R y r">
                    <circle cx={180} cy={160} r={96} fill={`${C.curve}2a`} stroke={C.curve} strokeWidth={2.2} />
                    <circle cx={180} cy={160} r={58} fill="#ffffff" stroke={C.point} strokeWidth={2.2} />
                    <line x1={180} y1={160} x2={276} y2={160} stroke={C.curve} strokeWidth={2} />
                    <line x1={180} y1={160} x2={139} y2={119} stroke={C.point} strokeWidth={2} />
                    <Dot x={180} y={160} color={C.ink} />
                    <text x={248} y={152} fontSize={13} fontWeight={600} fill={C.curve}>
                      R = 5
                    </text>
                    <text x={138} y={136} textAnchor="end" fontSize={13} fontWeight={600} fill={C.point}>
                      r = 3
                    </text>
                    {beat >= 2 && (
                      <g>
                        <circle cx={180} cy={160} r={38} fill={`${INK.red}20`} stroke={INK.red} strokeWidth={1.8} strokeDasharray="4 3" />
                        <text x={180} y={286} textAnchor="middle" fontSize={13} fill={INK.red}>
                          π(R − r)² = 4π ≠ 16π
                        </text>
                      </g>
                    )}
                    <Sketch
                      src={DISCO_SRC}
                      x={388}
                      y={128}
                      w={72}
                      h={72}
                      fallback={<DiscoFallback x={388} y={128} r={32} />}
                    />
                    <text x={388} y={182} textAnchor="middle" fontSize={12} fill={C.muted}>
                      aro / disco
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const R = 104;
          const [sx, sy] = polar(190, 210, R, 0);
          const [ex, ey] = polar(190, 210, R, 90);
          return (
            <>
              <PageHeading eyebrow="Explicar · sector menos triángulo">Segmento circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>segmento circular</strong> es la región entre una cuerda y su arco. Para α &lt; 180° se calcula restando al sector el triángulo central:
                    </p>
                    <Formula tex="A_{\text{seg}} = A_{\text{sector}} - A_{\text{triángulo}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si r = 6 cm y α = 90°, el triángulo es rectángulo de catetos 6 cm:</p>
                    <Formula tex="A_{\text{sector}} = 9\pi \approx 28{,}27\text{ cm}^2,\quad A_{\text{tri}} = \dfrac{6 \cdot 6}{2} = 18\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="A_{\text{seg}} = 9\pi - 18 \approx 10{,}27\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Segmento circular como diferencia entre sector de 90 grados y triángulo">
                    <circle cx={190} cy={210} r={R} fill="none" stroke="#d4dfee" strokeWidth={1.4} strokeDasharray="4 4" />
                    {/* Sector completo */}
                    <path d={sectorPath(190, 210, R, 0, 90)} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.8} />
                    {/* Triángulo interior */}
                    {beat >= 1 && (
                      <polygon
                        points={`190,210 ${sx},${sy} ${ex},${ey}`}
                        fill={`${C.secant}24`}
                        stroke={C.secant}
                        strokeWidth={2}
                      />
                    )}
                    {/* Segmento circular resaltado */}
                    <path
                      d={segmentPath(190, 210, R, 0, 90)}
                      fill={`${C.tangent}40`}
                      stroke={C.tangent}
                      strokeWidth={2.4}
                    />
                    <rect x={190} y={198} width={12} height={12} fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={242} y={228} textAnchor="middle" fontSize={13} fill={C.ink}>
                      r = 6
                    </text>
                    <text x={178} y={160} textAnchor="end" fontSize={13} fill={C.ink}>
                      r = 6
                    </text>
                    <text x={256} y={142} fontSize={13} fontWeight={600} fill={C.tangent}>
                      segmento
                    </text>
                    {beat >= 2 && (
                      <text x={368} y={210} fontSize={14} fontWeight={600} fill={C.tangent}>
                        9π − 18 ≈ 10,27 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { r, angle } = state;
        const rPx = r * U;
        const [sx, sy] = polar(CX, CY, rPx, 0);
        const [ex, ey] = polar(CX, CY, rPx, angle);
        const sectorCoeff = (r * r * angle) / 360;
        const triArea = 0.5 * r * r * Math.sin((angle * Math.PI) / 180);
        const color = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sector y segmento circular</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el extremo del radio <strong>R</strong> (r en cm) y el punto del arco <strong>A</strong> (ángulo α) hasta formar un sector circular de área{" "}
                  <strong>9π cm²</strong> cuyo triángulo interior mida <strong>18 cm²</strong>.
                </p>
                <Note tone="blue">
                  Actual: r = {es(r)} cm · α = {es(angle)}° · A_sector = {es(sectorCoeff, 2)}π cm² · A_tri {plainRelation(triArea, 2)} cm²
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: ajustar radio r y ángulo alpha para sector de 9pi y triángulo de 18"
                >
                  <g pointerEvents="none">
                    {/* Guías circulares suaves */}
                    {[2, 4, 6].map((rr) => (
                      <circle
                        key={rr}
                        cx={CX}
                        cy={CY}
                        r={rr * U}
                        fill="none"
                        stroke="#dbe4f0"
                        strokeWidth={1.1}
                        strokeDasharray="4 4"
                      />
                    ))}
                    <path d={sectorPath(CX, CY, rPx, 0, angle)} fill={`${color}18`} stroke={color} strokeWidth={2.2} />
                    {angle < 180 && (
                      <>
                        <polygon
                          points={`${CX},${CY} ${sx},${sy} ${ex},${ey}`}
                          fill={`${C.secant}24`}
                          stroke={C.secant}
                          strokeWidth={1.8}
                        />
                        <path d={segmentPath(CX, CY, rPx, 0, angle)} fill={`${color}38`} stroke={color} strokeWidth={2.2} />
                      </>
                    )}
                    <AngleArc x={CX} y={CY} from={0} to={angle} r={Math.min(32, rPx * 0.45)} color={C.secant} label={`${es(angle)}°`} />
                    <Dot x={CX} y={CY} name="O" dx={-18} dy={16} />
                    <text x={(CX + sx) / 2} y={CY + 20} textAnchor="middle" fontSize={13} fill={color}>
                      r = {es(r)} cm
                    </text>
                    <text x={sx + 10} y={sy + 18} fontSize={14} fontWeight={600} fill={C.point}>
                      R
                    </text>
                    <text x={ex + (angle > 90 ? -20 : 10)} y={ey - 10} fontSize={14} fontWeight={600} fill={C.point}>
                      A
                    </text>
                  </g>

                  <DraggablePoint
                    x={sx}
                    y={sy}
                    label="Radio R"
                    color={C.point}
                    step={U}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        r: Math.max(2, Math.min(6, Math.round((mx - CX) / U))),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={ex}
                    y={ey}
                    label="Ángulo A"
                    color={C.point}
                    step={28}
                    onMove={(mx, my) => {
                      let deg = angleOf(CX, CY, mx, my);
                      if (deg > 270) deg = 30;
                      const snapped = Math.round(deg / 30) * 30;
                      setState((s) => ({
                        ...s,
                        angle: Math.max(30, Math.min(180, snapped)),
                        checked: false,
                      }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
