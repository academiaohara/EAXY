"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { curvedArrow } from "../kit";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  DimLine,
  ForceArrow,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 3. Ciencia, técnica, tecnología e ingeniería.
 *  Lección de explicación con simulador estructural de arco de sillería y laboratorio de realimentación. */

const PAIRS = [
  {
    id: "optics",
    label: "Óptica ↔ Telescopio",
    science: "Óptica",
    scienceSub: "leyes de refracción",
    tech: "Telescopio",
    techSub: "observar lunas y galaxias",
    topFlow: "leyes de lentes y luz",
    bottomFlow: "nuevos descubrimientos",
  },
  {
    id: "elec",
    label: "Electricidad ↔ Multímetro",
    science: "Electromagnetismo",
    scienceSub: "ley de Ohm e inducción",
    tech: "Multímetro",
    techSub: "medir tensión y corriente",
    topFlow: "relación V = I · R",
    bottomFlow: "medidas de precisión",
  },
  {
    id: "semi",
    label: "Física ↔ Microchip",
    science: "Estado sólido",
    scienceSub: "bandas del silicio",
    tech: "Microprocesador",
    techSub: "cálculo científico masivo",
    topFlow: "física de semiconductores",
    bottomFlow: "simulación de moléculas",
  },
] as const;

const ARCH_CX = 240;
const ARCH_CY = 212;
const R_IN = 72;
const R_OUT = 104;
const VOUS_COUNT = 7;

function archPoint(deg: number, r: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [q(ARCH_CX + r * Math.cos(rad)), q(ARCH_CY - r * Math.sin(rad))];
}

function quadPoint(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, u: number): [number, number] {
  const m = 1 - u;
  return [q(m * m * x0 + 2 * m * u * cx + u * u * x1), q(m * m * y0 + 2 * m * u * cy + u * u * y1)];
}

export default function L03Ciencia() {
  const svgId = useTecId();
  const [loadLevel, setLoadLevel] = useState<0 | 1 | 2>(1);
  const [keystoneOut, setKeystoneOut] = useState(false);
  const [pairIdx, setPairIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "El ejemplo del puente",
      beats: 4,
      tutor: {
        say: ["Cuatro palabras que se confunden. En un puente de arco se ve qué aporta cada una."],
        doubts: [{ id: "romanos", label: "¿Los romanos sabían la ciencia del arco?", message: "No con las leyes de hoy. Dominaban la técnica por ensayo y error: la técnica puede ir por delante de la explicación científica." }],
      },
    },
    {
      title: "Ciencia y tecnología se alimentan",
      beats: 2,
      tutor: {
        say: ["La ciencia busca conocer; la tecnología busca resolver. Cada una empuja a la otra."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "La óptica permitió fabricar telescopios, y los telescopios permitieron descubrir las lunas de Júpiter." }],
      },
    },
  ];

  const resetAll = () => {
    setLoadLevel(1);
    setKeystoneOut(false);
    setPairIdx(0);
  };

  return (
    <Notebook lessonId="tec1-03" title="Ciencia, técnica, tecnología e ingeniería" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L03Body
          svgId={svgId}
          page={page}
          beat={beat}
          loadLevel={loadLevel}
          setLoadLevel={setLoadLevel}
          keystoneOut={keystoneOut}
          setKeystoneOut={setKeystoneOut}
          pairIdx={pairIdx}
          setPairIdx={setPairIdx}
        />
      )}
    </Notebook>
  );
}

function L03Body({
  svgId,
  page,
  beat,
  loadLevel,
  setLoadLevel,
  keystoneOut,
  setKeystoneOut,
  pairIdx,
  setPairIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  loadLevel: 0 | 1 | 2;
  setLoadLevel: (v: 0 | 1 | 2) => void;
  keystoneOut: boolean;
  setKeystoneOut: (v: boolean | ((p: boolean) => boolean)) => void;
  pairIdx: number;
  setPairIdx: (v: number) => void;
}) {
  const t = useLiveClock(true, 1);
  const collapse = useTween(keystoneOut ? 1 : 0, `${page}-${keystoneOut}`);

  if (page === 0) {
    const loads = [10, 30, 50] as const;
    const loadKN = loads[loadLevel];
    const thrustKN = Math.round(loadKN * 1.4);
    const arrowW = 1.8 + loadLevel * 0.8;
    const waveShift = (t * 24) % 48;

    return (
      <>
        <PageHeading eyebrow="Explicar; cuatro conceptos en un proyecto">El ejemplo del puente</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Ciencia: explica por qué aguanta el arco. Cada dovela empuja a la siguiente a compresión hasta los estribos.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Técnica: el oficio de tallar las piedras en cuña y encajarlas sobre una cimbra de madera hasta cerrar con la clave.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Tecnología: aplica ciencia y técnica para resolver una necesidad real: cruzar el río con seguridad.</p>
            </Reveal>
            <Reveal at={3} beat={beat}>
              <p>Ingeniería: calcula las luces, dimensiona los estribos y dirige la obra.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente de arco de piedra interactivo con dovelas, clave y fuerzas de compresión">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Análisis estructural · puente de arco" />

              {/* Río animado en la base */}
              <rect x={24} y={214} width={432} height={46} rx={6} fill={`url(#${svgId}-water)`} />
              {[0, 1, 2].map((row) => (
                <path
                  key={row}
                  d={`M${q(32 - waveShift)},${226 + row * 12} Q${q(56 - waveShift)},${221 + row * 12} ${q(80 - waveShift)},${226 + row * 12} T${q(128 - waveShift)},${226 + row * 12} T${q(176 - waveShift)},${226 + row * 12} T${q(224 - waveShift)},${226 + row * 12} T${q(272 - waveShift)},${226 + row * 12} T${q(320 - waveShift)},${226 + row * 12} T${q(368 - waveShift)},${226 + row * 12} T${q(416 - waveShift)},${226 + row * 12} T${q(464 - waveShift)},${226 + row * 12}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity={0.55}
                  strokeWidth={1.3}
                />
              ))}

              {/* Estribos de sillería */}
              <rect x={44} y={136} width={96} height={110} rx={3} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.4} />
              <rect x={340} y={136} width={96} height={110} rx={3} fill={`url(#${svgId}-stone)`} stroke={TPAL.stoneStroke} strokeWidth={1.4} />
              {[164, 192, 220].map((sy) => (
                <g key={sy} pointerEvents="none">
                  <line x1={44} x2={140} y1={sy} y2={sy} stroke={TPAL.stoneStroke} strokeOpacity={0.4} strokeWidth={1} />
                  <line x1={340} x2={436} y1={sy} y2={sy} stroke={TPAL.stoneStroke} strokeOpacity={0.4} strokeWidth={1} />
                </g>
              ))}

              {/* Cimbra de madera punteada (Técnica, beat >= 1) */}
              {beat >= 1 && (
                <g pointerEvents="none" opacity={0.75}>
                  <path
                    d={`M${archPoint(162, R_IN - 4)[0]},${archPoint(162, R_IN - 4)[1]} A${R_IN - 4},${R_IN - 4} 0 0 1 ${archPoint(18, R_IN - 4)[0]},${archPoint(18, R_IN - 4)[1]}`}
                    fill="none"
                    stroke={TPAL.woodStroke}
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                  />
                  <line x1={174} x2={306} y1={194} y2={194} stroke={TPAL.woodStroke} strokeWidth={1.2} strokeDasharray="4 3" />
                  <line x1={240} x2={240} y1={144} y2={194} stroke={TPAL.woodStroke} strokeWidth={1.2} strokeDasharray="4 3" />
                </g>
              )}

              {/* 7 dovelas de piedra en cuña */}
              {Array.from({ length: VOUS_COUNT }, (_, idx) => {
                const aStart = 162 - idx * (144 / VOUS_COUNT);
                const aEnd = 162 - (idx + 1) * (144 / VOUS_COUNT);
                const isKeystone = idx === 3;
                const dropY = isKeystone ? q(collapse * 22) : idx === 2 || idx === 4 ? q(collapse * 9) : 0;
                const tiltDeg = idx === 2 ? q(collapse * 8) : idx === 4 ? q(-collapse * 8) : 0;
                const [x1, y1] = archPoint(aStart, R_IN);
                const [x2, y2] = archPoint(aStart, R_OUT);
                const [x3, y3] = archPoint(aEnd, R_OUT);
                const [x4, y4] = archPoint(aEnd, R_IN);
                const [cx, cy] = archPoint((aStart + aEnd) / 2, (R_IN + R_OUT) / 2);

                return (
                  <g
                    key={idx}
                    transform={`translate(0 ${dropY}) rotate(${tiltDeg} ${cx} ${cy})`}
                    opacity={isKeystone && keystoneOut ? q(1 - collapse * 0.45) : 1}
                  >
                    <polygon
                      points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
                      fill={isKeystone ? TPAL.copperLight : `url(#${svgId}-stone)`}
                      stroke={isKeystone ? TPAL.copperDark : TPAL.stoneStroke}
                      strokeWidth={isKeystone ? 1.8 : 1.3}
                      strokeLinejoin="round"
                    />
                    {beat >= 1 && (
                      <circle cx={cx} cy={cy} r={1.8} fill={TPAL.stoneStroke} opacity={0.45} />
                    )}
                  </g>
                );
              })}

              {/* Calzada superior (Tecnología, beat >= 2) */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={44} y={98} width={392} height={11} rx={2} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.1} />
                  <line x1={44} x2={436} y1={94} y2={94} stroke={TPAL.steelStroke} strokeWidth={1.4} strokeDasharray="10 6" />
                  {/* Carga aplicada en el centro */}
                  <ForceArrow x1={240} y1={66} x2={240} y2={96} label={`${loadKN} kN`} color={TPAL.warn} width={arrowW} />
                </g>
              )}

              {/* Flechas de compresión a lo largo del arco (Ciencia, desde beat 0) */}
              {!keystoneOut && (
                <g pointerEvents="none">
                  {[
                    [102, 134],
                    [134, 158],
                    [78, 46],
                    [46, 22],
                  ].map(([a0, a1], k) => {
                    const p0 = archPoint(a0, (R_IN + R_OUT) / 2);
                    const p1 = archPoint(a1, (R_IN + R_OUT) / 2);
                    return <ForceArrow key={k} x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} color={TPAL.blueprint} width={arrowW} />;
                  })}
                  <text x={240} y={248} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
                    {`Compresión en estribos ≈ ${thrustKN} kN`}
                  </text>
                </g>
              )}

              {/* Cotas de ingeniería (beat >= 3) */}
              {beat >= 3 && (
                <g pointerEvents="none">
                  <DimLine x1={140} y1={136} x2={340} y2={136} label="luz = 12,0 m" offset={-26} color={TPAL.blueprintDark} />
                </g>
              )}

              {/* Etiquetas limpias por fase */}
              <Badge x={34} y={48} text={keystoneOut ? "Sin clave: el arco cede" : "Arco en equilibrio"} tone={keystoneOut ? "warn" : "ok"} anchor="start" />

              {/* Controles interactivos de simulación */}
              <ToggleChip
                x={24}
                y={274}
                w={146}
                label={`Carga calzada: ${loadKN} kN`}
                active={loadLevel > 0}
                color={TPAL.warn}
                ariaLabel={`Cambiar carga sobre la calzada (actual ${loadKN} kN)`}
                onClick={() => setLoadLevel(((loadLevel + 1) % 3) as 0 | 1 | 2)}
              />
              <ToggleChip
                x={182}
                y={274}
                w={150}
                label={keystoneOut ? "Colocar piedra clave" : "Retirar piedra clave"}
                active={keystoneOut}
                color={TPAL.blueprint}
                ariaLabel="Retirar o colocar la piedra clave central del arco"
                onClick={() => setKeystoneOut((v) => !v)}
              />
              <Badge x={456} y={286} text={beat >= 3 ? "4 roles integrados" : `Paso ${beat + 1} de 4`} tone="blue" anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const pair = PAIRS[pairIdx]!;
  const top = curvedArrow(148, 114, 240, 56, 332, 114, { size: 9, tipBack: 2 });
  const bottom = curvedArrow(332, 184, 240, 242, 148, 184, { size: 9, tipBack: 2 });
  const uTop = (t * 0.45) % 1;
  const uBot = (t * 0.45 + 0.5) % 1;
  const dotTop = quadPoint(148, 114, 240, 56, 332, 114, uTop);
  const dotBot = quadPoint(332, 184, 240, 242, 148, 184, uBot);

  return (
    <>
      <PageHeading eyebrow="Explicar; conocer y resolver">Ciencia y tecnología se alimentan</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>La ciencia aporta conocimientos teóricos: entender la luz, la electricidad o el silicio permite diseñar instrumentos nuevos.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>La tecnología devuelve herramientas más precisas (telescopios, multímetros, ordenadores) con las que la ciencia descubre aún más.</p>
            <Note tone="blue">Ciencia: conocer. Tecnología: resolver.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de realimentación entre ciencia y tecnología con pulsos en movimiento">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Ciclo ciencia ↔ tecnología · cambia de ejemplo" />

            {/* Nodo Ciencia */}
            <rect x={28} y={114} width={154} height={70} rx={10} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.7} />
            <text x={105} y={136} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
              CIENCIA (CONOCER)
            </text>
            <text x={105} y={155} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
              {pair.science}
            </text>
            <text x={105} y={172} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
              {pair.scienceSub}
            </text>

            {/* Nodo Tecnología */}
            <rect x={298} y={114} width={154} height={70} rx={10} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.7} />
            <text x={375} y={136} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
              TECNOLOGÍA (RESOLVER)
            </text>
            <text x={375} y={155} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
              {pair.tech}
            </text>
            <text x={375} y={172} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
              {pair.techSub}
            </text>

            {/* Arco superior: Ciencia -> Tecnología */}
            <path d={top.arc} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} />
            <path d={top.head} fill={TPAL.blueprint} />
            <circle cx={dotTop[0]} cy={dotTop[1]} r={4.2} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.3} />
            <Badge x={240} y={62} text={pair.topFlow} tone="blue" />

            {/* Arco inferior: Tecnología -> Ciencia (beat >= 1) */}
            {beat >= 1 && (
              <g>
                <path d={bottom.arc} fill="none" stroke={TPAL.ok} strokeWidth={2.2} />
                <path d={bottom.head} fill={TPAL.ok} />
                <circle cx={dotBot[0]} cy={dotBot[1]} r={4.2} fill={TPAL.ok} stroke="#ffffff" strokeWidth={1.3} />
                <Badge x={240} y={236} text={pair.bottomFlow} tone="ok" />
              </g>
            )}

            {/* Selector de ejemplo real */}
            {PAIRS.map((p, i) => (
              <ToggleChip
                key={p.id}
                x={24 + i * 148}
                y={274}
                w={138}
                label={p.label}
                active={pairIdx === i}
                color={TPAL.blueprint}
                ariaLabel={`Ver ciclo ${p.label}`}
                onClick={() => setPairIdx(i)}
              />
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}
