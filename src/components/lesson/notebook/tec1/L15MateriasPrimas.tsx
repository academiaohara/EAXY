"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 1. Materias primas y materiales transformados.
 *  Lección de explicación con animaciones de procesos industriales y visor interactivo (sin pregunta de memoria). */

const CHAINS = [
  {
    id: "wood",
    raw: "Árbol",
    process: "aserrado y secado",
    material: "Tablero",
    object: "Mesa",
    color: TPAL.ok,
    note: "El tronco se asierra en tablones o chapas y se seca antes de fabricar muebles.",
  },
  {
    id: "iron",
    raw: "Mineral de hierro",
    process: "alto horno y colada",
    material: "Acero",
    object: "Bicicleta",
    color: TPAL.blueprint,
    note: "El mineral fundido con carbono da acero en tubos y chapas resistentes.",
  },
  {
    id: "oil",
    raw: "Petróleo",
    process: "refinado y polimerización",
    material: "Plástico",
    object: "Botella",
    color: TPAL.accent,
    note: "De las fracciones del petróleo se sintetizan polímeros moldeables.",
  },
] as const;

const ORIGINS = [
  {
    id: "veg",
    label: "Vegetal",
    sub: "madera, algodón, corcho",
    renewable: "Renovable (si se replanta)",
    color: TPAL.ok,
    x: 24,
    y: 50,
  },
  {
    id: "ani",
    label: "Animal",
    sub: "lana, seda, cuero",
    renewable: "Renovable",
    color: TPAL.warn,
    x: 248,
    y: 50,
  },
  {
    id: "min",
    label: "Mineral",
    sub: "arcilla, arena, cobre, hierro",
    renewable: "No renovable (yacimiento limitado)",
    color: TPAL.blueprint,
    x: 24,
    y: 152,
  },
  {
    id: "fos",
    label: "Fósil",
    sub: "petróleo, carbón, gas",
    renewable: "No renovable (tarda millones de años)",
    color: TPAL.accent,
    x: 248,
    y: 152,
  },
] as const;

export default function L15MateriasPrimas() {
  const svgId = useTecId();
  const [chainIdx, setChainIdx] = useState(0);
  const [originIdx, setOriginIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "De la naturaleza al objeto",
      beats: 3,
      tutor: {
        say: ["Casi todo lo que usas empezó siendo algo extraído de la naturaleza y transformado varias veces."],
        doubts: [{ id: "diferencia", label: "¿Materia prima o material?", message: "Si se ha extraído tal cual, es materia prima. Si ya ha pasado por un proceso (aserrar, fundir, refinar), es un material." }],
      },
    },
    {
      title: "Tres cadenas de transformación",
      beats: 3,
      tutor: {
        say: ["Cada cadena tiene los mismos eslabones: materia prima, proceso, material y objeto."],
        doubts: [{ id: "papel", label: "¿Y el papel?", message: "Es otra cadena del árbol: la madera se tritura en pasta de celulosa, que se prensa y se seca en láminas." }],
      },
    },
    {
      title: "Según su origen",
      beats: 2,
      tutor: {
        say: ["Las materias primas se agrupan por su procedencia: plantas, animales, el subsuelo o los restos fósiles."],
        doubts: [{ id: "renovable", label: "¿Cuáles se acaban?", message: "Los minerales y los combustibles fósiles son limitados. Los bosques se renuevan, pero despacio." }],
      },
    },
  ];

  const resetAll = () => {
    setChainIdx(0);
    setOriginIdx(0);
  };

  return (
    <Notebook lessonId="tec1-15" title="Materias primas y materiales transformados" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L15Body
          svgId={svgId}
          page={page}
          beat={beat}
          chainIdx={chainIdx}
          setChainIdx={setChainIdx}
          originIdx={originIdx}
          setOriginIdx={setOriginIdx}
        />
      )}
    </Notebook>
  );
}

function L15Body({
  svgId,
  page,
  beat,
  chainIdx,
  setChainIdx,
  originIdx,
  setOriginIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  chainIdx: number;
  setChainIdx: (v: number) => void;
  originIdx: number;
  setOriginIdx: (v: number) => void;
}) {
  const clock = useLiveClock(page === 0, 1);

  if (page === 0) {
    const sawDeg = q((clock * 140) % 360);
    const particle1 = q(122 + ((clock * 44) % 52));
    const particle2 = q(290 + ((clock * 44) % 52));

    return (
      <>
        <PageHeading eyebrow="Explicar; extraer y transformar">De la naturaleza al objeto</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las materias primas se extraen directamente de la naturaleza: un tronco, mineral de hierro o petróleo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Al transformarlas en la industria se obtienen los materiales listos para trabajar: tableros, chapas de acero o plásticos.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Con esos materiales se diseñan y fabrican los objetos cotidianos.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformación animada de tronco a tablero aserrado y mesa">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Cadena productiva · transformación" />

              {/* 1. Materia prima: tronco */}
              <rect x={28} y={84} width={96} height={130} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
              <ellipse cx={76} cy={148} rx={28} ry={22} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.6} />
              <ellipse cx={76} cy={148} rx={18} ry={14} fill="none" stroke={TPAL.woodStroke} strokeOpacity={0.5} strokeWidth={1} />
              <ellipse cx={76} cy={148} rx={8} ry={6} fill="none" stroke={TPAL.woodStroke} strokeOpacity={0.5} strokeWidth={1} />
              <Badge x={76} y={100} text="Materia prima" tone="ok" w={82} />
              <text x={76} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                Tronco
              </text>

              {/* 2. Proceso + Material */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <ForceArrow x1={128} y1={148} x2={188} y2={148} color={TPAL.warn} width={2} />
                  <circle cx={particle1} cy={148} r={3} fill={TPAL.warn} />
                  {/* Sierra circular animada */}
                  <g transform={`rotate(${sawDeg} 158 122)`}>
                    <circle cx={158} cy={122} r={11} fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
                    <line x1={147} x2={169} y1={122} y2={122} stroke={TPAL.steelStroke} strokeWidth={1} />
                    <line x1={158} x2={158} y1={111} y2={133} stroke={TPAL.steelStroke} strokeWidth={1} />
                  </g>
                  <text x={158} y={168} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={TPAL.warn}>
                    aserrado
                  </text>

                  <rect x={192} y={84} width={96} height={130} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.5} />
                  <IsoBlock
                    x={208}
                    y={142}
                    w={58}
                    h={18}
                    dx={7}
                    dy={-5}
                    frontFill={`url(#${svgId}-wood)`}
                    topFill={TPAL.woodLight}
                    sideFill={TPAL.woodDark}
                    stroke={TPAL.woodStroke}
                  />
                  <Badge x={240} y={100} text="Material" tone="warn" w={82} />
                  <text x={240} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    Tablero
                  </text>
                </g>
              )}

              {/* 3. Objeto */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <ForceArrow x1={292} y1={148} x2={352} y2={148} color={TPAL.blueprint} width={2} />
                  <circle cx={particle2} cy={148} r={3} fill={TPAL.blueprint} />
                  <text x={322} y={136} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={TPAL.blueprint}>
                    taller
                  </text>

                  <rect x={356} y={84} width={96} height={130} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
                  {/* Mesa 2.5D */}
                  <IsoBlock
                    x={376}
                    y={132}
                    w={52}
                    h={8}
                    dx={7}
                    dy={-5}
                    frontFill={`url(#${svgId}-wood)`}
                    topFill={TPAL.woodLight}
                    sideFill={TPAL.woodDark}
                    stroke={TPAL.woodStroke}
                  />
                  <line x1={380} x2={380} y1={140} y2={172} stroke={TPAL.woodStroke} strokeWidth={2.4} />
                  <line x1={424} x2={424} y1={140} y2={172} stroke={TPAL.woodStroke} strokeWidth={2.4} />
                  <line x1={431} x2={431} y1={135} y2={166} stroke={TPAL.woodDark} strokeWidth={2} />
                  <Badge x={404} y={100} text="Objeto" tone="blue" w={82} />
                  <text x={404} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    Mesa
                  </text>
                </g>
              )}

              <Badge x={240} y={272} text="Naturaleza → Industria → Producto útil" tone="neutral" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const clamped = Math.min(chainIdx, beat);
    const active = CHAINS[clamped]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; materia prima, proceso, material, objeto">Tres cadenas de transformación</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>El árbol se asierra y seca en tablones y tableros para fabricar una mesa.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>El mineral de hierro se funde en alto horno y da acero, con el que se suelda el cuadro de una bicicleta.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>El petróleo se refina y polimeriza para obtener plásticos moldeables como el de una botella.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cadenas industriales de materia prima a objeto">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Cadenas industriales · pulsa una fila" />

              {CHAINS.map((ch, i) => {
                if (i > beat) return null;
                const y = 74 + i * 62;
                const isSel = clamped === i;
                return (
                  <g
                    key={ch.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${ch.raw} → ${ch.material} → ${ch.object}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setChainIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setChainIdx(i);
                      }
                    }}
                  >
                    <rect x={22} y={y - 24} width={436} height={48} rx={8} fill={isSel ? "#ffffff" : "#f8fafc"} stroke={isSel ? ch.color : TPAL.panelBorder} strokeWidth={isSel ? 1.8 : 1} />
                    <Badge x={88} y={y} text={ch.raw} tone={i === 0 ? "ok" : i === 1 ? "blue" : "accent"} w={114} />
                    <ForceArrow x1={150} y1={y} x2={208} y2={y} color={ch.color} width={1.8} />
                    <text x={179} y={y - 10} textAnchor="middle" fontSize={8.5} fontWeight={600} fill={TPAL.muted}>
                      {ch.process}
                    </text>
                    <Badge x={256} y={y} text={ch.material} tone="neutral" w={86} />
                    <ForceArrow x1={304} y1={y} x2={348} y2={y} color={ch.color} width={1.8} />
                    <Badge x={400} y={y} text={ch.object} tone={i === 0 ? "ok" : i === 1 ? "blue" : "accent"} w={92} />
                  </g>
                );
              })}

              <rect x={22} y={248} width={436} height={48} rx={8} fill="#ffffff" stroke={active.color} strokeWidth={1.3} />
              <text x={34} y={268} fontSize={10.5} fontWeight={700} fill={active.color}>
                {`${active.raw} → ${active.process} → ${active.material} → ${active.object}`}
              </text>
              <text x={34} y={285} fontSize={10} fill={TPAL.ink}>
                {active.note}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeOrigin = ORIGINS[originIdx]!;
  return (
    <>
      <PageHeading eyebrow="Explicar; cuatro procedencias">Según su origen</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Vegetal (plantas), animal (animales), mineral (subsuelo) y fósil (restos enterrados durante millones de años).</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Del petróleo salen plásticos y combustibles: depende de un recurso fósil no renovable.</p>
            <Note tone="blue">Minerales y combustibles fósiles son limitados: reciclar ahorra materia prima.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro orígenes de materias primas: vegetal, animal, mineral y fósil">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Clasificación por origen · pulsa un bloque" />

            {ORIGINS.map((o, i) => {
              const enabled = i < 3 || beat >= 1;
              const isSel = originIdx === i;
              return (
                <g
                  key={o.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${o.label}: ${o.sub}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  opacity={enabled ? 1 : 0.35}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOriginIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setOriginIdx(i);
                    }
                  }}
                >
                  <rect x={o.x} y={o.y} width={208} height={82} rx={9} fill="#ffffff" stroke={isSel ? o.color : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                  <rect x={o.x + 12} y={o.y + 12} width={8} height={58} rx={3} fill={o.color} />
                  <text x={o.x + 30} y={o.y + 30} fontSize={13} fontWeight={700} fill={o.color}>
                    {o.label}
                  </text>
                  <text x={o.x + 30} y={o.y + 49} fontSize={10.5} fill={TPAL.ink}>
                    {o.sub}
                  </text>
                  <text x={o.x + 30} y={o.y + 66} fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
                    {o.renewable}
                  </text>
                </g>
              );
            })}

            {beat >= 1 && (
              <Badge x={352} y={248} text="Petróleo → plásticos y combustibles" tone="accent" />
            )}

            <rect x={24} y={266} width={432} height={32} rx={6} fill="#ffffff" stroke={activeOrigin.color} strokeWidth={1.1} />
            <text x={36} y={286} fontSize={10.5} fontWeight={600} fill={TPAL.ink}>
              {`${activeOrigin.label} (${activeOrigin.renewable}): ${activeOrigin.sub}`}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
