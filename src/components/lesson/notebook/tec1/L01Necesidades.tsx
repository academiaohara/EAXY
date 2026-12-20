"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { curvedArrow } from "../kit";
import { useTween } from "../tween";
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

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 1. ¿Qué es la tecnología? Necesidades humanas.
 *  Lección de explicación con laboratorio explorable de ensayos y comparador (sin pregunta de memoria). */

const NEEDS = [
  {
    id: "coat",
    name: "Chubasquero",
    need: "protegerse",
    detail: "Necesidad básica: mantener el cuerpo seco y a salvo del frío.",
  },
  {
    id: "phone",
    name: "Teléfono móvil",
    need: "comunicarse",
    detail: "Necesidad social: hablar, pedir ayuda o coordinarse a distancia.",
  },
  {
    id: "bike",
    name: "Bicicleta",
    need: "desplazarse",
    detail: "Necesidad práctica: moverse rápido consumiendo poca energía.",
  },
  {
    id: "fridge",
    name: "Nevera",
    need: "alimentarse",
    detail: "Necesidad vital: conservar alimentos frescos sin desperdicio.",
  },
] as const;

function ObjectIcon({ kind, x, y, color }: { kind: string; x: number; y: number; color: string }) {
  if (kind === "coat") {
    return (
      <g>
        <path
          d={`M${x - 10},${y - 8} L${x - 4},${y - 11} L${x + 4},${y - 11} L${x + 10},${y - 8} L${x + 13},${y + 2} L${x + 8},${y + 3} L${x + 7},${y + 11} L${x - 7},${y + 11} L${x - 8},${y + 3} L${x - 13},${y + 2} Z`}
          fill={TPAL.blueprintSoft}
          stroke={color}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <line x1={x} x2={x} y1={y - 10} y2={y + 11} stroke={color} strokeWidth={1} />
      </g>
    );
  }
  if (kind === "phone") {
    return (
      <g>
        <rect x={x - 7} y={y - 11} width={14} height={22} rx={2.5} fill={TPAL.steelLight} stroke={color} strokeWidth={1.3} />
        <rect x={x - 5} y={y - 8} width={10} height={14} rx={1} fill={TPAL.blueprintSoft} stroke={color} strokeWidth={0.8} />
        <circle cx={x} cy={y + 8.5} r={1} fill={color} />
      </g>
    );
  }
  if (kind === "bike") {
    return (
      <g>
        <circle cx={x - 8} cy={y + 5} r={5.2} fill="none" stroke={color} strokeWidth={1.4} />
        <circle cx={x + 8} cy={y + 5} r={5.2} fill="none" stroke={color} strokeWidth={1.4} />
        <path d={`M${x - 8},${y + 5} L${x - 1},${y - 3} L${x + 6},${y - 3} L${x + 8},${y + 5} M${x - 1},${y - 3} L${x - 3},${y - 7} M${x + 6},${y - 3} L${x + 5},${y - 7}`} fill="none" stroke={color} strokeWidth={1.3} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - 8} y={y - 11} width={16} height={22} rx={2} fill={TPAL.steelLight} stroke={color} strokeWidth={1.3} />
      <line x1={x - 8} x2={x + 8} y1={y - 2} y2={y - 2} stroke={color} strokeWidth={1.1} />
      <line x1={x + 4} x2={x + 4} y1={y - 8} y2={y - 4} stroke={color} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={x + 4} x2={x + 4} y1={y + 1} y2={y + 7} stroke={color} strokeWidth={1.3} strokeLinecap="round" />
    </g>
  );
}

const DROP_XS = [110, 152, 196, 240, 284, 328, 370];

export default function L01Necesidades() {
  const svgId = useTecId();
  const [fabricPick, setFabricPick] = useState<"cotton" | "membrane" | null>(null);
  const [sealPick, setSealPick] = useState<boolean | null>(null);
  const [selectedNeed, setSelectedNeed] = useState<number>(0);
  const [ecoDesign, setEcoDesign] = useState(false);

  const pages: NotebookPage[] = [
    {
      title: "La tecnología resuelve problemas",
      beats: 3,
      tutor: {
        say: ["La tecnología son los conocimientos, técnicas y objetos que creamos para resolver problemas y cubrir necesidades."],
        doubts: [{ id: "objeto", label: "¿Solo son objetos?", message: "No: también es tecnología un proceso (cómo se potabiliza el agua) o un servicio (el transporte público)." }],
      },
    },
    {
      title: "Necesidades y deseos",
      beats: 2,
      tutor: {
        say: ["Una necesidad hace falta para vivir con salud y seguridad. Un deseo apetece, pero se puede prescindir de él."],
        doubts: [{ id: "nuevas", label: "¿La tecnología crea necesidades nuevas?", message: "Sí. Hace treinta años nadie necesitaba internet para estudiar; hoy es casi imprescindible." }],
      },
    },
    {
      title: "Ventajas e inconvenientes",
      beats: 2,
      tutor: {
        say: ["Ninguna tecnología es buena o mala por sí misma: depende de cómo se diseña y para qué se usa."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "El coche da libertad para moverse, pero consume petróleo, contamina y ocupa espacio en las ciudades." }],
      },
    },
  ];

  const resetAll = () => {
    setFabricPick(null);
    setSealPick(null);
    setSelectedNeed(0);
    setEcoDesign(false);
  };

  return (
    <Notebook lessonId="tec1-01" title="¿Qué es la tecnología? Necesidades humanas" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L01Body
          svgId={svgId}
          page={page}
          beat={beat}
          fabricPick={fabricPick}
          setFabricPick={setFabricPick}
          sealPick={sealPick}
          setSealPick={setSealPick}
          selectedNeed={selectedNeed}
          setSelectedNeed={setSelectedNeed}
          ecoDesign={ecoDesign}
          setEcoDesign={setEcoDesign}
        />
      )}
    </Notebook>
  );
}

function L01Body({
  svgId,
  page,
  beat,
  fabricPick,
  setFabricPick,
  sealPick,
  setSealPick,
  selectedNeed,
  setSelectedNeed,
  ecoDesign,
  setEcoDesign,
}: {
  svgId: string;
  page: number;
  beat: number;
  fabricPick: "cotton" | "membrane" | null;
  setFabricPick: (v: "cotton" | "membrane" | null) => void;
  sealPick: boolean | null;
  setSealPick: (v: boolean | null) => void;
  selectedNeed: number;
  setSelectedNeed: (v: number) => void;
  ecoDesign: boolean;
  setEcoDesign: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const t = useLiveClock(page === 0 || page === 2, 1);

  const fabric = fabricPick ?? (beat === 0 ? "cotton" : "membrane");
  const sealed = fabric === "membrane" && (sealPick ?? beat >= 2);
  const leakThroughCloth = fabric === "cotton";
  const leakThroughSeam = fabric === "membrane" && !sealed;
  const loop = curvedArrow(366, 178, 310, 224, 250, 178, { size: 7.5, tipBack: 2 });

  const targetTilt = page === 2 ? (beat === 0 ? -12 : ecoDesign ? -8 : 0) : 0;
  const tilt = useTween(targetTilt, `${page}-${beat}-${ecoDesign}`);
  const sway = page === 2 ? Math.sin(t * 1.8) * 1.1 : 0;
  const beamDeg = q(tilt + sway);

  if (page === 0) {
    const statusText = leakThroughCloth
      ? "0 % estanco · el agua cala"
      : leakThroughSeam
        ? "filtra por la costura"
        : "100 % estanco · costura sellada";
    const statusTone = leakThroughCloth ? "warn" : leakThroughSeam ? "accent" : "ok";

    return (
      <>
        <PageHeading eyebrow="Explicar; de la necesidad a la solución">La tecnología resuelve problemas</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Todo empieza por una necesidad real: llueve y hay que ir a clase sin mojarse. Un tejido normal acaba calando.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Con conocimientos y materiales se diseña una solución: una membrana impermeable, aunque las puntadas de la costura dejan pasar gotas.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Al probarla se detecta el fallo y se mejora con cinta termosellada sobre la costura.</p>
              <Note tone="blue">Ningún invento nace perfecto: probar y mejorar forma parte del diseño.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cámara de ensayo de lluvia para probar y mejorar un tejido impermeable">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Banco de ensayo · estanqueidad" />

              {/* Ducha superior de ensayo */}
              <rect x={86} y={40} width={308} height={14} rx={5} fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
              {DROP_XS.map((dx, i) => {
                const phase = (t * 0.95 + i * 0.17) % 1;
                const dy = q(58 + phase * 76);
                const bounceX = fabric !== "cotton" && phase > 0.72 ? q(dx + (i % 2 === 0 ? -12 : 12) * (phase - 0.72) * 3) : dx;
                const bounceY = fabric !== "cotton" && phase > 0.72 ? q(134 - Math.sin((phase - 0.72) * Math.PI * 3.5) * 14) : dy;
                return (
                  <path
                    key={dx}
                    d={`M${bounceX},${bounceY - 6} Q${bounceX + 3.5},${bounceY} ${bounceX},${bounceY + 4} Q${bounceX - 3.5},${bounceY} ${bounceX},${bounceY - 6} Z`}
                    fill={TPAL.water}
                    opacity={0.85}
                  />
                );
              })}

              {/* Probeta de tejido en sección 2.5D */}
              <IsoBlock
                x={82}
                y={138}
                w={316}
                h={24}
                dx={8}
                dy={-5}
                frontFill={fabric === "cotton" ? "#e2e8f0" : `url(#${svgId}-blueprint)`}
                topFill={fabric === "cotton" ? "#f1f5f9" : "#bfdbfe"}
                sideFill={fabric === "cotton" ? "#cbd5e1" : "#93c5fd"}
                stroke={fabric === "cotton" ? TPAL.steelStroke : TPAL.blueprintDark}
              />

              {/* Capas técnicas si es membrana */}
              {fabric === "membrane" && (
                <g pointerEvents="none">
                  <line x1={82} x2={398} y1={146} y2={146} stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <line x1={82} x2={398} y1={154} y2={154} stroke={TPAL.blueprintDark} strokeWidth={1.2} strokeDasharray="3 2" />
                  <text x={90} y={144} fontSize={8.5} fontWeight={700} fill={TPAL.blueprintDark}>
                    MEMBRANA 3 CAPAS
                  </text>
                </g>
              )}
              {fabric === "cotton" && (
                <g pointerEvents="none">
                  {Array.from({ length: 14 }, (_, k) => (
                    <line key={k} x1={96 + k * 21} x2={96 + k * 21} y1={138} y2={162} stroke={TPAL.muted} strokeWidth={0.9} strokeDasharray="3 3" />
                  ))}
                  <text x={90} y={154} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
                    ALGODÓN POROSO
                  </text>
                </g>
              )}

              {/* Costura central y cinta termosellada */}
              {fabric === "membrane" && (
                <g pointerEvents="none">
                  <line x1={240} x2={240} y1={136} y2={164} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="3 2" />
                  {sealed && (
                    <rect x={218} y={133} width={44} height={7} rx={2} fill={TPAL.ok} stroke="#ffffff" strokeWidth={1} />
                  )}
                </g>
              )}

              {/* Gotas filtradas por debajo */}
              {leakThroughCloth &&
                [130, 185, 240, 295, 350].map((lx, i) => {
                  const ly = q(172 + ((t * 1.1 + i * 0.21) % 1) * 58);
                  return (
                    <circle key={lx} cx={lx} cy={ly} r={3.5} fill={TPAL.water} opacity={0.85} />
                  );
                })}
              {leakThroughSeam && (
                <g pointerEvents="none">
                  {[0, 0.5].map((off) => {
                    const ly = q(170 + ((t * 1.15 + off) % 1) * 60);
                    return <circle key={off} cx={240} cy={ly} r={4} fill={TPAL.warn} opacity={0.9} />;
                  })}
                  <text x={252} y={194} fontSize={10} fontWeight={600} fill={TPAL.warn}>
                    gota por puntada
                  </text>
                </g>
              )}

              {/* Bucle iterativo de mejora */}
              {(sealed || beat >= 2) && loop.arc && (
                <g pointerEvents="none">
                  <path d={loop.arc} fill="none" stroke={TPAL.ok} strokeWidth={1.8} strokeDasharray="4 3" />
                  <path d={loop.head} fill={TPAL.ok} />
                  <text x={310} y={214} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
                    probar y mejorar
                  </text>
                </g>
              )}

              {/* Cubeta / sensor inferior y telemetría */}
              <rect x={100} y={232} width={280} height={14} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1} />
              <rect
                x={102}
                y={234}
                width={leakThroughCloth ? 276 : leakThroughSeam ? 74 : 0}
                height={10}
                rx={3}
                fill={leakThroughCloth ? TPAL.water : TPAL.warn}
                fillOpacity={0.55}
              />
              <Badge x={456} y={47} text={statusText} tone={statusTone} anchor="end" />

              {/* Controles interactivos integrados */}
              <ToggleChip
                x={24}
                y={272}
                w={150}
                label={fabric === "cotton" ? "Tejido: Algodón" : "Tejido: Membrana"}
                active={fabric === "membrane"}
                color={TPAL.blueprint}
                ariaLabel={`Cambiar tejido (actual: ${fabric === "cotton" ? "algodón" : "membrana"})`}
                onClick={() => setFabricPick(fabric === "cotton" ? "membrane" : "cotton")}
              />
              <ToggleChip
                x={186}
                y={272}
                w={146}
                label={sealed ? "Costura sellada" : "Sellar costura"}
                active={sealed}
                color={TPAL.ok}
                ariaLabel="Activar o quitar cinta termosellada en la costura"
                onClick={() => {
                  setFabricPick("membrane");
                  setSealPick(!sealed);
                }}
              />
              <Badge x={456} y={284} text="Pulsa para ensayar" tone="neutral" anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const active = NEEDS[selectedNeed]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; lo que hace falta y lo que apetece">Necesidades y deseos</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Comer, beber, abrigarse, tener un techo o comunicarse son necesidades. Cada objeto cotidiano responde a una necesidad real.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Cambiar al último modelo de móvil por capricho es un deseo: el móvil cubre comunicarse; el modelo nuevo no añade otra necesidad.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Objetos cotidianos conectados con la necesidad que cubren">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Matriz necesidad vs. deseo · pulsa un objeto" />

              {NEEDS.map((o, i) => {
                const y = 62 + i * 50;
                const isSel = selectedNeed === i;
                const col = isSel ? TPAL.blueprint : TPAL.muted;
                return (
                  <g
                    key={o.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${o.name}: cubre ${o.need}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedNeed(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedNeed(i);
                      }
                    }}
                  >
                    <path
                      d={`M184,${y} C230,${y} 252,${y} 298,${y}`}
                      fill="none"
                      stroke={isSel ? TPAL.blueprint : TPAL.panelBorder}
                      strokeWidth={isSel ? 2.4 : 1.4}
                    />
                    <circle cx={298} cy={y} r={3.2} fill={isSel ? TPAL.blueprint : TPAL.panelBorder} />

                    <rect
                      x={22}
                      y={y - 19}
                      width={162}
                      height={38}
                      rx={8}
                      fill={isSel ? TPAL.blueprintSoft : "#ffffff"}
                      stroke={isSel ? TPAL.blueprint : TPAL.panelBorder}
                      strokeWidth={isSel ? 1.6 : 1}
                    />
                    <ObjectIcon kind={o.id} x={44} y={y} color={col} />
                    <text x={66} y={y + 4} fontSize={12} fontWeight={isSel ? 700 : 600} fill={TPAL.ink}>
                      {o.name}
                    </text>

                    <rect
                      x={302}
                      y={y - 17}
                      width={154}
                      height={34}
                      rx={8}
                      fill={isSel ? TPAL.okSoft : "#ffffff"}
                      stroke={isSel ? TPAL.ok : TPAL.panelBorder}
                      strokeWidth={isSel ? 1.5 : 1}
                    />
                    <text x={379} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={isSel ? TPAL.ok : TPAL.ink}>
                      {o.need}
                    </text>
                  </g>
                );
              })}

              {beat >= 1 && (
                <g pointerEvents="none">
                  <path d="M184,262 C250,262 270,130 302,118" fill="none" stroke={TPAL.warn} strokeWidth={2} strokeDasharray="5 3" />
                  <rect x={22} y={244} width={162} height={34} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
                  <text x={103} y={265} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
                    Último modelo (deseo)
                  </text>
                  <Badge x={379} y={261} text="+0 necesidades nuevas" tone="warn" w={154} />
                </g>
              )}

              <rect x={22} y={286} width={434} height={20} rx={5} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={0.9} />
              <text x={32} y={299.5} fontSize={10.5} fill={TPAL.ink}>
                {active.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading eyebrow="Explicar; pensar en los efectos">Ventajas e inconvenientes</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>La tecnología aporta más salud (vacunas, agua potable), comodidad y trabajos menos duros y más seguros.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>También consume recursos, genera residuos y no llega a todo el mundo por igual. Diseñar bien busca reducir esos impactos.</p>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza técnica de precisión con beneficios e impactos de la tecnología">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Balance de impacto tecnológico" />

            {/* Pedestal de acero y latón */}
            <IsoBlock
              x={184}
              y={252}
              w={112}
              h={16}
              dx={6}
              dy={-4}
              frontFill={`url(#${svgId}-steel)`}
              topFill={TPAL.steelLight}
              sideFill={TPAL.steelDark}
              stroke={TPAL.steelStroke}
            />
            <rect x={233} y={96} width={14} height={156} rx={3} fill={`url(#${svgId}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
            <polygon points="240,86 250,104 230,104" fill={`url(#${svgId}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.1} />

            {/* Brazo articulado */}
            <g transform={`rotate(${beamDeg} 240 100)`}>
              <rect x={96} y={95} width={288} height={10} rx={4} fill={`url(#${svgId}-steel-dark)`} stroke={TPAL.ink} strokeWidth={1.1} />
              <circle cx={240} cy={100} r={6} fill={`url(#${svgId}-copper)`} stroke={TPAL.ink} strokeWidth={1.2} />

              {/* Plato izquierdo: beneficios */}
              <line x1={114} x2={94} y1={105} y2={182} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <line x1={114} x2={134} y1={105} y2={182} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <rect x={68} y={182} width={92} height={8} rx={3} fill={`url(#${svgId}-copper)`} stroke={TPAL.copperDark} strokeWidth={1} />
              {["salud", "comodidad", "seguridad"].map((label, i) => (
                <g key={label}>
                  <IsoBlock
                    x={74}
                    y={156 - i * 24}
                    w={80}
                    h={22}
                    dx={5}
                    dy={-4}
                    frontFill={TPAL.okSoft}
                    topFill="#bbf7d0"
                    sideFill="#86efac"
                    stroke={TPAL.ok}
                  />
                  <text x={114} y={171 - i * 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
                    {label}
                  </text>
                </g>
              ))}

              {/* Plato derecho: impactos */}
              <line x1={366} x2={346} y1={105} y2={182} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <line x1={366} x2={386} y1={105} y2={182} stroke={TPAL.steelStroke} strokeWidth={1.3} />
              <rect x={320} y={182} width={92} height={8} rx={3} fill={`url(#${svgId}-copper)`} stroke={TPAL.copperDark} strokeWidth={1} />
              {beat >= 1 &&
                [
                  { label: "recursos", w: ecoDesign ? 54 : 80 },
                  { label: "residuos", w: ecoDesign ? 50 : 80 },
                  { label: "desigualdad", w: 80 },
                ].map((item, i) => (
                  <g key={item.label}>
                    <IsoBlock
                      x={366 - item.w / 2}
                      y={156 - i * 24}
                      w={item.w}
                      h={22}
                      dx={5}
                      dy={-4}
                      frontFill={TPAL.warnSoft}
                      topFill="#fed7aa"
                      sideFill="#fdba74"
                      stroke={TPAL.warn}
                    />
                    <text x={366} y={171 - i * 24} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
                      {item.label}
                    </text>
                  </g>
                ))}
            </g>

            {beat >= 1 && (
              <ToggleChip
                x={24}
                y={276}
                w={170}
                label={ecoDesign ? "Ecodiseño activo (−impacto)" : "Simular ecodiseño"}
                active={ecoDesign}
                color={TPAL.ok}
                ariaLabel="Activar o desactivar medidas de ecodiseño en la balanza"
                onClick={() => setEcoDesign((v) => !v)}
              />
            )}
            <Badge
              x={456}
              y={288}
              text={beat === 0 ? "Solo beneficios" : ecoDesign ? "Balance favorable" : "Equilibrio crítico"}
              tone={beat === 0 || ecoDesign ? "ok" : "warn"}
              anchor="end"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
