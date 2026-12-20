"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { curvedArrow } from "../kit";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 9. Reutilización, reciclaje y gestión de residuos.
 *  Lección de explicación con pirámide interactiva, circuito animado y contenedores articulados (sin pregunta de memoria). */

const TIERS_3R = [
  { id: "red", label: "1. Reducir", sub: "evitar residuos desde el origen", ex: "Comprar a granel, evitar envases de un solo uso (100 % ahorro).", c: TPAL.ok },
  { id: "reu", label: "2. Reutilizar", sub: "reparar y dar otra vida útil", ex: "Rellenar botellas, reparar aparatos, usar ambas caras del papel.", c: TPAL.blueprint },
  { id: "rec", label: "3. Reciclar", sub: "recuperar materia prima con energía", ex: "Fundir aluminio o vidrio para fabricar objetos nuevos.", c: TPAL.warn },
] as const;

const CYCLE_NODES = [
  { label: "Uso", x: 240, y: 58 },
  { label: "Contenedor", x: 386, y: 120 },
  { label: "Planta", x: 336, y: 218 },
  { label: "Materia prima", x: 144, y: 218 },
  { label: "Producto", x: 94, y: 120 },
] as const;

const BINS = [
  { id: "yellow", label: "Amarillo", items: "Envases de plástico, latas y briks", detail: "Nunca juguetes ni plásticos que no sean envase.", c: "#eab308", bg: "#fef9c3" },
  { id: "blue", label: "Azul", items: "Papel y cartón limpios", detail: "Cajas plegadas, periódicos, folios (no papel sucio).", c: TPAL.blueprint, bg: TPAL.blueprintSoft },
  { id: "green", label: "Verde", items: "Envases de vidrio (botellas, tarros)", detail: "Sin tapones, tapas metálicas ni bombillas.", c: TPAL.ok, bg: TPAL.okSoft },
  { id: "clean", label: "Punto limpio", items: "Pilas, electrónica, aceite y escombros", detail: "Residuos peligrosos o voluminosos que contaminan el suelo.", c: TPAL.accent, bg: TPAL.accentSoft },
] as const;

function quadPoint(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, u: number): [number, number] {
  const m = 1 - u;
  return [q(m * m * x0 + 2 * m * u * cx + u * u * x1), q(m * m * y0 + 2 * m * u * cy + u * u * y1)];
}

export default function L23Reciclaje() {
  const svgId = useTecId();
  const [tierIdx, setTierIdx] = useState(0);
  const [materialLoop, setMaterialLoop] = useState<"closed" | "down">("closed");
  const [binIdx, setBinIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "Reducir, reutilizar y reciclar",
      beats: 3,
      tutor: {
        say: ["Las tres erres van en orden: lo mejor es el residuo que no llega a existir."],
        doubts: [{ id: "reciclar", label: "¿Reciclar no es lo mejor?", message: "Ahorra materia prima, pero gasta energía en recoger, transportar y transformar. Reducir y reutilizar ahorran más." }],
      },
    },
    {
      title: "El ciclo del reciclaje",
      beats: 2,
      tutor: {
        say: ["Al reciclar, el residuo vuelve a ser materia prima y la cadena se cierra."],
        doubts: [{ id: "veces", label: "¿Se puede reciclar siempre?", message: "El vidrio y el aluminio, casi indefinidamente. El papel y muchos plásticos pierden calidad en cada vuelta." }],
      },
    },
    {
      title: "Cada residuo en su contenedor",
      beats: 2,
      tutor: {
        say: ["Separar bien en casa es lo que permite reciclar después."],
        doubts: [{ id: "pilas", label: "¿Por qué las pilas aparte?", message: "Llevan metales pesados que contaminan el suelo y el agua si acaban en un vertedero." }],
      },
    },
  ];

  const resetAll = () => {
    setTierIdx(0);
    setMaterialLoop("closed");
    setBinIdx(0);
  };

  return (
    <Notebook lessonId="tec1-23" title="Reutilización, reciclaje y gestión de residuos" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L23Body
          svgId={svgId}
          page={page}
          beat={beat}
          tierIdx={tierIdx}
          setTierIdx={setTierIdx}
          materialLoop={materialLoop}
          setMaterialLoop={setMaterialLoop}
          binIdx={binIdx}
          setBinIdx={setBinIdx}
        />
      )}
    </Notebook>
  );
}

function L23Body({
  svgId,
  page,
  beat,
  tierIdx,
  setTierIdx,
  materialLoop,
  setMaterialLoop,
  binIdx,
  setBinIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  tierIdx: number;
  setTierIdx: (v: number) => void;
  materialLoop: "closed" | "down";
  setMaterialLoop: (v: "closed" | "down") => void;
  binIdx: number;
  setBinIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page === 1, 1);
  const lidOpen = useTween(1, `${page}-${binIdx}`);

  if (page === 0) {
    const active = TIERS_3R[Math.min(tierIdx, beat)]!;
    const shapes = [
      "74,52 406,52 374,108 106,108",
      "114,116 366,116 334,172 146,172",
      "154,180 326,180 294,236 186,236",
    ] as const;

    return (
      <>
        <PageHeading eyebrow="Explicar; las tres erres, en orden">Reducir, reutilizar y reciclar</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Reducir: consumir solo lo necesario y elegir productos duraderos con menos envase.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Reutilizar: reparar un objeto o darle un nuevo uso antes de tirarlo.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Reciclar: convertir el residuo en materia prima nueva gastando energía en el proceso.</p>
              <Note tone="blue">Reciclar es imprescindible, pero reducir y reutilizar van siempre por delante.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide invertida interactiva de reducir, reutilizar y reciclar">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Jerarquía de las 3R · pulsa un nivel" />

              {TIERS_3R.map((t, i) => {
                if (i > beat) return null;
                const isSel = Math.min(tierIdx, beat) === i;
                return (
                  <g
                    key={t.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.label}: ${t.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTierIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setTierIdx(i);
                      }
                    }}
                  >
                    <polygon
                      points={shapes[i]}
                      fill={t.c}
                      fillOpacity={isSel ? 0.25 : 0.12}
                      stroke={t.c}
                      strokeWidth={isSel ? 2.4 : 1.4}
                      strokeLinejoin="round"
                    />
                    <text x={240} y={84 + i * 64} textAnchor="middle" fontSize={13} fontWeight={700} fill={t.c} pointerEvents="none">
                      {t.label}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={268} fontSize={11} fontWeight={700} fill={active.c}>
                {`${active.label} · ${active.sub}`}
              </text>
              <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
                {active.ex}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const isClosed = materialLoop === "closed";
    const loopColor = isClosed ? TPAL.ok : TPAL.blueprint;
    const arcs = [
      curvedArrow(290, 62, 350, 74, 380, 100, { size: 7.5, tipBack: 2 }),
      curvedArrow(382, 144, 376, 180, 352, 202, { size: 7.5, tipBack: 2 }),
      curvedArrow(282, 222, 240, 232, 198, 222, { size: 7.5, tipBack: 2 }),
      curvedArrow(126, 202, 102, 180, 96, 144, { size: 7.5, tipBack: 2 }),
      curvedArrow(100, 100, 130, 74, 190, 62, { size: 7.5, tipBack: 2 }),
    ];
    const u = (clock * 0.45) % 1;
    const p1 = quadPoint(290, 62, 350, 74, 380, 100, u);
    const p2 = quadPoint(282, 222, 240, 232, 198, 222, u);

    return (
      <>
        <PageHeading eyebrow="Explicar; cerrar la cadena">El ciclo del reciclaje</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Usamos el producto, lo depositamos en su contenedor y en la planta se separa, tritura y limpia.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Ese material recuperado sustituye a la materia prima virgen y cierra el ciclo.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo cerrado del reciclaje con flujo animado">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Economía circular · compara materiales" />

              {arcs.map((a, i) => {
                if (i >= 2 && beat === 0) return null;
                const col = i < 2 ? TPAL.blueprint : loopColor;
                return (
                  <g key={i} pointerEvents="none">
                    <path d={a.arc} fill="none" stroke={col} strokeWidth={2} />
                    <path d={a.head} fill={col} />
                  </g>
                );
              })}

              <circle cx={p1[0]} cy={p1[1]} r={3.8} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.1} />
              {beat >= 1 && <circle cx={p2[0]} cy={p2[1]} r={3.8} fill={loopColor} stroke="#ffffff" strokeWidth={1.1} />}

              {CYCLE_NODES.map((n, i) => {
                const enabled = i < 3 || beat >= 1;
                return (
                  <g key={n.label} opacity={enabled ? 1 : 0.35} pointerEvents="none">
                    <rect x={n.x - 52} y={n.y - 16} width={104} height={32} rx={8} fill="#ffffff" stroke={i < 3 ? TPAL.blueprint : loopColor} strokeWidth={1.4} />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                      {n.label}
                    </text>
                  </g>
                );
              })}

              {beat >= 1 && (
                <>
                  <Badge
                    x={240}
                    y={142}
                    text={isClosed ? "Vidrio / aluminio: ciclos casi infinitos" : "Papel / plástico: fibras más cortas"}
                    tone={isClosed ? "ok" : "blue"}
                  />
                  <ToggleChip
                    x={24}
                    y={274}
                    w={206}
                    label="Vidrio y aluminio (ciclo infinito)"
                    active={isClosed}
                    color={TPAL.ok}
                    onClick={() => setMaterialLoop("closed")}
                  />
                  <ToggleChip
                    x={242}
                    y={274}
                    w={206}
                    label="Papel y plástico (pierde calidad)"
                    active={!isClosed}
                    color={TPAL.blueprint}
                    onClick={() => setMaterialLoop("down")}
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeBin = BINS[Math.min(binIdx, beat === 0 ? 2 : 3)]!;

  return (
    <>
      <PageHeading eyebrow="Explicar; separar en casa">Cada residuo en su contenedor</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Amarillo: envases ligeros de plástico, latas y briks. Azul: papel y cartón. Verde: envases de vidrio.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Residuos peligrosos o especiales (pilas, electrónica, aceite usado) se llevan siempre al punto limpio.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro contenedores interactivos de reciclaje">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Separación en origen · pulsa un contenedor" />

            {BINS.map((b, i) => {
              const enabled = i < 3 || beat >= 1;
              const isSel = Math.min(binIdx, beat === 0 ? 2 : 3) === i;
              const x = 34 + i * 108;
              const tilt = isSel ? q(-18 * lidOpen) : 0;

              return (
                <g
                  key={b.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Contenedor ${b.label}: ${b.items}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  opacity={enabled ? 1 : 0.35}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBinIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setBinIdx(i);
                    }
                  }}
                >
                  {/* Cuerpo del contenedor */}
                  <rect x={x} y={96} width={88} height={108} rx={7} fill={b.bg} stroke={b.c} strokeWidth={isSel ? 2.2 : 1.4} />
                  {/* Tapa articulada */}
                  <g transform={`rotate(${tilt} ${x} 94)`}>
                    <rect x={x - 4} y={82} width={96} height={14} rx={4} fill={b.c} />
                  </g>
                  <text x={x + 44} y={148} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                    {b.label}
                  </text>
                  <text x={x + 44} y={222} textAnchor="middle" fontSize={10} fontWeight={600} fill={b.c} pointerEvents="none">
                    {isSel ? "abierto" : "pulsa"}
                  </text>
                </g>
              );
            })}

            <rect x={24} y={244} width={432} height={50} rx={7} fill="#ffffff" stroke={activeBin.c} strokeWidth={1.3} />
            <text x={36} y={264} fontSize={11} fontWeight={700} fill={activeBin.c}>
              {`${activeBin.label}: ${activeBin.items}`}
            </text>
            <text x={36} y={282} fontSize={10} fill={TPAL.ink}>
              {activeBin.detail}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
