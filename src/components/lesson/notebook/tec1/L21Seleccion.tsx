"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import {
  Badge,
  CadBackdrop,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 7. Selección de materiales según su aplicación.
 *  Lección de explicación con matriz interactiva y simulador térmico de sartén (sin pregunta de memoria). */

const CRITERIA = [
  { id: "fn", label: "Función", sub: "fuerzas, calor, humedad", detail: "Define qué esfuerzos o condiciones debe resistir sin fallar.", c: TPAL.blueprint },
  { id: "prop", label: "Propiedades", sub: "peso, dureza, aislamiento", detail: "Se buscan las propiedades exactas que exige esa función.", c: TPAL.warn },
  { id: "cost", label: "Coste", sub: "precio y disponibilidad", detail: "El material elegido debe encajar en el presupuesto del proyecto.", c: TPAL.accent },
  { id: "fab", label: "Fabricación", sub: "cortar, unir, moldear", detail: "Tiene que poder trabajarse con las herramientas disponibles.", c: TPAL.water },
  { id: "env", label: "Medio ambiente", sub: "reciclable, renovable", detail: "A igual prestación, se prioriza el de menor huella ambiental.", c: TPAL.ok },
  { id: "est", label: "Estética", sub: "color, textura, acabado", detail: "Importante en objetos visibles, siempre por detrás de la seguridad.", c: TPAL.steelStroke },
] as const;

const MATERIALS = [
  { name: "Acero", scores: [3, 1, 1] },
  { name: "Aluminio", scores: [2, 3, 1] },
  { name: "Madera", scores: [1, 2, 3] },
  { name: "Plástico", scores: [1, 3, 3] },
] as const;
const PROPS = ["resistencia", "ligereza", "aislamiento"] as const;
const PROP_COLORS = [TPAL.blueprint, TPAL.warn, TPAL.ok] as const;

export default function L21Seleccion() {
  const svgId = useTecId();
  const [critIdx, setCritIdx] = useState(0);
  const [handleType, setHandleType] = useState<"bakelite" | "steel">("bakelite");

  const pages: NotebookPage[] = [
    {
      title: "Elegir bien el material",
      beats: 2,
      tutor: {
        say: ["Elegir un material es decidir qué propiedades importan más en el objeto y buscar el que mejor las combine."],
        doubts: [{ id: "precio", label: "¿No basta con el más barato?", message: "Si falla en su función, sale caro: un casco barato que no protege no sirve." }],
      },
    },
    {
      title: "Ninguno es el mejor en todo",
      beats: 2,
      tutor: {
        say: ["Cada material destaca en algo y flojea en otra cosa: por eso se combinan."],
        doubts: [{ id: "sarten", label: "¿Por qué la sartén tiene dos materiales?", message: "El cuerpo de metal reparte el calor y el mango de madera o plástico lo aísla para que se pueda coger." }],
      },
    },
  ];

  const resetAll = () => {
    setCritIdx(0);
    setHandleType("bakelite");
  };

  return (
    <Notebook lessonId="tec1-21" title="Selección de materiales según su aplicación" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L21Body
          svgId={svgId}
          page={page}
          beat={beat}
          critIdx={critIdx}
          setCritIdx={setCritIdx}
          handleType={handleType}
          setHandleType={setHandleType}
        />
      )}
    </Notebook>
  );
}

function L21Body({
  svgId,
  page,
  beat,
  critIdx,
  setCritIdx,
  handleType,
  setHandleType,
}: {
  svgId: string;
  page: number;
  beat: number;
  critIdx: number;
  setCritIdx: (v: number) => void;
  handleType: "bakelite" | "steel";
  setHandleType: (v: "bakelite" | "steel") => void;
}) {
  const clock = useLiveClock(page === 1 && beat >= 1, 1);

  if (page === 0) {
    const active = CRITERIA[critIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; seis criterios">Elegir bien el material</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero, la función: qué fuerzas, golpes, calor o humedad soportará la pieza. De ahí salen las propiedades necesarias.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Después se equilibran coste, facilidad de fabricación en taller, impacto ambiental y acabado estético.</p>
              <Note tone="blue">A igual función, elige siempre el material más sostenible y reciclable.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis criterios de ingeniería para seleccionar materiales">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Criterios de selección · pulsa uno" />

              {CRITERIA.map((c, i) => {
                const enabled = i < 2 || beat >= 1;
                const isSel = critIdx === i;
                const col = i % 2;
                const row = Math.floor(i / 2);
                const x = 24 + col * 224;
                const y = 46 + row * 66;
                return (
                  <g
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${c.label}: ${c.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCritIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setCritIdx(i);
                      }
                    }}
                  >
                    <rect x={x} y={y} width={208} height={54} rx={8} fill="#ffffff" stroke={isSel ? c.c : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                    <circle cx={x + 20} cy={y + 27} r={10} fill={c.c} />
                    <text x={x + 20} y={y + 30.5} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
                      {i + 1}
                    </text>
                    <text x={x + 38} y={y + 24} fontSize={12} fontWeight={700} fill={c.c}>
                      {c.label}
                    </text>
                    <text x={x + 38} y={y + 40} fontSize={9.5} fill={TPAL.muted}>
                      {c.sub}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={252} width={432} height={44} rx={7} fill="#ffffff" stroke={active.c} strokeWidth={1.3} />
              <text x={36} y={270} fontSize={11} fontWeight={700} fill={active.c}>
                {`${active.label} · ${active.sub}`}
              </text>
              <text x={36} y={286} fontSize={10} fill={TPAL.ink}>
                {active.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  const isSteelHandle = handleType === "steel";
  const heatPulse = q((clock * 38) % 90);

  return (
    <>
      <PageHeading eyebrow="Explicar; comparar antes de elegir">Ninguno es el mejor en todo</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>El acero es muy resistente, pero pesado. El aluminio es ligero. Madera y plástico destacan como aislantes térmicos.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Por eso muchos objetos combinan materiales: en una sartén, cuerpo metálico conductor y mango termoestable aislante.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparativa de materiales y simulador térmico de una sartén">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Comparativa técnica · combina materiales" />

            {/* Leyenda */}
            {PROPS.map((p, j) => (
              <g key={p} pointerEvents="none">
                <rect x={122 + j * 114} y={40} width={10} height={10} rx={2} fill={PROP_COLORS[j]} />
                <text x={136 + j * 114} y={49} fontSize={10.5} fontWeight={600} fill={TPAL.ink}>
                  {p}
                </text>
              </g>
            ))}

            {/* Barras comparativas */}
            {MATERIALS.map((m, i) => {
              const y = 66 + i * 32;
              return (
                <g key={m.name} pointerEvents="none">
                  <text x={112} y={y + 16} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                    {m.name}
                  </text>
                  {m.scores.map((sc, j) => (
                    <rect key={j} x={122} y={y + j * 8} width={sc * 92} height={6} rx={2} fill={PROP_COLORS[j]} fillOpacity={0.85} />
                  ))}
                </g>
              );
            })}

            {/* Simulador térmico de sartén */}
            {beat >= 1 && (
              <g>
                <rect x={24} y={196} width={432} height={66} rx={8} fill="#ffffff" stroke={isSteelHandle ? TPAL.warn : TPAL.ok} strokeWidth={1.3} />
                {/* Llama bajo el cuerpo */}
                <path d="M72,248 q8,-12 16,0 t16,0 t16,0" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
                {/* Cuerpo metálico */}
                <IsoBlock
                  x={58}
                  y={222}
                  w={82}
                  h={16}
                  dx={6}
                  dy={-4}
                  frontFill={`url(#${svgId}-steel-dark)`}
                  topFill={TPAL.steelMid}
                  sideFill={TPAL.steelStroke}
                  stroke={TPAL.ink}
                />
                {/* Mango configurable */}
                <rect
                  x={146}
                  y={224}
                  width={106}
                  height={10}
                  rx={4}
                  fill={isSteelHandle ? `url(#${svgId}-warn-bar)` : TPAL.ink}
                  stroke={isSteelHandle ? TPAL.warn : TPAL.ink}
                  strokeWidth={1.2}
                />
                {isSteelHandle && (
                  <circle cx={q(148 + heatPulse)} cy={229} r={3.5} fill="#fef08a" pointerEvents="none" />
                )}
                <Badge
                  x={354}
                  y={229}
                  text={isSteelHandle ? "Mango acero: ¡quema (220 °C)!" : "Mango baquelita: aislante (35 °C)"}
                  tone={isSteelHandle ? "warn" : "ok"}
                  w={186}
                />

                <ToggleChip
                  x={24}
                  y={274}
                  w={196}
                  label="Mango aislante (baquelita)"
                  active={!isSteelHandle}
                  color={TPAL.ok}
                  onClick={() => setHandleType("bakelite")}
                />
                <ToggleChip
                  x={232}
                  y={274}
                  w={196}
                  label="Mango conductor (acero)"
                  active={isSteelHandle}
                  color={TPAL.warn}
                  onClick={() => setHandleType("steel")}
                />
              </g>
            )}
          </svg>
        </div>
      </div>
    </>
  );
}
