"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, q, useLiveClock, useTecId } from "./dibujo-tec";
import { CurrentFlow, TechBattery, TechLamp } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 1. La corriente eléctrica.
 *  Lección de explicación: no lleva reto (decir si un material conduce es una pregunta de memoria). */

const ELECTRONS = [
  [76, 86, 0.4],
  [118, 114, 2.5],
  [162, 88, -1.2],
  [208, 112, 1.9],
  [254, 86, -2.3],
  [300, 114, 0.8],
  [346, 88, 2.9],
  [392, 112, -0.6],
] as const;

const IONS = [96, 152, 208, 264, 320, 376] as const;

const MATERIALS = [
  { id: "cobre", label: "cobre", conducts: true, fill: TPAL.copperMid, stroke: TPAL.copperDark },
  { id: "grafito", label: "grafito", conducts: true, fill: "#475569", stroke: TPAL.ink },
  { id: "plastico", label: "plástico", conducts: false, fill: "#bfdbfe", stroke: TPAL.blueprint },
  { id: "madera", label: "madera", conducts: false, fill: TPAL.woodMid, stroke: TPAL.woodStroke },
] as const;

function L38Body({ page, beat }: { page: number; beat: number }) {
  const id = useTecId();
  const [batteryConnected, setBatteryConnected] = useState(true);
  const [highVoltage, setHighVoltage] = useState(true);
  const [highResistance, setHighResistance] = useState(false);
  const [materialId, setMaterialId] = useState<(typeof MATERIALS)[number]["id"]>("cobre");

  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const ordered = beat >= 1 && batteryConnected;
    const wirePoints: [number, number][] = [
      [54, 100],
      [26, 100],
      [26, 250],
      [226, 250],
    ];
    const wirePointsRight: [number, number][] = [
      [254, 250],
      [454, 250],
      [454, 100],
      [426, 100],
    ];

    return (
      <>
        <PageHeading eyebrow="Explicar; electrones libres">Cargas en movimiento</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En un cable de cobre, algunos electrones se mueven libres entre los átomos, cada uno hacia un lado.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Al conectar una pila, su tensión los empuja a todos en el mismo sentido. Ese movimiento ordenado es la corriente eléctrica.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Electrones libres en un cable, desordenados y luego empujados por una pila">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ELECTRONES LIBRES EN UN HILO DE COBRE" />

              {beat >= 1 && (
                <ToggleChip
                  x={290}
                  y={16}
                  w={170}
                  h={22}
                  label={batteryConnected ? "Desconectar pila" : "Conectar pila"}
                  ariaLabel="Conectar o desconectar la pila del hilo de cobre"
                  active={batteryConnected}
                  color={TPAL.blueprint}
                  onClick={() => setBatteryConnected((v) => !v)}
                />
              )}

              {/* Hilo de cobre 2.5D */}
              <polygon points="54,72 64,64 436,64 426,72" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={1.1} />
              <polygon points="426,72 436,64 436,120 426,128" fill={TPAL.copperDark} stroke={TPAL.copperDark} strokeWidth={1.1} />
              <rect x={54} y={72} width={372} height={56} rx={4} fill="#fff7ed" stroke={TPAL.copperDark} strokeWidth={1.5} />

              {/* Iones fijos (+) */}
              {IONS.map((ix) => (
                <g key={ix}>
                  <circle cx={ix} cy={100} r={8.5} fill="#fed7aa" stroke={TPAL.copperMid} strokeWidth={1} />
                  <text x={ix} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.copperDark}>
                    +
                  </text>
                </g>
              ))}

              {/* Electrones libres */}
              {ELECTRONS.map(([baseX, baseY, angle], idx) => {
                const flowShift = ordered ? (t * 48) % 340 : 0;
                const ex = ordered ? 68 + ((baseX - 68 + flowShift) % 340) : baseX + Math.cos(t * 2.5 + idx) * 6;
                const ey = ordered ? baseY + Math.sin(t * 2 + idx) * 2 : baseY + Math.sin(t * 2.3 + idx * 1.4) * 5;
                const dx = ordered ? 1 : Math.cos(angle + Math.sin(t + idx) * 0.4);
                const dy = ordered ? 0 : Math.sin(angle + Math.sin(t + idx) * 0.4) * 0.6;
                return (
                  <g key={baseX}>
                    <circle cx={q(ex)} cy={q(ey)} r={4.5} fill={TPAL.blueprint} />
                    <ForceArrow x1={q(ex + dx * 5)} y1={q(ey + dy * 5)} x2={q(ex + dx * 20)} y2={q(ey + dy * 20)} color={TPAL.blueprint} width={1.8} />
                  </g>
                );
              })}

              <Badge
                x={240}
                y={154}
                text={ordered ? "hilo de cobre · flujo ordenado" : "hilo de cobre · movimiento desordenado"}
                tone={ordered ? "ok" : "neutral"}
                w={238}
              />

              {/* Circuito inferior con pila */}
              {beat >= 1 && (
                <g>
                  <CurrentFlow points={wirePoints} active={ordered} phase={t} speed={44} />
                  <CurrentFlow points={wirePointsRight} active={ordered} phase={t} speed={44} />
                  <g transform="rotate(90 240 250)">
                    <TechBattery x={240} y={250} />
                  </g>
                  <Badge x={240} y={288} text={ordered ? "pila conectada: empuja las cargas" : "pila desconectada"} tone={ordered ? "blue" : "neutral"} w={224} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const volts = highVoltage ? 4.5 : 1.5;
    const ohms = beat >= 2 && highResistance ? 3 : 1;
    const current = volts / ohms;
    const flowSpeed = 16 + current * 18;
    const pipeHalf = ohms > 1 ? 7 : 15;

    return (
      <>
        <PageHeading eyebrow="Explicar; V, A y Ω">Tensión, intensidad y resistencia</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Tensión o voltaje (V, voltios): el empuje que da la pila. Una pila normal da 1,5 V; la red de casa, 230 V.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Intensidad (I, amperios): cuánta carga pasa por el cable cada segundo.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Resistencia (R, ohmios): lo que frena el paso de la corriente.</p>
              <Note tone="blue">Los montajes de clase usan pilas de 1,5 V o 4,5 V, que son seguras. La red de 230 V no.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres magnitudes: tensión, intensidad y resistencia">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="MAGNITUDES ELÉCTRICAS · V, I Y R" />

              {/* Circuito demostrativo superior */}
              <rect x={24} y={42} width={432} height={144} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <CurrentFlow
                points={[
                  [78, 114],
                  [78, 66],
                  [220, 66],
                ]}
                active
                phase={t}
                speed={flowSpeed}
              />
              <CurrentFlow
                points={[
                  [280, 66],
                  [402, 66],
                  [402, 164],
                  [78, 164],
                  [78, 114],
                ]}
                active
                phase={t}
                speed={flowSpeed}
              />
              <TechBattery x={78} y={114} label={`${volts === 4.5 ? "4,5" : "1,5"} V`} />
              <TechLamp x={402} y={114} glow={Math.min(1, current / 4.5)} />

              {/* Estrechamiento de resistencia */}
              <rect x={218} y={q(66 - pipeHalf)} width={64} height={q(pipeHalf * 2)} rx={4} fill={ohms > 1 ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={ohms > 1 ? TPAL.warn : TPAL.blueprint} strokeWidth={1.6} />
              <text x={250} y={70} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ohms > 1 ? TPAL.warn : TPAL.blueprintDark}>
                {ohms > 1 ? "freno R alta" : "paso libre"}
              </text>

              {/* Controles interactivos de V y R */}
              <ToggleChip
                x={24}
                y={198}
                w={136}
                h={26}
                label={highVoltage ? "Tensión: 4,5 V" : "Tensión: 1,5 V"}
                ariaLabel="Cambiar la tensión de la pila de demostración"
                active={highVoltage}
                color={TPAL.warn}
                onClick={() => setHighVoltage((v) => !v)}
              />
              <Badge x={92} y={248} text="voltios (V) · empuje" tone="warn" w={136} />

              {beat >= 1 && (
                <g>
                  <rect x={172} y={198} width={136} height={26} rx={6} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.2} />
                  <text x={240} y={215} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
                    {`caudal I: ${current >= 3 ? "alto" : current >= 1.5 ? "medio" : "bajo"}`}
                  </text>
                  <Badge x={240} y={248} text="amperios (A) · caudal" tone="blue" w={136} />
                </g>
              )}

              {beat >= 2 && (
                <g>
                  <ToggleChip
                    x={320}
                    y={198}
                    w={136}
                    h={26}
                    label={highResistance ? "Resistencia: alta" : "Resistencia: baja"}
                    ariaLabel="Aumentar o reducir la resistencia de demostración"
                    active={highResistance}
                    color={TPAL.accent}
                    onClick={() => setHighResistance((v) => !v)}
                  />
                  <Badge x={388} y={248} text="ohmios (Ω) · freno" tone="accent" w={136} />
                </g>
              )}

              <Badge x={240} y={288} text="Más tensión → más intensidad · Más resistencia → menos intensidad" tone="neutral" w={390} />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const available = beat >= 1 ? MATERIALS : MATERIALS.slice(0, 2);
  const currentMat = MATERIALS.find((m) => m.id === materialId) ?? MATERIALS[0];
  const conducts = currentMat.conducts;

  return (
    <>
      <PageHeading eyebrow="Explicar; ¿se enciende la lámpara?">Conductores y aislantes</PageHeading>
      <div className="nb-columns">
        <div>
          <Reveal at={0} beat={beat}>
            <p>Conductores: dejan pasar la corriente. Los metales (cobre, aluminio, hierro) y el grafito.</p>
          </Reveal>
          <Reveal at={1} beat={beat}>
            <p>Aislantes: no la dejan pasar. Plástico, vidrio, goma, madera seca.</p>
            <Note tone="blue">Un cable une los dos: hilo de cobre que conduce y funda de plástico que aísla.</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una barra de cobre enciende la lámpara; una de plástico no">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ENSAYO DE CONDUCTIVIDAD Y CABLE REAL" />

            {/* Cable pelado 2.5D arriba */}
            <rect x={46} y={42} width={388} height={54} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <rect x={68} y={55} width={250} height={28} rx={12} fill="#dbeafe" stroke={TPAL.blueprint} strokeWidth={1.4} />
            <rect x={314} y={63} width={96} height={12} rx={3} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.1} />
            <text x={192} y={73} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
              funda aislante (plástico)
            </text>
            <text x={362} y={56} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.copperDark}>
              cobre conductor
            </text>

            {/* Banco de ensayo interactivo abajo */}
            <rect x={46} y={108} width={388} height={192} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

            <CurrentFlow
              points={[
                [108, 198],
                [108, 146],
                [198, 146],
              ]}
              active={conducts}
              phase={t}
              speed={44}
            />
            <CurrentFlow
              points={[
                [282, 146],
                [372, 146],
                [372, 185],
              ]}
              active={conducts}
              phase={t}
              speed={44}
            />
            <CurrentFlow
              points={[
                [372, 211],
                [372, 244],
                [108, 244],
                [108, 198],
              ]}
              active={conducts}
              phase={t}
              speed={44}
            />

            <TechBattery x={108} y={198} />
            <TechLamp x={372} y={198} glow={conducts ? 0.92 : 0} />

            {/* Probeta del material elegido */}
            <rect x={198} y={136} width={84} height={20} rx={4} fill={currentMat.fill} stroke={currentMat.stroke} strokeWidth={1.6} />
            <text x={240} y={150} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={currentMat.id === "grafito" ? "#ffffff" : TPAL.ink}>
              {currentMat.label}
            </text>

            <Badge x={240} y={200} text={conducts ? "CONDUCE" : "AÍSLA"} tone={conducts ? "ok" : "warn"} w={100} />

            {/* Selectores de material */}
            {available.map((m, idx) => (
              <ToggleChip
                key={m.id}
                x={62 + idx * 92}
                y={264}
                w={84}
                h={24}
                label={m.label}
                ariaLabel={`Probar ${m.label}`}
                active={materialId === m.id}
                color={m.conducts ? TPAL.ok : TPAL.warn}
                onClick={() => setMaterialId(m.id)}
              />
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L38Corriente() {
  const pages: NotebookPage[] = [
    {
      title: "Cargas en movimiento",
      beats: 2,
      tutor: {
        say: ["En un metal hay electrones que no están atados a ningún átomo y pueden moverse."],
        doubts: [{ id: "rapido", label: "¿Los electrones van muy rápido?", message: "Avanzan despacio, milímetros por segundo; lo que llega casi al instante es el empuje, como en una fila de canicas." }],
      },
    },
    {
      title: "Tensión, intensidad y resistencia",
      beats: 3,
      tutor: {
        say: ["Tres magnitudes describen cualquier circuito: lo que empuja, lo que pasa y lo que frena."],
        doubts: [{ id: "230", label: "¿Por qué 230 V es peligroso y 4,5 V no?", message: "Con mucha más tensión, la corriente que atraviesa el cuerpo es mucho mayor; unas decenas de miliamperios ya son graves." }],
      },
    },
    {
      title: "Conductores y aislantes",
      beats: 2,
      tutor: {
        say: ["Para saber si un material conduce, se pone en el hueco de un circuito y se mira la lámpara."],
        doubts: [{ id: "grafito", label: "¿Hay algo que conduzca y no sea metal?", message: "El grafito de un lápiz conduce; el agua con sales, también. Por eso se evita la humedad cerca de los enchufes." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-38" title="La corriente eléctrica" level="Tecnología; 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => <L38Body page={page} beat={beat} />}
    </Notebook>
  );
}
