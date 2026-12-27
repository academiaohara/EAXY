"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import {
  Badge,
  CadBackdrop,
  q,
  TecDefs,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 2. Evolución histórica de la tecnología.
 *  Lección de explicación con mecanismos animados en vivo y exploración histórica (sin pregunta de memoria). */

const STAGES = [
  {
    id: "wheel",
    title: "Rueda maciza",
    era: "c. 3500 a. C.",
    inherits: "Eje y fricción reducida",
    innovates: "Disco de madera giratorio para carga",
    color: TPAL.woodStroke,
  },
  {
    id: "cart",
    title: "Carro con radios",
    era: "Antigüedad",
    inherits: "Rueda sobre eje",
    innovates: "Estructura ligera con radios y caja",
    color: TPAL.copperMid,
  },
  {
    id: "steam",
    title: "Locomotora de vapor",
    era: "Siglo XIX",
    inherits: "Rueda metálica y raíl",
    innovates: "Caldera + pistón + biela-manivela",
    color: TPAL.warn,
  },
  {
    id: "hsr",
    title: "Alta velocidad",
    era: "Siglo XX–XXI",
    inherits: "Rueda guiada por raíl",
    innovates: "Motor eléctrico, aerodinámica y control",
    color: TPAL.blueprint,
  },
] as const;

const ERAS = [
  {
    id: "neo",
    title: "Neolítico",
    sub: "Agricultura",
    effect: "Poblados fijos y excedente",
    energy: "Fuerza humana y animal",
    x: 94,
    y: 204,
    color: TPAL.ok,
  },
  {
    id: "ind",
    title: "Rev. Industrial",
    sub: "Vapor y fábricas",
    effect: "Producción mecanizada en serie",
    energy: "Carbón y máquina de vapor",
    x: 240,
    y: 146,
    color: TPAL.warn,
  },
  {
    id: "dig",
    title: "Era digital",
    sub: "Microchip e internet",
    effect: "Información y cálculo al instante",
    energy: "Electricidad y silicio",
    x: 386,
    y: 88,
    color: TPAL.blueprint,
  },
] as const;

function SpokedWheel({ cx, cy, r, angle, spokes, fill, stroke }: { cx: number; cy: number; r: number; angle: number; spokes: number; fill: string; stroke: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={q(r * 0.72)} fill="#ffffff" stroke={stroke} strokeWidth={1.2} />
      {Array.from({ length: spokes }, (_, k) => {
        const a = angle + (k * Math.PI * 2) / spokes;
        return (
          <line
            key={k}
            x1={cx}
            y1={cy}
            x2={q(cx + r * 0.72 * Math.cos(a))}
            y2={q(cy + r * 0.72 * Math.sin(a))}
            stroke={stroke}
            strokeWidth={1.4}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={3.2} fill={stroke} />
    </g>
  );
}

export default function L02Historia() {
  const svgId = useTecId();
  const [stageIdx, setStageIdx] = useState(0);
  const [eraIdx, setEraIdx] = useState(2);

  const pages: NotebookPage[] = [
    {
      title: "Cada invento se apoya en otro",
      beats: 3,
      tutor: {
        say: ["Los inventos no aparecen de golpe: cada uno mejora o combina otros anteriores."],
        doubts: [{ id: "quien", label: "¿Solo inventan los científicos?", message: "No. Durante siglos, artesanos, campesinos y obreros mejoraron sus herramientas a base de probar." }],
      },
    },
    {
      title: "Tres grandes saltos",
      beats: 3,
      tutor: {
        say: ["Hubo tres cambios que transformaron la forma de vivir: la agricultura, las máquinas de vapor y la informática."],
        doubts: [{ id: "siguiente", label: "¿Cuál será el siguiente?", message: "Ya está en marcha: la automatización y la inteligencia artificial están cambiando el trabajo y la información." }],
      },
    },
  ];

  const resetAll = () => {
    setStageIdx(0);
    setEraIdx(2);
  };

  return (
    <Notebook lessonId="tec1-02" title="Evolución histórica de la tecnología" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L02Body
          svgId={svgId}
          page={page}
          beat={beat}
          stageIdx={stageIdx}
          setStageIdx={setStageIdx}
          eraIdx={eraIdx}
          setEraIdx={setEraIdx}
        />
      )}
    </Notebook>
  );
}

function L02Body({
  svgId,
  page,
  beat,
  stageIdx,
  setStageIdx,
  eraIdx,
  setEraIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  stageIdx: number;
  setStageIdx: (i: number) => void;
  eraIdx: number;
  setEraIdx: (i: number) => void;
}) {
  const t = useLiveClock(true, 1);

  if (page === 0) {
    const visibleCount = beat === 0 ? 1 : beat === 1 ? 3 : 4;
    const clampedIdx = Math.min(stageIdx, visibleCount - 1);
    const activeStage = STAGES[clampedIdx]!;
    const spinSlow = t * 1.4;
    const spinFast = t * 2.8;
    const rodX = q(18 + 8 * Math.cos(spinFast));
    const rodY = q(8 * Math.sin(spinFast));

    return (
      <>
        <PageHeading eyebrow="Explicar; la tecnología acumula">Cada invento se apoya en otro</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Cada época resolvió sus necesidades con los materiales y fuentes de energía que tenía a mano.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La rueda permitió el carro. Siglos después, ruedas de acero sobre raíles y una máquina de vapor crearon el ferrocarril.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>El tren de alta velocidad conserva la rueda y el raíl, pero sustituye el vapor por motores eléctricos y perfil aerodinámico.</p>
              <Note tone="blue">Lo nuevo casi siempre mejora y combina inventos anteriores.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evolución animada desde la rueda maciza hasta el tren de alta velocidad">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Línea evolutiva del transporte · pulsa un hito" />

              {STAGES.map((st, i) => {
                if (i >= visibleCount) return null;
                const x = i % 2 === 0 ? 24 : 248;
                const y = i < 2 ? 42 : 146;
                const isSel = clampedIdx === i;
                return (
                  <g
                    key={st.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${st.title} (${st.era})`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setStageIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setStageIdx(i);
                      }
                    }}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={208}
                      height={90}
                      rx={8}
                      fill={isSel ? "#ffffff" : "#f8fafc"}
                      stroke={isSel ? st.color : TPAL.panelBorder}
                      strokeWidth={isSel ? 1.9 : 1}
                    />
                    <text x={x + 12} y={y + 18} fontSize={11} fontWeight={700} fill={st.color}>
                      {`${i + 1}. ${st.title}`}
                    </text>
                    <text x={x + 196} y={y + 18} textAnchor="end" fontSize={9.5} fill={TPAL.muted}>
                      {st.era}
                    </text>

                    {/* Suelo / raíl */}
                    <line x1={x + 14} x2={x + 194} y1={y + 74} y2={y + 74} stroke={i >= 2 ? TPAL.steelStroke : TPAL.woodStroke} strokeWidth={i >= 2 ? 2.4 : 1.5} />

                    {/* Dibujo técnico por hito */}
                    {st.id === "wheel" && (
                      <g>
                        <circle cx={x + 104} cy={y + 52} r={21} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.6} />
                        <line x1={q(x + 104 - 16 * Math.cos(spinSlow))} y1={q(y + 52 - 16 * Math.sin(spinSlow))} x2={q(x + 104 + 16 * Math.cos(spinSlow))} y2={q(y + 52 + 16 * Math.sin(spinSlow))} stroke={TPAL.woodStroke} strokeWidth={1.4} />
                        <circle cx={x + 104} cy={y + 52} r={4} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1} />
                      </g>
                    )}

                    {st.id === "cart" && (
                      <g>
                        <rect x={x + 56} y={y + 34} width={96} height={22} rx={3} fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.4} />
                        <SpokedWheel cx={x + 76} cy={y + 58} r={15} angle={spinSlow} spokes={6} fill={TPAL.woodLight} stroke={TPAL.woodStroke} />
                        <SpokedWheel cx={x + 132} cy={y + 58} r={15} angle={spinSlow} spokes={6} fill={TPAL.woodLight} stroke={TPAL.woodStroke} />
                      </g>
                    )}

                    {st.id === "steam" && (
                      <g>
                        {/* Humo animado */}
                        {[0, 1, 2].map((p) => {
                          const age = (t * 0.8 + p * 0.33) % 1;
                          return (
                            <circle
                              key={p}
                              cx={q(x + 150 - age * 36)}
                              cy={q(y + 28 - age * 14)}
                              r={q(3 + age * 4.5)}
                              fill={TPAL.steelMid}
                              opacity={q(0.75 * (1 - age))}
                            />
                          );
                        })}
                        <rect x={x + 144} y={y + 26} width={10} height={14} fill={TPAL.steelStroke} />
                        <rect x={x + 58} y={y + 30} width={34} height={28} rx={2} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
                        <rect x={x + 92} y={y + 38} width={68} height={20} rx={3} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.3} />
                        <SpokedWheel cx={x + 84} cy={y + 62} r={11} angle={spinFast} spokes={6} fill={TPAL.steelLight} stroke={TPAL.ink} />
                        <SpokedWheel cx={x + 114} cy={y + 62} r={11} angle={spinFast} spokes={6} fill={TPAL.steelLight} stroke={TPAL.ink} />
                        <SpokedWheel cx={x + 146} cy={y + 62} r={11} angle={spinFast} spokes={6} fill={TPAL.steelLight} stroke={TPAL.ink} />
                        {/* Biela acoplada en movimiento */}
                        <line
                          x1={q(x + 84 + rodX - 18)}
                          y1={q(y + 62 + rodY)}
                          x2={q(x + 146 + rodX - 18)}
                          y2={q(y + 62 + rodY)}
                          stroke={TPAL.warn}
                          strokeWidth={2.2}
                          strokeLinecap="round"
                        />
                      </g>
                    )}

                    {st.id === "hsr" && (
                      <g>
                        {/* Líneas de flujo aerodinámico */}
                        {[0, 1].map((l) => {
                          const offset = ((t * 95 + l * 40) % 70);
                          return (
                            <line
                              key={l}
                              x1={q(x + 165 - offset)}
                              x2={q(x + 185 - offset)}
                              y1={y + 36 + l * 10}
                              y2={y + 36 + l * 10}
                              stroke={TPAL.blueprint}
                              strokeWidth={1.2}
                              strokeOpacity={0.55}
                            />
                          );
                        })}
                        {/* Pantógrafo */}
                        <path d={`M${x + 74},${y + 42} L${x + 82},${y + 31} L${x + 92},${y + 42}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={1.4} />
                        <line x1={x + 76} x2={x + 88} y1={y + 31} y2={y + 31} stroke={TPAL.steelStroke} strokeWidth={1.8} />
                        {/* Nariz aerodinámica */}
                        <path
                          d={`M${x + 42},${y + 64} L${x + 42},${y + 44} Q${x + 42},${y + 42} ${x + 48},${y + 42} L${x + 132},${y + 42} Q${x + 164},${y + 44} ${x + 174},${y + 64} Z`}
                          fill={`url(#${svgId}-blueprint)`}
                          stroke={TPAL.blueprintDark}
                          strokeWidth={1.5}
                        />
                        <path d={`M${x + 134},${y + 45} L${x + 158},${y + 52} L${x + 134},${y + 53} Z`} fill={TPAL.ink} opacity={0.8} />
                        {[58, 76, 94, 112].map((wx) => (
                          <rect key={wx} x={x + wx} y={y + 47} width={12} height={7} rx={1.5} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={0.9} />
                        ))}
                        <circle cx={x + 62} cy={y + 68} r={5.5} fill={TPAL.steelStroke} />
                        <circle cx={x + 142} cy={y + 68} r={5.5} fill={TPAL.steelStroke} />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Ficha de telemetría inferior */}
              <rect x={24} y={248} width={432} height={52} rx={8} fill="#ffffff" stroke={activeStage.color} strokeWidth={1.3} />
              <Badge x={36} y={266} text={activeStage.title} tone="blue" anchor="start" />
              <text x={444} y={270} textAnchor="end" fontSize={10.5} fill={TPAL.muted}>
                {`Hereda: ${activeStage.inherits}`}
              </text>
              <text x={36} y={291} fontSize={11} fontWeight={600} fill={TPAL.ink}>
                {`Innovación clave: ${activeStage.innovates}`}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const visibleEras = beat + 1;
  const clampedEra = Math.min(eraIdx, visibleEras - 1);
  const currentEra = ERAS[clampedEra]!;
  const pulse = (t * 0.9) % 1;

  return (
    <>
      <PageHeading eyebrow="Explicar; cambios que transformaron la vida">Tres grandes saltos</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Neolítico: la agricultura y la ganadería permiten producir alimentos y vivir en poblados fijos.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Revolución Industrial (siglos XVIII y XIX): las máquinas de vapor liberan de la fuerza muscular y multiplican la producción.</p>
          </Reveal>
          <Reveal at={2} beat={beat}>
            <p>Era digital: microchips e internet hacen que la información y el cálculo viajen al instante por todo el mundo.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva histórica de tres grandes saltos tecnológicos">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Capacidad técnica · pulsa una etapa" />

            {/* Ejes y curva de capacidad */}
            <line x1={38} x2={446} y1={240} y2={240} stroke={TPAL.steelStroke} strokeWidth={1.5} />
            <line x1={38} x2={38} y1={44} y2={240} stroke={TPAL.steelStroke} strokeWidth={1.5} />
            <text x={446} y={253} textAnchor="end" fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
              tiempo →
            </text>

            <path
              d="M44,218 C120,214 172,190 240,146 C308,104 344,92 436,76"
              fill="none"
              stroke={TPAL.blueprint}
              strokeWidth={2}
              strokeDasharray="5 3"
              strokeOpacity={0.45}
            />

            {ERAS.filter((_, i) => i < visibleEras).map((era, i) => {
              const isSel = clampedEra === i;
              return (
                <g
                  key={era.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${era.title}: ${era.sub}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEraIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setEraIdx(i);
                    }
                  }}
                >
                  <circle cx={era.x} cy={era.y} r={6.5} fill={era.color} stroke="#ffffff" strokeWidth={1.5} />
                  <rect
                    x={era.x - 58}
                    y={era.y - 72}
                    width={116}
                    height={58}
                    rx={8}
                    fill="#ffffff"
                    stroke={isSel ? era.color : TPAL.panelBorder}
                    strokeWidth={isSel ? 1.9 : 1}
                  />
                  <text x={era.x} y={era.y - 54} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={era.color}>
                    {era.title}
                  </text>

                  {/* Miniatura técnica de cada era */}
                  {era.id === "neo" && (
                    <g>
                      <polygon points={`${era.x - 16},${era.y - 26} ${era.x},${era.y - 42} ${era.x + 16},${era.y - 26}`} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.2} />
                      <rect x={era.x - 12} y={era.y - 26} width={24} height={8} fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={1} />
                    </g>
                  )}
                  {era.id === "ind" && (
                    <g>
                      <SpokedWheel cx={era.x} cy={era.y - 31} r={12} angle={t * 2.2} spokes={6} fill={TPAL.steelLight} stroke={TPAL.warn} />
                    </g>
                  )}
                  {era.id === "dig" && (
                    <g>
                      <rect x={era.x - 13} y={era.y - 42} width={26} height={20} rx={3} fill={TPAL.ink} stroke={TPAL.blueprint} strokeWidth={1.2} />
                      <line x1={era.x - 20} x2={era.x - 13} y1={era.y - 36} y2={era.y - 36} stroke={TPAL.copperMid} strokeWidth={1.4} />
                      <line x1={era.x - 20} x2={era.x - 13} y1={era.y - 28} y2={era.y - 28} stroke={TPAL.copperMid} strokeWidth={1.4} />
                      <line x1={era.x + 13} x2={era.x + 20} y1={era.y - 36} y2={era.y - 36} stroke={TPAL.copperMid} strokeWidth={1.4} />
                      <line x1={era.x + 13} x2={era.x + 20} y1={era.y - 28} y2={era.y - 28} stroke={TPAL.copperMid} strokeWidth={1.4} />
                      <circle cx={q(era.x - 8 + pulse * 16)} cy={era.y - 32} r={2.4} fill="#38bdf8" />
                    </g>
                  )}
                </g>
              );
            })}

            {/* Panel de lectura de la era seleccionada */}
            <rect x={24} y={260} width={432} height={42} rx={8} fill="#ffffff" stroke={currentEra.color} strokeWidth={1.3} />
            <text x={36} y={278} fontSize={11} fontWeight={700} fill={currentEra.color}>
              {`${currentEra.title} · ${currentEra.sub}`}
            </text>
            <text x={444} y={278} textAnchor="end" fontSize={10.5} fill={TPAL.muted}>
              {`Energía: ${currentEra.energy}`}
            </text>
            <text x={36} y={295} fontSize={10.5} fill={TPAL.ink}>
              {`Impacto social: ${currentEra.effect}`}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
