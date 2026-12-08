"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ARBOL_SRC = "/lesson/notebook/pitagoras-semejanza-2eso/arbol.png";

function ArbolFallback({ x, groundY, hPx }: { x: number; groundY: number; hPx: number }) {
  const trunkH = Math.max(12, hPx * 0.34);
  const crownR = Math.max(12, hPx * 0.33);
  const crownCy = groundY - trunkH - crownR * 0.78;
  return (
    <g>
      <rect
        x={x - 5}
        y={groundY - trunkH}
        width={10}
        height={trunkH}
        rx={2}
        fill="#a16207"
        fillOpacity={0.35}
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <circle
        cx={x}
        cy={crownCy}
        r={crownR}
        fill="#16a34a"
        fillOpacity={0.22}
        stroke={C.ink}
        strokeWidth={1.7}
      />
    </g>
  );
}

const MIN_H = 1;
const MAX_H = 11;
const snapH = (v: number) => Math.round(num(v, 4, MIN_H, MAX_H) * 2) / 2;

type State = { treeH: number; checked: boolean };
const INITIAL: State = { treeH: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    treeH: snapH(s.treeH ?? INITIAL.treeH),
    checked: s.checked === true,
  };
};

export function checkTalesTree(height: number) {
  const ratio = height / 6;
  if (Math.abs(height - 8) <= 1e-6) {
    return {
      ok: true,
      message: "Conseguido: 8 / 6 = 2 / 1,5 (razón 4/3). El árbol mide 8 m y los rayos del sol son paralelos.",
    };
  }
  if (height < 8) {
    return {
      ok: false,
      message: `Con altura ${es(height)} m, la razón altura : sombra del árbol es ${es(height)} : 6 ${plainRelation(ratio)}, menor que la de la estaca (2 : 1,5 ≈ 1,33). Sube la copa del árbol.`,
    };
  }
  return {
    ok: false,
    message: `Con altura ${es(height)} m, la razón altura : sombra del árbol es ${es(height)} : 6 ${plainRelation(ratio)}, mayor que la de la estaca (2 : 1,5 ≈ 1,33). Baja la copa del árbol.`,
  };
}

/** Marca de paralelismo (punta de flecha) centrada en (x, y) sobre un lado vertical. */
function ParallelMark({ x, y, color }: { x: number; y: number; color: string }) {
  return <path d={`M${x - 6},${y + 4} L${x},${y - 4} L${x + 6},${y + 4}`} fill="none" stroke={color} strokeWidth={2} />;
}

/** Hoja 1: triángulos 3-2 y 6-4 encajados en O, dibujados a escala (56 px por unidad). */
function TalesPositionDrawing({ beat }: { beat: number }) {
  const u = 56;
  const O: [number, number] = [60, 272];
  const X = (v: number) => O[0] + v * u;
  const Y = (v: number) => O[1] - v * u;
  // Arco del ángulo común α (radio 40) hasta la hipotenusa, de dirección (3, 2).
  const len = Math.hypot(3, 2);
  const arcEnd: [number, number] = [O[0] + (40 * 3) / len, O[1] - (40 * 2) / len];
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Triángulos rectángulos de catetos 3 y 2 y de catetos 6 y 4 encajados en el vértice O"
    >
      <g pointerEvents="none">
        <polygon points={`${X(0)},${Y(0)} ${X(6)},${Y(0)} ${X(6)},${Y(4)}`} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.2} />
        <polygon points={`${X(0)},${Y(0)} ${X(3)},${Y(0)} ${X(3)},${Y(2)}`} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2.2} />

        <path d={`M${O[0] + 40},${O[1]} A40,40 0 0 0 ${arcEnd[0]},${arcEnd[1]}`} fill="none" stroke={C.secant} strokeWidth={2.4} />
        <text x={O[0] + 48} y={O[1] - 8} fontSize={14} fill={C.secant}>
          α
        </text>
        <path d={`M${X(3) - 14},${Y(0)} V${Y(0) - 14} H${X(3)}`} fill="none" stroke={C.tangent} strokeWidth={1.5} />
        <path d={`M${X(6) - 14},${Y(0)} V${Y(0) - 14} H${X(6)}`} fill="none" stroke={C.curve} strokeWidth={1.5} />

        <text x={O[0] - 8} y={O[1] + 5} textAnchor="end" fontSize={14} fill={C.ink}>
          O
        </text>
        <text x={X(1.5)} y={O[1] + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
          3
        </text>
        <text x={X(4.5)} y={O[1] + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
          6
        </text>
        <text x={X(3) + 10} y={Y(1) + 5} fontSize={14} fontWeight={700} fill={C.tangent}>
          2
        </text>
        <text x={X(6) + 10} y={Y(2) + 5} fontSize={14} fontWeight={700} fill={C.curve}>
          4
        </text>

        {beat >= 1 && (
          <>
            <line x1={X(3)} y1={Y(0)} x2={X(3)} y2={Y(2)} stroke={C.tangent} strokeWidth={4} />
            <line x1={X(6)} y1={Y(0)} x2={X(6)} y2={Y(4)} stroke={C.curve} strokeWidth={4} />
            <ParallelMark x={X(3)} y={Y(1.5)} color={C.ink} />
            <ParallelMark x={X(6)} y={Y(3)} color={C.ink} />
          </>
        )}

        {beat >= 2 && (
          <>
            {/* 3 → 6 por debajo de la base */}
            <path d={`M${X(1.5)},${O[1] + 26} Q${X(3)},${O[1] + 48} ${X(4.5) - 8},${O[1] + 28}`} fill="none" stroke={C.point} strokeWidth={1.8} markerEnd="url(#e44-k)" />
            <text x={X(3)} y={O[1] + 28} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
              ×2
            </text>
            {/* 2 → 4 por dentro del triángulo grande, bajo su hipotenusa */}
            <path d={`M${X(3) + 24},${Y(1.2)} Q${X(4.65)},${Y(1.05)} ${X(6) - 8},${Y(1.7)}`} fill="none" stroke={C.point} strokeWidth={1.8} markerEnd="url(#e44-k)" />
            <text x={X(4.65)} y={Y(1.45)} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.point}>
              ×2
            </text>
            <defs>
              <marker id="e44-k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill={C.point} />
              </marker>
            </defs>
          </>
        )}
      </g>
    </svg>
  );
}

/** Hoja 2: estaca y árbol a la misma escala (26 px por metro): los rayos salen paralelos. */
function ShadowDrawing({ beat }: { beat: number }) {
  const s = 26;
  const g = 272;
  const stake = { x: 70, h: 1.6, sh: 0.7 };
  const tree = { x: 200, h: 8, sh: 3.5 };
  const ray = (o: { x: number; h: number; sh: number }, color: string) => {
    const tipX = o.x + o.sh * s;
    const topY = g - o.h * s;
    const L = Math.hypot(o.sh, o.h);
    const ux = -o.sh / L;
    const uy = -o.h / L;
    // El rayo sigue un poco por encima del objeto, como viene del sol.
    return (
      <>
        <polygon points={`${o.x},${g} ${tipX},${g} ${o.x},${topY}`} fill={`${color}18`} stroke="none" />
        <line x1={tipX} y1={g} x2={o.x + ux * 30} y2={topY + uy * 30} stroke={C.point} strokeDasharray="5 4" strokeWidth={2} />
        <path d={`M${tipX - 16},${g} A16,16 0 0 1 ${tipX + ux * 16},${g + uy * 16}`} fill="none" stroke={C.secant} strokeWidth={2.2} />
      </>
    );
  };
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Estaca de 1,6 m con sombra de 0,7 m y árbol con sombra de 3,5 m, dibujados a la misma escala"
    >
      <g pointerEvents="none">
        <line x1={24} y1={g} x2={456} y2={g} stroke={C.ink} strokeWidth={2.5} />

        {beat >= 1 && ray(stake, C.curve)}
        {beat >= 1 && ray(tree, C.tangent)}

        <line x1={stake.x} y1={g} x2={stake.x} y2={g - stake.h * s} stroke={C.curve} strokeWidth={3.5} />
        <line x1={stake.x} y1={g} x2={stake.x + stake.sh * s} y2={g} stroke={C.secant} strokeWidth={4} />
        <text x={stake.x - 8} y={g - (stake.h * s) / 2 + 5} textAnchor="end" fontSize={13} fill={C.curve}>
          1,6 m
        </text>
        <text x={stake.x + (stake.sh * s) / 2} y={g + 20} textAnchor="middle" fontSize={13} fill={C.secant}>
          0,7 m
        </text>

        <Sketch
          src={ARBOL_SRC}
          x={tree.x}
          y={g - (tree.h * s) / 2}
          w={86}
          h={tree.h * s}
          fallback={<ArbolFallback x={tree.x} groundY={g} hPx={tree.h * s} />}
        />
        <line x1={tree.x} y1={g} x2={tree.x + tree.sh * s} y2={g} stroke={C.secant} strokeWidth={4} />
        <text x={tree.x + (tree.sh * s) / 2} y={g + 20} textAnchor="middle" fontSize={13} fill={C.secant}>
          3,5 m
        </text>
        <text x={tree.x - 52} y={g - (tree.h * s) / 2 + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={C.tangent}>
          {beat >= 2 ? "h = 8 m" : "h"}
        </text>
      </g>
    </svg>
  );
}

/** Hoja 3: mesa, regla y casa a escala (0,6 px por cm): la visual pasa por lo alto de la regla. */
function SightDrawing({ beat }: { beat: number }) {
  const s = 0.6;
  const g = 280;
  const eye: [number, number] = [96, g - 80 * s];
  const rulerX = eye[0] + 50 * s;
  const rulerTop = eye[1] - 35 * s;
  const houseX = eye[0] + 450 * s;
  const houseTop = eye[1] - 315 * s;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Visual desde el borde de una mesa de 80 cm que pasa por lo alto de una regla de 35 cm hasta lo alto de una casa a 450 cm"
    >
      <g pointerEvents="none">
        <line x1={20} y1={g} x2={460} y2={g} stroke={C.ink} strokeWidth={2.5} />
        <rect x={eye[0] - 50} y={eye[1]} width={50} height={80 * s} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} />
        <rect x={houseX} y={houseTop} width={70} height={g - houseTop} fill="#fef3c7" stroke={C.ink} strokeWidth={2} />
        <polygon points={`${houseX - 6},${houseTop} ${houseX + 35},${houseTop - 24} ${houseX + 76},${houseTop}`} fill="#fecaca" stroke={C.ink} strokeWidth={1.8} />

        {beat >= 1 && (
          <>
            <polygon points={`${eye[0]},${eye[1]} ${houseX},${eye[1]} ${houseX},${houseTop}`} fill={`${C.tangent}16`} stroke="none" />
            <polygon points={`${eye[0]},${eye[1]} ${rulerX},${eye[1]} ${rulerX},${rulerTop}`} fill={`${C.curve}40`} stroke="none" />
            <line x1={houseX} y1={eye[1]} x2={houseX} y2={houseTop} stroke={C.tangent} strokeWidth={4} />
            <text x={houseX - 8} y={(eye[1] + houseTop) / 2 + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={C.tangent}>
              c = 315 cm
            </text>
          </>
        )}
        {beat >= 2 && (
          <>
            <line x1={eye[0] - 56} y1={eye[1]} x2={eye[0] - 56} y2={g} stroke={C.secant} strokeWidth={3} />
            <line x1={houseX + 14} y1={g - 4} x2={houseX + 14} y2={houseTop + 4} stroke={C.point} strokeWidth={1.6} markerStart="url(#e44-h)" markerEnd="url(#e44-h)" />
            <text x={houseX + 20} y={(g + houseTop) / 2 + 5} fontSize={13} fontWeight={700} fill={C.point}>
              3,95 m
            </text>
            <defs>
              <marker id="e44-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill={C.point} />
              </marker>
            </defs>
          </>
        )}

        <line x1={eye[0]} y1={eye[1]} x2={houseX} y2={eye[1]} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.5} />
        <line x1={rulerX} y1={eye[1]} x2={rulerX} y2={rulerTop} stroke={C.curve} strokeWidth={4} />
        <line x1={eye[0]} y1={eye[1]} x2={houseX} y2={houseTop} stroke={C.point} strokeDasharray="5 4" strokeWidth={2} />
        <circle cx={eye[0]} cy={eye[1]} r={4.5} fill={C.point} />

        <text x={eye[0] - 62} y={(eye[1] + g) / 2 + 5} textAnchor="end" fontSize={12} fill={beat >= 2 ? C.secant : C.ink}>
          80 cm
        </text>
        <text x={(eye[0] + rulerX) / 2} y={eye[1] + 16} textAnchor="middle" fontSize={12} fill={C.ink}>
          50
        </text>
        <text x={rulerX + 6} y={eye[1] - 6} fontSize={12} fontWeight={700} fill={C.curve}>
          35
        </text>
        <text x={(rulerX + houseX) / 2} y={eye[1] + 16} textAnchor="middle" fontSize={12} fill={C.ink}>
          450 cm
        </text>
      </g>
    </svg>
  );
}

export default function E44TeoremaTales() {
  const [state, setState] = useNotebookState("n2e-44", INITIAL, validate);
  const result = state.checked ? checkTalesTree(state.treeH) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Triángulos en posición de Tales",
      beats: 3,
      tutor: {
        say: ["Dos triángulos rectángulos con un ángulo agudo igual tienen los tres ángulos iguales y son semejantes."],
        doubts: [
          {
            id: "posicion",
            label: "¿Qué es la posición de Tales?",
            message: "Colocar un triángulo dentro del otro compartiendo un ángulo, de modo que sus lados opuestos sean paralelos.",
          },
        ],
      },
    },
    {
      title: "Altura de un árbol con su sombra",
      beats: 3,
      tutor: {
        say: ["A la misma hora, los rayos del sol forman el mismo ángulo con el suelo: la razón altura/sombra es igual."],
        doubts: [
          {
            id: "proporcion",
            label: "¿Cómo planteo la proporción?",
            message: "Altura del árbol entre su sombra igual a altura de la estaca entre su sombra.",
          },
        ],
      },
    },
    {
      title: "Medir sin sombra: la regla visual",
      beats: 3,
      tutor: {
        say: ["Al alinear la visual desde el ojo hasta lo alto de la casa, la regla y la casa forman dos triángulos semejantes."],
        doubts: [
          {
            id: "mesa",
            label: "¿Por qué sumamos al final la altura de la mesa?",
            message: "Porque el triángulo rectángulo parte del nivel del ojo (borde de la mesa), no del suelo.",
          },
        ],
      },
    },
    {
      title: "Reto: la altura del árbol",
      done: solved,
      tutor: {
        say: ["Iguala el cociente altura : sombra del árbol al de la estaca (2 m : 1,5 m)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Plantea h / 6 = 2 / 1,5 y calcula h = (2 · 6) / 1,5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-44"
      title="Teorema de Tales"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulos rectángulos semejantes">
                Triángulos en posición de Tales
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos triángulos rectángulos con un <strong>ángulo agudo</strong> α igual tienen también igual el tercer ángulo (los tres suman 180°). Son <strong>semejantes</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Encajados en el vértice O, sus lados verticales quedan <strong>paralelos</strong>: es la posición de Tales.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por el <strong>teorema de Tales</strong>, los lados correspondientes son proporcionales:</p>
                    <Formula tex="\dfrac{6}{3} = \dfrac{4}{2} = 2" />
                  </Reveal>
                </div>
                <div>
                  <TalesPositionDrawing beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · rayos paralelos">
                Altura de un árbol con su sombra
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una estaca vertical de <strong>1,6 m</strong> da una sombra de <strong>0,7 m</strong>. A la misma hora, la sombra de un árbol mide <strong>3,5 m</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Los rayos del sol llegan paralelos y forman el mismo ángulo con el suelo. Los dos triángulos son semejantes:</p>
                    <Formula tex="\dfrac{h}{3{,}5} = \dfrac{1{,}6}{0{,}7}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="h = \dfrac{1{,}6 \cdot 3{,}5}{0{,}7} = 8\text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <ShadowDrawing beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado · regla vertical">
                Medir sin sombra: la regla visual
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Desde el borde de una mesa de 80 cm miramos lo alto de una casa a 4,5 m. Una regla vertical a 50 cm del ojo tapa justo 35 cm de la visual.
                  </p>
                  <Formula tex="4{,}5\text{ m} = 450\text{ cm}" />
                  <Reveal at={1} beat={beat}>
                    <p>La regla y la casa forman dos triángulos en posición de Tales:</p>
                    <Formula tex="\dfrac{c}{450} = \dfrac{35}{50} \;\Rightarrow\; c = 315\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>c se mide desde el ojo. Falta sumar la mesa hasta el suelo:</p>
                    <Formula tex="315 + 80 = 395\text{ cm} = 3{,}95\text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <SightDrawing beat={beat} />
                </div>
              </div>
            </>
          );
        }

        const groundY = 272;
        const scale = 22;
        const stakeX = 64;
        const stakeH = 2;
        const stakeS = 1.5;
        const treeX = 246;
        const treeS = 6;
        const rulerX = 430;
        const treeHPx = state.treeH * scale;
        const treeTopY = groundY - treeHPx;
        const treeW = Math.max(36, treeHPx * 0.52);
        // Cota de la altura a la izquierda del árbol, fuera del dibujo.
        const dimX = treeX - treeW / 2 - 10;
        const rayColor = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              La altura del árbol
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una estaca de <strong>2 m</strong> da una sombra de <strong>1,5 m</strong>. A la vez, el árbol proyecta una sombra de <strong>6 m</strong>. Arrastra la copa hasta la altura real del árbol.
                </p>
                <Formula tex={String.raw`\dfrac{h}{6} = \dfrac{2}{1{,}5}`} />
                <Note tone="blue">
                  Calcula h y lee la altura en la regla de la derecha. Cada paso mueve la copa 0,5 m.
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
                  aria-label={`Reto: estaca de 2 m con sombra de 1,5 m y árbol de ${es(state.treeH)} m con sombra de 6 m`}
                >
                  <g pointerEvents="none">
                    {/* Regla de alturas a la derecha, lejos del árbol y de los rayos */}
                    <line x1={rulerX} y1={groundY} x2={rulerX} y2={groundY - 11 * scale} stroke={C.muted} strokeWidth={1.5} />
                    {[2, 4, 6, 8, 10].map((m) => (
                      <g key={m}>
                        <line x1={rulerX - 5} y1={groundY - m * scale} x2={rulerX + 5} y2={groundY - m * scale} stroke={C.muted} strokeWidth={1.4} />
                        <text x={rulerX + 10} y={groundY - m * scale + 4} fontSize={12} fill={C.muted}>
                          {m} m
                        </text>
                      </g>
                    ))}
                    <line
                      x1={treeX + treeW / 2 + 4}
                      y1={treeTopY}
                      x2={rulerX - 6}
                      y2={treeTopY}
                      stroke={C.muted}
                      strokeDasharray="3 4"
                      strokeWidth={1.2}
                    />

                    <line x1={20} y1={groundY} x2={rulerX - 14} y2={groundY} stroke={C.ink} strokeWidth={2.5} />

                    {/* Estaca fija y su rayo */}
                    <line x1={stakeX} y1={groundY} x2={stakeX} y2={groundY - stakeH * scale} stroke={C.curve} strokeWidth={4} />
                    <line x1={stakeX} y1={groundY} x2={stakeX + stakeS * scale} y2={groundY} stroke={C.secant} strokeWidth={4} />
                    <line
                      x1={stakeX}
                      y1={groundY - stakeH * scale}
                      x2={stakeX + stakeS * scale}
                      y2={groundY}
                      stroke={C.curve}
                      strokeDasharray="5 4"
                      strokeWidth={2}
                    />
                    <text x={stakeX - 8} y={groundY - (stakeH * scale) / 2 + 4} textAnchor="end" fontSize={13} fill={C.curve}>
                      2 m
                    </text>
                    <text x={stakeX + (stakeS * scale) / 2} y={groundY + 18} textAnchor="middle" fontSize={13} fill={C.secant}>
                      1,5 m
                    </text>

                    {/* Árbol móvil */}
                    <Sketch
                      src={ARBOL_SRC}
                      x={treeX}
                      y={groundY - treeHPx / 2}
                      w={treeW}
                      h={treeHPx}
                      fallback={<ArbolFallback x={treeX} groundY={groundY} hPx={treeHPx} />}
                    />
                    <line x1={treeX} y1={groundY} x2={treeX + treeS * scale} y2={groundY} stroke={C.secant} strokeWidth={4} />
                    <line
                      x1={treeX}
                      y1={treeTopY}
                      x2={treeX + treeS * scale}
                      y2={groundY}
                      stroke={rayColor}
                      strokeDasharray="5 4"
                      strokeWidth={2.2}
                    />
                    <text x={treeX + (treeS * scale) / 2} y={groundY + 18} textAnchor="middle" fontSize={13} fill={C.secant}>
                      6 m
                    </text>
                    <line x1={dimX} y1={groundY - 2} x2={dimX} y2={treeTopY + 2} stroke={rayColor} strokeWidth={1.6} />
                    <line x1={dimX - 5} y1={treeTopY} x2={dimX + 5} y2={treeTopY} stroke={rayColor} strokeWidth={1.6} />
                    <text x={dimX - 8} y={(groundY + treeTopY) / 2 + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={rayColor}>
                      h
                    </text>
                  </g>

                  <DraggablePoint
                    x={treeX}
                    y={treeTopY}
                    label="Copa del árbol"
                    color={rayColor}
                    step={scale * 0.5}
                    onMove={(_, my) =>
                      setState((s) => ({
                        ...s,
                        treeH: snapH((groundY - my) / scale),
                        checked: false,
                      }))
                    }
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
