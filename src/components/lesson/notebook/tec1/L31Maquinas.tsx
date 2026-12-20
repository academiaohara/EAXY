"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { ChainLoop, Gear, PulleyWheel, Spin } from "./mecanismos";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 1. Máquinas, mecanismos y tipos de movimiento.
 *  Lección de explicación: no lleva reto (clasificar movimientos sería una pregunta de memoria). */

function L31Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [machineKind, setMachineKind] = useState<"simple" | "compuesta">("simple");
  const [running, setRunning] = useState(true);
  const [reverseRack, setReverseRack] = useState(false);

  const t = useLiveClock(page === 0 || (page === 1 && running) || page === 2, 1.3);

  if (page === 0) {
    const theta1 = t * 1.4;
    const theta2 = -theta1 * (12 / 16);
    const pulseX = 95 + ((t * 75) % 285);
    const pulleyAngle = t * 1.5;
    const leverTilt = Math.sin(t * 1.8) * 7;

    return (
      <>
        <PageHeading eyebrow="Explicar; energía, movimiento, trabajo">Máquinas y mecanismos</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Una bicicleta es una máquina: convierte el esfuerzo de las piernas en avance. Su mecanismo es el plato, la cadena y el piñón.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Máquina simple: un solo mecanismo, como una palanca o una polea. Compuesta: varios a la vez, como una grúa o una lavadora.</p>
              <Note tone="blue">Toca los botones del tablero para comparar una máquina simple y una compuesta en marcha.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Entrada de energía, mecanismo y trabajo de salida">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="FLUJO DE ENERGÍA EN UNA MÁQUINA" />

              {/* Tubería de flujo de energía */}
              <line x1={88} y1={110} x2={392} y2={110} stroke={TPAL.panelBorder} strokeWidth={8} strokeLinecap="round" />
              <line x1={88} y1={110} x2={392} y2={110} stroke={TPAL.blueprint} strokeWidth={2} strokeDasharray="6 6" strokeOpacity={0.5} />
              <circle cx={q(pulseX)} cy={110} r={4.5} fill={TPAL.warn} />

              {/* Bloque 1: Energía de entrada */}
              <IsoBlock x={30} y={68} w={96} h={84} dx={5} dy={-4} frontFill="#fff7ed" topFill="#ffedd5" sideFill="#fed7aa" stroke={TPAL.warn} />
              <circle cx={78} cy={98} r={16} fill={TPAL.steelLight} stroke={TPAL.warn} strokeWidth={1.4} />
              <line
                x1={78}
                y1={98}
                x2={q(78 + 13 * Math.cos(theta1))}
                y2={q(98 + 13 * Math.sin(theta1))}
                stroke={TPAL.warn}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
              <circle cx={q(78 + 13 * Math.cos(theta1))} cy={q(98 + 13 * Math.sin(theta1))} r={3} fill={TPAL.warn} />
              <text x={78} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
                energía
              </text>
              <text x={78} y={145} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                piernas, motor
              </text>

              <ForceArrow x1={134} y1={110} x2={162} y2={110} color={TPAL.warn} width={2.4} />

              {/* Bloque 2: Mecanismo */}
              <IsoBlock x={168} y={64} w={138} h={92} dx={5} dy={-4} frontFill="#eff6ff" topFill="#dbeafe" sideFill="#bfdbfe" stroke={TPAL.blueprint} />
              <Gear cx={218} cy={104} z={12} m={3} color={TPAL.blueprint} angle={theta1} />
              <Gear cx={218 + (12 + 16) * 1.5} cy={104} z={16} m={3} color={TPAL.accent} phase={Math.PI - Math.PI / 16} angle={theta2} />
              <text x={237} y={148} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
                mecanismo · transmite
              </text>

              <ForceArrow x1={314} y1={110} x2={342} y2={110} color={TPAL.ok} width={2.4} />

              {/* Bloque 3: Trabajo útil */}
              <IsoBlock x={348} y={68} w={102} h={84} dx={5} dy={-4} frontFill="#ecfdf5" topFill="#d1fae5" sideFill="#a7f3d0" stroke={TPAL.ok} />
              <IsoBlock x={378} y={q(86 - Math.sin(theta1) * 5)} w={38} h={24} dx={4} dy={-3} frontFill={`url(#${id}-wood)`} topFill={TPAL.woodLight} sideFill={TPAL.woodDark} stroke={TPAL.woodStroke} />
              <ForceArrow x1={426} y1={112} x2={426} y2={82} color={TPAL.ok} width={2} />
              <text x={399} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                trabajo
              </text>
              <text x={399} y={145} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                avanzar, subir
              </text>

              {beat >= 1 && (
                <g>
                  <ToggleChip
                    x={30}
                    y={176}
                    w={196}
                    h={24}
                    label="Simple (1 mecanismo)"
                    ariaLabel="Ver máquina simple"
                    active={machineKind === "simple"}
                    color={TPAL.blueprint}
                    onClick={() => setMachineKind("simple")}
                  />
                  <ToggleChip
                    x={244}
                    y={176}
                    w={206}
                    h={24}
                    label="Compuesta (varios a la vez)"
                    ariaLabel="Ver máquina compuesta"
                    active={machineKind === "compuesta"}
                    color={TPAL.accent}
                    onClick={() => setMachineKind("compuesta")}
                  />

                  <rect x={30} y={208} width={420} height={92} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.1} />
                  {machineKind === "simple" ? (
                    <g>
                      <g transform={`rotate(${q(leverTilt)} 135 266)`}>
                        <rect x={68} y={261} width={136} height={8} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.1} />
                        <rect x={72} y={243} width={24} height={18} rx={3} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1} />
                      </g>
                      <polygon points="135,270 123,288 147,288" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.2} />
                      <line x1={56} y1={288} x2={220} y2={288} stroke={TPAL.steelStroke} strokeWidth={1.2} />

                      <line x1={260} y1={222} x2={346} y2={222} stroke={TPAL.steelStroke} strokeWidth={3} />
                      <PulleyWheel cx={303} cy={244} r={14} angle={pulleyAngle} color={TPAL.blueprint} strap="top" />
                      <line x1={289} y1={244} x2={289} y2={278} stroke={TPAL.ink} strokeWidth={1.5} />
                      <line x1={317} y1={244} x2={317} y2={276} stroke={TPAL.ink} strokeWidth={1.5} />
                      <rect x={280} y={276} width={18} height={14} rx={2} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />

                      <Badge x={392} y={252} text="1 paso" tone="blue" w={82} />
                      <text x={392} y={278} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                        palanca o polea
                      </text>
                    </g>
                  ) : (
                    <g>
                      {/* Cadena y tren de mecanismos en máquina compuesta */}
                      <ChainLoop x1={96} y1={254} r1={22} x2={212} y2={254} r2={14} color={TPAL.ink} offset={t * 32} />
                      <Gear cx={96} cy={254} z={18} m={2.4} color={TPAL.blueprint} angle={theta1} />
                      <Gear cx={212} cy={254} z={12} m={2.4} color={TPAL.accent} angle={theta1 * 1.5} />
                      <Gear cx={212 + (12 + 16) * 1.2} cy={254} z={16} m={2.4} color={TPAL.ok} phase={Math.PI - Math.PI / 16} angle={-theta1 * 1.5 * (12 / 16)} />
                      <PulleyWheel cx={312} cy={246} r={15} angle={pulleyAngle * 1.2} color={TPAL.warn} strap="top" />
                      <line x1={297} y1={246} x2={297} y2={282} stroke={TPAL.ink} strokeWidth={1.5} />
                      <rect x={289} y={280} width={16} height={12} rx={2} fill={TPAL.woodMid} stroke={TPAL.woodStroke} />

                      <Badge x={392} y={248} text="varios pasos" tone="accent" w={92} />
                      <text x={392} y={276} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                        grúa, bici, lavadora
                      </text>
                    </g>
                  )}
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const beltSpeed = 52;
    const box1X = 54 + ((t * beltSpeed) % 150);
    const box2X = 54 + ((t * beltSpeed + 75) % 150);
    const wheelAngle = t * 2.2;
    const crankAngle = t * 2.5;
    const crankR = 16;
    const crankPinX = 112 + crankR * Math.cos(crankAngle);
    const crankPinY = 250 + crankR * Math.sin(crankAngle);
    const pistonX = 248 + Math.cos(crankAngle) * crankR;
    const goingRight = -Math.sin(crankAngle) >= 0;

    return (
      <>
        <PageHeading eyebrow="Explicar; recta, círculo, ida y vuelta">Tres tipos de movimiento</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Lineal: en línea recta y en un sentido, como una cinta transportadora.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Circular: gira alrededor de un eje, como una rueda o un ventilador.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Alternativo: recto de ida y vuelta, como la aguja de una máquina de coser o un pistón.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Movimiento lineal, circular y alternativo">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CINEMÁTICA · TRES TRAYECTORIAS" />
              <ToggleChip
                x={322}
                y={16}
                w={136}
                h={22}
                label={running ? "Pausar simulación" : "Reanudar"}
                ariaLabel="Activar o pausar la simulación de movimientos"
                active={running}
                color={TPAL.blueprint}
                onClick={() => setRunning((r) => !r)}
              />

              {/* 1. Movimiento lineal: cinta transportadora */}
              <rect x={26} y={48} width={224} height={116} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={48} y1={106} x2={224} y2={106} stroke={TPAL.steelStroke} strokeWidth={3} />
              <line x1={48} y1={122} x2={224} y2={122} stroke={TPAL.steelStroke} strokeWidth={3} />
              <PulleyWheel cx={48} cy={114} r={8} angle={t * 4} color={TPAL.blueprint} />
              <PulleyWheel cx={136} cy={114} r={8} angle={t * 4} color={TPAL.blueprint} />
              <PulleyWheel cx={224} cy={114} r={8} angle={t * 4} color={TPAL.blueprint} />
              {[box1X, box2X].map((bx, idx) => (
                <IsoBlock
                  key={idx}
                  x={q(bx)}
                  y={84}
                  w={22}
                  h={20}
                  dx={4}
                  dy={-3}
                  frontFill={`url(#${id}-wood)`}
                  topFill={TPAL.woodLight}
                  sideFill={TPAL.woodDark}
                  stroke={TPAL.woodStroke}
                />
              ))}
              <ForceArrow x1={82} y1={65} x2={192} y2={65} color={TPAL.blueprint} width={2.2} label="recta" />
              <Badge x={138} y={146} text="lineal" tone="blue" w={76} />

              {/* 2. Movimiento circular: rotor */}
              {beat >= 1 && (
                <g>
                  <rect x={264} y={48} width={192} height={116} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <circle cx={360} cy={98} r={34} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
                  <circle cx={360} cy={98} r={24} fill="none" stroke={TPAL.accent} strokeWidth={1} strokeDasharray="3 3" />
                  {[0, 1, 2].map((k) => {
                    const a = wheelAngle + (k * 2 * Math.PI) / 3;
                    return (
                      <line
                        key={k}
                        x1={360}
                        y1={98}
                        x2={q(360 + 32 * Math.cos(a))}
                        y2={q(98 + 32 * Math.sin(a))}
                        stroke={TPAL.accent}
                        strokeWidth={2.2}
                      />
                    );
                  })}
                  <circle cx={q(360 + 26 * Math.cos(wheelAngle))} cy={q(98 + 26 * Math.sin(wheelAngle))} r={4} fill={TPAL.warn} />
                  <circle cx={360} cy={98} r={5} fill={TPAL.steelLight} stroke={TPAL.accent} strokeWidth={1.6} />
                  <Spin cx={360} cy={98} r={44} cw color={TPAL.accent} />
                  <Badge x={360} y={148} text="circular" tone="accent" w={82} />
                </g>
              )}

              {/* 3. Movimiento alternativo: biela-manivela-pistón */}
              {beat >= 2 && (
                <g>
                  <rect x={26} y={176} width={430} height={124} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  {/* Cigüeñal */}
                  <circle cx={112} cy={250} r={24} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.5} />
                  <circle cx={112} cy={250} r={16} fill="none" stroke={TPAL.blueprint} strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={112} y1={250} x2={q(crankPinX)} y2={q(crankPinY)} stroke={TPAL.ink} strokeWidth={3} strokeLinecap="round" />

                  {/* Cilindro seccionado */}
                  <rect x={212} y={226} width={108} height={48} rx={4} fill="#f8fafc" stroke={TPAL.steelStroke} strokeWidth={1.6} />
                  <line x1={212} y1={226} x2={320} y2={226} stroke={TPAL.steelStroke} strokeWidth={2.8} />
                  <line x1={212} y1={274} x2={320} y2={274} stroke={TPAL.steelStroke} strokeWidth={2.8} />

                  {/* Biela */}
                  <line x1={q(crankPinX)} y1={q(crankPinY)} x2={q(pistonX)} y2={250} stroke={TPAL.ok} strokeWidth={4} strokeLinecap="round" />
                  <circle cx={q(crankPinX)} cy={q(crankPinY)} r={4} fill={TPAL.warn} stroke={TPAL.ink} strokeWidth={1.2} />

                  {/* Pistón */}
                  <IsoBlock
                    x={q(pistonX - 10)}
                    y={230}
                    w={28}
                    h={40}
                    dx={3}
                    dy={-2}
                    frontFill={`url(#${id}-steel)`}
                    topFill={TPAL.steelLight}
                    sideFill={TPAL.steelDark}
                    stroke={TPAL.ok}
                  />
                  <circle cx={q(pistonX)} cy={250} r={3.5} fill={TPAL.ok} />

                  <ForceArrow x1={232} y1={202} x2={288} y2={202} color={goingRight ? TPAL.ok : TPAL.muted} width={2.2} />
                  <ForceArrow x1={288} y1={214} x2={232} y2={214} color={!goingRight ? TPAL.ok : TPAL.muted} width={2.2} />

                  <Badge x={392} y={240} text="alternativo" tone="ok" w={98} />
                  <text x={392} y={266} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                    recto de ida y vuelta
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const dir = reverseRack ? -1 : 1;
  const rot1 = t * 1.4;
  const rot2 = -rot1 * (16 / 12);
  const pinionOsc = Math.sin(t * 1.6) * 0.9 * dir;
  const rackDx = 24 * pinionOsc;

  return (
    <>
      <PageHeading eyebrow="Explicar; mismo tipo o cambio de tipo">Transmitir o transformar</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Transmitir: el movimiento sale del mismo tipo. De un giro a otro giro, con correas, cadenas o engranajes.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Transformar: sale de otro tipo. Un piñón que gira empuja una cremallera en línea recta.</p>
            <Note tone="blue">Transmitir: giro → giro. Transformar: giro → recta.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos engranajes transmiten un giro; un piñón y una cremallera lo transforman en recta">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRANSMISIÓN VS TRANSFORMACIÓN" />

            {/* Parte superior: Transmisión giro -> giro */}
            <rect x={24} y={42} width={432} height={116} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Gear cx={118} cy={100} z={16} m={3} color={TPAL.blueprint} angle={rot1} />
            <Gear cx={118 + (16 + 12) * 1.5} cy={100} z={12} m={3} color={TPAL.accent} phase={Math.PI - Math.PI / 12} angle={rot2} />
            <Spin cx={118} cy={100} r={34} cw color={TPAL.blueprint} />
            <Spin cx={160} cy={100} r={28} cw={false} color={TPAL.accent} below />
            <Badge x={338} y={86} text="Transmitir: giro → giro" tone="blue" w={172} />
            <text x={338} y={114} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
              mismo tipo de movimiento
            </text>

            {/* Parte inferior: Transformación piñón-cremallera */}
            {beat >= 1 && (
              <g>
                <rect x={24} y={170} width={432} height={130} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                <ToggleChip
                  x={290}
                  y={180}
                  w={154}
                  h={22}
                  label={reverseRack ? "Sentido invertido" : "Invertir sentido"}
                  ariaLabel="Invertir sentido de giro del piñón"
                  active={reverseRack}
                  color={TPAL.warn}
                  onClick={() => setReverseRack((v) => !v)}
                />

                {/* Piñón */}
                <Gear cx={155} cy={218} z={12} m={3.2} color={TPAL.warn} phase={Math.PI / 2} angle={pinionOsc} />
                <Spin cx={155} cy={218} r={29} cw={Math.cos(t * 1.6) * dir >= 0} color={TPAL.warn} />

                {/* Barra cremallera móvil */}
                <g transform={`translate(${q(rackDx)}, 0)`}>
                  <rect x={68} y={244} width={186} height={14} rx={2} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
                  {Array.from({ length: 16 }, (_, k) => (
                    <rect key={k} x={q(76 + k * 10.6)} y={238} width={5.2} height={6} rx={1} fill={TPAL.ok} stroke={TPAL.ok} strokeWidth={0.6} />
                  ))}
                </g>
                <line x1={48} y1={259} x2={264} y2={259} stroke={TPAL.steelStroke} strokeWidth={1.4} strokeDasharray="4 3" />

                <ForceArrow
                  x1={Math.cos(t * 1.6) * dir >= 0 ? 116 : 196}
                  y1={276}
                  x2={Math.cos(t * 1.6) * dir >= 0 ? 196 : 116}
                  y2={276}
                  color={TPAL.ok}
                  width={2.4}
                />
                <Badge x={367} y={238} text="Transformar: giro → recta" tone="ok" w={164} />
                <text x={367} y={266} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
                  piñón y cremallera
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L31Maquinas() {
  const pages: NotebookPage[] = [
    {
      title: "Máquinas y mecanismos",
      beats: 2,
      tutor: {
        say: ["Una máquina transforma energía para hacer un trabajo; el mecanismo es la parte que lleva el movimiento de un sitio a otro."],
        doubts: [{ id: "energia", label: "¿Un mecanismo crea energía?", message: "No: solo la transmite o la transforma. Lo que gana en fuerza lo pierde en recorrido." }],
      },
    },
    {
      title: "Tres tipos de movimiento",
      beats: 3,
      tutor: {
        say: ["Los movimientos se distinguen por la trayectoria: recta, en círculo o de ida y vuelta."],
        doubts: [{ id: "oscilante", label: "¿Y un péndulo?", message: "Va y vuelve sobre un arco: es alternativo, y como pivota se llama oscilante." }],
      },
    },
    {
      title: "Transmitir o transformar",
      beats: 2,
      tutor: {
        say: ["Un mecanismo puede pasar el movimiento tal cual o cambiarlo de tipo."],
        doubts: [{ id: "cremallera", label: "¿Dónde hay una cremallera?", message: "En la dirección de muchos coches: el volante gira un piñón que empuja una barra dentada a un lado u otro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-31" title="Máquinas, mecanismos y tipos de movimiento" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L31Body page={page} beat={beat} />}
    </Notebook>
  );
}
