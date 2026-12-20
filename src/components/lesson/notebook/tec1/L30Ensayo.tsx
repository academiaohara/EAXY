"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { curvedArrow } from "../kit";
import {
  Badge,
  CadBackdrop,
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 04 Estructuras · 7. Construcción y ensayo de pequeñas estructuras.
 *  Lección de explicación con comparador de eficiencia e inspección interactiva de fallos (sin pregunta de memoria). */

const PHASES = ["1. Diseñar", "2. Planificar", "3. Construir", "4. Ensayar", "5. Mejorar"];

const FIXES = [
  { id: "lat", fail: "Se aplasta de lado", fix: "Triangular con diagonales", note: "Añadir barras diagonales impide que los marcos rectangulares se plieguen.", c: TPAL.warn },
  { id: "sag", fail: "La viga se dobla mucho", fix: "Dar más canto vertical", note: "Colocar el perfil de canto o plegar el papel en T/U multiplica la rigidez.", c: TPAL.ok },
  { id: "joint", fail: "Se despega una unión", fix: "Reforzar con escuadra/cartela", note: "Aumentar la superficie de encolado evita que la unión rompa antes que las barras.", c: TPAL.blueprint },
] as const;

export default function L30Ensayo() {
  const svgId = useTecId();
  const [metric, setMetric] = useState<"eff" | "load">("eff");
  const [fixIdx, setFixIdx] = useState(0);

  const pages: NotebookPage[] = [
    {
      title: "Del boceto al ensayo",
      beats: 2,
      tutor: {
        say: ["En el taller las ideas se prueban con maquetas: un puente de papel, una torre de palillos."],
        doubts: [{ id: "repetir", label: "¿Por qué repetir el ensayo?", message: "Un solo ensayo puede salir mal por un detalle. Repetirlo y anotar los resultados permite comparar de verdad." }],
      },
    },
    {
      title: "Eficiencia: carga entre peso",
      beats: 2,
      tutor: {
        say: ["No gana el puente que más aguanta, sino el que más aguanta para lo que pesa."],
        doubts: [{ id: "unidades", label: "¿Qué unidades tiene?", message: "Ninguna: es gramos entre gramos. Dice cuántas veces su propio peso aguanta la estructura." }],
      },
    },
    {
      title: "Dónde falla y cómo se mejora",
      beats: 2,
      tutor: {
        say: ["El punto donde se rompe la maqueta dice qué hay que reforzar."],
        doubts: [{ id: "material", label: "¿Y si pongo más papel?", message: "Aguantará más, pero pesará más y la eficiencia puede bajar. Mejor cambiar la forma." }],
      },
    },
  ];

  const resetAll = () => {
    setMetric("eff");
    setFixIdx(0);
  };

  return (
    <Notebook lessonId="tec1-30" title="Construcción y ensayo de pequeñas estructuras" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L30Body
          svgId={svgId}
          page={page}
          beat={beat}
          metric={metric}
          setMetric={setMetric}
          fixIdx={fixIdx}
          setFixIdx={setFixIdx}
        />
      )}
    </Notebook>
  );
}

function L30Body({
  svgId,
  page,
  beat,
  metric,
  setMetric,
  fixIdx,
  setFixIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  metric: "eff" | "load";
  setMetric: (v: "eff" | "load") => void;
  fixIdx: number;
  setFixIdx: (v: number) => void;
}) {
  if (page === 0) {
    const loop = curvedArrow(262, 232, 344, 154, 262, 68, { size: 8.5, tipBack: 2 });
    return (
      <>
        <PageHeading eyebrow="Explicar; un reto de taller">Del boceto al ensayo</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Se diseña con bocetos, se planifican materiales y cortes y se construye cuidando las uniones.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Se ensaya añadiendo carga poco a poco hasta la rotura, se anota el valor y se mejora el diseño.</p>
              <Note tone="blue">Ensayo útil: carga gradual, dato anotado y prueba repetida.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de diseño, construcción, ensayo de carga y mejora">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Protocolo de ensayo en taller" />

              {PHASES.map((p, i) => {
                const y = 52 + i * 48;
                const enabled = i < 3 || beat >= 1;
                const col = i < 3 ? TPAL.blueprint : TPAL.ok;
                return (
                  <g key={p} opacity={enabled ? 1 : 0.35} pointerEvents="none">
                    <rect x={80} y={y} width={180} height={34} rx={7} fill="#ffffff" stroke={col} strokeWidth={1.5} />
                    <text x={170} y={y + 21} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={col}>
                      {p}
                    </text>
                    {i < 4 && <ForceArrow x1={170} y1={y + 34} x2={170} y2={y + 48} color={TPAL.muted} width={1.8} />}
                  </g>
                );
              })}

              {beat >= 1 && (
                <g pointerEvents="none">
                  <path d={loop.arc} fill="none" stroke={TPAL.ok} strokeWidth={2.2} strokeDasharray="5 3" />
                  <path d={loop.head} fill={TPAL.ok} />
                  <Badge x={372} y={148} text="Iterar tras el fallo" tone="ok" />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const byEff = metric === "eff";
    const hA = byEff ? 50 * 2.4 : 500 * 0.16;
    const hB = byEff ? 8 * 2.4 : 800 * 0.16;
    const baseY = 216;

    return (
      <>
        <PageHeading eyebrow="Explicar; comparar maquetas">Eficiencia: carga entre peso</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <Formula tex="\text{eficiencia} = \dfrac{\text{carga máxima}}{\text{peso de la estructura}}" />
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Un puente de 10 g que aguanta 500 g tiene eficiencia 50. Uno de 100 g que aguanta 800 g, solo 8: soporta más carga, pero aprovecha peor el material.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparador 2.5D de carga máxima frente a eficiencia estructural">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Puente A (10 g) vs Puente B (100 g)" />

              <line x1={64} x2={416} y1={baseY} y2={baseY} stroke={TPAL.steelStroke} strokeWidth={1.5} />

              {/* Puente A */}
              <IsoBlock
                x={116}
                y={q(baseY - hA)}
                w={64}
                h={q(hA)}
                dx={8}
                dy={-5}
                frontFill={byEff ? `url(#${svgId}-ok-bar)` : TPAL.blueprintSoft}
                topFill={byEff ? "#86efac" : "#dbeafe"}
                sideFill={byEff ? TPAL.ok : "#93c5fd"}
                stroke={TPAL.ink}
              />
              <text x={148} y={q(baseY - hA - 12)} textAnchor="middle" fontSize={12} fontWeight={700} fill={byEff ? TPAL.ok : TPAL.blueprint}>
                {byEff ? "eficiencia: 50" : "500 g"}
              </text>
              <text x={148} y={baseY + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                Puente A (10 g)
              </text>

              {/* Puente B */}
              <IsoBlock
                x={292}
                y={q(baseY - hB)}
                w={64}
                h={q(hB)}
                dx={8}
                dy={-5}
                frontFill={byEff ? TPAL.warnSoft : `url(#${svgId}-ok-bar)`}
                topFill={byEff ? "#fed7aa" : "#86efac"}
                sideFill={byEff ? "#fdba74" : TPAL.ok}
                stroke={TPAL.ink}
              />
              <text x={324} y={q(baseY - hB - 12)} textAnchor="middle" fontSize={12} fontWeight={700} fill={byEff ? TPAL.warn : TPAL.ok}>
                {byEff ? "eficiencia: 8" : "800 g"}
              </text>
              <text x={324} y={baseY + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                Puente B (100 g)
              </text>

              {beat >= 1 && (
                <>
                  <ToggleChip
                    x={24}
                    y={274}
                    w={196}
                    label="Comparar por eficiencia"
                    active={byEff}
                    color={TPAL.ok}
                    onClick={() => setMetric("eff")}
                  />
                  <ToggleChip
                    x={232}
                    y={274}
                    w={196}
                    label="Comparar solo carga máxima"
                    active={!byEff}
                    color={TPAL.blueprint}
                    onClick={() => setMetric("load")}
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const activeFix = FIXES[fixIdx]!;
  return (
    <>
      <PageHeading eyebrow="Explicar; leer la rotura">Dónde falla y cómo se mejora</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Si se aplasta de lado, falta triangular. Si la viga se dobla en exceso, necesita más canto vertical.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Si cede una unión antes que las barras, hay que reforzarla con una cartela o escuadra.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagnóstico interactivo de fallos en maquetas y soluciones">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Diagnóstico de roturas · pulsa un caso" />

            {FIXES.map((f, i) => {
              const enabled = i < 2 || beat >= 1;
              const isSel = fixIdx === i;
              const y = 48 + i * 64;
              return (
                <g
                  key={f.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${f.fail} → ${f.fix}`}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  opacity={enabled ? 1 : 0.35}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFixIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setFixIdx(i);
                    }
                  }}
                >
                  <rect x={24} y={y} width={432} height={50} rx={8} fill="#ffffff" stroke={isSel ? f.c : TPAL.panelBorder} strokeWidth={isSel ? 1.9 : 1} />
                  <Badge x={118} y={y + 25} text={f.fail} tone="warn" w={164} />
                  <ForceArrow x1={208} y1={y + 25} x2={248} y2={y + 25} color={f.c} width={2} />
                  <Badge x={350} y={y + 25} text={f.fix} tone={i === 1 ? "ok" : "blue"} w={184} />
                </g>
              );
            })}

            <rect x={24} y={248} width={432} height={46} rx={7} fill="#ffffff" stroke={activeFix.c} strokeWidth={1.3} />
            <text x={36} y={268} fontSize={11} fontWeight={700} fill={activeFix.c}>
              {`${activeFix.fail} → ${activeFix.fix}`}
            </text>
            <text x={36} y={284} fontSize={10} fill={TPAL.ink}>
              {activeFix.note}
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
